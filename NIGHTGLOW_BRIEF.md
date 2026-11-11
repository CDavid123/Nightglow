# Nightglow: project brief and planning prompt

You are helping me plan and then build **Nightglow**, a daily browser game. I am a solo developer (a computer science student) working in my spare time with you as my main collaborator. This file is the full brief. Read all of it before doing anything.

## Your task right now: plan, do not code

1. Read this brief end to end.
2. Ask me every question whose answer would change the plan (group them, most important first). Wait for my answers.
3. Run the research spikes in "Open risks" below and report what you found, with links.
4. Then write the planning documents listed under "Deliverables" into `docs/`.
5. Stop and wait for my approval. Do not scaffold the app or write game code until I say "start building".

Where this brief gives a decision, follow it. Where it says "propose", give me two or three options with a recommendation and the trade-offs. If you think a decision in this brief is wrong, say so plainly and explain why before planning around it.

---

## 1. The game in one paragraph

Every day, everyone in the world gets the same mystery city, shown only as its lights at night seen from space. You have six guesses. Each wrong guess reveals more: the image gets brighter and wider, and you are told how far and in which direction the real city is from your guess. When the round ends you see the answer on a labelled map, a short fact about why the city glows the way it does, your stats, and a spoiler-free result you can share.

Reference points: Wordle (daily ritual, one puzzle, shareable grid), Worldle and Satle (geography guessing with distance and direction hints), Flyover at playflyover.com (the polish level and "learn to read cities" feel I want).

## 2. Why this can stand out

Daytime satellite city guessing is already crowded (Satle, SatZoom, City Zoom, Unzoomed all use six guesses plus zoom-out plus distance and direction). Night lights currently exist only as static quizzes. Nightglow must not feel like "Satle with a dark filter". Its identity comes from:

- **The brightness dial.** The puzzle starts dim: only the brightest core of the city is visible. Each guess raises the exposure so dimmer suburbs, highways and neighbouring towns fade in, while the frame also widens. Light is the clue, not just zoom.
- **The look.** Near-black background, warm gold light, calm and minimal. Every screenshot should be recognisable as Nightglow.
- **The reveal.** The answer screen teaches something: why the river is dark, why the port blazes, why the border is visible from space.
- **Moon-phase sharing.** Results are shared as moon emojis instead of coloured squares.

Propose refinements to these, and one or two further differentiators, in the game design document.

## 3. Core rules (decided)

- One puzzle per day, the same for everyone, chosen deterministically from the date. Propose whether the day rolls over at local midnight or UTC midnight, with reasons.
- Six guesses. A guess is picked from an autocomplete list of cities (name plus country), never free text.
- After each wrong guess: distance in km (with a miles setting), a compass direction arrow, and the next reveal stage (brighter and wider).
- Six reveal stages. Propose the exact brightness threshold and frame width for each stage after the imagery spike.
- Win or lose, show: the city name and country, a labelled map of the same frame, a two-sentence "why it glows" fact, time until the next puzzle, stats, and the share button.
- Stats stored locally: games played, win rate, current streak, best streak, guess distribution.
- Share text, for example:
  `Nightglow #142 3/6` followed by a row such as `🌑🌒🌕` and the site link. No spoilers.
- No account and no sign-up for version 1.

## 4. Features by phase

**Version 1 (launch):** daily puzzle, brightness dial, hints, reveal screen, local stats and streaks, share, how-to-play modal, settings (km or miles, reduced motion, colour-blind safe palette), mobile-first responsive layout, basic analytics, about and privacy pages.

**Version 1.1:** archive of past puzzles, practice mode with random cities, hard mode (no distance or direction), light sound design with a mute toggle.

**Later, only if the game gets traction:** "then and now" bonus round comparing the same city's lights in two different years, themed weeks (capitals, islands, borders, megacities), country-by-night mode, accounts with cross-device streaks, friend leaderboards, translations (Romanian first), an installable PWA.

Challenge this split if you think something is in the wrong phase.

## 5. Open risks: research these first and report back

**Risk 1, imagery (the biggest one).** I believe NASA's Black Marble night-lights product is free to use and is served through NASA GIBS, but its resolution is roughly 500 m per pixel, which may be too coarse for a tight city close-up. Do not trust my numbers: verify them. Then evaluate and compare:

- NASA Black Marble / VIIRS Day-Night Band (which products, which years, real resolution, how to download, licence and required credit line).
- NASA astronaut photographs of cities at night from the ISS (much sharper, but coverage is uneven; check the licence and how to find and georeference them).
- Any other open high-resolution night-light source you can find. Check licences carefully and reject anything not clearly free for a public, possibly monetised website.

For each source, tell me the resolution, coverage, licence, effort, and what the first reveal stage would actually look like. If a tight close-up is impossible with free data, propose how the game adapts (for example starting at metro-region scale, where the city's overall shape, coastline and satellite towns are the clue). Build a tiny throwaway prototype of one city's six stages so I can judge it with my eyes before we commit.

**Risk 2, difficulty.** Night-light blobs may be much harder to recognise than daytime imagery. Propose how to test difficulty cheaply (for example, a page with 20 sample cities I can send to friends) and how to tune it: city selection, starting frame, a difficulty rating per puzzle, easier cities early in the week.

**Risk 3, name.** A quick search found no game called Nightglow, but the word is used by unrelated apps and a beer brand, and it is also an atmospheric science term. I have not checked domains. List available domain options (playnightglow.com, nightglow.game, nightglow.app and others), check for conflicting games or apps again, and suggest two fallback names in case we need one. You cannot give legal clearance, so just report what you find.

## 6. Data and content pipeline

Plan a repeatable, scripted pipeline, because I will not hand-edit hundreds of puzzles:

1. **City list.** Choose an open dataset (for example GeoNames or Natural Earth; check licences). Select candidate cities by population, brightness and recognisability. Target 400 or more launch puzzles so the game runs over a year without repeats.
2. **Image generation.** A script that, for a city's coordinates, renders the six reveal stages as optimised static images (propose format and size; they must load fast on a phone). Everything is pre-rendered at build time. The live site must never depend on a third-party tile server.
3. **Answer map.** A labelled map of the same frame for the reveal screen. Propose a free source and its attribution rules.
4. **Facts.** A short "why it glows" fact per city. You may draft these, but each needs a source link and I will review them. Never invent facts.
5. **Quality gate.** A local review page where I can flip through every puzzle, see all six stages, and approve, reject or re-crop.
6. **Schedule.** A shuffled, fixed order with rules: no two cities from the same country on consecutive days, a mix of continents each week, difficulty varied across the week.
7. **Autocomplete list.** The guessable list should be larger than the answer list. Handle alternate names, diacritics and local spellings (București and Bucharest must both work).

Also plan how answers are kept from casual spoiling (the answer will inevitably be in client-side data; propose a proportionate approach, not real security).

## 7. Technical direction

Constraints: simple, cheap, fast, and maintainable by one person. Prefer boring technology and few dependencies. No backend in version 1.

- **Hosting:** static site on Cloudflare Pages (I have used it before). Propose the build setup.
- **Front end:** propose a stack and justify it against a plain HTML/CSS/TypeScript alternative. My default expectation is Vite with TypeScript and a light UI layer. Explain any framework you add.
- **State:** localStorage with a versioned schema and a migration path, so streaks survive updates.
- **Pipeline scripts:** propose the language (Python or Node) based on which has the better geospatial tooling for the chosen imagery.
- **Performance budget:** first puzzle image visible in under 2 seconds on a mid-range phone on 4G; total page weight target to be proposed by you.
- **Accessibility:** keyboard playable, screen-reader labels, visible focus, sufficient contrast on the dark theme, reduced-motion support, hints never conveyed by colour alone.
- **Testing:** unit tests for the daily selection, distance and bearing maths, share text and stats logic. A small end-to-end test of one full game.
- **Analytics:** privacy-friendly and cookieless. Define the events to track: puzzle started, each guess, completed, result, shared, returning visitor.
- **SEO and sharing:** good title and description, an Open Graph image, a favicon, a sitemap.
- **Repo hygiene:** a `CLAUDE.md` with project conventions, small commits, a README, a simple CI check (type-check, tests, build).

## 8. Design direction

- Mobile first. Most players will arrive from a link on their phone.
- Palette: near-black blue background, warm gold for light and primary actions, soft off-white text, muted grey-blue for secondary text. Propose exact values that pass contrast checks.
- Type: a clean geometric display face for the wordmark and headings, a neutral sans for body text.
- Motion: the brightness change between stages should feel like eyes adjusting to the dark. Slow, smooth, and skippable.
- Layout of the main screen, top to bottom: header (wordmark, puzzle number, stats, help), the image with its stage label, six moon indicators, the list of guesses with distance and direction, the guess input and button.
- No ads, pop-ups or cookie walls at launch. The first screen is the puzzle.

Propose the screen list (game, how to play, stats, result and share, archive, about) and describe each state.

## 9. Launch and marketing plan

I have no budget beyond a domain, and no audience. Plan for organic growth:

- **Positioning:** one sentence, a tagline, and three alternative taglines to test.
- **Pre-launch:** a soft launch with friends to tune difficulty; a short list of things that must be true before public launch.
- **Launch channels, with a tailored post drafted for each and the rules of each community checked:** Reddit (geography, maps, web games and space communities), Hacker News "Show HN", Product Hunt, directories of Wordle-like daily games, geography and map newsletters and blogs, teachers and classroom communities.
- **Short video:** a plan for TikTok, Reels and Shorts. The format is the reveal itself: a dark screen brightening until the city becomes obvious. Give me 10 video ideas and a repeatable template I can produce quickly.
- **Built-in virality:** the share text, a "challenge a friend" link, an Open Graph image, and a daily social post that can be generated automatically from the puzzle data.
- **Retention:** streaks, an optional daily reminder (propose the lightest possible approach), the archive, themed weeks.
- **SEO:** target phrases, a small set of useful content pages (for example a gallery explaining famous cities at night), and how to avoid thin content.
- **Metrics and targets:** define what success looks like at 1 week, 1 month and 3 months (daily players, day-1 and day-7 return rate, share rate), and what I should change if the numbers are bad.
- **Calendar:** a week-by-week plan for the first 8 weeks after launch.

## 10. Money (later, not at launch)

Do not build monetisation into version 1. In the roadmap, compare options for later: a one-time or subscription archive and extras, a donation link, a single tasteful sponsor slot, merchandise such as prints. Note what each would require technically and legally, and at what traffic level it becomes worth doing. Include the running costs I should expect (domain, hosting, anything else).

## 11. Legal and housekeeping

List what I need and draft it where you can: imagery and map attribution lines, a short privacy page matching the analytics choice (I am in the EU, so consider GDPR), a simple terms page, and the licence for my own code. Flag anything where I should get real legal advice. Do not present your own summary as legal clearance.

## 12. Deliverables

Write these into `docs/`, each concise and concrete, with decisions marked as decided, proposed, or open:

1. `docs/00-questions-and-findings.md`: my answers to your questions and the results of the three research spikes.
2. `docs/01-game-design.md`: rules, reveal stages, scoring and sharing, difficulty model, every screen and state, edge cases (midnight rollover, clock changes, replaying, clearing storage).
3. `docs/02-data-pipeline.md`: sources, licences, scripts, review flow, schedule rules, file formats.
4. `docs/03-technical-plan.md`: stack, architecture, folder structure, data schemas, testing, performance budget, deployment.
5. `docs/04-design.md`: palette, type, components, motion, accessibility notes.
6. `docs/05-roadmap.md`: milestones from prototype to launch to version 1.1, each broken into small tasks with an acceptance check and a rough effort estimate, in the order you recommend building them. Assume roughly 8 to 10 hours a week from me.
7. `docs/06-marketing.md`: everything in section 9, including drafted posts.
8. `docs/07-risks.md`: the top risks, how likely and how bad each is, and what we do about it.
9. `CLAUDE.md`: working conventions for future sessions in this repo.

## 13. How I want you to work

- Be direct. If an idea of mine is weak, say so and suggest something better.
- Prefer the simplest thing that works. Do not add libraries, services or abstractions without a reason I would agree with.
- Verify facts about data sources, licences and tools by checking them, and link what you checked. Say clearly when something is unverified.
- Keep documents short enough that I will actually read them.
- When you finish the planning documents, give me a one-screen summary: the plan in five lines, the three biggest risks, and the first three tasks.
