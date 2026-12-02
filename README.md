# WORD FORGE

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/kerbaujoget439-bit/word-forge-game-u-janzen-madsen-2/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/kerbaujoget439-bit/word-forge-game-u-janzen-madsen-2/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

An original browser word game for the [make.fun "Build a Word Game People Want to Play" bounty](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

**The twist:** words are broken into parts. Every round gives you a clue and a rack of
word-part tiles — prefixes, roots and endings like SUN, FLOWER, STAR, FISH. Weld
2–3 parts together to forge the one real compound word that matches the clue.
A part that fits glows green on the bench; a part that does not fit shakes, and the
forge tells you *which* part is wrong and why. 10 rounds, 3 sparks — a wrong pick
costs 10 points, so guessing tile by tile never beats reading the clue; a wrong weld
costs a spark, and when the sparks run out the forge goes cold. Faster forging and
longer streaks pay more points.

## Play

Serve `game/` with any static server and open `game/index.html` in a desktop
browser — it plays fully offline, no network request:

```sh
node serve.ts
# then open http://localhost:8080
```

- **Click a tile** or press **1–6** — pick up a word-part
- **Enter** — weld the parts on the bench
- **Backspace** — unweld the last part
- **N** — new game · **H** — how to play

## Structure

- `game/index.html` — the page and the three screens
- `game/style.css` — all the art (CSS only, no images)
- `game/src/wordbank.js` — 58 hand-written compound words with clues
- `game/src/forge.js` — rounds, sparks, scoring, feedback rules
- `game/src/render.js` — DOM rendering: HUD, rack, bench, screens
- `game/src/input.js` — keyboard + mouse mapping
- `game/src/audio.js` — WebAudio blips generated in code
- `game/src/main.js` — boot and the deterministic `?shot=` scenes
- `main.ts` — copies `game/` + `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — real browser renders: how-to-play, round in progress, wrong part, end of game
