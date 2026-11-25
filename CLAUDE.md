# Nightglow

A daily browser game: name a city from its street lights, which brighten with each guess. Solo project by David, a first-year computer science student, with Claude as the main collaborator.

## Read first

- `NIGHTGLOW_BRIEF.md`: the original brief.
- `docs/00` to `docs/07`: the plan. Where the docs and the brief disagree, the docs are newer.
- Items marked **proposed** or **open** in the docs are not settled. Ask David before building on them.
- Settled on 2026-11-11: React and Astryx for the whole game, a custom Nightglow theme, one image per puzzle with the dial in the browser, local-midnight rollover, 150 puzzles at launch.
- Settled on 2026-11-13: the interface was redone. Pure black page, one typeface (Geist), one accent (ice blue `#a8d4ff`), the "Stage" layout, and one giant word per screen. `docs/04-design.md` describes it.

## Current phase

The redesign of 2026-11-13 is built in four checkpoints: theme and title screen, game screen, result screen, then dialogs, favicon and share image.

- Layout ("Stage"): at 1100px and wider (and at least 4:3), the question and guess box on the left, the city in the middle fading into the black page, six guess rows on the right. Narrower, the picture is on top and the guess box is fixed to the bottom. No header bar.
- Title screen with the giant wordmark, six guess rows, result with the giant city name, brightness slider and Lights/Map switch, stats, how to play, settings (units, reduce motion, stronger contrast), and the About, Privacy and Terms texts in one dialog (`InfoDialog.tsx`).
- Guess input: Enter guesses the fully typed name, or else the top suggestion; the arrow keys choose another suggestion (David, 2026-11-13).
- Guessable cities: the hand-written answers in `src/data/cities.ts` plus `public/cities.json` (34,149 cities from GeoNames, built by `pipeline/cities.py`, loaded after the first screen).
- Under `npm run dev` only, `?n=3` plays puzzle 3 and the result shows a "Next city (testing only)" button.

Open before launch: an accessibility pass, a contact address in the privacy text, a share image that does not show a puzzle answer, and the full domain in `og:image`. Stop after each step so David can test.

`prototype/` is throwaway work from planning and is not the app.

## Stack

- React 19 and Astryx 0.7.15, built with Vite, in TypeScript. Tests with Vitest.
- `src/lib/`: rules and maths as pure functions with tests. `src/components/`: React components. `src/data/`: the city and puzzle lists. `src/themes/nightglow/`: the Astryx theme.
- `pipeline/render.py`: renders one city's image into `public/p/`. `pipeline/map.py`: draws its labelled map. `pipeline/cities.py`: builds the world city list. `pipeline/batch.py`: the daily batch; renders the next 8 candidates from `data/answers.csv` and records them in `answers.csv`, `src/data/puzzles.ts` and `src/data/cities.ts`. Each new puzzle then needs its note and source written by hand. `pipeline/order.py` (run by `batch.py` at the end) puts the puzzles of days not yet started anywhere into easy, medium, hard order within each day; deploy the same day.
- Commands: `npm run dev`, `npm run typecheck`, `npm test`, `npm run build`.

## Astryx in this project

- Use Astryx components for everything they cover: layout stacks, text, headings, buttons, the city picker (`Typeahead`), lists, and later dialogs and sheets. Read `npx astryx component <Name>` before using one.
- Colours and type come from the Nightglow theme (`src/themes/nightglow/nightglowTheme.ts`). After editing it run `npx astryx theme build src/themes/nightglow/nightglowTheme.ts`. Never hand-edit `astryx-themes.js` or the built theme files.
- **Agreed exceptions** to the "no raw elements, no CSS file" rules below: the canvas image (`Dial.tsx`), the moons (`Moons.tsx`), the direction arrow, and the giant type and page frame in `src/styles/game.css`. Astryx has no component for these. Keep new exceptions out unless David agrees. `astryx doctor` reports them as warnings; that is expected.

## How to work

- **Small steps.** One feature at a time, then stop so David can test it.
- **Explain before writing.** Say what a new file is for before creating it, and summarise changes after. David must be able to explain every line in an interview.
- **Design is the priority.** Use the `frontend-design` skill and Astryx together for all UI work: design the look first, then build it as a working screen in the app with Astryx components and the theme. Do not show separate HTML mockups. David dislikes harsh yellow on black, gradient cards with pills, and anything that looks templated.
- **Keep it simple.** No new library, service or abstraction without asking David first.
- **Free only.** The budget is the domain. Do not suggest paid services.
- **Verify, then claim.** Check licences, data sources and tools at the source and link them. Mark anything unchecked as unverified.
- **English** in code, comments and UI text.
- **Private by default.** Ask before making anything public.
- David may be on his phone. Local file paths are no use there; publish previews as a private artifact or send images.

## Decisions that are easy to get wrong

- The puzzle image is **drawn**, not a photograph: lamps along OpenStreetMap roads, shaded by NASA Black Marble brightness. The game must say so.
- The **whole city is visible from stage 1**. The dial is mostly brightness; the frame widens only about 20%.
- Hints are never conveyed by colour alone.
- No ads, pop-ups, cookie walls or accounts in version 1.
- Attribution for OpenStreetMap, NASA and GeoNames must stay visible. See `docs/02-data-pipeline.md`.

## Conventions

- TypeScript, strict. Pure logic in `src/lib/` has no browser calls and has unit tests beside it.
- Run type-check and tests before saying a step is done. Check the result before committing.
- Small commits with plain messages.
- Pipeline scripts are Python and live in `pipeline/`. They process one city at a time and delete raw downloads, because the laptop's disk is small.
- OpenStreetMap downloads: one query at a time, a clear User-Agent, wait 30 seconds after an error, about 8 cities a day.

## Machine notes

- `sudo` needs David. Ask him to run it with `! command`.
- Check `df -h /` before downloading or building anything large.
- Browser tests: `playwright-core` with the Chromium already in `~/.cache/ms-playwright/`. Headless `--virtual-time-budget` screenshots do not run canvas animations.

<!-- ASTRYX:START -->
Astryx v0.7.15 · 174 components
CLI: run every command as `npx astryx <cmd>` (shown below as `astryx ...`).

SETUP (once, in app entry e.g. main.tsx) — without these, components render unstyled:
  import "@astryxdesign/core/reset.css";
  import "@astryxdesign/core/astryx.css";

WORKFLOW — start every page from a template, never from scratch:
1. `astryx build "<idea>"` — names the template to scaffold from and the parts it lacks.
2. `astryx template <name> <path>` — scaffold it; keep its frame, gap and padding; replace the content.
3. `astryx template <Block>` for parts it lacks; `astryx component <Name>` to read props before using one.
Changing an existing page? Keep it: skip step 2 and add blocks/components inside its sections.
Before you deliver a build, run `astryx doctor --built <dir>`; don't deliver it if it fails.

RULES:
- No <div> — components handle all layout and spacing.
- Read `astryx docs layout` before changing a template's frame.
- Dense data = rows (Table, List/Item), not Card-wrapped lists. Badge = counts only.
- Style with component props first, then tokens (var(--color-*|--spacing-*|--radius-*)). No raw hex/px. No StyleX/Tailwind compiler here — don't use xstyle/utility classes directly. Some templates use StyleX and need a compiler plugin; see `astryx docs styling-overview`.
- Palettes and custom colors go through the theme, never :root overrides. Run `astryx theme add <slug>` to import; `theme eject <slug>` only forks source. See `astryx docs theme`.
- SELF-CHECK: re-read the file; replace any raw <div>/<span>, imported .css/@apply, or hardcoded #hex/px with the component or a token.

`astryx help` lists every command. Key ones beyond the workflow:
  search "<query>"   find any component / hook / doc / template
  discover <words>   integrations you could add
  docs <topic>       getting-started, principles, tokens, theme … (`astryx docs` lists all)
  docs cli           commands and API reference
  docs authoring     build an integration package, and every field it holds
  upgrade --from <old version> --apply   run after a dependency bump
<!-- ASTRYX:END -->

- **Play-through test mode (2026-11-15; since 2026-11-25 only under `npm run dev` or on localhost):** open `/?n=1` (any puzzle number) to play that puzzle as a fresh unsaved game with the test bar (Prev, Next, Random, Solve); after a game, "Next city (testing only)" goes to the next puzzle. Test games never touch saved games or stats. Remove with the other `TEMPORARY TEST MODE` lines when David says so.

## Cities a day (2026-11-15)
- Until 15 November 2026 a day had one city. From 16 November 2026 (day 6, `SWITCH_DAY` in `src/lib/daily.ts`) a day has `PER_DAY` = 3 cities, taken in schedule order (puzzles 6, 7, 8, then 9, 10, 11, and so on; earlier puzzles keep their numbers). `puzzleNumbersForDay(day)` and `dayOfPuzzle(puzzle)` convert between the two.
- `App` picks the day's first unfinished city and renders one `Round` per city; "Next city (2 of 3)" moves on without the title screen. After the last city: "Share today" (one text with three lines of moons, `dayShareText`) and the countdown to the next day.
- Streak counts days with at least one win (`computeStats` takes today's **day** number). A day whose cities are all lost resets it; a loss does not end today while cities remain.
- Render at least 3 cities a day on average (one batch of 8 about every 3 days), or the schedule wraps.
- Fixed 2026-11-15: the share text ended in `./` because the relative base was glued to the origin; `siteUrl` resolves it properly.

