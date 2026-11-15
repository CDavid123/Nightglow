# 01 Game design

Status words as in `00-questions-and-findings.md`.

## The game

Every day there is one mystery city, shown as its street lights. At first only the brightest roads are lit. Each wrong guess lets in dimmer light, and tells you how far away and in which direction the answer is. Six guesses.

## Rules

| Rule | Value | Status |
|---|---|---|
| Puzzles | One per day until 15 November 2026. From 16 November 2026 (day 6) **three cities a day**, the same for everyone on the same calendar date, taken in schedule order, so they get harder slowly (David, 2026-11-15, because one a day felt too few). Puzzle numbers carry on, so earlier puzzles are unchanged. | decided |
| Guesses | Six, chosen from an autocomplete list of city plus country | decided |
| After a wrong guess | Distance, direction arrow, next stage | decided |
| Units | km by default, miles in settings | decided |
| Accounts | None in version 1 | decided |
| Day rollover | Local midnight | proposed |
| Duplicate guess | Rejected with a message; does not use a guess | proposed |
| Leaving mid-game | Progress is saved and restored | proposed |

**Rollover: local midnight (proposed).** The puzzle number is the count of local calendar days since the launch date. Wordle works this way. A player gets a new puzzle when their own day starts, and streaks match how people think about days. The cost is that the answer can be seen by someone in an earlier time zone for up to about 26 hours. UTC midnight would put the change at 02:00 in Romania and mid-afternoon in California, which breaks the morning ritual for half the world.

## Stages

The frame is fitted to each city so the whole urban area is visible at stage 1. It widens by about 20% over the game so the motion still reads as pulling back. The main change is the black point: light below it is hidden.

| Stage | Frame (share of final) | Black point | What appears |
|---|---|---|---|
| 1 | 83% | 0.62 | Motorways, ring roads, the brightest centre |
| 2 | 87% | 0.50 | Main avenues |
| 3 | 90% | 0.38 | Secondary roads |
| 4 | 93% | 0.26 | Dense residential districts |
| 5 | 97% | 0.14 | Most streets |
| 6 | 100% | 0.03 | Everything, including dim suburbs |

These are the Paris prototype values (proposed). They get tuned on the 20-city test. The final frame per city is set in the pipeline: default 30 km, larger for sprawling cities.

## Hints

- Distance: great-circle distance between city centres, rounded to 1 km, or to 1 mile.
- Direction: an arrow pointing the way the answer lies on a flat world map, not the shortest route on the globe (David, 2026-11-14: "Sydney is directly south of Rio" was confusing). The distance is measured along the same line on the map, so the arrow and the number describe one trip (David, 2026-11-14). The map is cut at 180° longitude. Each arrow has a text label ("north-west") for screen readers and colour-blind players. Never colour alone.

## Reveal screen

Shown after a win or after the sixth wrong guess:

1. The image at stage 6.
2. City and country.
3. A labelled map of the same frame, switched with a press-and-hold or a toggle.
4. A two-sentence fact about what the lights show, with a source link.
5. Countdown to the next puzzle.
6. Stats and the share button.

**Facts (proposed change).** The picture is drawn from streets, so the fact explains the city's shape: "The dark ribbon is the Seine. The bright ring is the Boulevard Périphérique, built on the line of the old city wall." Facts about real light (a blazing port, a visible border) are used only where the Black Marble data shows them. No invented facts; each has a source link David reviews.

## Sharing

```
Nightglow #142 3/6
🌒🌓🌕
https://playnightglow.com
```

One moon per guess. Wrong guesses wax: 🌒 🌓 🌔 🌖 🌗. A win ends with 🌕. A loss shows six waxing moons and `X/6`. No city names or distances. (proposed; the brief's example started with 🌑, but a new moon reads as "nothing happened".)

## Stats

Stored locally: games played, win rate, current streak, best streak, guess distribution 1 to 6 plus losses. A streak counts consecutive local days with a win. Missing a day or losing resets it.

## Difficulty model

Each puzzle gets a rating from 1 to 5, set by hand at review and corrected by play data.

| Signal | Easier | Harder |
|---|---|---|
| Fame | Capitals, megacities | Regional cities |
| Shape | Ring road, river, coast, strict grid | Plain radial sprawl |
| Twins | None nearby | Similar cities in the same country |

Schedule: ratings 1 to 2 on Monday and Tuesday, 3 midweek, 4 to 5 on Friday and Saturday, 2 to 3 on Sunday. The first eight weeks use only ratings 1 to 3.

## What makes it different

Kept from the brief: the brightness dial, the look, the teaching reveal, moon sharing.

Refinements and additions (proposed):

1. **The dial is yours after the game.** On the reveal screen the player can drag the exposure up and down themselves. It costs nothing to build because the dial already runs in the browser, and it makes a good screen recording.
2. **Lamp colour as a clue.** Roads are orange, amber or white. In the real pipeline the mix can follow the city's actual lighting where data exists. Until then it is decoration and is described as such.
3. **Astronaut photo on the reveal** where a good one exists (version 1.1).

## Screens and states

| Screen | States |
|---|---|
| Game | First visit (how-to-play opens once), playing, guess rejected (not in list, duplicate), stage changing, won, lost, already played today, image failed to load (retry button) |
| How to play | Three short steps with a small animated example. Says the image is drawn from map data and satellite brightness. |
| Stats | Empty (no games yet), filled |
| Result and share | Won, lost, copied confirmation, copy refused (show the text to select) |
| Settings | km or miles, reduced motion, colour-blind safe palette |
| About, privacy, terms | Static |
| Archive (1.1) | List of past puzzles with own result |

## Edge cases

| Case | Behaviour |
|---|---|
| Midnight passes mid-game | The current game can be finished. The new puzzle loads on the next visit or reload. |
| Clock change or travel across time zones | The puzzle follows the device's local date. A date that moves backward shows the already played puzzle; the streak is not broken. |
| Device clock set forward | The player sees a future puzzle. Accepted: there is no server to check against. |
| Replaying | Not possible for today's puzzle. The result screen is shown again. |
| Storage cleared | Stats and streak are lost. The about page says so. No recovery in version 1. |
| Storage unavailable (private mode) | The game works; stats are not kept; a one-line note says why. |
| Two tabs | The last write wins. Acceptable. |
| Puzzle list runs out | The schedule wraps to the start. The pipeline should prevent this. |
