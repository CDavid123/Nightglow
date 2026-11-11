# 04 Design

Status words as in `00-questions-and-findings.md`. Design is the priority of this project (David, 2026-11-11). Nothing here is built into the real app before David has seen it as a prototype.

## Astryx (open)

David installed the Astryx design system on 2026-11-11 and is comparing its seven themes in `prototype/astryx-preview/`. No theme is picked. How Astryx fits with the custom look below is not settled; the options and the measured size are in `03-technical-plan.md`. Until David decides, the tokens and components below describe the hand-built prototype he approved, not an Astryx theme.

## Where the direction comes from

- **The subject.** A city seen from orbit at night: warm lamps, black water, and the thin green band of airglow at the edge of the atmosphere. Nightglow is the scientific name for that band.
- **The competition.** Most daily geography games are plain and open on a consent wall. Flyover is polished and already uses dark navy with a yellow-gold button. MapTap and SatPixel use a 3D globe. See `00-questions-and-findings.md`.
- **David's taste.** No harsh yellow on black. No rounded gradient cards. Calm, immersive, with depth and motion.

So: the image is the whole top of the screen, the controls float over it on glass, the light is honey rather than yellow, and the one cool accent is airglow green.

## Direction: "Window seat" (proposed)

David liked the playable prototype, which uses this layout. He has not compared it against the two other sketches in `prototype/mockups/` (round window, framed plate), so this stays proposed until he confirms.

```
+----------------------------+
| nightglow          No. 142 |  wordmark over the image
|  ~ ~ airglow band ~ ~      |
|                            |
|      city lights           |  full-bleed square canvas
|                            |
| |--| 3.0 km                |  scale bar
+============================+
|        ( ( o . . .         |  glass sheet overlaps the image;
|   Stage 3 of 6 ...         |  lights blur through its top edge
|  Brussels    264 km   <    |
|  Lyon        391 km   ^    |
|                            |
| [ Type a city      ][Guess]|
+----------------------------+
```

Content is left-aligned inside the sheet. Moons and the status line are centred.

## Colour

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--night` | `#070b15` | Page and image background | |
| `--sheet` | `#0d1321` at 58% with blur | Glass sheet | |
| `--ink` | `#ece7dc` | Text | 16.0 on night, 15.0 on sheet |
| `--muted` | `#93a0b8` | Secondary text | 7.5 on night, 7.0 on sheet |
| `--light` | `#e6b46c` | Primary button, moons, arrows | 10.4 on night |
| `--on-light` | `#1b1306` | Text on the primary button | 9.7 on light |
| `--airglow` | `#6fd3b0` | Focus ring, the sky band, small confirmations | 10.9 on night |
| `--edge` | white at 9% | Hairlines and glass borders | decorative |

All text pairs pass WCAG AA (4.5) and AAA (7). The ratios were computed for the solid colours; text over the blurred sheet with bright lights behind it must be checked on real screenshots. Unused moons (`#242d43`) are 1.4 against the sheet, which is too faint to carry meaning alone, so the current moon also has a ring and the count is in the status text.

**Colour-blind safe palette setting:** hints never depend on colour, so this setting only swaps the lamp ramp for one with stronger light-dark steps.

## Type

| Role | Face | Use |
|---|---|---|
| Display | Jost, light and regular | Wordmark (lower case, wide spacing), city name on the reveal |
| Text | Figtree, regular, medium, semibold | Everything else |

Both come from Google Fonts in the prototype. For launch they are self-hosted; their licences must be confirmed at that point (unverified). Sizes: 14 for secondary, 16 for body and inputs (stops iOS zooming on focus), 26 for the reveal title. Numbers use tabular figures so distances line up.

## Components

| Component | Notes |
|---|---|
| Dial canvas | Square, full width, slightly oversized so it can shift a few pixels against the sheet |
| Scale bar | Fixed length, label changes with the frame |
| Glass sheet | Blur 18px, top corners 24px, hairline top border |
| Moons | Six. Used guesses fill left to right, more each time. Current one has a ring and a soft glow. |
| Guess row | City and country, distance, arrow. Newest on top. |
| Guess input | Combobox with a suggestion list above the keyboard |
| Primary button | Honey fill, dark text, 52px tall |
| Dialogs | How to play, stats, settings: glass panels over the dimmed game |
| Result block | City, fact with source, share text, copy button, countdown |

## Motion

| Moment | Motion | Duration |
|---|---|---|
| First load | The image rises from black to stage 1, like eyes adjusting | 3.2 s, skippable by tapping |
| Wrong guess | Light fades in and the frame widens together; scale bar counts | 2.6 s |
| New guess row | Rises 8px and fades in; arrow swings to its bearing | 0.5 s and 0.9 s |
| Moon | Fills from the left | 0.9 s |
| Win or loss | Glide to stage 6, then the result block appears | 3.2 s |
| Pointer or tilt | Image shifts up to 5px against the sheet | continuous |

With reduced motion on, all of these become instant and the parallax is off.

## Ideas to prototype next (proposed)

These answer David's request for a richer, more interactive feel. Each gets shown before it is built into the app.

1. **Fill the empty sheet.** Six fixed guess slots that light up as they are used, so the panel never looks bare.
2. **Lamps that live.** A very slow shimmer on a small share of lamps. Must stay subtle and stop under reduced motion.
3. **Drag the exposure** on the reveal screen (see `01-game-design.md`).
4. **Hold to see the map.** Press the image on the reveal screen and the labelled map shows through; release and the lights return.
5. **Stage sound** (version 1.1): a soft rising tone per stage, off by default.
6. **Sharper header.** The wordmark competes with bright streets at stage 6; test a blurred strip behind it.

## Accessibility notes

See `03-technical-plan.md`. Design-specific points: focus rings use airglow green, 2px, offset 2px; touch targets are at least 44px; the status line states the stage in words.

## Not doing

Ads, pop-ups, cookie walls, gradient cards, all-caps labels, a 3D globe.
