"""Throwaway prototype: render six reveal stages for a few cities.

Source: NASA GIBS layer VIIRS_SNPP_GapFilled_BRDF_Corrected_DayNightBand_Radiance
(Black Marble daily radiance, about 500 m per pixel). Several dates are fetched
and their per-pixel median is used, which removes most single-night noise.

Usage: python render.py   (needs numpy and pillow)
Output: prototype/stages/<city>-<1..6>.jpg
"""
import io
import math
import pathlib
import urllib.request

import numpy as np
from PIL import Image

HERE = pathlib.Path(__file__).parent
DATA = HERE / "data"
OUT = HERE / "stages"
DATA.mkdir(exist_ok=True)
OUT.mkdir(exist_ok=True)

LAYER = "VIIRS_SNPP_GapFilled_BRDF_Corrected_DayNightBand_Radiance"
DATES = ["2023-03-14", "2023-05-20", "2023-08-12", "2023-10-10", "2023-11-18"]
SOURCE_KM = 800      # width of the downloaded square
SOURCE_PX = 1600     # 800 km / 1600 px = 500 m per pixel, the data's real resolution
OUT_PX = 720         # size of each stage image

CITIES = {
    "bucharest": (44.4268, 26.1025),
    "paris": (48.8566, 2.3522),
    "chicago": (41.8781, -87.6298),
}

# (frame width in km, black point 0..1). Each stage is wider and shows dimmer light.
STAGES = [(60, 0.80), (100, 0.62), (170, 0.45), (280, 0.30), (460, 0.17), (760, 0.07)]

# Colour ramp from background to warm white, as (position, (r, g, b)).
RAMP = [(0.0, (7, 10, 18)), (0.35, (122, 74, 22)), (0.7, (232, 168, 74)), (1.0, (255, 240, 205))]


def fetch(lat, lon, date):
    half_lat = SOURCE_KM / 111.32 / 2
    half_lon = half_lat / math.cos(math.radians(lat))
    bbox = f"{lat - half_lat:.5f},{lon - half_lon:.5f},{lat + half_lat:.5f},{lon + half_lon:.5f}"
    url = (
        "https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap"
        f"&VERSION=1.3.0&LAYERS={LAYER}&STYLES=&CRS=EPSG:4326&BBOX={bbox}"
        f"&WIDTH={SOURCE_PX}&HEIGHT={SOURCE_PX}&FORMAT=image/png&TIME={date}"
    )
    with urllib.request.urlopen(url, timeout=120) as response:
        image = Image.open(io.BytesIO(response.read())).convert("L")
    return np.asarray(image, dtype=np.float32) / 255.0


def source(name, lat, lon):
    cache = DATA / f"{name}-median.png"
    if cache.exists():
        return np.asarray(Image.open(cache), dtype=np.float32) / 255.0
    median = np.median(np.stack([fetch(lat, lon, d) for d in DATES]), axis=0)
    Image.fromarray((median * 255).astype(np.uint8)).save(cache)
    return median


def colourise(value):
    positions = [p for p, _ in RAMP]
    channels = [np.interp(value, positions, [c[i] for _, c in RAMP]) for i in range(3)]
    return np.stack(channels, axis=-1).astype(np.uint8)


def render(name, light):
    for number, (km, black) in enumerate(STAGES, start=1):
        size = round(SOURCE_PX * km / SOURCE_KM)
        start = (SOURCE_PX - size) // 2
        crop = light[start:start + size, start:start + size]
        crop = np.asarray(
            Image.fromarray((crop * 255).astype(np.uint8)).resize((OUT_PX, OUT_PX), Image.BICUBIC),
            dtype=np.float32,
        ) / 255.0
        value = np.clip((crop - black) / (1 - black), 0, 1) ** 0.8
        Image.fromarray(colourise(value)).save(OUT / f"{name}-{number}.jpg", quality=82)


for city, (lat, lon) in CITIES.items():
    render(city, source(city, lat, lon))
    print("rendered", city)
