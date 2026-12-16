# nearly-twins-atelier

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/tukangfitnah/nearly-twins-atelier/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/tukangfitnah/nearly-twins-atelier/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Nearly Twins — a spot-the-difference atelier** hangs two paintings side by
side on a deep teal wall. They are nearly the same painting. Twelve small
lies hide in the right-hand one: a croissant that became a star, a cat
riding in the window seat, a turtle with a heart on its shell. Find them
all before par runs away from you.

## The six scenes — 72 differences

1. **The Bakery Window** — dawn, and the first loaves are out
2. **Platform Two** — the 9:15 is late, as is traditional (or is it Platform Three?)
3. **The Aquarium Tunnel** — everything here is watching you back
4. **Orchard at Dusk** — cider weather, and the ladder is out
5. **The Pigeon Loft** — rooftop post office, est. whenever
6. **The Keeper's Kitchen** — soup on, storm coming, kettle singing

Every picture is painted from code with canvas primitives
(`game/src/scenes-a.js`, `scenes-b.js`, `scenes-c.js`). Each scene paints
the *same* picture twice; the twin flips twelve switches, so the art and
the answer key can never drift apart.

## How to play

- Click either panel where the twins disagree. Found differences get a
  brass-and-rose ring on **both** panels; the big counter shows how many
  are still hiding.
- Streaks multiply your score (×1 up to ×8). A wrong guess costs 50 points
  and five seconds, and breaks the streak.
- **Hint (H)** — three per scene, −150 points: a dashed brass ring pulses
  around one hiding lie.
- **Lens** — hold **Z** (or toggle the button) for a 2.1× magnifier that
  follows your pointer over either panel.
- Keyboard hunt: arrow keys move the crosshair (Shift for bigger steps),
  **Enter** guesses. **1–6** jump between scenes, **R** restarts, **M** mutes.
- Beat par with few mistakes for three stars; finished scenes are
  remembered between visits, and the campaign score adds up across all six.
- Sound is synthesized live with WebAudio — chimes that rise with your
  streak, a soft thud for a miss, a little fanfare at the end. No audio files.

## Run it

Static files, no build step, no network requests. Serve `game/` with any
static server, or from the repository root:

```sh
node serve.ts        # then open http://localhost:8080
```

`main.ts` (Node 22) hands the entry in: it copies `game/` and
`screenshots/` to `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes
`dossier.json` with the vendored make.fun library.

## Layout

- `game/index.html`, `game/style.css` — the atelier wall and HUD
- `game/src/game.js` — engine: state, input, markers, lens, hints, scoring
- `game/src/paint.js` — the shared canvas painter
- `game/src/scenes-a.js` / `scenes-b.js` / `scenes-c.js` — two scenes each,
  twelve registered differences apiece
- `game/src/audio.js` — WebAudio synth, no files
- `screenshots/` — four real renders of mid-hunt gameplay
- `vendor/makefun-game.ts` — the kit library, unchanged

MIT licensed. Original art, names and sounds throughout.
