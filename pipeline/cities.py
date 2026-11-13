"""Build the list of cities a player can guess, from GeoNames.

Reads GeoNames' cities15000 file (every city above 15,000 people, and every
capital: about 25,000 places) and writes public/cities.json, which the game
loads after the first screen is up. The hand-written cities in
src/data/cities.ts are the puzzle answers; their GeoNames twins are left out
here so no city appears twice.

Usage:
    python pipeline/cities.py

Output: {"countries": [names], "cities": [rows]}. Each row is
[GeoNames id, name, index into countries, latitude, longitude, other names].
"Other names" is only there for cities above 500,000 people, and countries are
stored once, to keep the file small. Where a country has two cities of the same
name, the region is added: "Springfield (Illinois)".
Needs only the Python standard library. Downloads are deleted after use.
GeoNames data is CC BY 4.0: the game must credit GeoNames.
"""
import io
import json
import math
import pathlib
import re
import urllib.request
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "cities.json"
HAND_LIST = ROOT / "src" / "data" / "cities.ts"
DUMP = "https://download.geonames.org/export/dump/"
USER_AGENT = "city-lights-renderer/0.1"
OTHER_NAMES_FROM = 500_000   # population above which other spellings are kept
TWIN_KM = 15                 # the biggest GeoNames place this close to a hand-written city is that city


def download(name):
    request = urllib.request.Request(DUMP + name, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(request, timeout=120) as response:
        return response.read()


def km_between(lat1, lon1, lat2, lon2):
    """Rough distance, good enough to tell 'same city' from 'next city'."""
    x = math.radians(lon2 - lon1) * math.cos(math.radians((lat1 + lat2) / 2))
    y = math.radians(lat2 - lat1)
    return math.hypot(x, y) * 6371


def is_spelling(name):
    """Keep other names a player could type: Latin letters, capitalised (the
    lower-case ones are machine transliterations), no airport codes or links."""
    if not name[0].isupper() or any(ord(ch) > 0x24F or ch.isdigit() for ch in name) or "http" in name:
        return False
    return not (name.isupper() and len(name) <= 4)


def build():
    countries = {}
    for line in download("countryInfo.txt").decode("utf-8").splitlines():
        if line and not line.startswith("#"):
            fields = line.split("\t")
            countries[fields[0]] = fields[4]

    with zipfile.ZipFile(io.BytesIO(download("cities15000.zip"))) as archive:
        rows = [line.split("\t") for line in archive.read("cities15000.txt").decode("utf-8").splitlines()]
    regions = {}
    for line in download("admin1CodesASCII.txt").decode("utf-8").splitlines():
        code, region = line.split("\t")[:2]
        regions[code] = region

    places = [
        {"id": int(r[0]), "name": r[1], "region": regions.get(f"{r[8]}.{r[10]}"), "others": r[3], "lat": float(r[4]), "lon": float(r[5]),
         "country": countries.get(r[8], r[8]), "population": int(r[14] or 0)}
        for r in rows
    ]
    places.sort(key=lambda place: -place["population"])   # biggest first, so search shows well-known cities first

    # Leave out the GeoNames twin of each hand-written city: the biggest place close by.
    hand = re.findall(r"city\('[^']+', '((?:[^'\\]|\\.)+)', '[^']+', (-?[\d.]+), (-?[\d.]+)", HAND_LIST.read_text("utf-8"))
    twins = set()
    for name, lat, lon in hand:
        near = [p for p in places if km_between(float(lat), float(lon), p["lat"], p["lon"]) < TWIN_KM]
        if near:
            twins.add(near[0]["id"])   # places are sorted by population, so the first is the biggest
        else:
            print(f"  no GeoNames twin found for {name}")

    places = [place for place in places if place["id"] not in twins]
    shared = {}   # how many places share each (name, country)
    for place in places:
        shared[place["name"], place["country"]] = shared.get((place["name"], place["country"]), 0) + 1

    country_list = sorted({place["country"] for place in places})
    country_index = {country: index for index, country in enumerate(country_list)}
    output = []
    for place in places:
        name = place["name"]
        if shared[name, place["country"]] > 1 and place["region"]:
            name = f"{name} ({place['region']})"
        row = [place["id"], name, country_index[place["country"]], round(place["lat"], 2), round(place["lon"], 2)]
        if place["population"] >= OTHER_NAMES_FROM:
            others = sorted({n for n in place["others"].split(",") if n and n != place["name"] and is_spelling(n)})
            if others:
                row.append(others)
        output.append(row)

    assert len(output) > 20_000, "far fewer cities than expected: has the GeoNames file changed?"
    assert len(twins) == len(hand), "every hand-written city should have exactly one twin"
    OUT.write_text(json.dumps({"countries": country_list, "cities": output}, ensure_ascii=False, separators=(",", ":")), "utf-8")
    print(f"wrote {OUT.relative_to(ROOT)}: {len(output):,} cities, {OUT.stat().st_size / 1e6:.2f} MB, {len(twins)} twins left out")


if __name__ == "__main__":
    build()
