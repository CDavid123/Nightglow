# 02 Data pipeline

Status words as in `00-questions-and-findings.md`. Everything here runs on David's laptop at build time. The live site loads only its own files.

## Sources and licences

| Data | Source | Licence and credit | Status |
|---|---|---|---|
| Streets | OpenStreetMap | ODbL. Credit "Map data from OpenStreetMap" with a link to openstreetmap.org/copyright, in the game view or credits ([OSMF guidelines](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines)) | decided |
| Brightness | NASA Black Marble through GIBS | CC0. Credit NASA; do not imply endorsement ([NASA guidance](https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-use-guidance)) | decided |
| City list | GeoNames | CC BY. Credit GeoNames with a link ([GeoNames export](https://www.geonames.org/export/)) | proposed |
| Astronaut photos | NASA JSC | Not copyrighted. Credit line plus photo number ([JSC FAQ](https://eol.jsc.nasa.gov/FAQ/default.htm)) | proposed, 1.1 |

The exact contents of the GeoNames city and alternate-name files are unverified; I read only the licence page.

**Attribution line for the site footer (draft):**
"City lights drawn from map data © OpenStreetMap contributors, shaded with NASA Black Marble night-light data. City names from GeoNames. Nightglow is not endorsed by NASA."

## Language: Python (proposed)

The prototype already uses numpy, Pillow and scipy. They cover everything: drawing, blurring, tone mapping. No GDAL is needed, because Black Marble comes from GIBS as a plain image for any bounding box. Node has no equivalent to numpy for this.

## Steps

### 1. City list
`pipeline/cities.py` reads GeoNames, keeps cities above a population threshold, and writes two files:
- `data/answers.csv`: candidate answer cities, hand-curated from the top of the list. Columns: id, name, country, lat, lon, population, frame km, difficulty, status.
- `data/guessable.json`: the larger autocomplete list (proposed: cities above about 100,000 people, a few thousand entries), with alternate names.

### 2. Image generation
`pipeline/render.py`, grown from `prototype/lamps.py`. For one city it:
1. Downloads the streets for the frame.
2. Downloads Black Marble brightness for the frame (five dates, median).
3. Places lamps along roads: spacing and brightness by road class, colour per road.
4. Shades by brightness, adds halo and haze, applies a soft roll-off.
5. Writes one colour image and deletes the raw downloads.

**Output (proposed):** one WebP per puzzle, 1200 by 1200 pixels. Expected size 200 to 350 KB (unverified; measure on the first 20 cities). The six stages are produced in the browser from this one file.

**Street downloads.** The public Overpass server asks for under 10,000 queries and under 1 GB a day for occasional use, and much less for regular use ([Overpass wiki](https://wiki.openstreetmap.org/wiki/Overpass_API)). Paris was 89 MB in one query. So:
- Throttle to about 8 cities a day, one query at a time, with a clear User-Agent, and wait 30 seconds after an error.
- Ask only for road geometry and the road class, not all tags (expected to shrink downloads; unverified).
- 150 cities take about three weeks of short daily runs. This fits alongside building the game.
- If Overpass is unreliable, fall back to regional extracts from Geofabrik filtered with osmium. That needs several GB of disk.

**Disk.** The laptop had 1.9 GB free on 2026-11-11. The pipeline processes one city, writes its image, and deletes the raw data before the next. David needs to free space before the bulk run.

### 3. Answer map
`pipeline/map.py` draws a labelled map of the same frame from the same OpenStreetMap data: roads in grey, water and parks filled, and labels for the river, districts and a few landmarks. One source, one style, one credit. (proposed)

Alternative: render tiles from a free tile provider at build time. Rejected for now: a second source with its own terms.

### 4. Facts
`data/facts.csv`: puzzle id, two sentences, source URL, reviewed flag. Claude drafts from the linked source; David reviews. A fact with no source or no review does not ship; the reveal screen then shows no fact.

### 5. Quality gate
`pipeline/review.html`, a local page. For each city: the image with a dial slider, the answer map, the fact, the difficulty rating. Buttons: approve, reject, re-crop (change centre or frame km and re-render). Decisions are saved to `data/answers.csv` through a small local script.

### 6. Schedule
`pipeline/schedule.py` shuffles approved puzzles with a fixed seed and then repairs the order until these hold:
- No two cities from the same country on consecutive days.
- At least four continents in any seven days.
- Difficulty follows the weekly pattern in `01-game-design.md`.

Output: `data/schedule.json`, an ordered list of puzzle ids. The order is append-only after launch. New puzzles go on the end, so past numbers never change.

### 7. Autocomplete
- Match on a normalised form: lower case, diacritics removed, punctuation removed. "București", "Bucuresti" and "Bucharest" all find the same city.
- Show the English name with the country. Show the local name in smaller text where it differs.
- Same-name cities are told apart by country, and by region where needed (Portland, Maine and Portland, Oregon).

## Keeping answers from casual spoiling (proposed)

The answer is always in the browser. The aim is only that nobody learns it by accident.

- One small JSON file per day, named by a hash of the puzzle number and a fixed salt. The site never serves a readable list of future answers.
- The image file has the same hashed name. No city name appears in any URL.
- Inside the daily file the city id is stored, not the name, and the name and fact are lightly scrambled until the game ends.
- The schedule file is not published.

A determined player can still read it all. That is accepted.

## File formats

```
public/p/<hash>.json   daily puzzle: id, lat, lon, frame km, stage table, scrambled name and fact
public/p/<hash>.webp   the puzzle image
public/p/<hash>-map.webp   the answer map
public/cities.json     guessable list: id, name, country, lat, lon, alternate names
```

## Launch target

150 approved puzzles at launch, 400 by day 120. (proposed; see `05-roadmap.md`)
