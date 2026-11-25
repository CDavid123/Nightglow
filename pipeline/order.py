"""Reorder the puzzles of days nobody has reached yet, so that every day goes
from an easy city to a hard one (David, 2026-11-25). Without this the easy
cities all come first and a player who arrives late only gets hard ones.

The unplayed puzzles are sorted by difficulty (then bigger city first) and
cut into an easy, a medium and a hard third. Day by day, city 1 comes from
the easy third, city 2 from the medium third and city 3 from the hard third.
The hard third runs backwards, so no stretch of days is harder than another.
Puzzles left over after the last full day go at the end, easiest first.

Days that have started anywhere on Earth (UTC+14 is first) keep their cities.
Deploy on the day you run this: the margin is one day.

Usage:
    python pipeline/order.py     reorder src/data/puzzles.ts in place
batch.py runs it after every batch.
"""
import csv
import re
from datetime import date, datetime, timedelta, timezone

from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

ANSWERS = ROOT / "data" / "answers.csv"
PUZZLES = ROOT / "src" / "data" / "puzzles.ts"
DAILY_TS = ROOT / "src" / "lib" / "daily.ts"


def schedule():
    """LAUNCH, SWITCH_DAY and PER_DAY, read from src/lib/daily.ts so the two cannot drift apart."""
    text = DAILY_TS.read_text(encoding="utf-8")
    year, month, day = map(int, re.search(r"LAUNCH = \{year: (\d+), month: (\d+), day: (\d+)\}", text).groups())
    switch = int(re.search(r"export const SWITCH_DAY = (\d+)", text).group(1))
    per_day = int(re.search(r"export const PER_DAY = (\d+)", text).group(1))
    return date(year, month, day), switch, per_day


def first_free_puzzle(now=None):
    """Number of the first puzzle on a day that has not started in any time zone."""
    launch, switch, per_day = schedule()
    now = now or datetime.now(timezone.utc)
    latest_day = (now.astimezone(timezone(timedelta(hours=14))).date() - launch).days + 1
    free_day = max(latest_day + 1, switch)
    return switch + (free_day - switch) * per_day


def day_order(pool, key, per_day=3):
    """pool rearranged so each run of per_day items climbs from easy to hard."""
    ranked = sorted(pool, key=key)
    days = len(ranked) // per_day
    tiers = [ranked[t * days:(t + 1) * days] for t in range(per_day)]
    tiers[-1].reverse()
    ordered = [tier[d] for d in range(days) for tier in tiers]
    return ordered + ranked[days * per_day:]


def reorder(text, first, key):
    """puzzles.ts text with entries from puzzle number `first` on put in day order."""
    head, start, rest = text.partition("export const PUZZLES: Puzzle[] = [\n")
    body, end, tail = rest.rpartition("];")
    entries = re.split(r"(?m)^(?=  \{)", body)
    lead, entries = entries[0], entries[1:]
    city = lambda entry: re.search(r"cityId: '([^']+)'", entry).group(1)
    fixed, pool = entries[:first - 1], entries[first - 1:]
    _, _, per_day = schedule()
    pool = day_order(pool, lambda entry: key(city(entry)), per_day)
    return head + start + lead + "".join(fixed + pool) + end + tail


def difficulty_key():
    with ANSWERS.open(newline="", encoding="utf-8") as file:
        rows = {row["id"]: row for row in csv.DictReader(file)}
    return lambda city_id: (int(rows[city_id]["difficulty"]), -int(rows[city_id]["population"]))


def self_check():
    # 7 items, 3 a day: two days of easy, medium, hard, then the leftover.
    assert day_order([5, 1, 7, 3, 2, 6, 4], key=lambda x: x) == [1, 3, 6, 2, 4, 5, 7]
    assert day_order([2, 1], key=lambda x: x) == [1, 2]
    launch, switch, per_day = schedule()
    # At 12:00 UTC on launch day + 14 it is already the next day in UTC+14 (day 16), so day 17 is first free.
    noon = datetime(launch.year, launch.month, launch.day, 12, tzinfo=timezone.utc) + timedelta(days=14)
    assert first_free_puzzle(noon) == switch + (17 - switch) * per_day, first_free_puzzle(noon)
    text = ("x\nexport const PUZZLES: Puzzle[] = [\n  {cityId: 'a'},\n  {\n    cityId: 'c',\n  },\n"
            "  {cityId: 'b'},\n];\ny\n")
    swapped = ("x\nexport const PUZZLES: Puzzle[] = [\n  {cityId: 'a'},\n  {cityId: 'b'},\n  {\n    cityId: 'c',\n  },\n"
               "];\ny\n")
    assert reorder(text, 2, key=lambda c: c) == swapped, reorder(text, 2, key=lambda c: c)


def main():
    first = first_free_puzzle()
    text = PUZZLES.read_text(encoding="utf-8")
    PUZZLES.write_text(reorder(text, first, difficulty_key()), encoding="utf-8")
    print(f"Puzzles from {first} on are in day order: easy, medium, hard.")


if __name__ == "__main__":
    self_check()
    main()
