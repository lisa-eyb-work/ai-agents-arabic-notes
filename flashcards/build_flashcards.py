#!/usr/bin/env python3
"""Build anki.csv from glossary.md and knowledge-map/map.json concepts.

Output columns: Front, Back, Tags (UTF-8, comma-separated, quoted by the
csv module so commas/quotes inside card text never break a row).
Deterministic and idempotent: same inputs -> byte-identical output.
Run from anywhere:  python3 flashcards/build_flashcards.py
"""

import csv
import io
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
GLOSSARY = ROOT / "glossary.md"
MAP_JSON = ROOT / "knowledge-map" / "map.json"
OUT = HERE / "anki.csv"


def clean(text: str) -> str:
    """Strip markdown link syntax, collapse whitespace."""
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    return re.sub(r"\s+", " ", text).strip()


def tag(text: str) -> str:
    """Anki tags cannot contain spaces."""
    text = re.sub(r"[^\w\-:]+", "_", text.strip(), flags=re.UNICODE)
    return text.strip("_")


def glossary_cards() -> list[tuple[str, str, str]]:
    cards = []
    for line in GLOSSARY.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line.startswith("|") or "---" in line:
            continue
        cells = [c.strip() for c in line.strip("|").split("|")]
        if len(cells) != 4 or cells[0] == "المصطلح":
            continue
        term, arabic, meaning, _source = cells
        front = f"يعني إيه «{clean(term)}»؟"
        back = f"{clean(arabic)} — {clean(meaning)}"
        cards.append((front, back, "ai-agents::glossary"))
    return cards


def concept_cards() -> list[tuple[str, str, str]]:
    data = json.loads(MAP_JSON.read_text(encoding="utf-8"))
    stage_of = {}
    for idx, stage in enumerate(data["stages"]):
        for cid in stage["concepts"]:
            stage_of[cid] = idx
    topics = {t["id"]: t for t in data["topics"]}
    cards = []
    for concept in data["concepts"]:
        front = f"{concept['id']} — {clean(concept['name'])} ({clean(concept['en'])}) يعني إيه؟"
        back = clean(concept["def"])
        primary = topics.get(concept["primary"])
        if primary:
            back += f" | أعمق شرح: {clean(primary['title'])} ({concept['primary']})"
        tags = " ".join(
            [
                "ai-agents::concept",
                f"ai-agents::stage-{stage_of.get(concept['id'], 0):02d}",
                f"ai-agents::{tag(concept['domain'])}",
            ]
        )
        cards.append((front, back, tags))
    return cards


def main() -> int:
    glossary = glossary_cards()
    concepts = concept_cards()

    seen: set[str] = set()
    cards: list[tuple[str, str, str]] = []
    skipped = 0
    for card in glossary + concepts:
        key = card[0].strip().lower()
        if key in seen:
            skipped += 1
            continue
        seen.add(key)
        cards.append(card)

    buffer = io.StringIO(newline="")
    writer = csv.writer(buffer, lineterminator="\n")
    writer.writerow(["Front", "Back", "Tags"])
    writer.writerows(cards)
    text = buffer.getvalue()

    # Validate by re-parsing exactly what will be written.
    rows = list(csv.reader(io.StringIO(text)))
    assert rows[0] == ["Front", "Back", "Tags"], rows[0]
    body = rows[1:]
    assert len(body) == len(cards), (len(body), len(cards))
    for i, row in enumerate(body, start=2):
        assert len(row) == 3, f"row {i}: expected 3 fields, got {len(row)}: {row!r}"
        assert all(field.strip() for field in row), f"row {i}: empty field: {row!r}"
        for single_tag in row[2].split(" "):
            assert single_tag and " " not in single_tag, f"row {i}: bad tag {single_tag!r}"

    OUT.write_text(text, encoding="utf-8")
    print(f"glossary cards: {len(glossary)}")
    print(f"concept cards:  {len(concepts)}")
    print(f"duplicates skipped: {skipped}")
    print(f"total cards written: {len(cards)} -> {OUT}")
    print("validation: no empty rows/fields, every row parses as exactly 3 CSV fields")
    return 0


if __name__ == "__main__":
    sys.exit(main())
