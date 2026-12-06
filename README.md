# word-game-20261206

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/jiezhi35/word-game-20261206/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/jiezhi35/word-game-20261206/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Wordbrew — compound-word alchemy.** You are a word alchemist: fuse two word-part tiles in the cauldron to brew a real compound word. SUN + FLOWER = SUNFLOWER. Brew every word in the recipe book before the sand runs out — longer words pay more, brews in a row multiply your points, and some tiles are shared (one LIGHT shines in both MOONLIGHT and STARLIGHT), so spend them wisely. Five levels, 27 compound words, a hint button when you are stuck, and a full game over 2 minutes of play. Mouse (click or drag) and keyboard (arrows + Enter, H hint, R restart) both work. Everything runs offline from static files — no network, no account, just words.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser.

## How it is built

- `game/index.html` — the page: title/how-to screen, play screen, level-complete, game-over and win screens.
- `game/styles.css` — the alchemy-lab look, drawn entirely in CSS.
- `game/src/words.js` — the recipe book: 5 levels, 27 compound words with clues.
- `game/src/game.js` — the rules: fusing, scoring, streaks, hints, the clock.
- `game/src/render.js` — turns game state into DOM.
- `game/src/input.js` — mouse clicks, drag-and-drop, and keyboard controls.
- `game/src/random.js` — seeded shuffles, so tile order is reproducible.
- `game/src/shots.js` — the three screenshot scenes (`?shot=start|play|end`).
- `game/src/main.js` — bootstrap and the game clock.
- `main.ts` — the hand-in: copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.
- `screenshots/` — three real renders of the game (how-to, mid-round, level complete).

---

<sub>Entered on [make.fun](https://make.fun/?ref=kxxnpagq&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
