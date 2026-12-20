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
| `score`, `max` | Points earned / available — drives leaderboard score |
| `time`, `timeUnit`, `timeLabel` | Recorded time (`min`, `s`, `ms`) |
| `tokens` | Tokens consumed by that run |
| `errors` | Runtime errors or generation truncations |
| `cost` | Session cost in USD |
| `screenshot`, `link` | Paths relative to `index.html`; the result button opens `link` directly |
| `details` | `[{label, pass, value}]` checks |
| `stats` | `[{label, value}]` extra facts |
| `notes` | Free text |

## Leaderboard metrics

- **Score** — points earned ÷ points available across every test with a run.
  Points come from manual entry or a fixed feature checklist.
- **Build** — sum of run time for runs measured in minutes.
- **Time / task** — average recorded time per run, converted to seconds.
- **Tokens / task** — total tokens ÷ number of runs that recorded tokens.
- **Errors**, **Cost** — summed per model (cost belongs to the generation run only).

## Overview charts

Two charts sit above the leaderboard, with centered titles, and respect the model filter:

- **Score and time by model** — grouped bar chart with two bars per model: the
  solid bar is score (0–100%, left axis) and the lighter outlined bar is average
  time per task (right axis, scaled to the slowest model). Values are printed
  above each bar and the legend sits at the top-left of the plot.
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

## Document generation suite

Select **Documents** to compare just the 12 document tests. Select PDF, Word,
Excel to isolate a format. Search also narrows the leaderboard and charts.
Open **Checks and usage** for each score breakdown. The result button opens the
original file, or the build log if the script failed.

| Topic | Fictional dataset | Calculation | Aggregate |
| --- | --- | --- | --- |
| Finance | Branch profit | Revenue minus expenses | Total |
| General | Library events | Capacity minus bookings | Total |
| Science | Sample density | Mass divided by volume | Mean |
| Engineering | Pump throughput | Rate times duration | Total |

Each model gets one independent chat completion per task through the configured
LiteLLM provider. The request omits token limits. The provider can apply its own
limits. DeepSeek Low and Max use the same model ID with different reasoning
efforts. No-think and GLM use the configured aliases. Each response supplies a
Python script. Docker executes it without network access, host mounts, credentials
or other models' files. A second image renders Word and Excel with LibreOffice
and recalculates a copy of each workbook. The original files remain unchanged.

### Scoring

Each run earns one point per check. A missing file earns zero.

1. File opens and renders.
2. Required title and result unit appear.
3. Table includes the requested column labels.
4. All input records appear in order.
5. Four derived values are correct. Excel must use row references.
6. Labeled total or mean is correct. Excel must use SUM or AVERAGE.
7. The finding includes the leader, its value, the runner-up and the gap.
8. The brief mentions a limitation.
9. PDF uses a single A4 page with text in bounds. Word uses native Title,
   Heading 1 and a footer. Excel uses one Analysis sheet with a frozen bold header.
10. PDF includes a colored header and four bars. Word uses an editable six-row
    table with bold headers. Excel has a chart referencing the requested ranges.

These are deterministic checks. Text and chart detection use heuristics, so a
perfect score does not guarantee polished layout or sound interpretation.
See the original file for visual review. Excel previews use whole-sheet export.

Build time sums API elapsed time and isolated script execution, including
container startup. Up to ten requests run concurrently, so the sum can exceed
wall time. Rendering and scoring are excluded. Tokens include reasoning as
reported by the API. A failed build or truncated response counts as one error.
Cost uses the provider response header in USD. A dash indicates missing cost data.
The older HTML tests used multi-step agent sessions. Compare within the document
suite when assessing generation speed and token usage.

### Reproduction

Run from the project root with Python 3.13 and Docker Desktop.

```powershell
python -m pip install requests pymupdf python-docx openpyxl
docker build -t bench-docs -f runner/documents.Dockerfile runner
docker build -t bench-render -f runner/render.Dockerfile runner
python runner/build_docs.py
python runner/score_docs.py
python runner/test_documents.py
```

The commands reuse recorded builds and recreate missing render caches. The
scorer publishes the dashboard once all runs are present. To generate new
responses, use a separate clean checkout without the 12 document test folders
and run `python runner/docbench.py` before the build step. This makes billable
requests using the OpenCode configuration under `~/.config/opencode`
(`opencode.json`, or `opencode.jsonc` with provider `litellm-remote`), taking
the API key from the provider options or `~/.local/share/opencode/auth.json`.
Set `BENCH_MODEL=<model-id>[,<model-id>]` to generate, build and score only
the selected models. Existing usage records are skipped. Each run retains the exact prompt,
generator source as plain text, usage, build status, score and available outputs.
Do not execute model-generated scripts on the host.

## Results for 14 December 2026

The document suite recorded **48 runs, 45 files, 42 perfect scores and three
failed runs**. The dashboard also retains the three original browser tests.
The table below covers documents alone. Scores use all 12 tasks per model.

| Model | Points | Score | Build (min) | Seconds/task | Tokens/task | Errors | Cost (USD) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| DeepSeek V4.1 Flash Max | 120/120 | 100% | 23.21 | 116.05 | 14,525 | 0 | 0.3181 |
| DeepSeek V4.1 Flash High | 110/120 | 91.67% | 6.46 | 32.32 | 4,066 | 1 | 0.0859 |
| GLM-5.3 Max | 110/120 | 91.67% | 65.25 | 326.27 | 16,690 | 1 | Unknown |
| DeepSeek V4.1 Flash No-think | 107/120 | 89.17% | 2.17 | 10.87 | 1,362 | 1 | Unknown |

| Task (points out of 10) | Flash Max | Flash Low | GLM Max | Flash No-think |
| --- | ---: | ---: | ---: | ---: |
| Finance PDF | 10 | 10 | 10 | 10 |
| General PDF | 10 | 10 | 10 | 10 |
| Science PDF | 10 | 0 | 10 | 10 |
| Engineering PDF | 10 | 10 | 10 | 0 |
| Finance DOCX | 10 | 10 | 10 | 10 |
| General DOCX | 10 | 10 | 0 | 9 |
| Science DOCX | 10 | 10 | 10 | 10 |
| Engineering DOCX | 10 | 10 | 10 | 10 |
| Finance XLSX | 10 | 10 | 10 | 10 |
| General XLSX | 10 | 10 | 10 | 9 |
| Science XLSX | 10 | 10 | 10 | 9 |
| Engineering XLSX | 10 | 10 | 10 | 10 |

### Failures and scoring decisions

- Flash Low's science PDF and No-think's engineering PDF failed at runtime.
  Both scripts tried to import Drawing from reportlab.platypus. Neither
  produced a file. Each received zero points and one error.
- The GLM general DOCX request was stopped at the user's direction after
  1,129.354 seconds (18 min 49 s), measured from the established connection
  at 00:52:28 to 01:11:17 in Riyadh. The client received no response, script
  or file. The cause of the delay is unknown. This was a manual cancellation
  before the 30-minute HTTP read timeout. It counts as 0/10 and one error.
  The elapsed wait is included in build and time per task. The token average
  covers 11 responses totaling 183,589 tokens. Reported costs for those 11
  totaled $0.7997. Any charge for the interrupted request is unknown.
- The provider omitted costs on all 12 No-think responses. Missing values
  are left blank in the records and displayed as a dash on the dashboard.
- No-think named Drama in the general DOCX and Crafts in the general XLSX.
  History led with 57 seats, 24 ahead of Poetry. Its science workbook named
  Slate when Coral led at 9.75 g/mL, 1.25 above Amber. Each lost one point
  for its written comparison. All 16 workbooks passed formula checks.
- An initial pilot used an 8,192-token cap and began retries at 32,768.
  The pilot was stopped and set aside. All 48 published attempts started
  fresh without an explicit token limit. Pilot time, tokens and any charges
  are excluded. No scripts were repaired and no second attempts were scored.

These results describe one run per model and task. Generation time includes
provider latency under concurrent load. A manual cancellation can affect both
the score and timing substantially. The dashboard's rounded percentages and
token abbreviations are computed from the individual records.

## DeepSeek 1214 — 20 December 2026

`DeepSeek_V41_Flash_1214` was run on the 12 document tasks at the provider
default effort. The earlier "DeepSeek 1217 High" entry was the same model
(High reasoning effort, owner-scored 9/10 on the multi-dimensional
visualization test, 15 min, 11.6M tokens); it is published under DeepSeek 1214
now. The runner accepts a `BENCH_MODEL` filter (comma-separated model ids) so
one model can be generated, built and scored without touching the other
columns.

| Model | Points | Score | Build (min) | Seconds/task | Tokens/task | Errors | Cost (USD) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| DeepSeek 1214 | 130/130 | 100.00% | 24.97 | 115.3 | 897,665 | 0 | 0.2971 |

All 12 document runs scored 10/10 and built cleanly (120/120, 9.97 min,
49.9 s/task, 5,804 tokens/task, $0.2971). The visualization run adds 9/10 and
15 min; its 11.6M tokens dominate the average and it has no recorded cost.
Its folder is `tests/multi-dimensional-visualization/DeepSeek_V41_Flash_1214/`.
DeepSeek 1214 has no runs on the cold-load or responsive-layout tests.

## Context Engineering guide (PDF) — 20 December 2026

The `context-engineering-pdf` test publishes the two attached long-form PDF
builds: the 18-page DeepSeek 1214 High guide and the 20-page DeepSeek V4.1 Flash
High guide. DeepSeek 1214 scores 9/10 and DeepSeek V4.1 Flash High scores 9/10. Claude Opus 5.5 (Medium) adds its 24-page build (20 min) and scores 9.5/10.
Folder: `tests/context-engineering-pdf/`.

## Active tests (trimmed) — 20 December 2026

The dashboard now keeps only two tests: **Multi-dimensional visualization** and
**Context Engineering guide (PDF)**. The runtime, responsive-layout and 12
document-generation tests were removed from the benchmark data and tests tree.

## Additional dimensional builds — 20 December 2026

Added Passing Through Dimensions builds for DeepSeek 1214 Max reasoning
(64.5 min, 218,891 tokens, $12.26) and Claude Opus 5.5 Medium reasoning to
the Multi-dimensional visualization test. Owner scores: DeepSeek 1214 Max 10/10 and Claude Opus 5.5 10/10 (tied head-to-head); all other dimensional results were lowered by 1 point.

## PDF additions and Financial Excel test - 20 December 2026

Added two more Context Engineering guide PDF builds: DeepSeek 1214 Max
(18 pages, 27.7 min, 305,293 tokens, $15.67) and DeepSeek V4.1 Flash Low
(19 pages, 31.1 min, 792,402 tokens, $8.41). Both are unscored pending owner
review.

Added a new **Financial Excel model** test with three 3-year monthly B2B SaaS
workbooks: Northwind Cloud (DeepSeek V4.1 Flash High), Northstar Cloud
(DeepSeek 1214 Low) and LumenOps (DeepSeek 1214 High). Added a DeepSeek 1214
Low model entry. All three Excel runs are unscored pending owner review.

## No-think PDF and Opus Excel additions - 20 December 2026

Added a third Context Engineering guide PDF build for DeepSeek V4.1 Flash
No-think (22 pages, 54.5 min, 422,782 tokens) and a Claude Opus 5.5 Medium
workbook (7 sheets) to the Financial Excel model test. Both are unscored
pending owner review.

## Flash Max and 1214 Max Excel additions - 21 December 2026

Added two more Financial Excel model runs: DeepSeek V4.1 Flash Max
(B2B SaaS 3-Year Model, 7 sheets, 42.0 min, 294,897 tokens, $8.30) and
DeepSeek 1214 Max (Cascade Metrics 3-Year Financial Model, 9 sheets,
56.2 min, 414,282 tokens, $30.57). Both are unscored pending owner review.

### Financial Excel owner scores - 21 December 2026

DeepSeek 1214 Low 8.5/10, High 9/10, Max 10/10; DeepSeek V4.1 Flash High
8.5/10, Max 9/10; Claude Opus 5.5 Medium 9.5/10.

### Context Engineering PDF owner scores - 21 December 2026

DeepSeek V4.1 Flash Low 9/10, Flash No-think 7/10, DeepSeek 1214 Max
9/10 (joining existing Opus 5.5 Medium 9.5/10 and DeepSeek 1214 High /
Flash High 9/10).
