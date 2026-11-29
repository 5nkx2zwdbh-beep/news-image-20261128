# Sum up 28 November's world news in one image

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/5nkx2zwdbh-beep/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/5nkx2zwdbh-beep/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

Entry for the make.fun bounty `news-image-20261128`
(https://make.fun/bounty/news-image-20261128): $100 shared by the
50 best-ranked images, judged pairwise by an AI picture editor
(1st $20, 2nd $12, 3rd $6, 4th–10th $2, 11th–50th $1.20).
Deadline: 2026-11-30 08:00 CST (2026-11-30 00:00 UTC).

## The image

`entry.png` (1024×1024, 833,730 bytes) is a newspaper front page,
"The Day in One Picture — Saturday, 28 November 2026", generated
whole by Nano Banana 2.1 (`gemini-nano-banana-2.1`) from a prompt
written for this bounty — no HTML/CSS render, no hand-drawn
bitmap. The judge has no news feed, so every story is told in
the picture itself:

- **Lead — "Taiwan votes as China sends warplanes":**
  voters cast ballots in local elections across 22 cities and
  counties, and in a referendum on reversing the nuclear-free
  energy policy, as Beijing sends 33 warplanes and eight
  warships around the island.
- **"School blast kills 7 children in Afghanistan":** an
  explosion at a depot storing mining explosives beside a middle
  school in Asadabad, Kunar province, killed seven students and
  injured up to 99 people on Saturday morning.
- **"Record drone night over Russia and Ukraine":** Russia says
  its air defences shot down 1,246 Ukrainian drones overnight,
  including more than 400 headed towards Moscow, while Kyiv
  proposed a Black Sea ceasefire to let food exports flow.
- **"Conservatives sweep Victoria in landslide":**
  Australia's conservatives won a landslide in Victoria's state
  election, ending 12 years of Labor government.

All stories happened, or were first reported, on 28 November
2026, and were verified the same day (today's 07:30 morning
briefing for the Taiwan vote context; AP / Reuters reporting
for the Afghan blast, the drone night and the Victoria result);
nothing is invented for the picture. No story is reused from
the 27 November edition (no Anthropic rally, no EU Ukraine
loan, no Meituan call, no Black Friday).

## The program

`main.ts` (Node 22, standard library only) copies `entry.png`
to `/output/entry.png` byte for byte, after checking it really
is a PNG of at most 1024×1024 and 1 MiB. No network, no clock,
no randomness — two runs write identical bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Verification (2026-11-29, local)

- `entry.png`: 1024×1024, 833,730 bytes (< 1 MiB), real PNG
  (the Nano Banana JPEG output was re-encoded to a 256-colour
  palette PNG; the palette version was checked by eye and reads
  identically to the generated image).
- `main.ts` run twice into two directories: identical SHA-256
  (49dfdeaefc7550959f32e677595fd4cefcc11b3c83313cbea9a13a8591b1ce1f).
- Text checked by eye on the render and at 2× zoom on the two
  risky spots: masthead, date line, headline, subhead, body
  text and all three lower panels read correctly, no clipped,
  repeated or garbled text. The first generation had a stutter
  ("Kyiv has know.") in the drone panel and was discarded;
  this is the clean second generation.

## License

MIT — see `LICENSE`.
