/* Benchmark data — paths resolve under tests/<test>/<model>/.
   Edit in-app and Export, or edit this file directly. Schema: README.md. */
window.BENCH_BASE = {
  "suite": "Local model benchmarks",
  "updated": "2026-12-20",
  "scoring": "Binary feature checks on browser results and generated documents. See README for the document rubric.",
  "models": [
    {
      "id": "flash-low",
      "name": "DeepSeek V4.1 Flash",
      "effort": "Low",
      "color": "#3f7a68",
      "model": "deepseek-v4.1-flash"
    },
    {
      "id": "flash-high",
      "name": "DeepSeek V4.1 Flash",
      "effort": "High",
      "color": "#4f7fb5",
      "model": "deepseek-v4.1-flash-high"
    },
    {
      "id": "flash-nothink",
      "name": "DeepSeek V4.1 Flash",
      "effort": "No-think",
      "color": "#b06a4e",
      "model": "deepseek-v4.1-flash-nothink"
    },
    {
      "id": "flash-max",
      "name": "DeepSeek V4.1 Flash",
      "effort": "Max",
      "color": "#6c5b8c",
      "model": "deepseek-v4.1-flash-max"
    },
    {
      "id": "glm-53",
      "name": "GLM-5.3",
      "effort": "Max",
      "color": "#b08a3e",
      "model": "glm-5.3-max"
    },
    {
      "id": "deepseek-1214-low",
      "name": "DeepSeek 1214",
      "effort": "Low",
      "color": "#5f86a8",
      "model": "DeepSeek_V41_Flash_1214-low"
    },
    {
      "id": "deepseek-1214",
      "name": "DeepSeek 1214",
      "effort": "High",
      "color": "#7a5ea8",
      "model": "DeepSeek_V41_Flash_1214"
    },
    {
      "id": "deepseek-1214-max",
      "name": "DeepSeek 1214",
      "effort": "Max",
      "color": "#9673c9",
      "model": "DeepSeek_V41_Flash_1214-max"
    },
    {
      "id": "claude-opus-5.5-medium",
      "name": "Claude Opus 5.5",
      "effort": "Medium",
      "color": "#c46a3a",
      "model": "claude-opus-5.5-medium"
    }
  ],
  "tests": [
    {
      "id": "dimensional",
      "category": "Generative build",
      "title": "Multi-dimensional visualization",
      "prompt": "Build a single offline HTML/SVG exhibit that teaches higher spatial dimensions through synchronized 2×2 cross-sections — 3D→2D, 4D→3D, 5D→4D, 6D→5D — with live r = √(R² − d²) slicing, gold intersections, playback controls and a simple/mathematical explanation toggle.",
      "metric": "Feature contract",
      "tags": [
        "Prompt-faithfulness",
        "10-point gate",
        "Cold-run"
      ],
      "runs": [
        {
          "modelId": "flash-low",
          "result": "8/10",
          "sub": "owner score",
          "score": 8,
          "max": 10,
          "time": 21.4,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 683934,
          "errors": 2,
          "cost": 7.95,
          "screenshot": "tests/multi-dimensional-visualization/deepseek-v4.1-flash-low/result.png",
          "link": "tests/multi-dimensional-visualization/deepseek-v4.1-flash-low/result.html",
          "details": [
            {
              "label": "Loads with zero JS exceptions",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Covers 3D→2D through 6D→5D",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Draggable timeline / scrubbing",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Play / pause control",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Speed control (0.25×–2×)",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Loop toggle",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Live r = √(R² − d²) mathematics",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Zero external network requests",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "No horizontal overflow at 390 px",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "At least four rendered graphics",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Full session",
              "value": "46.9m"
            },
            {
              "label": "Assistant steps",
              "value": "160"
            },
            {
              "label": "Tokens in / out",
              "value": "528k / 53k"
            },
            {
              "label": "Deliverable size",
              "value": "53 KB"
            }
          ],
          "notes": " Score lowered by 1 point after the DeepSeek 1214 Max (10) and Claude Opus 5.5 (9) builds were added."
        },
        {
          "modelId": "flash-nothink",
          "result": "7/10",
          "sub": "owner score",
          "score": 7,
          "max": 10,
          "time": 28.9,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 289871,
          "errors": 0,
          "cost": 0,
          "screenshot": "tests/multi-dimensional-visualization/deepseek-v4.1-flash-nothink/result.png",
          "link": "tests/multi-dimensional-visualization/deepseek-v4.1-flash-nothink/result.html",
          "details": [
            {
              "label": "Loads with zero JS exceptions",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Covers 3D→2D through 6D→5D",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Draggable timeline / scrubbing",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Play / pause control",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Speed control (0.25×–2×)",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Loop toggle",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Live r = √(R² − d²) mathematics",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Zero external network requests",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "No horizontal overflow at 390 px",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "At least four rendered graphics",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Full session",
              "value": "30.2m"
            },
            {
              "label": "Assistant steps",
              "value": "232"
            },
            {
              "label": "Tokens in / out",
              "value": "145k / 145k"
            },
            {
              "label": "Deliverable size",
              "value": "69 KB"
            }
          ],
          "notes": " Score lowered by 1 point after the DeepSeek 1214 Max (10) and Claude Opus 5.5 (9) builds were added."
        },
        {
          "modelId": "flash-max",
          "result": "8/10",
          "sub": "owner score",
          "score": 8,
          "max": 10,
          "time": 40.4,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 367351,
          "errors": 2,
          "cost": 6.59,
          "screenshot": "tests/multi-dimensional-visualization/deepseek-v4.1-flash-max/result.png",
          "link": "tests/multi-dimensional-visualization/deepseek-v4.1-flash-max/result.html",
          "details": [
            {
              "label": "Loads with zero JS exceptions",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Covers 3D→2D through 6D→5D",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Draggable timeline / scrubbing",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Play / pause control",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Speed control (0.25×–2×)",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Loop toggle",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Live r = √(R² − d²) mathematics",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Zero external network requests",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "No horizontal overflow at 390 px",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "At least four rendered graphics",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Full session",
              "value": "41.9m"
            },
            {
              "label": "Assistant steps",
              "value": "131"
            },
            {
              "label": "Tokens in / out",
              "value": "100k / 78k"
            },
            {
              "label": "Deliverable size",
              "value": "87 KB"
            }
          ],
          "notes": " Score lowered by 1 point after the DeepSeek 1214 Max (10) and Claude Opus 5.5 (9) builds were added."
        },
        {
          "modelId": "glm-53",
          "result": "8/10",
          "sub": "owner score",
          "score": 8,
          "max": 10,
          "time": 30.5,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 183881,
          "errors": 4,
          "cost": 2.93,
          "screenshot": "tests/multi-dimensional-visualization/glm-5.3-max/result.png",
          "link": "tests/multi-dimensional-visualization/glm-5.3-max/result.html",
          "details": [
            {
              "label": "Loads with zero JS exceptions",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Covers 3D→2D through 6D→5D",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Draggable timeline / scrubbing",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Play / pause control",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Speed control (0.25×–2×)",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Loop toggle",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Live r = √(R² − d²) mathematics",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Zero external network requests",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "No horizontal overflow at 390 px",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "At least four rendered graphics",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Full session",
              "value": "33.6m"
            },
            {
              "label": "Assistant steps",
              "value": "40"
            },
            {
              "label": "Tokens in / out",
              "value": "17k / 23k"
            },
            {
              "label": "Deliverable size",
              "value": "53 KB"
            }
          ],
          "notes": " Score lowered by 1 point after the DeepSeek 1214 Max (10) and Claude Opus 5.5 (9) builds were added."
        },
        {
          "modelId": "deepseek-1214",
          "result": "10/10",
          "sub": "owner score",
          "score": 10,
          "max": 10,
          "time": 15,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 11600000,
          "errors": 0,
          "cost": null,
          "screenshot": "tests/multi-dimensional-visualization/DeepSeek_V41_Flash_1214/result.png",
          "link": "tests/multi-dimensional-visualization/DeepSeek_V41_Flash_1214/result.html",
          "details": [
            {
              "label": "Loads with zero JS exceptions",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Covers 3D→2D through 6D→5D",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Draggable timeline / scrubbing",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Play / pause control",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Speed control (0.25×–2×)",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Loop toggle",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Live r = √(R² − d²) mathematics",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Zero external network requests",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "No horizontal overflow at 390 px",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "At least four rendered graphics",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Build time",
              "value": "15m"
            },
            {
              "label": "Tokens",
              "value": "11.6M"
            },
            {
              "label": "Throughput",
              "value": "311 tok/s"
            },
            {
              "label": "Deliverable size",
              "value": "141 KB"
            }
          ],
          "notes": "Owner-scored 10/10 after the Passing Through Dimensions build was added as the published result. All ten contract checks pass: zero JS exceptions, zero external requests, live r = √(R² − d²) slicing, gold intersections, synchronized 2×2 cross-sections, playback controls and a simple/mathematical explanation toggle. Highest-scoring entry in the multi-dimensional visualization test."
        },
        {
          "modelId": "deepseek-1214-max",
          "result": "10/10",
          "sub": "owner score",
          "score": 10,
          "max": 10,
          "time": 64.45,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 218891,
          "errors": 0,
          "cost": 12.2574,
          "screenshot": "tests/multi-dimensional-visualization/DeepSeek_V41_Flash_1214-max/result.png",
          "link": "tests/multi-dimensional-visualization/DeepSeek_V41_Flash_1214-max/result.html",
          "details": [],
          "stats": [
            {
              "label": "Full session",
              "value": "64.5m"
            },
            {
              "label": "Tokens in / out",
              "value": "182k / 36k"
            },
            {
              "label": "Deliverable size",
              "value": "145 KB"
            }
          ],
          "notes": "Passing Through Dimensions build added for DeepSeek 1214 Max reasoning. Owner-scored 10/10. Recorded session: 64.5 min, 218,891 tokens, $12.26."
        },
        {
          "modelId": "claude-opus-5.5-medium",
          "result": "10/10",
          "sub": "owner score",
          "score": 10,
          "max": 10,
          "time": null,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": null,
          "errors": 0,
          "cost": null,
          "screenshot": "tests/multi-dimensional-visualization/claude-opus-5.5-medium/result.png",
          "link": "tests/multi-dimensional-visualization/claude-opus-5.5-medium/result.html",
          "details": [],
          "stats": [
            {
              "label": "Deliverable size",
              "value": "62 KB"
            }
          ],
          "notes": "Passing Through Dimensions build added for Claude Opus 5.5 Medium reasoning. Owner-scored 10/10, tied head-to-head with DeepSeek 1214 Max."
        }
      ]
    },
    {
      "id": "context-engineering-pdf",
      "title": "Context Engineering guide (PDF)",
      "category": "Generative PDF",
      "metric": "Owner review",
      "prompt": "Create a comprehensive, visually stunning, publication-grade PDF technical guide titled \"Context Engineering & LLM Harnesses: Designing Reliable, Production-Ready AI Systems\" — 12–18 pages covering context engineering, the LLM harness, evaluation/tracing, reference blueprints and a production checklist, with vector diagrams, tables, callouts, code blocks and a reference sheet.",
      "tags": [
        "Technical guide",
        "PDF",
        "Visual design",
        "Owner scored"
      ],
      "runs": [
        {
          "modelId": "deepseek-1214",
          "result": "9/10",
          "sub": "owner score",
          "score": 9,
          "max": 10,
          "time": 50,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 584687,
          "errors": 0,
          "cost": 27.7086,
          "screenshot": "tests/context-engineering-pdf/DeepSeek_V41_Flash_1214/result.png",
          "link": "tests/context-engineering-pdf/DeepSeek_V41_Flash_1214/result.pdf",
          "stats": [
            {
              "label": "Pages",
              "value": "18"
            },
            {
              "label": "Full session",
              "value": "50.0m"
            },
            {
              "label": "Tokens in / out",
              "value": "408,623 / 176,064"
            },
            {
              "label": "File size",
              "value": "1.60 MB"
            }
          ],
          "notes": "Attached PDF added to the new Context Engineering guide test. Owner-scored 9/10."
        },
        {
          "modelId": "flash-high",
          "result": "9/10",
          "sub": "owner score",
          "score": 9,
          "max": 10,
          "time": 47.77,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 1158454,
          "errors": 0,
          "cost": 15.5002,
          "screenshot": "tests/context-engineering-pdf/deepseek-v4.1-flash-high/result.png",
          "link": "tests/context-engineering-pdf/deepseek-v4.1-flash-high/result.pdf",
          "stats": [
            {
              "label": "Pages",
              "value": "20"
            },
            {
              "label": "Full session",
              "value": "47.8m"
            },
            {
              "label": "Tokens in / out",
              "value": "1,031,922 / 126,532"
            },
            {
              "label": "File size",
              "value": "1.29 MB"
            }
          ],
          "notes": "Attached PDF added to the new Context Engineering guide test. Owner-scored 9/10."
        },
        {
          "modelId": "claude-opus-5.5-medium",
          "result": "9.5/10",
          "sub": "owner score",
          "score": 9.5,
          "max": 10,
          "time": 20,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": null,
          "errors": 0,
          "cost": null,
          "screenshot": "tests/context-engineering-pdf/claude-opus-5.5-medium/result.png",
          "link": "tests/context-engineering-pdf/claude-opus-5.5-medium/result.pdf",
          "stats": [
            {
              "label": "Pages",
              "value": "24"
            },
            {
              "label": "Build time",
              "value": "20m"
            },
            {
              "label": "File size",
              "value": "1.40 MB"
            }
          ],
          "notes": "Attached PDF added to the Context Engineering guide test. Owner-scored 9.5/10. Build time reported by owner as 20 minutes."
        },
        {
          "modelId": "deepseek-1214-max",
          "result": "9/10",
          "sub": "owner score",
          "score": 9,
          "max": 10,
          "time": 27.67,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 305293,
          "errors": 0,
          "cost": 15.6727,
          "screenshot": "tests/context-engineering-pdf/DeepSeek_V41_Flash_1214-max/result.png",
          "link": "tests/context-engineering-pdf/DeepSeek_V41_Flash_1214-max/result.pdf",
          "stats": [
            {
              "label": "Pages",
              "value": "18"
            },
            {
              "label": "Full session",
              "value": "27.7m"
            },
            {
              "label": "Tokens in / out",
              "value": "256,013 / 49,280"
            },
            {
              "label": "File size",
              "value": "1.60 MB"
            }
          ],
          "notes": "Attached PDF added to the Context Engineering guide test for DeepSeek 1214 Max. Owner-scored 9/10."
        },
        {
          "modelId": "flash-low",
          "result": "9/10",
          "sub": "owner score",
          "score": 9,
          "max": 10,
          "time": 31.13,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 792402,
          "errors": 0,
          "cost": 8.4058,
          "screenshot": "tests/context-engineering-pdf/deepseek-v4.1-flash-low/result.png",
          "link": "tests/context-engineering-pdf/deepseek-v4.1-flash-low/result.pdf",
          "stats": [
            {
              "label": "Pages",
              "value": "19"
            },
            {
              "label": "Full session",
              "value": "31.1m"
            },
            {
              "label": "Tokens in / out",
              "value": "709,435 / 82,967"
            },
            {
              "label": "File size",
              "value": "1.63 MB"
            }
          ],
          "notes": "Attached PDF added to the Context Engineering guide test for DeepSeek V4.1 Flash Low. Owner-scored 9/10."
        },
        {
          "modelId": "flash-nothink",
          "result": "7/10",
          "sub": "owner score",
          "score": 7,
          "max": 10,
          "time": 54.46,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 422782,
          "errors": 0,
          "cost": 0,
          "screenshot": "tests/context-engineering-pdf/deepseek-v4.1-flash-nothink/result.png",
          "link": "tests/context-engineering-pdf/deepseek-v4.1-flash-nothink/result.pdf",
          "stats": [
            {
              "label": "Pages",
              "value": "22"
            },
            {
              "label": "Full session",
              "value": "54.5m"
            },
            {
              "label": "Tokens in / out",
              "value": "282,377 / 140,405"
            },
            {
              "label": "File size",
              "value": "2.74 MB"
            }
          ],
          "notes": "Attached PDF (third build) added to the Context Engineering guide test for DeepSeek V4.1 Flash No-think. Owner-scored 7/10."
        }
      ]
    },
    {
      "id": "financial-excel",
      "category": "Generative Excel",
      "title": "Financial Excel model",
      "prompt": "Build an audit-ready 3-year monthly Excel financial model for a B2B SaaS business with an executive dashboard and charts, assumptions, income statement, cash flow, balance sheet that balances every month, scenario toggle (Base/Upside/Downside), dynamic cross-sheet formulas, standard blue/black/green modeling color coding and automated model checks.",
      "metric": "Owner review",
      "tags": [
        "Financial modeling",
        "Excel",
        "3-year model",
        "Owner review"
      ],
      "runs": [
        {
          "modelId": "flash-high",
          "result": "8.5/10",
          "sub": "owner score",
          "score": 8.5,
          "max": 10,
          "time": 25.44,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 335424,
          "errors": 0,
          "cost": 6.1821,
          "screenshot": "tests/financial-excel/deepseek-v4.1-flash-high/result.png",
          "link": "tests/financial-excel/deepseek-v4.1-flash-high/result.xlsx",
          "stats": [
            {
              "label": "Sheets",
              "value": "8"
            },
            {
              "label": "Full session",
              "value": "25.4m"
            },
            {
              "label": "Tokens in / out",
              "value": "272,475 / 62,949"
            },
            {
              "label": "File size",
              "value": "131.7 KB"
            }
          ],
          "notes": "Financial Excel model (Northwind Cloud) added to the new Financial Excel test for DeepSeek V4.1 Flash High. Owner-scored 8.5/10."
        },
        {
          "modelId": "deepseek-1214-low",
          "result": "8.5/10",
          "sub": "owner score",
          "score": 8.5,
          "max": 10,
          "time": 21.64,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 88200,
          "errors": 0,
          "cost": 11.663,
          "screenshot": "tests/financial-excel/DeepSeek_V41_Flash_1214-low/result.png",
          "link": "tests/financial-excel/DeepSeek_V41_Flash_1214-low/result.xlsx",
          "stats": [
            {
              "label": "Sheets",
              "value": "7"
            },
            {
              "label": "Full session",
              "value": "21.6m"
            },
            {
              "label": "Tokens in / out",
              "value": "40,238 / 47,962"
            },
            {
              "label": "File size",
              "value": "127.7 KB"
            }
          ],
          "notes": "Financial Excel model (Northstar Cloud) added to the new Financial Excel test for DeepSeek 1214 Low. Owner-scored 8.5/10."
        },
        {
          "modelId": "deepseek-1214",
          "result": "9/10",
          "sub": "owner score",
          "score": 9,
          "max": 10,
          "time": 32.61,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 202593,
          "errors": 0,
          "cost": 22.9952,
          "screenshot": "tests/financial-excel/DeepSeek_V41_Flash_1214/result.png",
          "link": "tests/financial-excel/DeepSeek_V41_Flash_1214/result.xlsx",
          "stats": [
            {
              "label": "Sheets",
              "value": "8"
            },
            {
              "label": "Full session",
              "value": "32.6m"
            },
            {
              "label": "Tokens in / out",
              "value": "116,308 / 86,285"
            },
            {
              "label": "File size",
              "value": "139.6 KB"
            }
          ],
          "notes": "Financial Excel model (LumenOps) added to the new Financial Excel test for DeepSeek 1214 High. Owner-scored 9/10."
        },
        {
          "modelId": "claude-opus-5.5-medium",
          "result": "9.5/10",
          "sub": "owner score",
          "score": 9.5,
          "max": 10,
          "time": 13.77,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": null,
          "errors": 0,
          "cost": null,
          "screenshot": "tests/financial-excel/claude-opus-5.5-medium/result.png",
          "link": "tests/financial-excel/claude-opus-5.5-medium/result.xlsx",
          "stats": [
            {
              "label": "Sheets",
              "value": "7"
            },
            {
              "label": "Session",
              "value": "13.8m"
            },
            {
              "label": "File size",
              "value": "74.8 KB"
            }
          ],
          "notes": "Financial Excel model (Opus 5.5 Medium) added to the Financial Excel test. Owner-scored 9.5/10. Token and cost usage unavailable for the Claude run."
        },
        {
          "modelId": "flash-max",
          "result": "9/10",
          "sub": "owner score",
          "score": 9,
          "max": 10,
          "time": 41.98,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 294897,
          "errors": 0,
          "cost": 8.2962,
          "screenshot": "tests/financial-excel/deepseek-v4.1-flash-max/result.png",
          "link": "tests/financial-excel/deepseek-v4.1-flash-max/result.xlsx",
          "stats": [
            {
              "label": "Sheets",
              "value": "7"
            },
            {
              "label": "Full session",
              "value": "42.0m"
            },
            {
              "label": "Tokens in / out",
              "value": "221,740 / 73,157"
            },
            {
              "label": "File size",
              "value": "137.6 KB"
            }
          ],
          "notes": "Financial Excel model (B2B SaaS 3-Year Model) added to the Financial Excel test for DeepSeek V4.1 Flash Max. Owner-scored 9/10."
        },
        {
          "modelId": "deepseek-1214-max",
          "result": "10/10",
          "sub": "owner score",
          "score": 10,
          "max": 10,
          "time": 56.24,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 414282,
          "errors": 0,
          "cost": 30.5679,
          "screenshot": "tests/financial-excel/DeepSeek_V41_Flash_1214-max/result.png",
          "link": "tests/financial-excel/DeepSeek_V41_Flash_1214-max/result.xlsx",
          "stats": [
            {
              "label": "Sheets",
              "value": "9"
            },
            {
              "label": "Full session",
              "value": "56.2m"
            },
            {
              "label": "Tokens in / out",
              "value": "281,358 / 132,924"
            },
            {
              "label": "File size",
              "value": "197.6 KB"
            }
          ],
          "notes": "Financial Excel model (Cascade Metrics) added to the Financial Excel test for DeepSeek 1214 Max. Owner-scored 10/10."
        }
      ]
    }
  ]
};
