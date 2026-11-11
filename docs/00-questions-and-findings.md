# 00 Questions and findings

Written 2026-11-11. Status words: **decided** (David chose it), **proposed** (my recommendation, needs David's yes), **open** (not settled), **unverified** (I did not check it).

## David's answers

| Topic | Answer | Status |
|---|---|---|
| Budget | A domain only. Everything else free. | decided |
| Who codes | Claude writes small features and explains them; David reviews and tests. | decided |
| Deadline | None. Launch when the quality bar and friends test pass. | decided |
| Difficulty | Easy start, harder later. Famous cities first and early in each week. | decided |
| Repo | Private GitHub repo, all rights reserved for now. | decided |
| Accounts | None old enough. David creates new ones, so warm-up is planned before launch. | decided |
| Design | The priority of this project. Rich, animated, interactive, with depth. Direction comes from competitor research and prototypes, shown before building. | decided |
| Imagery | Drawn street lamps (below), not raw satellite data. | decided |
| Framing | The whole city is visible from stage 1. The dial is mostly brightness. | decided |

## Spike 1: imagery

### What I checked

| Source | Real resolution | Coverage | Licence | Verdict |
|---|---|---|---|---|
| NASA Black Marble yearly, VNP46A4 | 15 arc-seconds, about 500 m ([LAADS](https://ladsweb.modaps.eosdis.nasa.gov/missions-and-measurements/products/VNP46A4)) | Global, from 2012. Files about 92 MB each, HDF5, free Earthdata login. | CC0, credit NASA, no implied endorsement ([NASA data use guidance](https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-use-guidance)) | Too coarse alone for a city close-up |
| NASA GIBS layers (no login) | 500 m tile set ([GIBS capabilities file](https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/1.0.0/WMTSCapabilities.xml)) | `VIIRS_Night_Lights` and `VIIRS_Black_Marble` for 2012 and 2016; `VIIRS_SNPP_GapFilled_BRDF_Corrected_DayNightBand_Radiance` daily | Same NASA terms | Used for brightness shading |
| ISS astronaut photos | Street level in the best frames | Uneven. About 1.3% of night photos are georeferenced ([NightMatch paper](https://eol.jsc.nasa.gov/BeyondThePhotography/AutomatedGeolocalization/static/assets/pdf/2024_CVPRW_EarthVision_StreetLightsWIllGuideYou_NightMatch.pdf)). | Not copyrighted; credit "Image courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center" plus the photo number ([JSC FAQ](https://eol.jsc.nasa.gov/FAQ/default.htm)) | Optional extra on the reveal screen |
| EOG annual VIIRS night lights | 15 arc-seconds | Global, 2012 onward | The page says "many" products are CC BY 4.0, not all ([EOG](https://eogdata.mines.edu/products/vnl/)) | No gain over Black Marble |
| SDGSAT-1 Glimmer | 10 m | Partial | Research-gated, terms not found ([UN-SPIDER](https://un-spider.org/links-and-resources/data-sources/sdgsat-1-cbas)) | Rejected |
| OpenStreetMap streets | Vector, sharp at any zoom | Global, quality varies by country | ODbL, attribution required ([OSMF guidelines](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines)) | Used for the picture |

Luojia-1 and Jilin-1 were not checked (unverified).

### What the prototypes showed

- David's 500 m figure was right. At that resolution a frame under about 150 km is a soft blob.
- The ready-made 2016 layer `VIIRS_Night_Lights` is close to black and white: 89% of pixels are zero and bright areas clip. It cannot drive a brightness dial.
- The daily radiance layer keeps gradation. The median of five dates is clean, but city cores still clip.
- David did not like the satellite look. He preferred lights drawn from the street network, then asked for the whole city to be visible from the start.

### Decision (decided)

The puzzle image is **drawn**: individual lamps placed along OpenStreetMap roads, coloured orange, amber or white per road, and shaded by real Black Marble brightness so bright districts stay bright and parks and water stay dark. Paris used about 340,000 lamps. Prototype: `prototype/lamps.py` and `prototype/play-streets/`.

Consequences:

- It is a rendering, not a photograph. The game must say so plainly on the how-to-play and about pages.
- An astronaut photo can appear on the reveal screen where a good one exists (proposed, version 1.1).
- The brief's "brighter and wider" becomes "brighter, slightly wider". See `01-game-design.md`.

## Spike 2: difficulty

Not yet tested with people. Method (proposed):

1. Render 20 cities across the difficulty range with the real pipeline.
2. One static page: each city at stage 1, a text box, then the next stage on a wrong answer. It records the stage at which each tester got it and sends nothing anywhere; testers screenshot their final table.
3. Send to 8 to 10 friends. Target for an "easy" city: most solve by stage 3. For a "hard" city: about half solve by stage 6.
4. Tuning levers, in order: city choice, black point of stage 1, frame size, hints.

My expectation (unverified): street patterns are far more recognisable than satellite blobs, so the risk has moved from "too hard" to "too easy for famous cities". Rings, rivers and grids give cities away.

## Spike 3: name

- No game or app called Nightglow turned up in web searches for the name with "game", "app", and the genre. I did not search the App Store or Google Play directly (unverified).
- Existing night-city quizzes are static: [EarthSky](https://earthsky.org/earth/cities-at-night-from-space-quiz/), [JetPunk](https://www.jetpunk.com/user-quizzes/1313220/cities-at-night-satellite-view), and the citizen-science site [Lost at Night](https://space-awareness.org/en/games/lost-night).
- Daily daytime competitors: [Satle](https://satle.brendaninnis.ca), [Unzoomed](https://unzoomed.com), [SatPixel](https://satpixel.com), [Flyover](https://playflyover.com).
- Domains, by registry lookup (RDAP) and DNS on 2026-11-11. Prices not checked.

| Domain | Result |
|---|---|
| nightglow.com | Registered |
| nightglow.io | Has DNS records, so in use |
| playnightglow.com | Not registered |
| nightglowgame.com | Not registered |
| nightglow.game, nightglow.games | Not registered |
| nightglow.app, playnightglow.app | Not registered |
| nightglow.world, nightglow.day, nightglow.earth, nightglow.city, nightglow.fun | Not registered |
| nightglow.gg | No registry answer; unverified |

- Recommendation (proposed): `playnightglow.com`. A `.com` is usually the cheapest to renew and the "play" prefix is a known pattern for games.
- Fallback names: **Lights Below** (`lightsbelow.game` not registered, `lightsbelow.com` registered) and **Glowguess** (`glowguess.com` not registered).
- This is a report, not legal clearance. The word is also used by unrelated products.

## Design research

Phone-width screenshots of eight competitors on 2026-11-11:

- Worldle, Travle and Globle open on consent walls for more than a thousand ad vendors. Satle shows a banner ad. Unzoomed requires a Google sign-in.
- Flyover is the polished one: dark navy, a yellow-gold button, a geometric wordmark. That is close to the palette in the brief, so Nightglow needs to look different from it.
- MapTap and SatPixel lead with an interactive 3D globe.
- Opening for Nightglow: the first screen is the puzzle, with no wall, and the motion is the clue itself.

## Where I disagree with the brief

1. **Six pre-rendered stage images.** One source image with the dial applied in the browser is smaller and allows a continuous animation. See `03-technical-plan.md`. (proposed)
2. **400 puzzles at launch.** Launch with 150 reviewed puzzles and keep producing. See `05-roadmap.md`. (proposed)
3. **"Why it glows" facts.** With a drawn image the honest fact is about the city's shape: the river, the ring road, the grid. See `01-game-design.md`. (proposed)
4. **Analytics.** Cloudflare Web Analytics has no custom events ([FAQ](https://developers.cloudflare.com/web-analytics/faq/)), so it cannot track guesses or shares. See `03-technical-plan.md`. (open)
