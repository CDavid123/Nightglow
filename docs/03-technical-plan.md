# 03 Technical plan

Status words as in `00-questions-and-findings.md`.

## Stack

| Part | Choice | Status |
|---|---|---|
| Hosting | Cloudflare Pages, static, built from the private GitHub repo | decided |
| Build | Vite with TypeScript | proposed |
| UI | Open since 2026-11-11: see "Astryx" below. Was: no framework, plain TypeScript modules and one canvas. | open |
| Tests | Vitest for units, Playwright for one full game | proposed |
| Pipeline | Python, separate from the site (see `02-data-pipeline.md`) | proposed |
| Backend | None in version 1 | decided |

**Why no framework.** The game is one screen with about six states, three dialogs and a canvas. A framework would mostly manage things that do not change. Plain TypeScript keeps the bundle small and every line explainable in an interview. The cost is hand-written rendering for the guess list and dialogs, which is small. If the archive and later modes make state hard to follow, Preact (about 4 KB) is the upgrade path.

**Why not plain HTML and CSS without a build.** TypeScript catches mistakes in the date and distance maths, and Vite gives hashed file names and a dev server for almost no configuration.

## Astryx (open)

After this plan was written, David installed Astryx (Meta's React design system, `@astryxdesign/*` 0.7.13) in this repo and set a rule to use it for frontend work. That conflicts with "no framework" above and has to be settled before milestone 2.

Measured on the throwaway preview in `prototype/astryx-preview/` (one page, about a dozen components): **241 KB of JavaScript and 48 KB of CSS, compressed**. The budget below allows 60 KB for all HTML, CSS and JavaScript.

| Option | What it means | Trade-off |
|---|---|---|
| A. Astryx for controls, custom canvas and sheet | React app. Buttons, input, dialogs, lists from Astryx; the image, glass sheet and moons hand-built. | About 290 KB before the image, roughly five times the budget. The "under 2 seconds" target is at risk on phones. Astryx's "no raw div, no hex" rules do not fit the custom parts. |
| B. Astryx for secondary pages only | Game screen stays plain TypeScript. Stats, settings, about and archive pages use Astryx and load separately. | Two ways of building UI in one project. The game stays fast. |
| C. No Astryx in this project | As originally proposed. | Goes against David's new rule. |

Recommendation: B, or A if a real phone test shows the first image still appears in under 2 seconds. The size figure is from an untuned preview; a production build that imports fewer components may be smaller (unverified).

## Rendering the dial in the browser (proposed, changes the brief)

The brief asks for six pre-rendered images per puzzle. I recommend one image and a canvas:

| | Six images | One image, canvas dial |
|---|---|---|
| Download | Six files, or five wasted if the player wins early | One file |
| Animation | Cross-fade between two pictures | Continuous: light fades in as the frame widens |
| After-game exposure slider | Not possible | Free |
| Spoiling | Stage 6 is on the server either way | Same |
| Risk | None | Needs canvas; about 0.75 megapixels per frame, fine on phones in the prototype but untested on old devices |

Fallback: if the canvas cannot run, show the image at full exposure with a note. The pipeline can still export six stills for social posts.

## Architecture

```
src/
  main.ts          start-up: load today's puzzle, restore state
  daily.ts         local date -> puzzle number -> file hash
  geo.ts           distance, bearing, compass label
  game.ts          state machine: playing, won, lost
  dial.ts          canvas drawing and stage animation
  cities.ts        autocomplete search and name normalising
  storage.ts       versioned localStorage with migrations
  share.ts         share text
  stats.ts         streaks and distribution
  ui/              guess list, dialogs, settings
  styles/          tokens.css, base.css, components
public/
  p/               daily puzzle files (from the pipeline)
  cities.json
pipeline/          Python scripts, not shipped
data/              source tables for the pipeline
docs/
prototype/         throwaway work from planning
```

`daily.ts`, `geo.ts`, `share.ts`, `stats.ts` and `storage.ts` are pure functions with no browser calls, so they are easy to test.

## Data schemas

```ts
// localStorage key "nightglow", one JSON value
type Saved = {
  version: 1;
  settings: { units: "km" | "mi"; reducedMotion: boolean | null; safePalette: boolean };
  games: Record<number, { guesses: number[]; result: "won" | "lost" | "playing" }>; // key: puzzle number, values: city ids
  stats: { played: number; won: number; streak: number; bestStreak: number; lastWon: number | null; distribution: number[] };
  seenHowTo: boolean;
};
```

`storage.ts` reads the value, checks `version`, and runs migration functions in order (1 to 2, 2 to 3) before the game uses it. A value that cannot be read is kept under a backup key and replaced with defaults, so a bug cannot silently erase a streak twice.

Daily puzzle file: see `02-data-pipeline.md`.

## Testing

| Area | Tests |
|---|---|
| `daily.ts` | Puzzle number for dates around midnight, daylight-saving changes, year ends; same input gives same output |
| `geo.ts` | Known city pairs within 1 km; bearings for the eight compass points; the antimeridian; identical points |
| `share.ts` | Win in 1, win in 6, loss |
| `stats.ts` | Streak grows, breaks on a missed day, survives a replayed day |
| `storage.ts` | Empty, corrupt, old version migrates |
| End to end | One game: two wrong guesses, then the right one; reload keeps the result |

CI on GitHub Actions for every push: type-check, unit tests, build. The Playwright test runs in CI too.

## Performance budget (proposed)

| Item | Budget |
|---|---|
| First puzzle image visible | Under 2 s on a mid-range phone on 4G |
| HTML, CSS and JS, compressed | Under 60 KB |
| Fonts | Two files, under 60 KB total, self-hosted |
| Puzzle image | Under 350 KB |
| Total first load | Under 500 KB |
| City list | Loaded after the image, under 150 KB compressed |

The image is requested from the HTML head with a preload so it does not wait for JavaScript.

## Accessibility

- Every control reachable and usable by keyboard; visible focus ring in the airglow colour.
- The canvas has a text alternative that describes the stage. The game is inherently visual; this is stated on the about page.
- Autocomplete follows the ARIA combobox pattern. New hints are announced through a live region.
- Direction is an arrow plus words. Distance is text.
- Motion respects the system setting and has its own switch. With motion off, stages change instantly.
- Contrast figures are in `04-design.md`.

## Analytics (open)

The brief wants cookieless analytics with events for start, each guess, completion, result, share and return visits. Cloudflare Web Analytics is the obvious free choice but has no custom events ([FAQ](https://developers.cloudflare.com/web-analytics/faq/)).

| Option | Events | Cost | Trade-off |
|---|---|---|---|
| A. Cloudflare Web Analytics only | No | Free | Visits and pages only. No win rate or share rate. |
| B. A plus one small Pages Function that counts events | Yes | Free tier (limits unverified) | Adds a small backend, which the brief rules out for version 1. No personal data stored. |
| C. GoatCounter hosted | Yes | Free for non-commercial use (terms unverified) | Conflicts with later monetisation. |

Recommendation: B, because the launch metrics in `06-marketing.md` cannot be measured without events. It is about 30 lines of code, stores only counters, and needs no cookie or consent banner. David decides, since it bends the "no backend" rule.

## SEO and sharing

Title and description, Open Graph image (a stage 6 render with the wordmark, never today's city), favicon, `sitemap.xml`, `robots.txt`. The daily puzzle files are excluded from indexing.

## Deployment

1. Push to `main` on GitHub.
2. Cloudflare Pages builds with `npm run build` and serves `dist/`.
3. Add a `404.html`: Pages otherwise answers unknown paths with the home page and status 200.
4. Custom domain added in Cloudflare.

New puzzles ship as ordinary commits of files in `public/p/`.

## Legal and housekeeping

Drafts to be written during the launch milestone. None of this is legal advice.

| Item | Plan |
|---|---|
| Attribution | Footer line in `02-data-pipeline.md`, plus a credits section on the about page |
| Privacy page | Short: no accounts, no cookies, stats stay in the browser, what the analytics counts, who hosts the site (Cloudflare), a contact address |
| Terms page | Short: provided as is, no warranty, do not scrape or overload, content credits |
| Fonts | Self-hosted, so no visitor data goes to Google |
| Code licence | None published. The private repo is all rights reserved. |

**Get real advice on:** whether the event counter in option B needs any consent under GDPR and ePrivacy in Romania, and the tax and invoicing side before taking any money.
