"""Score native files and publish using the existing dashboard schema."""

import json
import re
import sys
from datetime import date
from pathlib import Path

import docx
import openpyxl
import pymupdf
from docbench import base, cases, configured_models, data, jobs, write


def clean(value):
    s = str(value).lower().replace("−", "-").replace("–", "-")
    return " ".join(re.sub(r"(?<=\d),(?=\d{3}\b)", "", s).split())


def has(text, number):
    return any(float(x) == number for x in re.findall(r"-?\d+(?:\.\d+)?", text))


def wanted(topic, a, b):
    return {"finance": a - b, "general": a - b, "science": a / b, "engineering": a * b}[
        topic
    ]


def inspect(topic, ext, path):
    title, labels, unit, _calc, rows = cases[topic]
    values = [wanted(topic, a, b) for _, a, b in rows]
    total = sum(values) / (4 if topic == "science" else 1)
    agg = "mean" if topic == "science" else "total"
    win, nextbest = sorted(range(4), key=values.__getitem__, reverse=True)[:2]
    preview = (
        path
        if ext == "pdf"
        else path.with_name("sheet.pdf" if ext == "xlsx" else "preview.pdf")
    )
    with pymupdf.open(preview) as pdf:
        page = pdf[0]
        page.get_pixmap(matrix=pymupdf.Matrix(1.2, 1.2)).save(
            path.with_name("result.png")
        )
        text = clean(" ".join(p.get_text() for p in pdf))
        if ext == "pdf":
            layout = (
                len(pdf) == 1
                and abs(page.rect.width - 595) < 2
                and abs(page.rect.height - 842) < 2
                and all(
                    page.rect.contains(w[:4])
                    for w in page.get_text("words", clip=pymupdf.INFINITE_RECT())
                )
            )
            fills = [
                d["rect"]
                for d in page.get_drawings()
                if d["fill"] and d["fill"] != (1, 1, 1)
            ]
            header = any(r.width > 350 and 10 <= r.height <= 45 for r in fills)
            bars = [r for r in fills if 4 <= r.height <= 40 and 12 <= r.width < 420]
            visual = (
                header
                and len({round(r.y0) for r in bars}) >= 4
                and len({round(r.width) for r in bars}) >= 3
            )
            body = text.split("finding", 1)[-1]
            table = text
    if ext == "docx":
        doc = docx.Document(path)
        body = clean(" ".join(p.text for p in doc.paragraphs))
        table = clean(
            " ".join(c.text for t in doc.tables for row in t.rows for c in row.cells)
        )
        text = body + " " + table
        styles = {p.style.name for p in doc.paragraphs}
        layout = {"Title", "Heading 1"} <= styles and any(
            p.text.strip() for p in doc.sections[0].footer.paragraphs
        )
        visual = (
            len(doc.tables) == 1
            and len(doc.tables[0].rows) == 6
            and all(
                any(r.bold for p in c.paragraphs for r in p.runs)
                for c in doc.tables[0].rows[0].cells
            )
        )
    if ext == "xlsx":
        wb = openpyxl.load_workbook(path)
        sheet = wb.active
        cached = openpyxl.load_workbook(
            path.with_name("recalc.xlsx"), data_only=True
        ).active
        body = clean(
            " ".join(
                str(c.value)
                for row in cached.iter_rows(min_row=7)
                for c in row
                if c.value is not None
            )
        )
        table = clean(" ".join(str(c.value) for row in sheet["A1:D6"] for c in row))
        text = table + " " + body
        layout = (
            wb.sheetnames == ["Analysis"]
            and sheet.freeze_panes == "A2"
            and all(c.font.bold for c in sheet[1][:4])
        )
        visual = any(
            "D2:D5" in str(s.val.numRef.f).replace("$", "")
            and "A2:A5" in str((s.cat.strRef or s.cat.numRef).f).replace("$", "")
            for chart in sheet._charts
            for s in chart.series
            if s.val and s.val.numRef and s.cat
        )
        inputs = all(
            [c.value for c in row] == list(src)
            for row, src in zip(sheet["A2:C5"], rows)
        )

        def formula(i):
            return str(sheet[f"D{i}"].value).upper().replace("$", "").replace(" ", "")

        results = all(
            cached[f"D{i}"].value == v
            and formula(i).startswith("=")
            and f"B{i}" in formula(i)
            and f"C{i}" in formula(i)
            for i, v in enumerate(values, 2)
        )
        summary = (
            cached["D6"].value == total
            and ("AVERAGE(" if topic == "science" else "SUM(") in formula(6)
            and agg in table
        )
    else:
        # Findings can precede the table and mention the same row labels.
        start = re.search(r"\b" + rows[0][0].lower() + r"\s+(?:usd\s*|\$)?\d", table)
        if start:
            header = table.rfind(labels.split()[0].lower(), 0, start.start())
            if header >= 0:
                table = table[header:]
        chunks = re.split(
            r"\b(?:" + "|".join([r[0].lower() for r in rows] + [agg]) + r")\b", table
        )
        ordered = re.findall(
            r"\b(?:" + "|".join([r[0].lower() for r in rows]) + r")\b", table
        )
        inputs = ordered[:4] == [r[0].lower() for r in rows] and all(
            has(chunks[i], a) and has(chunks[i], b)
            for i, (_, a, b) in enumerate(rows, 1)
        )
        results = len(chunks) >= 5 and all(
            has(chunks[i], v) for i, v in enumerate(values, 1)
        )
        summary = agg in table and has(table.split(agg, 1)[1][:100], total)
    return [
        True,
        title.lower() in text and unit.lower() in text,
        all(w.lower() in table for w in labels.split()),
        inputs,
        results,
        summary,
        rows[win][0].lower() in body
        and rows[nextbest][0].lower() in body
        and has(body, values[win])
        and has(body, values[win] - values[nextbest]),
        bool(
            re.search(
                r"limit|caveat|caution|interpret|does not|cannot|only |excludes|ignores|not account|not include",
                body,
            )
        ),
        layout,
        visual,
    ]


def score(job):
    topic, ext, m, dest, _test = job
    usage = json.loads((dest / "usage.json").read_text())
    build = json.loads((dest / "build.json").read_text(encoding="utf8"))
    path = dest / f"result.{ext}"
    labels = [
        "Opens and renders",
        "Title and unit",
        "Column labels",
        "Ordered source data",
        "Four correct results" + (" with formulas" if ext == "xlsx" else ""),
        "Correct labeled aggregate",
        "Leader, runner-up and gap",
        "Interpretation caveat",
    ]
    labels += {
        "pdf": ["One A4 page with text in bounds", "Colored header and four bars"],
        "docx": [
            "Title, Heading 1 and footer",
            "Native six-row table with bold headers",
        ],
        "xlsx": [
            "Analysis sheet, frozen bold header",
            "Native chart with correct series and labels",
        ],
    }[ext]
    passes = inspect(topic, ext, path) if path.exists() else [False] * 10
    details = [
        {"label": label, "pass": bool(p), "value": "PASS" if p else "FAIL"}
        for label, p in zip(labels, passes, strict=True)
    ]
    count = sum(d["pass"] for d in details)
    stats = usage["usage"]
    cost = usage["cost"]
    notes = build["error"] or ("No output file" if not path.exists() else "")
    if usage["finish"] not in ("stop", "cancelled"):
        notes += " Finish reason " + usage["finish"]
    if cost is None and usage["finish"] != "cancelled":
        notes += " Provider did not report cost."
    run = {
        "modelId": m["id"],
        "result": f"{count}/10",
        "sub": "checks passed" if path.exists() else "generation failed",
        "score": count,
        "max": 10,
        "time": round((usage["seconds"] + build["seconds"]) / 60, 5),
        "timeUnit": "min",
        "timeLabel": "build",
        "tokens": stats["total_tokens"],
        "errors": int(bool(build["exit"]) or usage["finish"] != "stop"),
        "cost": float(cost) if cost is not None else None,
        "screenshot": (dest / "result.png").as_posix() if path.exists() else "",
        "link": (path if path.exists() else dest / "build.json").as_posix(),
        "details": details,
        "stats": [
            {
                "label": "Tokens in / out",
                "value": f"{stats['prompt_tokens']} / {stats['completion_tokens']}"
                if stats["total_tokens"] is not None
                else "Unavailable",
            },
            {
                "label": "Deliverable bytes",
                "value": str(path.stat().st_size if path.exists() else 0),
            },
        ],
        "notes": notes.strip(),
    }
    write(dest / "meta.json", run)
    print(
        dest,
        count,
        [d["label"] for d in details if not d["pass"]]
        if path.exists()
        else notes[-100:],
    )
    return run


if __name__ == "__main__":
    only = configured_models()
    tests = {}
    for job in jobs(only):
        dest, test = job[-2:]
        entry = tests.setdefault(test["id"], dict(test, runs=[]))
        if (dest / "build.json").exists():
            entry["runs"].append(score(job))
    if "--partial" in sys.argv or all(
        len(t["runs"]) == len(data["models"]) for t in tests.values()
    ):
        if only:
            by_id = {t["id"]: t for t in data["tests"]}
            for tid, t in tests.items():
                if tid in by_id:
                    by_id[tid]["runs"] = [
                        r for r in by_id[tid]["runs"] if r["modelId"] not in only
                    ] + t["runs"]
                else:
                    data["tests"].append(t)
        else:
            data["tests"] = [t for t in data["tests"] if t["id"] not in tests] + list(
                tests.values()
            )
        data.update(
            updated=date.today().isoformat(),
            scoring="Binary feature checks on browser results and generated documents. See README for the document rubric.",
        )
        Path("benchmark-data.js").write_text(
            base.split("window.BENCH_BASE = ")[0]
            + "window.BENCH_BASE = "
            + json.dumps(data, indent=2, ensure_ascii=False)
            + ";\n",
            encoding="utf8",
        )
