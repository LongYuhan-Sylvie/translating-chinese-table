import csv
import random
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parent
INPUT = ROOT / "tmp" / "corpus" / "menu-data.txt"
OUTPUT_DIR = ROOT / "output" / "corpus"
SOURCE_URL = "https://raw.githubusercontent.com/pythonik/Menu-Translation-Automation/master/data.txt"
REPO_URL = "https://github.com/pythonik/Menu-Translation-Automation"


def main():
    lines = INPUT.read_text(encoding="utf-8", errors="replace").splitlines()
    records = []
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if not line:
            i += 1
            continue

        parts = line.split("\t")
        source_text = parts[0].strip()
        target_text = parts[1].strip() if len(parts) > 1 else ""
        source_line = i + 1

        if not target_text:
            i += 1
            if i >= len(lines):
                break
            target_text = lines[i].strip()

        has_chinese = bool(re.search(r"[\u3400-\u9fff]", source_text))
        has_latin = bool(re.search(r"[A-Za-z]", target_text))
        if has_chinese and has_latin and len(source_text) <= 30:
            records.append(
                {
                    "source_text": source_text,
                    "target_text": target_text,
                    "source_line": source_line,
                }
            )
        i += 1

    unique = {}
    for record in records:
        key = (record["source_text"], record["target_text"].casefold())
        unique.setdefault(key, record)
    records = list(unique.values())

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    fields = [
        "id",
        "source_text",
        "target_text",
        "source",
        "source_url",
        "retrieved_at",
        "cuisine",
        "category",
        "human_checked",
    ]

    def write(path, rows):
        with path.open("w", encoding="utf-8-sig", newline="") as stream:
            writer = csv.DictWriter(stream, fieldnames=fields)
            writer.writeheader()
            writer.writerows(rows)

    full_rows = []
    for number, record in enumerate(records, start=1):
        full_rows.append(
            {
                "id": f"MENU-{number:04d}",
                "source_text": record["source_text"],
                "target_text": record["target_text"],
                "source": f"Menu Translation Automation data.txt, original line {record['source_line']}",
                "source_url": REPO_URL,
                "retrieved_at": "2026-11-29",
                "cuisine": "",
                "category": "",
                "human_checked": "no",
            }
        )

    rng = random.Random(20261129)
    sample_size = min(600, len(full_rows))
    sample_rows = rng.sample(full_rows, sample_size)
    sample_rows.sort(key=lambda row: row["id"])

    write(OUTPUT_DIR / "chinese-menu-candidates-full.csv", full_rows)
    write(OUTPUT_DIR / "chinese-menu-candidates-random-600.csv", sample_rows)

    print(f"raw_pairs={len(records)}")
    print(f"sample_pairs={sample_size}")
    print(f"seed=20261129")
    print(f"source={SOURCE_URL}")
    print(OUTPUT_DIR / "chinese-menu-candidates-random-600.csv")


if __name__ == "__main__":
    main()
