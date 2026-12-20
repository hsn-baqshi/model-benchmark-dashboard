"""Execute untrusted model output without network, credentials or host mounts."""

import subprocess
import time

from docbench import configured_models, jobs, write


def sandbox(image, command, content):
    args = [
        "docker",
        "run",
        "--rm",
        "-i",
        "--network=none",
        "--read-only",
        "--cap-drop=ALL",
        "--security-opt=no-new-privileges",
        "--memory=768m",
        "--pids-limit=96",
        "--tmpfs",
        "/tmp:rw,size=128m,mode=1777",
        "--tmpfs",
        "/work:rw,size=32m,mode=1777",
        "-e",
        "HOME=/tmp",
        image,
        "sh",
        "-ec",
        command,
    ]
    return subprocess.run(
        args, input=content, capture_output=True, timeout=80, check=False
    )


def build(job):
    _topic, ext, _m, dest, _test = job
    status = dest / "build.json"
    if not (dest / "usage.json").exists() or status.exists():
        return
    start = time.monotonic()
    p = sandbox(
        "bench-docs",
        f"timeout 25 python - >&2; test -s result.{ext}; cat result.{ext}",
        (dest / "generator.py.txt").read_bytes(),
    )
    if p.returncode == 125:
        raise RuntimeError(p.stderr)
    if not p.returncode:
        (dest / f"result.{ext}").write_bytes(p.stdout)
    log = p.stderr.decode(errors="replace")[-1000:] if p.returncode else ""
    write(
        status,
        {
            "seconds": round(time.monotonic() - start, 3),
            "exit": p.returncode,
            "error": log,
        },
    )
    print(dest, p.returncode, log[-140:], flush=True)


def render(job):
    _topic, ext, _m, dest, _test = job
    path = dest / f"result.{ext}"
    if ext == "pdf" or not path.exists():
        return
    if ext == "xlsx" and not (dest / "recalc.xlsx").exists():
        p = sandbox(
            "bench-render",
            "cat > input.xlsx; mkdir calc; timeout 45 libreoffice --headless --convert-to xlsx --outdir calc input.xlsx >&2; cat calc/input.xlsx",
            path.read_bytes(),
        )
        if p.returncode:
            raise RuntimeError(p.stderr)
        (dest / "recalc.xlsx").write_bytes(p.stdout)
    preview = dest / ("sheet.pdf" if ext == "xlsx" else "preview.pdf")
    if preview.exists():
        return
    target = (
        """'pdf:calc_pdf_Export:{"SinglePageSheets":{"type":"boolean","value":"true"}}'"""
        if ext == "xlsx"
        else "pdf"
    )
    cmd = f"cat > input.{ext}; timeout 45 libreoffice --headless --convert-to {target} input.{ext} >&2; cat input.pdf"
    p = sandbox("bench-render", cmd, path.read_bytes())
    if p.returncode:
        raise RuntimeError(p.stderr)
    preview.write_bytes(p.stdout)
    print(dest, "rendered", flush=True)


if __name__ == "__main__":
    from concurrent.futures import ThreadPoolExecutor

    tasks = list(jobs(configured_models()))
    with ThreadPoolExecutor(3) as pool:
        list(pool.map(build, tasks))
        list(pool.map(render, tasks))
