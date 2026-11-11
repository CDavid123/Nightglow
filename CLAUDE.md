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

<!-- ASTRYX:START -->
Astryx v0.7.13 · 174 components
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
