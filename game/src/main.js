// Wordbrew's bootstrap: wires the state machine, the renderer and the input
// together, starts the clock, and applies a screenshot state when asked.

import { createGame } from './game.js';
import { buildRenderer } from './render.js';
import { buildInput } from './input.js';
import { applyShot } from './shots.js';

const els = {
  screens: {
    title: document.getElementById('screen-title'),
    play: document.getElementById('screen-play'),
    gameOver: document.getElementById('screen-gameover'),
    win: document.getElementById('screen-win'),
  },
  overlayLevelDone: document.getElementById('overlay-leveldone'),
  hudLevel: document.getElementById('hud-level'),
  hudScore: document.getElementById('hud-score'),
  hudStreak: document.getElementById('hud-streak'),
  hudTime: document.getElementById('hud-time'),
  timeFill: document.getElementById('timebar-fill'),
  progress: document.getElementById('hud-progress'),
  cauldron: document.getElementById('cauldron'),
  cauldronSlots: document.getElementById('cauldron-slots'),
  cauldronMessage: document.getElementById('cauldron-message'),
  shelf: document.getElementById('shelf'),
  recipes: document.getElementById('recipes'),
  ldTitle: document.getElementById('ld-title'),
  ldBreakdown: document.getElementById('ld-breakdown'),
  goStats: document.getElementById('go-stats'),
  winStats: document.getElementById('win-stats'),
  btnStart: document.getElementById('btn-start'),
  btnHint: document.getElementById('btn-hint'),
  btnRestart: document.getElementById('btn-restart'),
  btnHowto: document.getElementById('btn-howto'),
  btnNext: document.getElementById('btn-next'),
  btnAgain: document.getElementById('btn-again'),
  btnAgainWin: document.getElementById('btn-again-win'),
};

const game = createGame();
const { render } = buildRenderer(els);
buildInput(game, els, () => render(game));
applyShot(game);
render(game);

// The clock: ten ticks a second; the game only counts down while playing.
setInterval(() => {
  game.now += 0.1;
  game.tick(0.1);
  render(game);
}, 100);

// Handle for automated playtests (harmless in normal play).
window.__wordbrew = { game };
