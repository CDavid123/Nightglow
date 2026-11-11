# 07 Risks

Likelihood and impact are judgements: low, medium, high. Ordered by how much they should worry us.

| # | Risk | Likely | Impact | What we do |
|---|---|---|---|---|
| 1 | **Difficulty is wrong.** Street patterns may make famous cities trivial, or lesser cities impossible. Nobody but Claude and David has played. | High | High | The 20-city friends test in milestone 1 comes before any game code. Tune stage 1 brightness and city choice. Gate in `05-roadmap.md`. |
| 2 | **Not enough good cities.** David wants 400 or more. After the famous ones, cities start to look alike. | Medium | High | Launch with 150. Rate every puzzle. If quality drops, repeat favourites after a year instead of shipping weak ones. |
| 3 | **Nobody finds it.** No audience, no aged accounts, and a crowded genre. | High | High | Account warm-up from milestone 2. Lead with images and video, which this game is good at. Honest stop-or-continue review at week 8. |
| 4 | **Street data downloads.** The public Overpass server has fair-use limits and was unreliable in earlier use. Paris alone was 89 MB. | Medium | Medium | Throttle to about 8 cities a day, trim the query, cache nothing longer than needed. Fall back to regional extracts. |
| 5 | **Disk space.** The laptop had 1.9 GB free. | High | Medium | Free at least 10 GB before milestone 1. The pipeline deletes raw data per city. |
| 6 | **OpenStreetMap quality varies.** Some cities have thin or uneven street data, so they render badly. | Medium | Medium | The review page catches them. Reject and replace. This biases the list toward well-mapped countries; watch the continent mix. |
| 7 | **"It is not real."** Players may feel misled when they learn the image is drawn. | Medium | Medium | Say it on the how-to-play and about pages and in launch posts. Add real astronaut photos on the reveal in 1.1. |
| 8 | **Looks like Flyover.** Dark navy and gold is their look too. | Medium | Medium | Honey instead of yellow, airglow green, full-bleed image, glass sheet. Compare screenshots side by side before launch. |
| 9 | **Canvas performance on old phones.** Tested only in desktop Chrome. | Medium | Medium | Test on a real mid-range phone in milestone 2. Lower the canvas size or fall back to a still image. |
| 9a | **Astryx bundle size.** The preview ships about 290 KB of compressed code against a 60 KB budget, and its rules pull against the custom canvas and glass look. | High | Medium | Decide between the options in `03-technical-plan.md` before milestone 2. Test on a real phone. |
| 10 | **Analytics choice.** Without events we cannot see win rate or share rate; with them we add a small backend. | Certain | Low | David decides between the options in `03-technical-plan.md`. |
| 11 | **Licence or attribution mistake.** Three sources, each with its own credit. | Low | High | Credits drafted in `02-data-pipeline.md`. Checked again at launch. Merchandise needs attribution on the product. |
| 12 | **Name conflict.** Other products use the word; app stores were not searched. | Low | Medium | Search the stores before buying the domain. Two fallback names are ready. |
| 13 | **Local-midnight spoilers.** Players in earlier time zones can post the answer. | Medium | Low | Share text has no spoilers. Accepted, as Wordle accepts it. |
| 14 | **Scope creep on design.** Design is the priority, and polish has no natural end. | Medium | Medium | Each design idea is prototyped, shown, and either kept or dropped. Milestone 3 has a fixed list. |
| 15 | **Facts are wrong.** A drafted fact could be inaccurate. | Medium | Medium | Every fact has a source link and David's review. No source, no fact. |

## Unverified items to close

- App Store and Google Play search for the name.
- Domain prices.
- Posting rules of each target community.
- GeoNames file contents and alternate names.
- Font licences for self-hosting.
- Whether a trimmed Overpass query shrinks downloads enough.
- Free-tier limits for the event counter.
- Image size at 1200 pixels in WebP.
