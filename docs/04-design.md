# 04 Design

Status words as in `00-questions-and-findings.md`. Design is the priority of this project (David, 2026-11-11).

This file describes the design decided on 2026-11-13, when David asked for the whole interface to be redone. The earlier "Window seat" design (navy page, honey accent, glass sheet, Jost and Figtree) is gone; `git log` has it.

## Astryx (decided 2026-11-11)

The game is built with Astryx components and a custom theme, `src/themes/nightglow/nightglowTheme.ts`, which extends Neutral with the colours and type below. The city picture, moons, direction arrow and page frame are hand-built in `src/styles/game.css` because Astryx has no component for them.

## Where the direction comes from

- **The subject.** A city's street lights on a black night. The picture's own background is black, so a black page lets the city sit in the dark with no frame around it.
- **References David gave (2026-11-13).** nibiru.net, beach-please.ro and navarro.ro for very large type on a plain page; playflyover.com as the polished competitor. Flyover uses dark navy with a yellow button, so Nightglow does not.
- **David's taste.** No harsh yellow on black. No rounded gradient cards with pills. Nothing that looks templated.

So: a pure black page, one typeface, one cold accent colour, and one bold element per screen, which is a word in giant letters.

## Layout: "Stage" (decided 2026-11-13)

Wide windows (at least 1100px and at least 4:3):

```
+--------------------------------------------------------------+
| nightglow                                   No. 3  (i) [] /  |
|                                                              |
|  o o o . . .          . city .               1 Lyon  391 km ^|
|  Stage 3 of 6        .  lights  .            2 Rome 1105 km <|
|                      . fading to .           3               |
|  WHICH CITY          .   black   .           4               |
|  IS THIS?             .        .             5               |
|  [ Type a city  ][Guess]                     6               |
|                                                              |
| Drawn from map data (c) OpenStreetMap ...  About Privacy ... |
+--------------------------------------------------------------+
```

The question and the guess box are on the left, the city is in the middle with its four edges fading into the page, and the six guess rows are on the right.

Narrower windows and phones: the picture is on top with the name and buttons over it, the question and the six rows follow, and the guess box is fixed to the bottom of the screen.

**Title screen.** The word NIGHTGLOW as wide as the window, over the city with almost all of its lights off. Under it one sentence, the Play button and a How to play button.

**Result screen.** The city's name in giant letters across the foot of the lit city, with its country above. The picture gets two controls: a Lights/Map switch and a brightness slider.

## Colour

| Theme token | Value | Use | Contrast |
|---|---|---|---|
| `--color-background-body` | `#000000` | Page and picture background | |
| `--color-background-surface` | `#121214` | Dialogs and anything on top of the page | |
| `--color-text-primary` | `#f4f4f5` | Text | 19.1 on the page, 17.0 on a dialog |
| `--color-text-secondary` | `#8f8f99` | Secondary text | 6.6 on the page, 5.8 on a dialog |
| `--color-accent` | `#a8d4ff` (ice blue) | Primary button, moons, arrows, links, focus ring | 13.5 on the page |
| `--color-on-accent` | `#04121f` | Text on the primary button | 12.2 on the accent |
| `--color-border` | `#2a2a2e` | Hairlines | decorative |

The ratios are computed from the values above. All text pairs pass WCAG AA (4.5); secondary text does not reach AAA (7). Disabled text (`#5c5c66`, 3.2) is below AA and must never carry information.

The lamps in the picture keep their own colours (orange, amber, white). The **Stronger contrast** setting draws them in white only with larger steps between bright and dim. Hints never depend on colour.

The labelled map (`pipeline/map.py`) uses the same palette: black ground, grey roads, paper-white place names, ice-blue river names.

## Type

One typeface: **Geist** (SIL Open Font License 1.1, https://github.com/vercel/geist-font), weights 400 to 900. It is self-hosted since 2026-11-13: three subset files (Latin, Latin Extended, Vietnamese; 54 KB together) in `src/themes/nightglow/fonts/`, taken from Google Fonts' build of Geist, with the licence served as `/geist-OFL.txt`.

| Role | Style |
|---|---|
| Giant word (title, city name) | Weight 900, capitals, tight spacing, sized so the word fills its box (`displayUnits` in `src/lib/fit.ts`) |
| The question | Weight 900, sized from the width of its column |
| Stats figures | Weight 800, large |
| Everything else | Astryx text styles at 16px base |

Numbers use tabular figures so distances line up.

## Components

| Component | Notes |
|---|---|
| City picture (`Dial.tsx`) | Square canvas, edges fade into the page, a small share of lamps shimmer |
| Moons | Six. Used guesses fill left to right; the count is also in the status text |
| Guess rows (`GuessSlots.tsx`) | Six rows always on screen, no boxes, a hairline under each. City, distance, arrow and direction in words |
| Guess box (`GuessForm.tsx`) | Astryx `Typeahead`, 56px tall, pill-shaped. A full name plus Enter is a guess |
| Buttons | Pill-shaped, 56px for the main ones; ice-blue fill with dark text for the primary one |
| Dialogs | How to play, stats, settings, about, privacy, terms. Coal surface, 24px corners |
| Result (`Reveal.tsx`, `Result.tsx`, `PictureControls.tsx`) | Giant city name, fact with source, share button, countdown, Lights/Map switch, brightness slider |
| Small print (`Credits.tsx`) | Data credits and the About, Privacy and Terms links; always visible |

## Motion

| Moment | Motion |
|---|---|
| Play pressed | The giant name travels to the corner (a view transition, 0.7 s) |
| Wrong guess | The lights come up; the new guess row fades in (0.5 s); a moon fills (0.9 s) |
| Game over | The lights go to full, then the city's name rises in |
| Lights/Map switch | The map fades in over the lights (0.6 s) |
| Pointer | The picture shifts slightly |

With the device's reduced-motion preference or the **Reduce motion** setting, all of these are instant and the shimmer and pointer shift are off.

## Share image and icon

- `public/og.jpg`, 1200 by 630: the giant word over La Plata, Argentina, which is not in `data/answers.csv` and so never a puzzle; taglines "Name the city from its street lights." and "Three new cities every night". Made 2026-11-27 by rendering the city with `render.py` and composing it in headless Chromium.
- `public/favicon.svg`: a half-lit moon in ice blue on a black tile.

## Ideas not built (proposed)

1. Stage sound: a soft rising tone per stage, off by default.
2. Hold the picture to see the map through it, instead of the switch.

## Accessibility notes

See `03-technical-plan.md`. Checked on 2026-11-13 by playing whole games with the keyboard only in Chromium and reading the accessibility tree:

- Every control can be reached with Tab and shows an ice-blue focus ring. Dialogs keep focus inside and return it on Escape.
- After each guess a hidden live region says the result ("Lyon is 391 km away. The answer is to the north-west."), from `src/lib/announce.ts`. At the end it names the city, and focus moves to the headline.
- The stage is stated in words; direction is an arrow plus words; an unknown city name is announced as an error.
- No sideways scrolling at 320px wide.
- Smallest touch targets: toolbar buttons 32px; the About, Privacy and Terms links are 20px tall; the Lights/Map switch is 24px tall. These meet the WCAG 2.2 AA minimum (24px, or smaller with enough space around) but not the 44px comfort size.

Not checked: a real screen reader (NVDA, VoiceOver, TalkBack), and 200% text zoom (open).

## Not doing

Ads, pop-ups, cookie walls, gradient cards, a 3D globe, a second accent colour.
