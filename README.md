# Benchmark

A reusable, offline dashboard for comparing AI models on identical tasks — plus an
isolated runner so a tested model cannot read the other models' work.

## Structure

```
benchmark/                          control plane — never exposed to the agent
├── index.html
├── benchmark-data.js               models, tests, runs, scores
├── README.md
├── runner/
│   ├── run-model.ps1               staged / containerized runner
│   └── Dockerfile
└── tests/
    ├── multi-dimensional-visualization/
    │   ├── test.json
    │   └── deepseek-v4.1-flash-low/
    │       ├── task/
    │       │   ├── prompt.md       the exact brief
    │       │   └── seed/           starter files (optional)
    │       ├── output/             harvested agent output
    │       ├── result.html         published deliverable
    │       ├── result.png
    │       └── meta.json
    ├── cold-load-runtime/
    └── responsive-layout/
```

Each test has one folder per model. A model folder holds the task it received
(`task/`), the raw output it produced (`output/`), and the published result used by the
dashboard (`result.html`, `result.png`, `meta.json`).

## Hiding the other models

A coding agent usually has full filesystem access, so setting the working directory is
**not** isolation — `../` still reaches every sibling. The rule is:

> The agent only ever sees a staging copy that contains one task. The benchmark tree,
> other model folders and the dashboard stay outside that copy.

`runner/run-model.ps1` does this automatically:

1. Creates a fresh workspace under `%LOCALAPPDATA%\bench-runs\<run-id>`.
2. Copies only `task/prompt.md` and `task/seed/*` into it.
3. Runs the agent there (or opens a shell for you to launch it).
4. Harvests the workspace into `tests/<test>/<model>/output/<run-id>/`.

```powershell
# Stage + open a shell inside the isolated workspace
./runner/run-model.ps1 -Test multi-dimensional-visualization `
                       -Model deepseek-v4.1-flash-low

# Or run a command directly
./runner/run-model.ps1 -Test multi-dimensional-visualization `
                       -Model glm-5.3-max -Command "opencode run 'Read prompt.md'"

# Strongest isolation: only /work is mounted, network disabled
docker build -t bench-agent ./runner
./runner/run-model.ps1 -Test multi-dimensional-visualization `
                       -Model glm-5.3-max -Docker -Image bench-agent `
                       -Command "opencode run 'Read prompt.md'"
```

### Which level to use

| Level | Mechanism | Protects against |
|-------|-----------|------------------|
| Directory staging | copy to a temp workspace | Accidental reading of siblings, contaminated context |
| Container | mount only `/work`, `--network none` | Deliberate snooping, absolute-path access, network lookups |
| Separate Windows user + ACL | deny parent folders, grant one workspace | Host-level access if you cannot use Docker |

For trustworthy comparisons, use **Docker** (or a dedicated low-privilege Windows user).
Directory staging alone is enough when the agent is cooperative.

## Add a test

1. Click **＋ New test**, fill title, category, prompt and metric.
2. On the test card, click **＋ Add result** for each model.
3. For future agent runs, create the folders:

```
tests/<test-slug>/<model-slug>/task/prompt.md
tests/<test-slug>/<model-slug>/task/seed/
```

Run `runner/run-model.ps1`, then move the chosen artifact to `result.html` / `result.png`
and record the numbers in `meta.json` or through the dashboard editor.

## Run fields

| Field | Meaning |
|-------|---------|
| `result` | Short label on the button (`10/10`, `29 ms`, `PASS`) |
| `score`, `max` | **Manual** points earned / available — drives leaderboard score |
| `time`, `timeUnit`, `timeLabel` | Recorded time (`min`, `s`, `ms`) |
| `tokens` | Tokens consumed by that run (manual entry) |
| `errors` | Runtime errors or generation truncations |
| `cost` | Session cost in USD |
| `screenshot`, `link` | Paths relative to `index.html`; the result button opens `link` directly |
| `details` | `[{label, pass, value}]` checks |
| `stats` | `[{label, value}]` extra facts |
| `notes` | Free text |

## Leaderboard metrics

- **Score** — points earned ÷ points available across every test with a run.
  Points are entered manually per result; not produced by an LLM judge.
- **Build** — sum of run time for runs measured in minutes.
- **Time / task** — average recorded time per run, converted to seconds.
- **Tokens / task** — total tokens ÷ number of runs that recorded tokens.
- **Errors**, **Cost** — summed per model (cost belongs to the generation run only).

## Overview charts

Two charts sit above the leaderboard, with centered titles, and respect the model filter:

- **Score by model** — bar chart, x = model, y = score (0–100%).
- **Score vs time / task** — scatter plot, x = average time per task, y = score.
  The best models sit upper-left: high score, low time.

Both are drawn as inline SVG from the same aggregated data as the table, so they update
whenever results or filters change. Hover a bar or point to highlight that model and read a
tooltip with its score, time/task, tokens/task, runs and rank. No network or chart library
is required.

## Themes

The toolbar has a theme switch (◐ Dark / ☀ Light). It covers both an elegant warm-white
theme and a warm-charcoal dark theme, persists in `localStorage`, and follows the OS
preference on first visit. Charts re-render with theme-aware colors.

## Data ownership

Dashboard edits are saved to `localStorage` (badge: *local edits*).
**Export** downloads an updated `benchmark-data.js`; replace the file to make it permanent.
**Reset** discards local edits. **Import** loads an exported file.

Everything runs from `file://` with no network access.
