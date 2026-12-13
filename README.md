# Nightglow

A daily browser game: name the city from its street lights. You get six guesses, and every wrong one turns the lights up.

**Play:** https://playnightglow.vercel.app

![Nightglow title screen](docs/img/screenshot.png)

## Features

- Three cities a day, the same for everyone, with a new day at local midnight. 113 puzzles so far.
- Each puzzle starts dark; every wrong guess brightens and widens the picture. After each guess the game shows the distance and direction to the answer.
- Guess from 34,149 cities (GeoNames), with autocomplete suggestions.
- Results with the city's map, stats and streaks, and a share text.
- Settings for units, reduced motion and stronger contrast.

## How the images are made

The pictures are **drawn**, not photographed. A Python pipeline (`pipeline/`) places lamps along OpenStreetMap roads, then shades them with NASA Black Marble night-light data. It renders one image per city. The browser makes the six brightness stages from that one image.

## Stack

- Game: React 19, TypeScript (strict), Vite, Vitest, the Astryx design system with a custom theme, Canvas.
- Data pipeline: Python (numpy, Pillow, scipy), OpenStreetMap Overpass API, NASA GIBS.
- Deployed on Vercel.

Rules and maths live in `src/lib/` as pure functions with unit tests. The plan and design notes are in `docs/`.

## Run it

```bash
npm install
npm run dev        # local server
npm test           # unit tests
npm run typecheck
npm run build
```

## Credits

City lights drawn from map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, shaded with NASA Black Marble night-light data. City names from [GeoNames](https://www.geonames.org/). Nightglow is not endorsed by NASA.

## How it was built

Designed and built by David Cuzmin, a first-year Computer Science student at the University of Bucharest, with AI-assisted development (Claude Code) for specs, code review and tests.
