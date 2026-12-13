"""Offline consistency checks for the published document benchmark."""

import json
import unittest
from pathlib import Path

from docbench import cases, data, formats, spec


def read(path):
    return json.loads(path.read_text(encoding="utf8"))


class PublishedDocuments(unittest.TestCase):
    def test_matrix(self):
        tests = {t["id"]: t for t in data["tests"]}
        for topic in cases:
            for ext in formats:
                brief = spec(topic, ext)
                folder = Path("tests") / brief["id"]
                with self.subTest(task=folder):
                    self.assertEqual(read(folder / "test.json"), brief)
                    test = tests[brief["id"]]
                    self.assertEqual(test["prompt"], brief["prompt"])
                    self.assertCountEqual(
                        [r["modelId"] for r in test["runs"]],
                        [m["id"] for m in data["models"]],
                    )
                    for run in test["runs"]:
                        self.check_run(folder, ext, brief["prompt"], run)

    def check_run(self, folder, ext, prompt, run):
        link = Path(run["link"])
        dest = link.parent
        self.assertEqual(dest.parent, folder)
        self.assertTrue(link.is_file())
        self.assertEqual(read(dest / "meta.json"), run)
        self.assertEqual((dest / "task/prompt.md").read_text(encoding="utf8"), prompt)
        self.assertEqual(len(run["details"]), 10)
        self.assertEqual(run["max"], 10)
        self.assertEqual(run["score"], sum(d["pass"] for d in run["details"]))
        usage = read(dest / "usage.json")
        build = read(dest / "build.json")
        self.assertEqual(run["tokens"], usage["usage"]["total_tokens"])
        self.assertEqual(
            run["cost"], float(usage["cost"]) if usage["cost"] is not None else None
        )
        self.assertAlmostEqual(
            run["time"] * 60, usage["seconds"] + build["seconds"], delta=0.001
        )
        self.assertEqual(
            run["errors"], int(bool(build["exit"]) or usage["finish"] != "stop")
        )
        if build["exit"] or usage["finish"] == "cancelled":
            self.assertEqual(run["score"], 0)
            self.assertEqual(link.name, "build.json")
        else:
            self.assertEqual(link.name, "result." + ext)
            self.assertTrue(Path(run["screenshot"]).is_file())


if __name__ == "__main__":
    unittest.main()
