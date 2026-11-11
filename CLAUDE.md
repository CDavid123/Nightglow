# Nightglow

A daily browser game: name a city from its street lights, which brighten with each guess. Solo project by David, a first-year computer science student, with Claude as the main collaborator.

## Read first

- `NIGHTGLOW_BRIEF.md`: the original brief.
- `docs/00` to `docs/07`: the plan. Where the docs and the brief disagree, the docs are newer.
- Items marked **proposed** or **open** in the docs are not settled. Ask David before building on them.

## Current phase

Planning is finished. **Do not scaffold the app or write game code until David says "start building".** `prototype/` is throwaway work from planning and is not the app.

## How to work

- **Small steps.** One feature at a time, then stop so David can test it.
- **Explain before writing.** Say what a new file is for before creating it, and summarise changes after. David must be able to explain every line in an interview.
- **Design is the priority.** Show a prototype or mockup before building any visual change. Use the `frontend-design` skill for all UI work. David dislikes harsh yellow on black, gradient cards with pills, and anything that looks templated.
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

- TypeScript, strict. Pure logic (`daily`, `geo`, `share`, `stats`, `storage`) has no browser calls and has unit tests.
- Run type-check and tests before saying a step is done. Check the result before committing.
- Small commits with plain messages.
- Pipeline scripts are Python and live in `pipeline/`. They process one city at a time and delete raw downloads, because the laptop's disk is small.
- OpenStreetMap downloads: one query at a time, a clear User-Agent, wait 30 seconds after an error, about 8 cities a day.

## Machine notes

- `sudo` needs David. Ask him to run it with `! command`.
- Check `df -h /` before downloading or building anything large.
- Browser tests: `playwright-core` with the Chromium already in `~/.cache/ms-playwright/`. Headless `--virtual-time-budget` screenshots do not run canvas animations.
