"""One independent completion per document. Run from repository root."""

import json
import os
import re
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import requests

base = Path("benchmark-data.js").read_text(encoding="utf8")
data = json.loads(base.split("window.BENCH_BASE = ", 1)[1].strip().rstrip(";"))
cases = {
    "finance": (
        "Branch profit",
        "Branch Revenue Expenses Profit",
        "USD",
        "Revenue minus Expenses",
        [
            ("North", 8750, 6390),
            ("East", 7200, 7470),
            ("South", 9150, 6210),
            ("West", 6840, 5080),
        ],
    ),
    "general": (
        "Library events",
        "Event Capacity Booked Available",
        "seats",
        "Capacity minus Booked",
        [
            ("Poetry", 125, 92),
            ("Crafts", 80, 65),
            ("History", 140, 83),
            ("Drama", 110, 98),
        ],
    ),
    "science": (
        "Sample density",
        "Sample Mass Volume Density",
        "g/mL",
        "Mass (g) divided by Volume (mL)",
        [
            ("Amber", 153, 18),
            ("Slate", 315, 42),
            ("Coral", 234, 24),
            ("Pearl", 182, 28),
        ],
    ),
    "engineering": (
        "Pump throughput",
        "Pump Rate Duration Output",
        "liters",
        "Rate (liters/min) times Duration (min)",
        [("Alpha", 27, 36), ("Beta", 34, 28), ("Gamma", 23, 49), ("Delta", 31, 35)],
    ),
}
formats = {
    "pdf": "Use reportlab. One A4 portrait page with selectable text, a colored table header and a horizontal bar chart with one filled rectangular bar per item. Keep text inside page margins.",
    "docx": "Use python-docx. Use a native Title paragraph, Heading 1 section headings, one editable Word table with bold header cells and a nonempty page footer.",
    "xlsx": "Use openpyxl. Create a single sheet named Analysis. Put column labels in A1:D1 and records in rows 2:5. Use live simple arithmetic formulas in D2:D5 referencing B and C on each row, and a live SUM or AVERAGE formula in D6. Bold header, freeze top row, fit column widths, add a native chart of D2:D5 with category labels from A2:A5. Put title, units and written findings below row 6, clear of the chart.",
}


def spec(topic, ext):
    title, labels, unit, calc, rows = cases[topic]
    agg = "mean" if topic == "science" else "total"
    prompt = f"""Return only one compact executable Python 3.13 script creating result.{ext} in the current directory. No network, external files or installation. Use a polished, readable layout.
Create a {topic} brief titled "{title}" using only this fictional dataset.
Columns: {labels}. Compute the last column as {calc}. Show its unit ({unit}).
{chr(10).join(" ".join(map(str, row)) for row in rows)}
Keep record order. Add a sixth table row labeled {agg.title()} showing the {agg} of the last column. Keep exact numeric values (up to four decimals as needed). In a concise finding identify the item with the highest result and its value, then give a specific comparison with the runner-up including the numeric gap. Explain one limitation of interpreting these data.
{formats[ext]}"""
    return {
        "id": f"{topic}-{ext}",
        "title": f"{title} ({ext.upper()})",
        "category": "Document generation",
        "metric": "Feature contract",
        "tags": [topic.title(), ext.upper(), "10-point gate"],
        "prompt": prompt,
    }


def write(path, obj):
    path.write_text(
        json.dumps(obj, indent=2, ensure_ascii=False) + "\n", encoding="utf8"
    )


def jobs(only=None):
    only = set(only or [])
    for ext in formats:
        for topic in cases:
            test = spec(topic, ext)
            folder = Path("tests") / test["id"]
            folder.mkdir(exist_ok=True)
            write(folder / "test.json", test)
            for model in data["models"]:
                if only and model["id"] not in only:
                    continue
                slug = model["model"] + ("-low" if model["id"] == "flash-low" else "")
                dest = folder / slug
                (dest / "task").mkdir(parents=True, exist_ok=True)
                (dest / "task/prompt.md").write_text(test["prompt"], encoding="utf8")
                yield topic, ext, model, dest, test


def configured_models():
    requested = [x for x in os.environ.get("BENCH_MODEL", "").split(",") if x]
    return requested or None


def provider():
    home = Path.home() / ".config/opencode"
    path = home / "opencode.json"
    if not path.exists():
        path = home / "opencode.jsonc"
    providers = json.loads(path.read_text())["provider"]
    cfg = providers.get("litellm-remote") or providers["litellm"]
    options = cfg["options"]
    key = options.get("apiKey")
    if key and key.startswith("file:"):
        key = Path(key[6:-1]).read_text().strip()
    if not key:
        auth = Path.home() / ".local/share/opencode/auth.json"
        if auth.exists():
            creds = json.loads(auth.read_text())
            key = (creds.get("litellm-remote") or creds.get("litellm") or {}).get("key")
    if not key:
        key = os.environ.get("LITELLM_API_KEY", "")
    return options, key, cfg


def generate(job):
    _topic, _ext, m, dest, test = job
    record = dest / "usage.json"
    if record.exists():
        return
    options, key, cfg = provider()
    body = {
        "model": cfg.get("models", {}).get(m["model"], {}).get("id", m["model"]),
        "messages": [{"role": "user", "content": test["prompt"]}],
    }
    if m["id"] in ("flash-low", "flash-max"):
        body["reasoning_effort"] = m["effort"].lower()
    print("start", dest, flush=True)
    start = time.monotonic()
    try:
        r = requests.post(
            options["baseURL"] + "/chat/completions",
            headers={"Authorization": "Bearer " + key},
            json=body,
            timeout=1800,
        )
        if not r.ok:
            print(dest, r.status_code, r.text.replace(key, "***")[:180], flush=True)
            return
        res = r.json()
        choice = res["choices"][0]
        code = choice["message"].get("content") or ""
        block = re.search(
            r"`{3}(?:python|py)?\s*\n(.*?)`{3}", code, re.DOTALL | re.IGNORECASE
        )
        (dest / "generator.py.txt").write_text(
            block[1] if block else code, encoding="utf8"
        )
        usage = {
            "seconds": round(time.monotonic() - start, 3),
            "usage": res["usage"],
            "finish": choice["finish_reason"],
            "cost": r.headers.get("x-litellm-response-cost"),
            "model": body["model"],
            "effort": body.get("reasoning_effort", "provider default"),
        }
        write(record, usage)
        print(dest, usage, flush=True)
    except (requests.RequestException, KeyError, ValueError, IndexError) as e:
        print(dest, type(e).__name__, flush=True)


if __name__ == "__main__":
    todo = list(jobs(configured_models()))
    with ThreadPoolExecutor(10) as pool:
        list(pool.map(generate, todo))
    if any(not (job[3] / "usage.json").exists() for job in todo):
        raise SystemExit(
            "Incomplete responses. Run again to request only missing results."
        )
