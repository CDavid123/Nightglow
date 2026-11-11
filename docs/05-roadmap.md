# 05 Roadmap

Assumes 8 to 10 hours a week from David, with Claude writing and David reviewing. Estimates are David's hours: reading, testing, deciding. They are rough. Total to public launch: about 110 hours, or 12 to 14 weeks.

Every task ends with David testing it. Nothing in milestone 2 onward starts before David says "start building".

## Milestone 0: planning (done except the last two)

| Task | Acceptance | Hours |
|---|---|---|
| Brief, questions, research, prototypes | `docs/` written; prototypes in `prototype/` | done |
| David reads the documents and settles the proposed and open items | Each has a yes, no or change | 2 |
| Buy the domain, create the private GitHub repo | Domain resolves; repo exists | 1 |

## Milestone 1: prove the pipeline and the difficulty (3 weeks)

| Task | Acceptance | Hours |
|---|---|---|
| Free disk space | At least 10 GB free | 1 |
| `pipeline/render.py` for any city, with trimmed street downloads | Three cities of different sizes render with one command each; raw data deleted after | 4 |
| Per-city frame fitting | A sprawling city and a compact city both show their whole urban area | 3 |
| Render 20 test cities | 20 images, each under 350 KB | 3 |
| Review page | Flip through all 20, approve or re-crop | 4 |
| Friends test page | One link; 8 testers finish it | 4 |
| Tune stages and ratings from results | Easy cities mostly solved by stage 3 | 3 |

**Gate:** if famous cities are solved at stage 1 by nearly everyone, lower the stage 1 brightness or tighten city choice before going on.

## Milestone 2: game core (3 weeks)

| Task | Acceptance | Hours |
|---|---|---|
| Vite and TypeScript scaffold, CI, `CLAUDE.md` updated | Push runs type-check, tests and build | 2 |
| `daily.ts` and `geo.ts` with tests | Tests pass, including midnight and daylight-saving cases | 4 |
| Dial canvas from the prototype | Stage changes match the prototype on a real phone | 4 |
| City search with alternate names | "bucuresti" and "Bucharest" both find Bucharest | 4 |
| Game loop: guesses, hints, win, loss | A full game works by keyboard only | 5 |
| Storage with versioning; restore mid-game | Reload keeps the game; a corrupt value recovers | 4 |
| Stats and share text with tests | Numbers match hand-played games | 3 |
| End-to-end test | Passes in CI | 2 |

## Milestone 3: design (3 weeks)

| Task | Acceptance | Hours |
|---|---|---|
| Prototype the ideas in `04-design.md` | David picks which to keep | 4 |
| Build the chosen direction: tokens, sheet, moons, rows | Matches the approved prototype on a phone | 8 |
| Reveal screen with map, fact, countdown | Win and loss both look finished | 5 |
| How to play, stats, settings dialogs | All reachable by keyboard | 5 |
| Motion pass and reduced motion | Each row of the motion table works and can be turned off | 3 |
| Accessibility pass | Screen-reader run-through of one game; contrast checked on screenshots | 3 |

## Milestone 4: content (runs alongside 2 and 3)

| Task | Acceptance | Hours |
|---|---|---|
| Curate 200 candidate cities | `data/answers.csv` filled | 4 |
| Render in daily batches of about 8 | 150 or more rendered | 5 |
| Review and rate | 150 approved | 6 |
| Facts drafted, sourced, reviewed | 150 reviewed facts | 8 |
| Answer maps | 150 maps | 3 |
| Schedule | Rules in `02-data-pipeline.md` verified by a script | 2 |

## Milestone 5: launch preparation (2 weeks)

| Task | Acceptance | Hours |
|---|---|---|
| Analytics as decided | Events appear for a test game | 3 |
| About, privacy, terms, credits | Pages live; attribution visible | 3 |
| Open Graph image, favicon, sitemap, 404 page | Link preview looks right in a chat app | 2 |
| Performance check on a real phone on mobile data | Budget in `03-technical-plan.md` met | 2 |
| Soft launch to friends for one week | 10 people play at least three days; no blocking bugs | 3 |
| Social accounts created and warmed up | See `06-marketing.md` | 4 |

## Milestone 6: public launch and first 8 weeks

See the calendar in `06-marketing.md`. Keep rendering and reviewing so there are 400 puzzles by day 120.

## Version 1.1 (after launch, about 4 weeks)

Archive, practice mode, hard mode, sound with a mute switch, astronaut photos on the reveal.

## Phase split: changes to the brief (proposed)

- **Challenge-a-friend link** stays in version 1 as a plain link to today's puzzle. A link carrying your score moves to 1.1.
- **Installable PWA** could move up to 1.1: it is a small manifest file and helps retention on phones.
- **Colour-blind palette** stays in version 1 but is small, because hints never rely on colour.

## Money, later

Not built into version 1.

| Option | Needs technically | Needs legally | Worth it from |
|---|---|---|---|
| Donation link | A link to a payment page | A way to receive money and declare it in Romania | Any traffic |
| One sponsor slot | A static line on the result screen | A contract and invoicing | About 5,000 daily players (unverified guess) |
| Paid archive and extras | Accounts and a payment provider, so a backend | Terms of sale, VAT, refunds, invoicing | About 10,000 daily players (unverified guess) |
| Prints of city renders | A print-on-demand shop | OpenStreetMap attribution on the product or packaging, consumer law | Any, if a few cities prove popular |

The traffic thresholds are my guesses, not researched figures. All of these need the invoicing question answered first; get real advice.

**Running costs:** the domain, about €10 to €15 a year for a `.com` (unverified; check at purchase). Cloudflare Pages, analytics and GitHub are free at this size.
