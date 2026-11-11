"""Throwaway: draw a city as individual street lamps placed along OpenStreetMap roads,
shaded by NASA night-light brightness. Output is an RGB image, 30 km across."""
import json, math
import numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import gaussian_filter

LAT, LON, KM, PX = 48.8566, 2.3522, 30, 2400
M_PER_PX = KM * 1000 / PX
half_lat = KM / 111.32 / 2
half_lon = half_lat / math.cos(math.radians(LAT))
rng = np.random.default_rng(7)

# lamp spacing in metres, brightness, chance that a road uses white lamps instead of orange
STYLE = {"motorway": (22, 0.7, 0.45), "trunk": (22, 0.7, 0.45), "primary": (24, 0.7, 0.25), "secondary": (28, 0.6, 0.2),
         "tertiary": (32, 0.42, 0.15), "residential": (42, 0.22, 0.12), "unclassified": (45, 0.18, 0.12),
         "living_street": (45, 0.18, 0.1), "pedestrian": (35, 0.25, 0.3)}
ORANGE, AMBER, WHITE = np.array([1.0, 0.56, 0.18]), np.array([1.0, 0.72, 0.36]), np.array([0.86, 0.92, 1.0])

xs, ys, ws, cs = [], [], [], []
for way in json.load(open("paris-roads.json"))["elements"]:
    kind = way["tags"]["highway"].replace("_link", "")
    if kind not in STYLE or "geometry" not in way: continue
    spacing, power, white = STYLE[kind]
    g = way["geometry"]
    x = (np.array([p["lon"] for p in g]) - (LON - half_lon)) / (2 * half_lon) * PX
    y = ((LAT + half_lat) - np.array([p["lat"] for p in g])) / (2 * half_lat) * PX
    seg = np.hypot(np.diff(x), np.diff(y)); along = np.concatenate([[0], np.cumsum(seg)])
    if along[-1] == 0: continue
    step = spacing / M_PER_PX
    at = np.arange(rng.uniform(0, step), along[-1], step)
    if len(at) == 0: continue
    xs.append(np.interp(at, along, x) + rng.normal(0, 0.35, len(at)))
    ys.append(np.interp(at, along, y) + rng.normal(0, 0.35, len(at)))
    ws.append(power * rng.uniform(0.6, 1.3, len(at)))            # lamps differ a little
    roll = rng.random()
    colour = WHITE if roll < white else (AMBER if roll < white + 0.3 else ORANGE)
    cs.append(np.tile(colour, (len(at), 1)))
x, y, w, c = np.concatenate(xs), np.concatenate(ys), np.concatenate(ws), np.concatenate(cs)
keep = (x >= 0) & (x < PX - 1) & (y >= 0) & (y < PX - 1)
x, y, w, c = x[keep], y[keep], w[keep], c[keep]
print("lamps:", len(x))

# Real brightness from Black Marble, enlarged, so bright districts stay bright and parks stay dark
src = Image.open("/home/cuzmindavid/Projects/Nightglow/prototype/data/paris-median.png")
n = round(1600 * KM / 800); s = (1600 - n) // 2
shade = np.asarray(src.crop((s, s, s + n, s + n)).resize((PX, PX), Image.Resampling.BICUBIC).filter(ImageFilter.GaussianBlur(16)), np.float32) / 255
w = w * (0.06 + np.clip((shade[y.astype(int), x.astype(int)] - 0.22) / 0.6, 0, 1) ** 1.3)

out = np.zeros((PX, PX, 3), np.float32)
for ch in range(3):
    layer = np.zeros((PX, PX), np.float32)
    np.add.at(layer, (y.astype(int), x.astype(int)), w * c[:, ch])
    # a tight dot for the lamp, a soft halo, and a wide haze over dense districts
    out[..., ch] = gaussian_filter(layer, 0.8) * 3.4 + gaussian_filter(layer, 3.5) * 2.4 + gaussian_filter(layer, 22) * 2.2
rgb = 1 - np.exp(-out * 1.9)                                    # soft roll-off instead of clipping
Image.fromarray((rgb * 255).astype(np.uint8)).save("paris-lamps.jpg", quality=90)
Image.fromarray((rgb * 255).astype(np.uint8)).resize((1000, 1000), Image.Resampling.LANCZOS).save("paris-lamps-small.jpg", quality=88)
c0 = PX // 2 - 250
Image.fromarray((rgb[c0:c0 + 500, c0:c0 + 500] * 255).astype(np.uint8)).resize((1000, 1000), Image.Resampling.BICUBIC).save("paris-lamps-zoom.jpg", quality=88)
