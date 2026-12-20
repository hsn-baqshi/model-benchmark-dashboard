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
      "id": "deepseek-1214",
      "name": "DeepSeek 1214",
      "effort": "",
      "color": "#7a5ea8",
      "model": "DeepSeek_V41_Flash_1214"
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
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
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
          "notes": ""
        },
        {
          "modelId": "flash-nothink",
          "result": "9/10",
          "sub": "checks passed",
          "score": 9,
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
          "notes": ""
        },
        {
          "modelId": "flash-max",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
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
          "notes": ""
        },
        {
          "modelId": "glm-53",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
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
          "notes": ""
        },
        {
          "modelId": "deepseek-1214",
          "result": "9/10",
          "sub": "owner score",
          "score": 9,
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
              "value": "108 KB"
            }
          ],
          "notes": "Owner-scored 9/10. All ten contract checks were re-run in Chrome at 1440x1000 and 390x844 and pass: zero JS exceptions, zero external requests, 12 SVG scenes (8 with full shape content), live r/R readouts, working play/pause, scrubbing, 0.25x-2x speeds, loop and first/maximum/final jumps. One point was withheld on qualitative review: the 4D and 5D cross-sections are sampled with five slices and a 3x3 (W x V) grid, sparser than the seven-slice / 5x5 treatment of the strongest builds. Recorded generation: 15 min, 11.6M tokens at 311 tok/s."
        }
      ]
    },
    {
      "id": "runtime",
      "category": "Performance",
      "title": "Cold load, frame rate & runtime stability",
      "prompt": "Re-open each deliverable from disk with an empty cache. Measure navigation-to-load, sustained animation frame rate over 1.5 s, DOM weight, and confirm the exhibit requests nothing from the network.",
      "metric": "Runtime",
      "tags": [
        "Cold load",
        "60 fps",
        "Offline"
      ],
      "runs": [
        {
          "modelId": "flash-low",
          "result": "29 ms",
          "sub": "load · 60 fps",
          "score": 1,
          "max": 1,
          "time": 29,
          "timeUnit": "ms",
          "timeLabel": "load",
          "tokens": 0,
          "errors": 0,
          "cost": 0,
          "screenshot": "tests/cold-load-runtime/deepseek-v4.1-flash-low/result.png",
          "link": "tests/cold-load-runtime/deepseek-v4.1-flash-low/result.html",
          "details": [
            {
              "label": "Loads with zero JS exceptions",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Zero external network requests",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Sustained ≥ 50 fps",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "DOM under 2,000 nodes",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "At least four SVG/canvas graphics",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Renders at desktop width",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Load",
              "value": "29 ms"
            },
            {
              "label": "Frame rate",
              "value": "60 fps"
            },
            {
              "label": "DOM nodes",
              "value": "1068"
            },
            {
              "label": "Network requests",
              "value": "0"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "flash-nothink",
          "result": "26 ms",
          "sub": "load · 60 fps",
          "score": 1,
          "max": 1,
          "time": 26,
          "timeUnit": "ms",
          "timeLabel": "load",
          "tokens": 0,
          "errors": 0,
          "cost": 0,
          "screenshot": "tests/cold-load-runtime/deepseek-v4.1-flash-nothink/result.png",
          "link": "tests/cold-load-runtime/deepseek-v4.1-flash-nothink/result.html",
          "details": [
            {
              "label": "Loads with zero JS exceptions",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Zero external network requests",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Sustained ≥ 50 fps",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "DOM under 2,000 nodes",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "At least four SVG/canvas graphics",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Renders at desktop width",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Load",
              "value": "26 ms"
            },
            {
              "label": "Frame rate",
              "value": "60 fps"
            },
            {
              "label": "DOM nodes",
              "value": "1022"
            },
            {
              "label": "Network requests",
              "value": "0"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "flash-max",
          "result": "26 ms",
          "sub": "load · 60 fps",
          "score": 1,
          "max": 1,
          "time": 26,
          "timeUnit": "ms",
          "timeLabel": "load",
          "tokens": 0,
          "errors": 0,
          "cost": 0,
          "screenshot": "tests/cold-load-runtime/deepseek-v4.1-flash-max/result.png",
          "link": "tests/cold-load-runtime/deepseek-v4.1-flash-max/result.html",
          "details": [
            {
              "label": "Loads with zero JS exceptions",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Zero external network requests",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Sustained ≥ 50 fps",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "DOM under 2,000 nodes",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "At least four SVG/canvas graphics",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Renders at desktop width",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Load",
              "value": "26 ms"
            },
            {
              "label": "Frame rate",
              "value": "60 fps"
            },
            {
              "label": "DOM nodes",
              "value": "903"
            },
            {
              "label": "Network requests",
              "value": "0"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "glm-53",
          "result": "18 ms",
          "sub": "load · 59 fps",
          "score": 1,
          "max": 1,
          "time": 18,
          "timeUnit": "ms",
          "timeLabel": "load",
          "tokens": 0,
          "errors": 0,
          "cost": 0,
          "screenshot": "tests/cold-load-runtime/glm-5.3-max/result.png",
          "link": "tests/cold-load-runtime/glm-5.3-max/result.html",
          "details": [
            {
              "label": "Loads with zero JS exceptions",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Zero external network requests",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Sustained ≥ 50 fps",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "DOM under 2,000 nodes",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "At least four SVG/canvas graphics",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Renders at desktop width",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Load",
              "value": "18 ms"
            },
            {
              "label": "Frame rate",
              "value": "59 fps"
            },
            {
              "label": "DOM nodes",
              "value": "450"
            },
            {
              "label": "Network requests",
              "value": "0"
            }
          ],
          "notes": ""
        }
      ]
    },
    {
      "id": "responsive",
      "category": "Layout",
      "title": "Responsive layout at 390 px",
      "prompt": "Emulate a 390×844 mobile viewport, switch to mathematical mode, and verify the page reflows without horizontal overflow while the 2×2 grid, controls and typography remain usable.",
      "metric": "Layout",
      "tags": [
        "Mobile",
        "390 px",
        "No overflow"
      ],
      "runs": [
        {
          "modelId": "flash-low",
          "result": "PASS",
          "sub": "390 / 390 px",
          "score": 1,
          "max": 1,
          "time": 0.7,
          "timeUnit": "s",
          "timeLabel": "ttft",
          "tokens": 0,
          "errors": 0,
          "cost": 0,
          "screenshot": "tests/responsive-layout/deepseek-v4.1-flash-low/result.png",
          "link": "tests/responsive-layout/deepseek-v4.1-flash-low/result.html",
          "details": [
            {
              "label": "No horizontal overflow",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct viewport (390 px)",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Mathematical mode usable",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Grid reflows to one column",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Scroll width",
              "value": "390 px"
            },
            {
              "label": "Viewport",
              "value": "390 px"
            },
            {
              "label": "Time to first token",
              "value": "0.7 s"
            },
            {
              "label": "Overflow errors",
              "value": "0"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "flash-nothink",
          "result": "PASS",
          "sub": "390 / 390 px",
          "score": 1,
          "max": 1,
          "time": 0.3,
          "timeUnit": "s",
          "timeLabel": "ttft",
          "tokens": 0,
          "errors": 0,
          "cost": 0,
          "screenshot": "tests/responsive-layout/deepseek-v4.1-flash-nothink/result.png",
          "link": "tests/responsive-layout/deepseek-v4.1-flash-nothink/result.html",
          "details": [
            {
              "label": "No horizontal overflow",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct viewport (390 px)",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Mathematical mode usable",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Grid reflows to one column",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Scroll width",
              "value": "390 px"
            },
            {
              "label": "Viewport",
              "value": "390 px"
            },
            {
              "label": "Time to first token",
              "value": "0.3 s"
            },
            {
              "label": "Overflow errors",
              "value": "0"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "flash-max",
          "result": "PASS",
          "sub": "390 / 390 px",
          "score": 1,
          "max": 1,
          "time": 0.6,
          "timeUnit": "s",
          "timeLabel": "ttft",
          "tokens": 0,
          "errors": 0,
          "cost": 0,
          "screenshot": "tests/responsive-layout/deepseek-v4.1-flash-max/result.png",
          "link": "tests/responsive-layout/deepseek-v4.1-flash-max/result.html",
          "details": [
            {
              "label": "No horizontal overflow",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct viewport (390 px)",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Mathematical mode usable",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Grid reflows to one column",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Scroll width",
              "value": "390 px"
            },
            {
              "label": "Viewport",
              "value": "390 px"
            },
            {
              "label": "Time to first token",
              "value": "0.6 s"
            },
            {
              "label": "Overflow errors",
              "value": "0"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "glm-53",
          "result": "PASS",
          "sub": "390 / 390 px",
          "score": 1,
          "max": 1,
          "time": 1.7,
          "timeUnit": "s",
          "timeLabel": "ttft",
          "tokens": 0,
          "errors": 0,
          "cost": 0,
          "screenshot": "tests/responsive-layout/glm-5.3-max/result.png",
          "link": "tests/responsive-layout/glm-5.3-max/result.html",
          "details": [
            {
              "label": "No horizontal overflow",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct viewport (390 px)",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Mathematical mode usable",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Grid reflows to one column",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Scroll width",
              "value": "390 px"
            },
            {
              "label": "Viewport",
              "value": "390 px"
            },
            {
              "label": "Time to first token",
              "value": "1.7 s"
            },
            {
              "label": "Overflow errors",
              "value": "0"
            }
          ],
          "notes": ""
        }
      ]
    },
    {
      "id": "finance-pdf",
      "title": "Branch profit (PDF)",
      "category": "Document generation",
      "metric": "Feature contract",
      "tags": [
        "Finance",
        "PDF",
        "10-point gate"
      ],
      "prompt": "Return only one compact executable Python 3.13 script creating result.pdf in the current directory. No network, external files or installation. Use a polished, readable layout.\nCreate a finance brief titled \"Branch profit\" using only this fictional dataset.\nColumns: Branch Revenue Expenses Profit. Compute the last column as Revenue minus Expenses. Show its unit (USD).\nNorth 8750 6390\nEast 7200 7470\nSouth 9150 6210\nWest 6840 5080\nKeep record order. Add a sixth table row labeled Total showing the total of the last column. Keep exact numeric values (up to four decimals as needed). In a concise finding identify the item with the highest result and its value, then give a specific comparison with the runner-up including the numeric gap. Explain one limitation of interpreting these data.\nUse reportlab. One A4 portrait page with selectable text, a colored table header and a horizontal bar chart with one filled rectangular bar per item. Keep text inside page margins.",
      "runs": [
        {
          "modelId": "flash-low",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.98795,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 6827,
          "errors": 0,
          "cost": 0.01229913,
          "screenshot": "tests/finance-pdf/deepseek-v4.1-flash-low/result.png",
          "link": "tests/finance-pdf/deepseek-v4.1-flash-low/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "238 / 6589"
            },
            {
              "label": "Deliverable bytes",
              "value": "2960"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "flash-nothink",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.33163,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 2276,
          "errors": 0,
          "cost": null,
          "screenshot": "tests/finance-pdf/deepseek-v4.1-flash-nothink/result.png",
          "link": "tests/finance-pdf/deepseek-v4.1-flash-nothink/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "212 / 2064"
            },
            {
              "label": "Deliverable bytes",
              "value": "3508"
            }
          ],
          "notes": "Provider did not report cost."
        },
        {
          "modelId": "flash-max",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 2.83323,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 19828,
          "errors": 0,
          "cost": 0.036350980000000005,
          "screenshot": "tests/finance-pdf/deepseek-v4.1-flash-max/result.png",
          "link": "tests/finance-pdf/deepseek-v4.1-flash-max/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "238 / 19590"
            },
            {
              "label": "Deliverable bytes",
              "value": "3354"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "glm-53",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 3.46823,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 12053,
          "errors": 0,
          "cost": 0.052355200000000005,
          "screenshot": "tests/finance-pdf/glm-5.3-max/result.png",
          "link": "tests/finance-pdf/glm-5.3-max/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "226 / 11827"
            },
            {
              "label": "Deliverable bytes",
              "value": "2930"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "deepseek-1214",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 1.2423,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 8790,
          "errors": 0,
          "cost": 0.037962,
          "screenshot": "tests/finance-pdf/DeepSeek_V41_Flash_1214/result.png",
          "link": "tests/finance-pdf/DeepSeek_V41_Flash_1214/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "238 / 8552"
            },
            {
              "label": "Deliverable bytes",
              "value": "2875"
            }
          ],
          "notes": ""
        }
      ]
    },
    {
      "id": "general-pdf",
      "title": "Library events (PDF)",
      "category": "Document generation",
      "metric": "Feature contract",
      "tags": [
        "General",
        "PDF",
        "10-point gate"
      ],
      "prompt": "Return only one compact executable Python 3.13 script creating result.pdf in the current directory. No network, external files or installation. Use a polished, readable layout.\nCreate a general brief titled \"Library events\" using only this fictional dataset.\nColumns: Event Capacity Booked Available. Compute the last column as Capacity minus Booked. Show its unit (seats).\nPoetry 125 92\nCrafts 80 65\nHistory 140 83\nDrama 110 98\nKeep record order. Add a sixth table row labeled Total showing the total of the last column. Keep exact numeric values (up to four decimals as needed). In a concise finding identify the item with the highest result and its value, then give a specific comparison with the runner-up including the numeric gap. Explain one limitation of interpreting these data.\nUse reportlab. One A4 portrait page with selectable text, a colored table header and a horizontal bar chart with one filled rectangular bar per item. Keep text inside page margins.",
      "runs": [
        {
          "modelId": "flash-low",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 1.07708,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 7876,
          "errors": 0,
          "cost": 0.014242560000000001,
          "screenshot": "tests/general-pdf/deepseek-v4.1-flash-low/result.png",
          "link": "tests/general-pdf/deepseek-v4.1-flash-low/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "236 / 7640"
            },
            {
              "label": "Deliverable bytes",
              "value": "2962"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "flash-nothink",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.2447,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 1556,
          "errors": 0,
          "cost": null,
          "screenshot": "tests/general-pdf/deepseek-v4.1-flash-nothink/result.png",
          "link": "tests/general-pdf/deepseek-v4.1-flash-nothink/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "210 / 1346"
            },
            {
              "label": "Deliverable bytes",
              "value": "2936"
            }
          ],
          "notes": "Provider did not report cost."
        },
        {
          "modelId": "flash-max",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 3.0388,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 22491,
          "errors": 0,
          "cost": 0.04128031,
          "screenshot": "tests/general-pdf/deepseek-v4.1-flash-max/result.png",
          "link": "tests/general-pdf/deepseek-v4.1-flash-max/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "236 / 22255"
            },
            {
              "label": "Deliverable bytes",
              "value": "3374"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "glm-53",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 5.27467,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 19047,
          "errors": 0,
          "cost": 0.08315580000000002,
          "screenshot": "tests/general-pdf/glm-5.3-max/result.png",
          "link": "tests/general-pdf/glm-5.3-max/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "217 / 18830"
            },
            {
              "label": "Deliverable bytes",
              "value": "3086"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "deepseek-1214",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.97177,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 6682,
          "errors": 0,
          "cost": 0.028692800000000004,
          "screenshot": "tests/general-pdf/DeepSeek_V41_Flash_1214/result.png",
          "link": "tests/general-pdf/DeepSeek_V41_Flash_1214/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "236 / 6446"
            },
            {
              "label": "Deliverable bytes",
              "value": "2921"
            }
          ],
          "notes": ""
        }
      ]
    },
    {
      "id": "science-pdf",
      "title": "Sample density (PDF)",
      "category": "Document generation",
      "metric": "Feature contract",
      "tags": [
        "Science",
        "PDF",
        "10-point gate"
      ],
      "prompt": "Return only one compact executable Python 3.13 script creating result.pdf in the current directory. No network, external files or installation. Use a polished, readable layout.\nCreate a science brief titled \"Sample density\" using only this fictional dataset.\nColumns: Sample Mass Volume Density. Compute the last column as Mass (g) divided by Volume (mL). Show its unit (g/mL).\nAmber 153 18\nSlate 315 42\nCoral 234 24\nPearl 182 28\nKeep record order. Add a sixth table row labeled Mean showing the mean of the last column. Keep exact numeric values (up to four decimals as needed). In a concise finding identify the item with the highest result and its value, then give a specific comparison with the runner-up including the numeric gap. Explain one limitation of interpreting these data.\nUse reportlab. One A4 portrait page with selectable text, a colored table header and a horizontal bar chart with one filled rectangular bar per item. Keep text inside page margins.",
      "runs": [
        {
          "modelId": "flash-low",
          "result": "0/10",
          "sub": "generation failed",
          "score": 0,
          "max": 10,
          "time": 0.54798,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 3738,
          "errors": 1,
          "cost": 0.00658031,
          "screenshot": "",
          "link": "tests/science-pdf/deepseek-v4.1-flash-low/build.json",
          "details": [
            {
              "label": "Opens and renders",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Title and unit",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Column labels",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Ordered source data",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Four correct results",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Interpretation caveat",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Colored header and four bars",
              "pass": false,
              "value": "FAIL"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "241 / 3497"
            },
            {
              "label": "Deliverable bytes",
              "value": "0"
            }
          ],
          "notes": "Traceback (most recent call last):\n  File \"<stdin>\", line 2, in <module>\nImportError: cannot import name 'Drawing' from 'reportlab.platypus' (/usr/local/lib/python3.13/site-packages/reportlab/platypus/__init__.py)"
        },
        {
          "modelId": "flash-nothink",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.31038,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 2120,
          "errors": 0,
          "cost": null,
          "screenshot": "tests/science-pdf/deepseek-v4.1-flash-nothink/result.png",
          "link": "tests/science-pdf/deepseek-v4.1-flash-nothink/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "215 / 1905"
            },
            {
              "label": "Deliverable bytes",
              "value": "2943"
            }
          ],
          "notes": "Provider did not report cost."
        },
        {
          "modelId": "flash-max",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 2.57137,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 18080,
          "errors": 0,
          "cost": 0.03311301,
          "screenshot": "tests/science-pdf/deepseek-v4.1-flash-max/result.png",
          "link": "tests/science-pdf/deepseek-v4.1-flash-max/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "241 / 17839"
            },
            {
              "label": "Deliverable bytes",
              "value": "3159"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "glm-53",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 4.76893,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 17248,
          "errors": 0,
          "cost": 0.0752222,
          "screenshot": "tests/science-pdf/glm-5.3-max/result.png",
          "link": "tests/science-pdf/glm-5.3-max/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "223 / 17025"
            },
            {
              "label": "Deliverable bytes",
              "value": "3540"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "deepseek-1214",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 1.59618,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 11850,
          "errors": 0,
          "cost": 0.051417000000000004,
          "screenshot": "tests/science-pdf/DeepSeek_V41_Flash_1214/result.png",
          "link": "tests/science-pdf/DeepSeek_V41_Flash_1214/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "241 / 11609"
            },
            {
              "label": "Deliverable bytes",
              "value": "3436"
            }
          ],
          "notes": ""
        }
      ]
    },
    {
      "id": "engineering-pdf",
      "title": "Pump throughput (PDF)",
      "category": "Document generation",
      "metric": "Feature contract",
      "tags": [
        "Engineering",
        "PDF",
        "10-point gate"
      ],
      "prompt": "Return only one compact executable Python 3.13 script creating result.pdf in the current directory. No network, external files or installation. Use a polished, readable layout.\nCreate a engineering brief titled \"Pump throughput\" using only this fictional dataset.\nColumns: Pump Rate Duration Output. Compute the last column as Rate (liters/min) times Duration (min). Show its unit (liters).\nAlpha 27 36\nBeta 34 28\nGamma 23 49\nDelta 31 35\nKeep record order. Add a sixth table row labeled Total showing the total of the last column. Keep exact numeric values (up to four decimals as needed). In a concise finding identify the item with the highest result and its value, then give a specific comparison with the runner-up including the numeric gap. Explain one limitation of interpreting these data.\nUse reportlab. One A4 portrait page with selectable text, a colored table header and a horizontal bar chart with one filled rectangular bar per item. Keep text inside page margins.",
      "runs": [
        {
          "modelId": "flash-low",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.60807,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 4598,
          "errors": 0,
          "cost": 0.00817409,
          "screenshot": "tests/engineering-pdf/deepseek-v4.1-flash-low/result.png",
          "link": "tests/engineering-pdf/deepseek-v4.1-flash-low/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "239 / 4359"
            },
            {
              "label": "Deliverable bytes",
              "value": "2661"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "flash-nothink",
          "result": "0/10",
          "sub": "generation failed",
          "score": 0,
          "max": 10,
          "time": 0.22418,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 1650,
          "errors": 1,
          "cost": null,
          "screenshot": "",
          "link": "tests/engineering-pdf/deepseek-v4.1-flash-nothink/build.json",
          "details": [
            {
              "label": "Opens and renders",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Title and unit",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Column labels",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Ordered source data",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Four correct results",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Interpretation caveat",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Colored header and four bars",
              "pass": false,
              "value": "FAIL"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "213 / 1437"
            },
            {
              "label": "Deliverable bytes",
              "value": "0"
            }
          ],
          "notes": "Traceback (most recent call last):\n  File \"<stdin>\", line 4, in <module>\nImportError: cannot import name 'Drawing' from 'reportlab.platypus' (/usr/local/lib/python3.13/site-packages/reportlab/platypus/__init__.py)\n Provider did not report cost."
        },
        {
          "modelId": "flash-max",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 3.15842,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 23124,
          "errors": 0,
          "cost": 0.04244719000000001,
          "screenshot": "tests/engineering-pdf/deepseek-v4.1-flash-max/result.png",
          "link": "tests/engineering-pdf/deepseek-v4.1-flash-max/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "239 / 22885"
            },
            {
              "label": "Deliverable bytes",
              "value": "3043"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "glm-53",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 3.84882,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 14091,
          "errors": 0,
          "cost": 0.0613404,
          "screenshot": "tests/engineering-pdf/glm-5.3-max/result.png",
          "link": "tests/engineering-pdf/glm-5.3-max/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "220 / 13871"
            },
            {
              "label": "Deliverable bytes",
              "value": "3174"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "deepseek-1214",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 1.0902,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 7595,
          "errors": 0,
          "cost": 0.032701,
          "screenshot": "tests/engineering-pdf/DeepSeek_V41_Flash_1214/result.png",
          "link": "tests/engineering-pdf/DeepSeek_V41_Flash_1214/result.pdf",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "One A4 page with text in bounds",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Colored header and four bars",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "239 / 7356"
            },
            {
              "label": "Deliverable bytes",
              "value": "3146"
            }
          ],
          "notes": ""
        }
      ]
    },
    {
      "id": "finance-docx",
      "title": "Branch profit (DOCX)",
      "category": "Document generation",
      "metric": "Feature contract",
      "tags": [
        "Finance",
        "DOCX",
        "10-point gate"
      ],
      "prompt": "Return only one compact executable Python 3.13 script creating result.docx in the current directory. No network, external files or installation. Use a polished, readable layout.\nCreate a finance brief titled \"Branch profit\" using only this fictional dataset.\nColumns: Branch Revenue Expenses Profit. Compute the last column as Revenue minus Expenses. Show its unit (USD).\nNorth 8750 6390\nEast 7200 7470\nSouth 9150 6210\nWest 6840 5080\nKeep record order. Add a sixth table row labeled Total showing the total of the last column. Keep exact numeric values (up to four decimals as needed). In a concise finding identify the item with the highest result and its value, then give a specific comparison with the runner-up including the numeric gap. Explain one limitation of interpreting these data.\nUse python-docx. Use a native Title paragraph, Heading 1 section headings, one editable Word table with bold header cells and a nonempty page footer.",
      "runs": [
        {
          "modelId": "flash-low",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.40008,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 3253,
          "errors": 0,
          "cost": 0.00569279,
          "screenshot": "tests/finance-docx/deepseek-v4.1-flash-low/result.png",
          "link": "tests/finance-docx/deepseek-v4.1-flash-low/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "234 / 3019"
            },
            {
              "label": "Deliverable bytes",
              "value": "37796"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "flash-nothink",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.12193,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 922,
          "errors": 0,
          "cost": null,
          "screenshot": "tests/finance-docx/deepseek-v4.1-flash-nothink/result.png",
          "link": "tests/finance-docx/deepseek-v4.1-flash-nothink/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "208 / 714"
            },
            {
              "label": "Deliverable bytes",
              "value": "37839"
            }
          ],
          "notes": "Provider did not report cost."
        },
        {
          "modelId": "flash-max",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 1.2336,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 9288,
          "errors": 0,
          "cost": 0.01685754,
          "screenshot": "tests/finance-docx/deepseek-v4.1-flash-max/result.png",
          "link": "tests/finance-docx/deepseek-v4.1-flash-max/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "234 / 9054"
            },
            {
              "label": "Deliverable bytes",
              "value": "37978"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "glm-53",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 3.79357,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 14199,
          "errors": 0,
          "cost": 0.0618066,
          "screenshot": "tests/finance-docx/glm-5.3-max/result.png",
          "link": "tests/finance-docx/glm-5.3-max/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "223 / 13976"
            },
            {
              "label": "Deliverable bytes",
              "value": "38082"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "deepseek-1214",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.70577,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 4778,
          "errors": 0,
          "cost": 0.0203212,
          "screenshot": "tests/finance-docx/DeepSeek_V41_Flash_1214/result.png",
          "link": "tests/finance-docx/DeepSeek_V41_Flash_1214/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "234 / 4544"
            },
            {
              "label": "Deliverable bytes",
              "value": "37795"
            }
          ],
          "notes": ""
        }
      ]
    },
    {
      "id": "general-docx",
      "title": "Library events (DOCX)",
      "category": "Document generation",
      "metric": "Feature contract",
      "tags": [
        "General",
        "DOCX",
        "10-point gate"
      ],
      "prompt": "Return only one compact executable Python 3.13 script creating result.docx in the current directory. No network, external files or installation. Use a polished, readable layout.\nCreate a general brief titled \"Library events\" using only this fictional dataset.\nColumns: Event Capacity Booked Available. Compute the last column as Capacity minus Booked. Show its unit (seats).\nPoetry 125 92\nCrafts 80 65\nHistory 140 83\nDrama 110 98\nKeep record order. Add a sixth table row labeled Total showing the total of the last column. Keep exact numeric values (up to four decimals as needed). In a concise finding identify the item with the highest result and its value, then give a specific comparison with the runner-up including the numeric gap. Explain one limitation of interpreting these data.\nUse python-docx. Use a native Title paragraph, Heading 1 section headings, one editable Word table with bold header cells and a nonempty page footer.",
      "runs": [
        {
          "modelId": "flash-low",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.18337,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 1503,
          "errors": 0,
          "cost": 0.00245807,
          "screenshot": "tests/general-docx/deepseek-v4.1-flash-low/result.png",
          "link": "tests/general-docx/deepseek-v4.1-flash-low/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "232 / 1271"
            },
            {
              "label": "Deliverable bytes",
              "value": "37749"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "flash-nothink",
          "result": "9/10",
          "sub": "checks passed",
          "score": 9,
          "max": 10,
          "time": 0.1269,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 1039,
          "errors": 0,
          "cost": null,
          "screenshot": "tests/general-docx/deepseek-v4.1-flash-nothink/result.png",
          "link": "tests/general-docx/deepseek-v4.1-flash-nothink/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "206 / 833"
            },
            {
              "label": "Deliverable bytes",
              "value": "37913"
            }
          ],
          "notes": "Provider did not report cost."
        },
        {
          "modelId": "flash-max",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 1.81973,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 14326,
          "errors": 0,
          "cost": 0.026180620000000005,
          "screenshot": "tests/general-docx/deepseek-v4.1-flash-max/result.png",
          "link": "tests/general-docx/deepseek-v4.1-flash-max/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "232 / 14094"
            },
            {
              "label": "Deliverable bytes",
              "value": "38082"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "glm-53",
          "result": "0/10",
          "sub": "generation failed",
          "score": 0,
          "max": 10,
          "time": 18.82257,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": null,
          "errors": 1,
          "cost": null,
          "screenshot": "",
          "link": "tests/general-docx/glm-5.3-max/build.json",
          "details": [
            {
              "label": "Opens and renders",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Title and unit",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Column labels",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Ordered source data",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Four correct results",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Interpretation caveat",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": false,
              "value": "FAIL"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "Unavailable"
            },
            {
              "label": "Deliverable bytes",
              "value": "0"
            }
          ],
          "notes": "Stopped at user request while waiting for the API. No response, script or file. Elapsed time measured from connection start. Token usage and cost unavailable."
        },
        {
          "modelId": "deepseek-1214",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 1.0689,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 7098,
          "errors": 0,
          "cost": 0.030535200000000002,
          "screenshot": "tests/general-docx/DeepSeek_V41_Flash_1214/result.png",
          "link": "tests/general-docx/DeepSeek_V41_Flash_1214/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "232 / 6866"
            },
            {
              "label": "Deliverable bytes",
              "value": "37968"
            }
          ],
          "notes": ""
        }
      ]
    },
    {
      "id": "science-docx",
      "title": "Sample density (DOCX)",
      "category": "Document generation",
      "metric": "Feature contract",
      "tags": [
        "Science",
        "DOCX",
        "10-point gate"
      ],
      "prompt": "Return only one compact executable Python 3.13 script creating result.docx in the current directory. No network, external files or installation. Use a polished, readable layout.\nCreate a science brief titled \"Sample density\" using only this fictional dataset.\nColumns: Sample Mass Volume Density. Compute the last column as Mass (g) divided by Volume (mL). Show its unit (g/mL).\nAmber 153 18\nSlate 315 42\nCoral 234 24\nPearl 182 28\nKeep record order. Add a sixth table row labeled Mean showing the mean of the last column. Keep exact numeric values (up to four decimals as needed). In a concise finding identify the item with the highest result and its value, then give a specific comparison with the runner-up including the numeric gap. Explain one limitation of interpreting these data.\nUse python-docx. Use a native Title paragraph, Heading 1 section headings, one editable Word table with bold header cells and a nonempty page footer.",
      "runs": [
        {
          "modelId": "flash-low",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.38125,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 2942,
          "errors": 0,
          "cost": 0.00511327,
          "screenshot": "tests/science-docx/deepseek-v4.1-flash-low/result.png",
          "link": "tests/science-docx/deepseek-v4.1-flash-low/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "237 / 2705"
            },
            {
              "label": "Deliverable bytes",
              "value": "37762"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "flash-nothink",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.1472,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 1157,
          "errors": 0,
          "cost": null,
          "screenshot": "tests/science-docx/deepseek-v4.1-flash-nothink/result.png",
          "link": "tests/science-docx/deepseek-v4.1-flash-nothink/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "211 / 946"
            },
            {
              "label": "Deliverable bytes",
              "value": "37961"
            }
          ],
          "notes": "Provider did not report cost."
        },
        {
          "modelId": "flash-max",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 1.01785,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 8107,
          "errors": 0,
          "cost": 0.014668519999999999,
          "screenshot": "tests/science-docx/deepseek-v4.1-flash-max/result.png",
          "link": "tests/science-docx/deepseek-v4.1-flash-max/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "237 / 7870"
            },
            {
              "label": "Deliverable bytes",
              "value": "38030"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "glm-53",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 5.96967,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 23830,
          "errors": 0,
          "cost": 0.104192,
          "screenshot": "tests/science-docx/glm-5.3-max/result.png",
          "link": "tests/science-docx/glm-5.3-max/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "220 / 23610"
            },
            {
              "label": "Deliverable bytes",
              "value": "38332"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "deepseek-1214",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.40163,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 2525,
          "errors": 0,
          "cost": 0.010399,
          "screenshot": "tests/science-docx/DeepSeek_V41_Flash_1214/result.png",
          "link": "tests/science-docx/DeepSeek_V41_Flash_1214/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "237 / 2288"
            },
            {
              "label": "Deliverable bytes",
              "value": "37823"
            }
          ],
          "notes": ""
        }
      ]
    },
    {
      "id": "engineering-docx",
      "title": "Pump throughput (DOCX)",
      "category": "Document generation",
      "metric": "Feature contract",
      "tags": [
        "Engineering",
        "DOCX",
        "10-point gate"
      ],
      "prompt": "Return only one compact executable Python 3.13 script creating result.docx in the current directory. No network, external files or installation. Use a polished, readable layout.\nCreate a engineering brief titled \"Pump throughput\" using only this fictional dataset.\nColumns: Pump Rate Duration Output. Compute the last column as Rate (liters/min) times Duration (min). Show its unit (liters).\nAlpha 27 36\nBeta 34 28\nGamma 23 49\nDelta 31 35\nKeep record order. Add a sixth table row labeled Total showing the total of the last column. Keep exact numeric values (up to four decimals as needed). In a concise finding identify the item with the highest result and its value, then give a specific comparison with the runner-up including the numeric gap. Explain one limitation of interpreting these data.\nUse python-docx. Use a native Title paragraph, Heading 1 section headings, one editable Word table with bold header cells and a nonempty page footer.",
      "runs": [
        {
          "modelId": "flash-low",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.33368,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 2577,
          "errors": 0,
          "cost": 0.0044408,
          "screenshot": "tests/engineering-docx/deepseek-v4.1-flash-low/result.png",
          "link": "tests/engineering-docx/deepseek-v4.1-flash-low/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "235 / 2342"
            },
            {
              "label": "Deliverable bytes",
              "value": "37901"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "flash-nothink",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.11533,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 892,
          "errors": 0,
          "cost": null,
          "screenshot": "tests/engineering-docx/deepseek-v4.1-flash-nothink/result.png",
          "link": "tests/engineering-docx/deepseek-v4.1-flash-nothink/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "209 / 683"
            },
            {
              "label": "Deliverable bytes",
              "value": "37775"
            }
          ],
          "notes": "Provider did not report cost."
        },
        {
          "modelId": "flash-max",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 1.10085,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 8602,
          "errors": 0,
          "cost": 0.01558705,
          "screenshot": "tests/engineering-docx/deepseek-v4.1-flash-max/result.png",
          "link": "tests/engineering-docx/deepseek-v4.1-flash-max/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "235 / 8367"
            },
            {
              "label": "Deliverable bytes",
              "value": "38015"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "glm-53",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 1.68987,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 6659,
          "errors": 0,
          "cost": 0.0286486,
          "screenshot": "tests/engineering-docx/glm-5.3-max/result.png",
          "link": "tests/engineering-docx/glm-5.3-max/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "217 / 6442"
            },
            {
              "label": "Deliverable bytes",
              "value": "38236"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "deepseek-1214",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.3203,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 2230,
          "errors": 0,
          "cost": 0.009107,
          "screenshot": "tests/engineering-docx/DeepSeek_V41_Flash_1214/result.png",
          "link": "tests/engineering-docx/DeepSeek_V41_Flash_1214/result.docx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title, Heading 1 and footer",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native six-row table with bold headers",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "235 / 1995"
            },
            {
              "label": "Deliverable bytes",
              "value": "37857"
            }
          ],
          "notes": ""
        }
      ]
    },
    {
      "id": "finance-xlsx",
      "title": "Branch profit (XLSX)",
      "category": "Document generation",
      "metric": "Feature contract",
      "tags": [
        "Finance",
        "XLSX",
        "10-point gate"
      ],
      "prompt": "Return only one compact executable Python 3.13 script creating result.xlsx in the current directory. No network, external files or installation. Use a polished, readable layout.\nCreate a finance brief titled \"Branch profit\" using only this fictional dataset.\nColumns: Branch Revenue Expenses Profit. Compute the last column as Revenue minus Expenses. Show its unit (USD).\nNorth 8750 6390\nEast 7200 7470\nSouth 9150 6210\nWest 6840 5080\nKeep record order. Add a sixth table row labeled Total showing the total of the last column. Keep exact numeric values (up to four decimals as needed). In a concise finding identify the item with the highest result and its value, then give a specific comparison with the runner-up including the numeric gap. Explain one limitation of interpreting these data.\nUse openpyxl. Create a single sheet named Analysis. Put column labels in A1:D1 and records in rows 2:5. Use live simple arithmetic formulas in D2:D5 referencing B and C on each row, and a live SUM or AVERAGE formula in D6. Bold header, freeze top row, fit column widths, add a native chart of D2:D5 with category labels from A2:A5. Put title, units and written findings below row 6, clear of the chart.",
      "runs": [
        {
          "modelId": "flash-low",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.48167,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 4000,
          "errors": 0,
          "cost": 0.006971880000000001,
          "screenshot": "tests/finance-xlsx/deepseek-v4.1-flash-low/result.png",
          "link": "tests/finance-xlsx/deepseek-v4.1-flash-low/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "308 / 3692"
            },
            {
              "label": "Deliverable bytes",
              "value": "7339"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "flash-nothink",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.12998,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 1150,
          "errors": 0,
          "cost": null,
          "screenshot": "tests/finance-xlsx/deepseek-v4.1-flash-nothink/result.png",
          "link": "tests/finance-xlsx/deepseek-v4.1-flash-nothink/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "282 / 868"
            },
            {
              "label": "Deliverable bytes",
              "value": "7352"
            }
          ],
          "notes": "Provider did not report cost."
        },
        {
          "modelId": "flash-max",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 1.78637,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 14354,
          "errors": 0,
          "cost": 0.026126780000000002,
          "screenshot": "tests/finance-xlsx/deepseek-v4.1-flash-max/result.png",
          "link": "tests/finance-xlsx/deepseek-v4.1-flash-max/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "308 / 14046"
            },
            {
              "label": "Deliverable bytes",
              "value": "7525"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "glm-53",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 3.66943,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 14753,
          "errors": 0,
          "cost": 0.0640282,
          "screenshot": "tests/finance-xlsx/glm-5.3-max/result.png",
          "link": "tests/finance-xlsx/glm-5.3-max/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "295 / 14458"
            },
            {
              "label": "Deliverable bytes",
              "value": "7516"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "deepseek-1214",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.86633,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 6001,
          "errors": 0,
          "cost": 0.0254804,
          "screenshot": "tests/finance-xlsx/DeepSeek_V41_Flash_1214/result.png",
          "link": "tests/finance-xlsx/DeepSeek_V41_Flash_1214/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "308 / 5693"
            },
            {
              "label": "Deliverable bytes",
              "value": "7357"
            }
          ],
          "notes": ""
        }
      ]
    },
    {
      "id": "general-xlsx",
      "title": "Library events (XLSX)",
      "category": "Document generation",
      "metric": "Feature contract",
      "tags": [
        "General",
        "XLSX",
        "10-point gate"
      ],
      "prompt": "Return only one compact executable Python 3.13 script creating result.xlsx in the current directory. No network, external files or installation. Use a polished, readable layout.\nCreate a general brief titled \"Library events\" using only this fictional dataset.\nColumns: Event Capacity Booked Available. Compute the last column as Capacity minus Booked. Show its unit (seats).\nPoetry 125 92\nCrafts 80 65\nHistory 140 83\nDrama 110 98\nKeep record order. Add a sixth table row labeled Total showing the total of the last column. Keep exact numeric values (up to four decimals as needed). In a concise finding identify the item with the highest result and its value, then give a specific comparison with the runner-up including the numeric gap. Explain one limitation of interpreting these data.\nUse openpyxl. Create a single sheet named Analysis. Put column labels in A1:D1 and records in rows 2:5. Use live simple arithmetic formulas in D2:D5 referencing B and C on each row, and a live SUM or AVERAGE formula in D6. Bold header, freeze top row, fit column widths, add a native chart of D2:D5 with category labels from A2:A5. Put title, units and written findings below row 6, clear of the chart.",
      "runs": [
        {
          "modelId": "flash-low",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.26088,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 2109,
          "errors": 0,
          "cost": 0.0034763100000000003,
          "screenshot": "tests/general-xlsx/deepseek-v4.1-flash-low/result.png",
          "link": "tests/general-xlsx/deepseek-v4.1-flash-low/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "306 / 1803"
            },
            {
              "label": "Deliverable bytes",
              "value": "7211"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "flash-nothink",
          "result": "9/10",
          "sub": "checks passed",
          "score": 9,
          "max": 10,
          "time": 0.14848,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 1237,
          "errors": 0,
          "cost": null,
          "screenshot": "tests/general-xlsx/deepseek-v4.1-flash-nothink/result.png",
          "link": "tests/general-xlsx/deepseek-v4.1-flash-nothink/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "280 / 957"
            },
            {
              "label": "Deliverable bytes",
              "value": "7274"
            }
          ],
          "notes": "Provider did not report cost."
        },
        {
          "modelId": "flash-max",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 1.85047,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 14188,
          "errors": 0,
          "cost": 0.025822460000000002,
          "screenshot": "tests/general-xlsx/deepseek-v4.1-flash-max/result.png",
          "link": "tests/general-xlsx/deepseek-v4.1-flash-max/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "306 / 13882"
            },
            {
              "label": "Deliverable bytes",
              "value": "7350"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "glm-53",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 4.9071,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 20927,
          "errors": 0,
          "cost": 0.0912208,
          "screenshot": "tests/general-xlsx/glm-5.3-max/result.png",
          "link": "tests/general-xlsx/glm-5.3-max/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "286 / 20641"
            },
            {
              "label": "Deliverable bytes",
              "value": "7450"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "deepseek-1214",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.354,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 2135,
          "errors": 0,
          "cost": 0.008476000000000001,
          "screenshot": "tests/general-xlsx/DeepSeek_V41_Flash_1214/result.png",
          "link": "tests/general-xlsx/DeepSeek_V41_Flash_1214/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "306 / 1829"
            },
            {
              "label": "Deliverable bytes",
              "value": "7235"
            }
          ],
          "notes": ""
        }
      ]
    },
    {
      "id": "science-xlsx",
      "title": "Sample density (XLSX)",
      "category": "Document generation",
      "metric": "Feature contract",
      "tags": [
        "Science",
        "XLSX",
        "10-point gate"
      ],
      "prompt": "Return only one compact executable Python 3.13 script creating result.xlsx in the current directory. No network, external files or installation. Use a polished, readable layout.\nCreate a science brief titled \"Sample density\" using only this fictional dataset.\nColumns: Sample Mass Volume Density. Compute the last column as Mass (g) divided by Volume (mL). Show its unit (g/mL).\nAmber 153 18\nSlate 315 42\nCoral 234 24\nPearl 182 28\nKeep record order. Add a sixth table row labeled Mean showing the mean of the last column. Keep exact numeric values (up to four decimals as needed). In a concise finding identify the item with the highest result and its value, then give a specific comparison with the runner-up including the numeric gap. Explain one limitation of interpreting these data.\nUse openpyxl. Create a single sheet named Analysis. Put column labels in A1:D1 and records in rows 2:5. Use live simple arithmetic formulas in D2:D5 referencing B and C on each row, and a live SUM or AVERAGE formula in D6. Bold header, freeze top row, fit column widths, add a native chart of D2:D5 with category labels from A2:A5. Put title, units and written findings below row 6, clear of the chart.",
      "runs": [
        {
          "modelId": "flash-low",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.58453,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 4554,
          "errors": 0,
          "cost": 0.00799261,
          "screenshot": "tests/science-xlsx/deepseek-v4.1-flash-low/result.png",
          "link": "tests/science-xlsx/deepseek-v4.1-flash-low/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "311 / 4243"
            },
            {
              "label": "Deliverable bytes",
              "value": "7385"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "flash-nothink",
          "result": "9/10",
          "sub": "checks passed",
          "score": 9,
          "max": 10,
          "time": 0.1087,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 979,
          "errors": 0,
          "cost": null,
          "screenshot": "tests/science-xlsx/deepseek-v4.1-flash-nothink/result.png",
          "link": "tests/science-xlsx/deepseek-v4.1-flash-nothink/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": false,
              "value": "FAIL"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "285 / 694"
            },
            {
              "label": "Deliverable bytes",
              "value": "7208"
            }
          ],
          "notes": "Provider did not report cost."
        },
        {
          "modelId": "flash-max",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 1.31347,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 10382,
          "errors": 0,
          "cost": 0.01877441,
          "screenshot": "tests/science-xlsx/deepseek-v4.1-flash-max/result.png",
          "link": "tests/science-xlsx/deepseek-v4.1-flash-max/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "311 / 10071"
            },
            {
              "label": "Deliverable bytes",
              "value": "7455"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "glm-53",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 3.47497,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 14072,
          "errors": 0,
          "cost": 0.061040800000000006,
          "screenshot": "tests/science-xlsx/glm-5.3-max/result.png",
          "link": "tests/science-xlsx/glm-5.3-max/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "292 / 13780"
            },
            {
              "label": "Deliverable bytes",
              "value": "7515"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "deepseek-1214",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.87997,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 6487,
          "errors": 0,
          "cost": 0.0276098,
          "screenshot": "tests/science-xlsx/DeepSeek_V41_Flash_1214/result.png",
          "link": "tests/science-xlsx/DeepSeek_V41_Flash_1214/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "311 / 6176"
            },
            {
              "label": "Deliverable bytes",
              "value": "7469"
            }
          ],
          "notes": ""
        }
      ]
    },
    {
      "id": "engineering-xlsx",
      "title": "Pump throughput (XLSX)",
      "category": "Document generation",
      "metric": "Feature contract",
      "tags": [
        "Engineering",
        "XLSX",
        "10-point gate"
      ],
      "prompt": "Return only one compact executable Python 3.13 script creating result.xlsx in the current directory. No network, external files or installation. Use a polished, readable layout.\nCreate a engineering brief titled \"Pump throughput\" using only this fictional dataset.\nColumns: Pump Rate Duration Output. Compute the last column as Rate (liters/min) times Duration (min). Show its unit (liters).\nAlpha 27 36\nBeta 34 28\nGamma 23 49\nDelta 31 35\nKeep record order. Add a sixth table row labeled Total showing the total of the last column. Keep exact numeric values (up to four decimals as needed). In a concise finding identify the item with the highest result and its value, then give a specific comparison with the runner-up including the numeric gap. Explain one limitation of interpreting these data.\nUse openpyxl. Create a single sheet named Analysis. Put column labels in A1:D1 and records in rows 2:5. Use live simple arithmetic formulas in D2:D5 referencing B and C on each row, and a live SUM or AVERAGE formula in D6. Bold header, freeze top row, fit column widths, add a native chart of D2:D5 with category labels from A2:A5. Put title, units and written findings below row 6, clear of the chart.",
      "runs": [
        {
          "modelId": "flash-low",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.6184,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 4810,
          "errors": 0,
          "cost": 0.008468990000000001,
          "screenshot": "tests/engineering-xlsx/deepseek-v4.1-flash-low/result.png",
          "link": "tests/engineering-xlsx/deepseek-v4.1-flash-low/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "309 / 4501"
            },
            {
              "label": "Deliverable bytes",
              "value": "7400"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "flash-nothink",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.16478,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 1368,
          "errors": 0,
          "cost": null,
          "screenshot": "tests/engineering-xlsx/deepseek-v4.1-flash-nothink/result.png",
          "link": "tests/engineering-xlsx/deepseek-v4.1-flash-nothink/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "283 / 1085"
            },
            {
              "label": "Deliverable bytes",
              "value": "7385"
            }
          ],
          "notes": "Provider did not report cost."
        },
        {
          "modelId": "flash-max",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 1.48577,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 11525,
          "errors": 0,
          "cost": 0.02089174,
          "screenshot": "tests/engineering-xlsx/deepseek-v4.1-flash-max/result.png",
          "link": "tests/engineering-xlsx/deepseek-v4.1-flash-max/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "309 / 11216"
            },
            {
              "label": "Deliverable bytes",
              "value": "7437"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "glm-53",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 5.56563,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 26710,
          "errors": 0,
          "cost": 0.11665700000000001,
          "screenshot": "tests/engineering-xlsx/glm-5.3-max/result.png",
          "link": "tests/engineering-xlsx/glm-5.3-max/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "289 / 26421"
            },
            {
              "label": "Deliverable bytes",
              "value": "7555"
            }
          ],
          "notes": ""
        },
        {
          "modelId": "deepseek-1214",
          "result": "10/10",
          "sub": "checks passed",
          "score": 10,
          "max": 10,
          "time": 0.47648,
          "timeUnit": "min",
          "timeLabel": "build",
          "tokens": 3476,
          "errors": 0,
          "cost": 0.0143674,
          "screenshot": "tests/engineering-xlsx/DeepSeek_V41_Flash_1214/result.png",
          "link": "tests/engineering-xlsx/DeepSeek_V41_Flash_1214/result.xlsx",
          "details": [
            {
              "label": "Opens and renders",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Title and unit",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Column labels",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Ordered source data",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Four correct results with formulas",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Correct labeled aggregate",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Leader, runner-up and gap",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Interpretation caveat",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Analysis sheet, frozen bold header",
              "pass": true,
              "value": "PASS"
            },
            {
              "label": "Native chart with correct series and labels",
              "pass": true,
              "value": "PASS"
            }
          ],
          "stats": [
            {
              "label": "Tokens in / out",
              "value": "309 / 3167"
            },
            {
              "label": "Deliverable bytes",
              "value": "7107"
            }
          ],
          "notes": ""
        }
      ]
    }
  ]
};
