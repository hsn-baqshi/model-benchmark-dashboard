/* Benchmark data — paths resolve under tests/<test>/<model>/.
   Edit in-app and Export, or edit this file directly. Schema: README.md. */
window.BENCH_BASE = {
  "suite": "Local model benchmarks",
  "updated": "2026-12-13",
  "scoring": "The score is a hand-defined feature contract, not a judge model. Each check is binary and applied to the rendered page in headless Chrome.",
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
    }
  ]
};
