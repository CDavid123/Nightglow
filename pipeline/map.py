"""Draw one city's labelled answer map.

The map covers exactly the same frame as the lights image from render.py, so
the game can switch between the two. It is drawn from OpenStreetMap data only:
main roads, water, parks, and the names of districts and rivers.

Usage:
    python pipeline/map.py paris 48.8566 2.3522 30

Arguments: output name, latitude, longitude, frame width in km (the same
values as for render.py).
Output: public/p/<name>-map.webp (1200 x 1200).
Needs pillow, and numpy and scipy because it shares code with render.py.
One download per city; it is deleted after use.
"""
import argparse
import json
import math
import random
import urllib.parse

from PIL import Image, ImageDraw, ImageFont

from render import OUT, OVERPASS, RAW, ROOT, fetch

WORK_PX = 2400   # drawn at this size, then halved, which smooths lines and letters
OUT_PX = 1200
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
MAX_PLACE_LABELS = 16

# The game's colours: pure black page, cold dark water, paper-white letters.
NIGHT, WATER, PARK, INK = "#000000", "#1b2a3a", "#121a14", "#f4f4f5"
# Per road class: colour and width in work pixels. Drawn minor roads first.
ROADS = {"secondary": ("#4a4a52", 3), "primary": ("#7d7d86", 5), "trunk": ("#c9c9cf", 7), "motorway": ("#c9c9cf", 7)}
# Bigger places are labelled first and in larger letters.
PLACES = {"city": 60, "town": 46, "borough": 44, "suburb": 38, "quarter": 34}


def rings(members):
    """Join a relation's ways end to end. Returns the closed rings and the lines
    left open (a shore that leaves the frame cannot be closed)."""
    parts = [[(p["lon"], p["lat"]) for p in m["geometry"] if p] for m in members if m.get("geometry")]
    parts = [part for part in parts if len(part) > 1]
    closed, opened = [], []
    while parts:
        line = parts.pop()
        grown = True
        while line[0] != line[-1] and grown:
            grown = False
            for index, other in enumerate(parts):
                if other[0] == line[-1]:
                    line = line + other[1:]
                elif other[-1] == line[-1]:
                    line = line + other[-2::-1]
                elif other[-1] == line[0]:
                    line = other + line[1:]
                elif other[0] == line[0]:
                    line = other[::-1] + line[1:]
                else:
                    continue
                parts.pop(index)
                grown = True
                break
        (closed if line[0] == line[-1] and len(line) > 3 else opened).append(line)
    return closed, opened


def latin_name(t):
    """The name to print for a place or river: English, else international, else
    the local name. None if it is not in Latin letters, so the label is skipped."""
    name = t.get("name:en") or t.get("int_name") or t.get("name")
    return name if name and all(ord(c) < 0x250 for c in name) else None


def draw_map(name, lat, lon, km):
    half_lat = km / 111.32 / 2
    half_lon = half_lat / math.cos(math.radians(lat))
    south, north, west, east = lat - half_lat, lat + half_lat, lon - half_lon, lon + half_lon
    box = f"{south:.5f},{west:.5f},{north:.5f},{east:.5f}"

    # Geometry is cut to the frame, so a lake or sea that reaches far outside it stays a small download.
    query = (f'[out:json][timeout:240][bbox:{box}];('
             'way[highway~"^(motorway|trunk|primary|secondary)$"];'
             'way[natural=water];relation[natural=water];way[waterway~"^(river|canal)$"];'
             'way[leisure=park];way[landuse=forest];'
             'node[place~"^(city|town|borough|suburb|quarter)$"];'
             f');out geom({box}) qt;')
    RAW.mkdir(parents=True, exist_ok=True)
    raw = RAW / "map.json"
    raw.write_bytes(fetch(OVERPASS, urllib.parse.urlencode({"data": query}).encode()))
    print(f"  map data: {raw.stat().st_size / 1e6:.1f} MB", flush=True)
    elements = json.loads(raw.read_bytes())["elements"]
    raw.unlink()

    def px(point):
        return ((point[0] - west) / (east - west) * WORK_PX, (north - point[1]) / (north - south) * WORK_PX)

    def path(way):
        return [(p["lon"], p["lat"]) for p in way.get("geometry", []) if p]

    image = Image.new("RGB", (WORK_PX, WORK_PX), NIGHT)
    draw = ImageDraw.Draw(image)
    ways = [e for e in elements if e["type"] == "way"]
    tags = lambda element: element.get("tags", {})

    # Parks and woods, then water over them.
    for way in ways:
        t = tags(way)
        if t.get("leisure") == "park" or t.get("landuse") == "forest":
            points = path(way)
            if len(points) > 3 and points[0] == points[-1]:
                draw.polygon([px(p) for p in points], fill=PARK)
    for way in ways:
        points = path(way)
        if tags(way).get("natural") == "water" and len(points) > 3 and points[0] == points[-1]:
            draw.polygon([px(p) for p in points], fill=WATER)
    for relation in (e for e in elements if e["type"] == "relation"):
        members = [m for m in relation.get("members", []) if m["type"] == "way"]
        closed, opened = rings([m for m in members if m.get("role") != "inner"])
        for ring in closed:
            draw.polygon([px(p) for p in ring], fill=WATER)
        for line in opened:   # a shore cut by the frame: drawn as a line, not filled
            draw.line([px(p) for p in line], fill=WATER, width=6)
        for island in rings([m for m in members if m.get("role") == "inner"])[0]:
            draw.polygon([px(p) for p in island], fill=NIGHT)
    for way in ways:
        if tags(way).get("waterway") and len(path(way)) > 1:
            draw.line([px(p) for p in path(way)], fill=WATER, width=8, joint="curve")

    for kind, (colour, width) in ROADS.items():
        for way in ways:
            if tags(way).get("highway") == kind and len(path(way)) > 1:
                draw.line([px(p) for p in path(way)], fill=colour, width=width, joint="curve")

    # Labels: places by size, then the longest stretch of each named river. A
    # label is skipped if it would run off the frame or over one already drawn.
    taken = []

    def label(text, centre, size, colour):
        font = ImageFont.truetype(FONT, size)
        left, top, right, bottom = draw.textbbox(centre, text, font=font, anchor="mm", stroke_width=6)
        if left < 20 or top < 20 or right > WORK_PX - 20 or bottom > WORK_PX - 20:
            return
        if any(left < r and right > l and top < b and bottom > t for l, t, r, b in taken):
            return
        taken.append((left - 16, top - 16, right + 16, bottom + 16))
        draw.text(centre, text, font=font, anchor="mm", fill=colour, stroke_width=6, stroke_fill=NIGHT)

    places = [e for e in elements if e["type"] == "node" and tags(e).get("place") in PLACES and latin_name(tags(e))]
    # The download arrives in map order; shuffling first spreads the labels over the frame.
    random.Random(7).shuffle(places)
    # Among places of one size the one nearest the centre goes first, so the answer city is never crowded out by a neighbour.
    places.sort(key=lambda e: (-PLACES[tags(e)["place"]], (e["lat"] - lat) ** 2 + (e["lon"] - lon) ** 2))
    for place in places:
        if len(taken) >= MAX_PLACE_LABELS:
            break
        t = tags(place)
        label(latin_name(t), px((place["lon"], place["lat"])), PLACES[t["place"]], INK)

    rivers = {}
    for way in ways:
        t = tags(way)
        river_name = latin_name(t)
        if t.get("waterway") == "river" and river_name and len(path(way)) > 1:
            if len(path(way)) > len(rivers.get(river_name, [])):
                rivers[river_name] = path(way)
    for river_name, points in sorted(rivers.items(), key=lambda item: -len(item[1]))[:2]:
        label(river_name, px(points[len(points) // 2]), 36, "#a8d4ff")

    OUT.mkdir(parents=True, exist_ok=True)
    target = OUT / f"{name}-map.webp"
    image.resize((OUT_PX, OUT_PX), Image.Resampling.LANCZOS).save(target, "WEBP", quality=80, method=6)
    print(f"  wrote {target.relative_to(ROOT)} ({target.stat().st_size / 1000:.0f} KB), {len(taken)} labels", flush=True)


if __name__ == "__main__":
    assert latin_name({"name": "Москва", "name:en": "Moscow"}) == "Moscow"
    assert latin_name({"name": "Машкино"}) is None
    assert latin_name({"name": "Sant Cugat del Vallès"}) == "Sant Cugat del Vallès"
    parser = argparse.ArgumentParser(description=(__doc__ or "").splitlines()[0])
    parser.add_argument("name")
    parser.add_argument("lat", type=float)
    parser.add_argument("lon", type=float)
    parser.add_argument("km", type=float)
    args = parser.parse_args()
    print(f"Mapping {args.name}", flush=True)
    draw_map(args.name, args.lat, args.lon, args.km)
