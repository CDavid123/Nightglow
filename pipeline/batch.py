"""Render the next cities from the answer list, one at a time.

For each city it draws the lights image and the labelled map, then records
the result in three files: the city's status in data/answers.csv, a puzzle
entry at the end of src/data/puzzles.ts, and (if the city is not there yet)
a line in src/data/cities.ts.

Usage:
    python pipeline/batch.py        the next 8 candidates
    python pipeline/batch.py 3      the next 3

A city that fails is left as a candidate and the batch goes on. The files are
saved after every city, so stopping the batch loses nothing. Each puzzle
still needs its note and source written by hand afterwards. At the end the
unplayed days are put in easy-to-hard order (pipeline/order.py).
"""
import csv
import re
import sys
import time

from map import draw_map
from order import first_free_puzzle, reorder, difficulty_key
from render import ROOT, render

ANSWERS = ROOT / "data" / "answers.csv"
PUZZLES = ROOT / "src" / "data" / "puzzles.ts"
CITIES = ROOT / "src" / "data" / "cities.ts"
DAILY = 8   # the public OpenStreetMap server asks for under about 1 GB a day


def with_puzzle(text, row):
    """puzzles.ts with one more entry before the closing bracket of the list."""
    entry = (f"  {{cityId: '{row['id']}', image: 'p/{row['id']}.webp', "
             f"map: 'p/{row['id']}-map.webp', frameKm: {row['frame_km']}}},\n")
    head, bracket, tail = text.rpartition("];")
    return head + entry + bracket + tail


def with_city(text, row):
    """cities.ts with the city added in alphabetical place, unless it is already there."""
    if f"city('{row['id']}'" in text:
        return text
    name = row["name"].replace("'", "\\'")
    line = f"  city('{row['id']}', '{name}', '{row['country']}', {float(row['lat']):.4f}, {float(row['lon']):.4f}),\n"
    lines = text.splitlines(keepends=True)
    ids = [(i, m.group(1)) for i, l in enumerate(lines) if (m := re.match(r"  city\('([^']+)'", l))]
    after = [i for i, city_id in ids if city_id > row["id"]]
    lines.insert(after[0] if after else ids[-1][0] + 1, line)
    return "".join(lines)


def mixed(candidates, count):
    """count candidates, every third one from the easiest level left, so easy cities last longer."""
    easiest = min((int(row["difficulty"]) for row in candidates), default=0)
    easy = [row for row in candidates if int(row["difficulty"]) == easiest]
    rest = [row for row in candidates if int(row["difficulty"]) != easiest]
    todo = []
    while len(todo) < count and (easy or rest):
        todo.append((easy if (len(todo) % 3 == 0 and easy) or not rest else rest).pop(0))
    return todo


def self_check():
    rows = [{"difficulty": d} for d in "2223333"]
    assert [r["difficulty"] for r in mixed(rows, 6)] == list("233233"), mixed(rows, 6)
    row = {"id": "bern", "name": "Bern", "country": "Switzerland", "lat": "46.94809", "lon": "7.44744", "frame_km": "30"}
    cities = "const C = [\n  city('athens', 'Athens', 'Greece', 1, 2),\n  city('cairo', 'Cairo', 'Egypt', 3, 4),\n];\n"
    added = with_city(cities, row)
    assert added.index("athens") < added.index("bern") < added.index("cairo"), added
    assert with_city(added, row) == added
    assert with_city(cities, {**row, "id": "zurich"}).index("cairo") < with_city(cities, {**row, "id": "zurich"}).index("zurich")
    puzzles = "export const PUZZLES = [\n  {cityId: 'paris'},\n];\n"
    assert with_puzzle(puzzles, row).endswith("frameKm: 30},\n];\n"), with_puzzle(puzzles, row)


def main(count):
    with ANSWERS.open(newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)
        fields, rows = list(reader.fieldnames or []), list(reader)
    todo = mixed([row for row in rows if row["status"] == "candidate"], count)
    done = []
    for number, row in enumerate(todo, start=1):
        print(f"== {number}/{len(todo)} {row['name']}", flush=True)
        lat, lon, km = float(row["lat"]), float(row["lon"]), float(row["frame_km"])
        try:
            render(row["id"], lat, lon, km)
            draw_map(row["id"], lat, lon, km)
        except (Exception, SystemExit) as error:   # the scripts stop with SystemExit when a download gives up
            print(f"  FAILED, left as a candidate: {error}", flush=True)
            continue
        row["status"] = "rendered"
        with ANSWERS.open("w", newline="", encoding="utf-8") as file:
            writer = csv.DictWriter(file, fieldnames=fields, lineterminator="\n")
            writer.writeheader()
            writer.writerows(rows)
        PUZZLES.write_text(with_puzzle(PUZZLES.read_text(encoding="utf-8"), row), encoding="utf-8")
        CITIES.write_text(with_city(CITIES.read_text(encoding="utf-8"), row), encoding="utf-8")
        done.append(row["name"])
        time.sleep(20)   # a pause between cities, to go easy on the server
    PUZZLES.write_text(reorder(PUZZLES.read_text(encoding="utf-8"), first_free_puzzle(), difficulty_key()), encoding="utf-8")
    print(f"Rendered {len(done)} of {len(todo)}: {', '.join(done) or 'none'}")
    print("Puzzles of days not yet started are in day order: easy, medium, hard. Deploy today.")
    print("Next: look at each picture, then write its note and source in src/data/puzzles.ts.")


if __name__ == "__main__":
    self_check()
    main(int(sys.argv[1]) if len(sys.argv) > 1 else DAILY)
