# 06 Marketing

Status words as in `00-questions-and-findings.md`. No budget beyond the domain. No existing audience or aged accounts.

**Not verified:** the posting rules of each subreddit, Product Hunt and the game directories. A search did not return them. Each must be read on the site itself before posting; the roadmap has a task for it. Only the Show HN rules were read ([Show HN](https://news.ycombinator.com/showhn.html)).

## Positioning

**One sentence:** Nightglow is a daily game where you name a city from its street lights, which get brighter with every guess.

**Tagline:** Know a city by its lights.

**To test:**
1. One city. Six guesses. Lights only.
2. Every city has a signature after dark.
3. Guess the city before the lights come up.

## Before launch

**Soft launch (one week, friends only).** Tune difficulty, find bugs, collect first reactions to the look.

**Must be true before going public:**
- 150 approved puzzles, each with a reviewed fact.
- The first puzzle image appears in under 2 seconds on a phone.
- A full game works by keyboard and passes the end-to-end test.
- Attribution, privacy and terms pages are live.
- Friends' win rate on easy puzzles is above 70%.
- The share text pastes correctly into WhatsApp, iMessage, X and Discord.
- The link preview image looks right.

**Account warm-up (starts in milestone 2).** New accounts that only post their own link get removed. For four to six weeks before launch David takes part normally in the communities he will post to: comments, answers, other people's work. Create Reddit, Hacker News and one short-video account now so they have age by launch.

## Channels and drafts

Post to one place at a time, a few days apart. Reply to every comment on the first day.

### Reddit

Candidates: geography, maps, web games and space communities. Check each sidebar for a self-promotion rule or weekly thread first.

> **I made a daily game where you guess a city from its street lights**
>
> Each day there is one city, drawn as its lights at night. At first you see only the brightest roads. Every wrong guess lets in dimmer streets and tells you how far off you were and in which direction. Six guesses.
>
> The lights are drawn from OpenStreetMap streets and shaded with NASA night-light data, so it is a rendering, not a photo.
>
> No ads, no sign-up. I am a student and built it in my spare time. I would like to know which cities felt too easy or too hard.
>
> [link]

For map communities, lead with one striking stage 6 image of a past puzzle and put the game in a comment, if the rules allow.

### Hacker News

> **Show HN: Nightglow – guess a city from its street lights, daily**
>
> First comment: how the image is made (about 340,000 lamps placed along OpenStreetMap roads for Paris, shaded by Black Marble brightness), why raw satellite data did not work (500 m per pixel), and how the dial runs on a canvas from one image. Mention it is static, with no accounts or cookies. Ask for feedback on difficulty.

Rules read: it must be something people can try, with no sign-up, and friends must not be asked to upvote.

### Product Hunt

> **Nightglow** — Know a city by its lights
>
> A daily city-guessing game. One city, six guesses, and the lights come up with each one. Free, no account.

Gallery: a short screen recording of the dial, then three stage 6 stills.

### Directories of daily games

Submit after the first week, with one line and one image. A list has to be built by searching at that time; none is verified today.

### Newsletters and blogs

Short personal emails to people who write about maps and geography games. One paragraph, one image, the link, no follow-up more than once. [Maps Mania](https://googlemapsmania.blogspot.com/2022/06/the-top-10-wordle-like-map-games.html) covers daily map games and is a natural first try.

### Teachers

> I made a free daily geography game with no ads or sign-up. Each day's city comes with a short sourced note on why it is shaped the way it is. It takes five minutes and works on a projector.

Post only where classroom resources are welcome.

## Short video

**Template (20 to 30 seconds, vertical):**
1. Black screen, one line of text: "Which city is this?"
2. Stage 1 for two seconds.
3. The dial opens through the stages, about two seconds each.
4. Hold stage 6 for a beat.
5. City name and one sentence of the fact.
6. "Play today's at playnightglow.com".

The pipeline can export the six stages, so each video is assembled from files that already exist. Use only puzzles that have already run.

**Ten ideas:**
1. The standard reveal, one past city a day.
2. "Easy or hard?" Two cities side by side.
3. Capital or not: guess whether it is the capital before the name.
4. Rivers week: five cities you can name from the dark line through them.
5. Grid against tangle: a planned city next to an old one.
6. The ring road test: three cities known by their rings.
7. Coastlines only.
8. "Your city": requests from comments.
9. How it is made: from map lines to lamps in 20 seconds.
10. Stage 1 only: can anyone get it from the first frame?

## Built-in sharing

- Share text with moons (see `01-game-design.md`).
- "Challenge a friend": a plain link to today's puzzle in version 1.
- Open Graph image: a generic stage 6 render with the wordmark. Never today's city.
- Daily social post, generated from puzzle data: yesterday's city at stage 6, its name, the share of players who solved it (needs the event counter), and "today's is live".

## Retention

- Streaks and the guess distribution.
- Reminder, lightest approach (proposed): no notifications and no email in version 1. The result screen shows the countdown and a line suggesting "Add to Home Screen". Browser notifications need a permission prompt and a service worker, and are not worth it yet.
- Archive in 1.1. Themed weeks once there are enough puzzles to spare.

## SEO

- Target phrases: "city guessing game", "daily geography game", "guess the city at night", "cities at night game", "games like Worldle".
- Content pages, only if each is useful on its own: "How to read a city at night" (rings, rivers, grids, ports), and a gallery of past puzzles with their facts, added weekly.
- Avoiding thin content: no page per city until it has an image, a real paragraph and a source. No generated filler.

## Metrics and targets

These targets are my guesses for a no-budget launch, not benchmarks from data.

| Metric | Week 1 | Month 1 | Month 3 |
|---|---|---|---|
| Daily players | 100 | 300 | 1,000 |
| Next-day return | 30% | 35% | 40% |
| Day-7 return | 12% | 15% | 20% |
| Share rate (of finished games) | 5% | 8% | 10% |
| Win rate | 60 to 80% | 60 to 80% | 60 to 80% |

**If the numbers are bad:**
- Low next-day return: the puzzle is too hard or too easy. Check the win rate and the guess distribution first.
- Players leave before the first guess: the opening is unclear. Shorten the how-to-play and test the stage 1 brightness.
- Low share rate: make the share button the main action on the result screen and test the text.
- Few visitors at all: the game is fine and the reach is the problem. Post more images and videos; try another community.

## Calendar: first 8 weeks

| Week | Do |
|---|---|
| 1 | Launch in the best-fitting Reddit community. Fix what breaks. Reply to everything. |
| 2 | Show HN. Start daily short videos. |
| 3 | Second Reddit community, with an image post. First newsletter emails. |
| 4 | Product Hunt. Review month 1 numbers and adjust difficulty. |
| 5 | Submit to daily-game directories. Publish "How to read a city at night". |
| 6 | Teacher communities. First themed week if puzzles allow. |
| 7 | Ship the archive (1.1). Post about it where the launch did well. |
| 8 | Review all metrics. Decide: keep growing, change the game, or stop. |
