"""Render one city's puzzle image.

The picture is drawn, not photographed: street lamps are placed along
OpenStreetMap roads, coloured per road, and shaded by NASA Black Marble
night-light brightness so bright districts stay bright and parks and water
stay dark.

Usage:
    python pipeline/render.py paris 48.8566 2.3522 30

Arguments: output name, latitude, longitude, frame width in km.
Output: public/p/<name>.webp (1200 x 1200).
Needs numpy, pillow and scipy. Street downloads are deleted after use.
"""
import argparse
import io
import json
import math
import pathlib
import time
import urllib.parse
import urllib.request

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

ROOT = pathlib.Path(__file__).resolve().parent.parent
RAW = ROOT / "data" / "raw"
OUT = ROOT / "public" / "p"

WORK_PX = 2400   # drawn at this size, then halved, which smooths the lamps
OUT_PX = 1200
USER_AGENT = "city-lights-renderer/0.1"
OVERPASS = "https://overpass-api.de/api/interpreter"
GIBS = "https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi"
GIBS_LAYER = "VIIRS_SNPP_GapFilled_BRDF_Corrected_DayNightBand_Radiance"
GIBS_DATES = ["2023-03-14", "2023-05-20", "2023-08-12", "2023-10-10", "2023-11-18"]

# Per road class: lamp spacing in metres, brightness, chance the road has white lamps.
STYLE = {
    "motorway": (22, 0.7, 0.45), "trunk": (22, 0.7, 0.45), "primary": (24, 0.7, 0.25),
    "secondary": (28, 0.6, 0.2), "tertiary": (32, 0.42, 0.15), "residential": (42, 0.22, 0.12),
    "unclassified": (45, 0.18, 0.12), "living_street": (45, 0.18, 0.1), "pedestrian": (35, 0.25, 0.3),
}
ROAD_FILTER = "^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|pedestrian|motorway_link|trunk_link|primary_link)$"
ORANGE, AMBER, WHITE = np.array([1.0, 0.56, 0.18]), np.array([1.0, 0.72, 0.36]), np.array([0.86, 0.92, 1.0])


def fetch(url, data=None, tries=4):
    """Download with a clear User-Agent. Waits 30 seconds after an error, as Overpass asks."""
    for attempt in range(tries):
        try:
            request = urllib.request.Request(url, data=data, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(request, timeout=300) as response:
                return response.read()
        except Exception as error:  # noqa: BLE001 - any network failure is retried the same way
            print(f"  download failed ({error}); waiting 30 s", flush=True)
            time.sleep(30)
    raise SystemExit(f"Gave up downloading {url}")


def roads(south, west, north, east):
    """Yield the roads in a box. The box is fetched as four quarters, one at a time,
    so no single download or parse is large. A road crossing a border arrives twice
    and is used once."""
    seen = set()
    mid_lat, mid_lon = (south + north) / 2, (west + east) / 2
    quarters = [(south, west, mid_lat, mid_lon), (south, mid_lon, mid_lat, east),
                (mid_lat, west, north, mid_lon), (mid_lat, mid_lon, north, east)]
    RAW.mkdir(parents=True, exist_ok=True)
    for index, (s, w, n, e) in enumerate(quarters, start=1):
        query = (f'[out:json][timeout:240][bbox:{s:.5f},{w:.5f},{n:.5f},{e:.5f}];'
                 f'way[highway~"{ROAD_FILTER}"];out geom qt;')
        raw = RAW / "roads.json"
        raw.write_bytes(fetch(OVERPASS, urllib.parse.urlencode({"data": query}).encode()))
        print(f"  streets {index}/4: {raw.stat().st_size / 1e6:.0f} MB", flush=True)
        ways = json.loads(raw.read_bytes())["elements"]
        raw.unlink()
        for way in ways:
            if way["id"] not in seen and "geometry" in way:
                seen.add(way["id"])
                yield way
        del ways
        time.sleep(5)


def brightness(south, west, north, east):
    """Real night-light brightness for the box: the median of five nights, 0 to 1."""
    nights = []
    for date in GIBS_DATES:
        url = (f"{GIBS}?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS={GIBS_LAYER}&STYLES=&CRS=EPSG:4326"
               f"&BBOX={south:.5f},{west:.5f},{north:.5f},{east:.5f}&WIDTH=256&HEIGHT=256&FORMAT=image/png&TIME={date}")
        try:
            night = Image.open(io.BytesIO(fetch(url)))
        except OSError:   # the server sometimes answers with an error page instead of a picture
            time.sleep(30)
            night = Image.open(io.BytesIO(fetch(url)))
        nights.append(np.asarray(night.convert("L"), dtype=np.float32) / 255)
    median = np.median(np.stack(nights), axis=0)
    large = Image.fromarray((median * 255).astype(np.uint8)).resize((WORK_PX, WORK_PX), Image.Resampling.BICUBIC)
    return gaussian_filter(np.asarray(large, dtype=np.float32) / 255, 16)


def render(name, lat, lon, km):
    half_lat = km / 111.32 / 2
    half_lon = half_lat / math.cos(math.radians(lat))
    south, north, west, east = lat - half_lat, lat + half_lat, lon - half_lon, lon + half_lon
    metres_per_px = km * 1000 / WORK_PX
    rng = np.random.default_rng(7)   # fixed seed: the same city always renders the same
    # Brightness first: it is five small downloads, so a NASA failure costs no street downloads.
    shade = brightness(south, west, north, east)

    xs, ys, powers, colours = [], [], [], []
    for way in roads(south, west, north, east):
        kind = way["tags"]["highway"].replace("_link", "")
        if kind not in STYLE:
            continue
        spacing, power, white = STYLE[kind]
        geometry = way["geometry"]
        x = (np.array([p["lon"] for p in geometry]) - west) / (east - west) * WORK_PX
        y = (north - np.array([p["lat"] for p in geometry])) / (north - south) * WORK_PX
        along = np.concatenate([[0], np.cumsum(np.hypot(np.diff(x), np.diff(y)))])
        if along[-1] == 0:
            continue
        step = spacing / metres_per_px
        at = np.arange(rng.uniform(0, step), along[-1], step)
        if len(at) == 0:
            continue
        xs.append(np.interp(at, along, x) + rng.normal(0, 0.35, len(at)))
        ys.append(np.interp(at, along, y) + rng.normal(0, 0.35, len(at)))
        powers.append(power * rng.uniform(0.6, 1.3, len(at)))   # lamps differ a little
        roll = rng.random()
        colour = WHITE if roll < white else (AMBER if roll < white + 0.3 else ORANGE)
        colours.append(np.tile(colour, (len(at), 1)))
    if not xs:
        raise SystemExit("No roads found: check the coordinates.")

    x, y = np.concatenate(xs), np.concatenate(ys)
    power, colour = np.concatenate(powers), np.concatenate(colours)
    inside = (x >= 0) & (x < WORK_PX - 1) & (y >= 0) & (y < WORK_PX - 1)
    x, y, power, colour = x[inside].astype(int), y[inside].astype(int), power[inside], colour[inside]
    print(f"  lamps: {len(x):,}", flush=True)

    # Shade by real brightness, scaled so each city's brightest districts reach full strength.
    shade = shade / max(float(np.percentile(shade, 98)), 0.05)
    power = power * (0.06 + np.clip((shade[y, x] - 0.25) / 0.65, 0, 1) ** 1.3)

    image = np.zeros((WORK_PX, WORK_PX, 3), np.float32)
    for channel in range(3):
        layer = np.zeros((WORK_PX, WORK_PX), np.float32)
        np.add.at(layer, (y, x), power * colour[:, channel])
        # A tight dot for each lamp, a soft halo, and a wide haze over dense districts.
        image[..., channel] = (gaussian_filter(layer, 0.8) * 3.4 + gaussian_filter(layer, 3.5) * 2.4
                               + gaussian_filter(layer, 22) * 2.2)
    image = 1 - np.exp(-image * 1.9)   # soft roll-off instead of clipping to white

    OUT.mkdir(parents=True, exist_ok=True)
    target = OUT / f"{name}.webp"
    picture = Image.fromarray((image * 255).astype(np.uint8)).resize((OUT_PX, OUT_PX), Image.Resampling.LANCZOS)
    picture.save(target, "WEBP", quality=82, method=6)
    print(f"  wrote {target.relative_to(ROOT)} ({target.stat().st_size / 1000:.0f} KB)", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("name")
    parser.add_argument("lat", type=float)
    parser.add_argument("lon", type=float)
    parser.add_argument("km", type=float)
    args = parser.parse_args()
    print(f"Rendering {args.name}", flush=True)
    render(args.name, args.lat, args.lon, args.km)
