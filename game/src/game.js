// Wordbrew's rules: the state machine. Pure logic, no DOM here — render.js draws
// whatever this holds, input.js calls these verbs. A game is five levels; each
// level hands you word-part tiles and a recipe book of compound words to brew by
// fusing two tiles in the cauldron. Points come from the word's length times a
// streak multiplier; the clock is the only enemy.

import { LEVELS, TOTAL_COMPOUNDS } from './words.js';
import { mulberry32, shuffled, freshSeed } from './random.js';

export const HINT_COST = 25;
export const TIME_BONUS_PER_SECOND = 5;

export function multiplierFor(streak) {
  return Math.min(1 + 0.25 * (streak - 1), 3);
}

export function createGame() {
  const game = {
    screen: 'title', // title | play | levelDone | gameOver | win
    levelIndex: 0,
    tiles: [], // { id, text, used }
    found: [], // compound objects brewed this level
    selected: [], // tile ids, at most two
    score: 0,
    streak: 0,
    bestStreak: 0,
    brewedTotal: 0,
    timeLeft: 0,
    levelSeconds: 0,
    timeBonus: 0,
    levelPoints: 0,
    message: { kind: 'info', text: 'Pick two tiles to brew your first word.' },
    hintTiles: [], // tile ids lit up by a hint
    hintUntil: 0,
    frozen: false, // screenshots freeze the clock
    now: 0, // seconds since this game object was created (set by the ticker)
  };

  game.level = () => LEVELS[game.levelIndex];
  game.compoundsLeft = () => game.level().compounds.filter((c) => !game.found.includes(c));
  game.isLastLevel = () => game.levelIndex === LEVELS.length - 1;

  game.startGame = () => {
    game.score = 0;
    game.streak = 0;
    game.bestStreak = 0;
    game.brewedTotal = 0;
    game.levelIndex = 0;
    game.startLevel(0, freshSeed());
  };

  game.startLevel = (index, seed) => {
    const level = LEVELS[index];
    game.levelIndex = index;
    game.tiles = shuffled(level.tiles, mulberry32(seed)).map((text, i) => ({
      id: `t${i}`,
      text,
      used: false,
    }));
    game.found = [];
    game.selected = [];
    game.hintTiles = [];
    game.levelPoints = 0;
    game.timeBonus = 0;
    game.levelSeconds = level.seconds;
    game.timeLeft = level.seconds;
    game.screen = 'play';
    game.message = { kind: 'info', text: `Brew all ${level.compounds.length} words before the sand runs out.` };
  };

  game.tileById = (id) => game.tiles.find((t) => t.id === id);

  game.selectTile = (id) => {
    if (game.screen !== 'play') return;
    const tile = game.tileById(id);
    if (!tile || tile.used) return;
    const at = game.selected.indexOf(id);
    if (at >= 0) {
      game.selected.splice(at, 1);
      return;
    }
    game.selected.push(id);
    if (game.selected.length === 2) game.fuseSelected();
  };

  game.clearSelection = () => {
    game.selected = [];
  };

  // Find the not-yet-brewed compound whose two parts are exactly these tiles.
  game.matchCompound = (a, b) => {
    const pair = [a.text, b.text];
    return game.compoundsLeft().find((c) => {
      const parts = c.parts;
      return (parts[0] === pair[0] && parts[1] === pair[1]) || (parts[0] === pair[1] && parts[1] === pair[0]);
    });
  };

  game.fuseSelected = () => {
    const [idA, idB] = game.selected;
    const a = game.tileById(idA);
    const b = game.tileById(idB);
    game.selected = [];
    if (!a || !b) return;
    const hit = game.matchCompound(a, b);
    if (!hit) {
      game.streak = 0;
      game.message = {
        kind: 'fizzle',
        text: `${a.text} + ${b.text} fizzles — not in this level's recipe book.`,
      };
      return;
    }
    a.used = true;
    b.used = true;
    game.found.push(hit);
    game.brewedTotal += 1;
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const mult = multiplierFor(game.streak);
    const points = Math.round(hit.word.length * 10 * mult);
    game.score += points;
    game.levelPoints += points;
    game.message = {
      kind: 'brew',
      text: `✦ ${hit.word} — ${hit.clue} (+${points}${mult > 1 ? `, streak ×${mult}` : ''})`,
    };
    if (game.found.length === game.level().compounds.length) game.completeLevel();
  };

  game.completeLevel = () => {
    game.timeBonus = Math.ceil(game.timeLeft) * TIME_BONUS_PER_SECOND;
    game.score += game.timeBonus;
    game.levelPoints += game.timeBonus;
    game.screen = 'levelDone';
  };

  game.nextLevel = () => {
    if (game.isLastLevel()) {
      game.screen = 'win';
      return;
    }
    game.startLevel(game.levelIndex + 1, freshSeed());
  };

  game.useHint = () => {
    if (game.screen !== 'play') return false;
    const left = game.compoundsLeft();
    if (left.length === 0) return false;
    const pick = left[Math.floor(Math.random() * left.length)];
    const need = pick.parts.slice();
    const ids = [];
    for (const tile of game.tiles) {
      if (tile.used) continue;
      const at = need.indexOf(tile.text);
      if (at >= 0) {
        need.splice(at, 1);
        ids.push(tile.id);
      }
    }
    if (ids.length < 2) return false;
    game.score = Math.max(0, game.score - HINT_COST);
    game.hintTiles = ids;
    game.hintUntil = game.now + 3;
    game.message = { kind: 'hint', text: `Hint (−${HINT_COST}): those two glowing tiles brew ${pick.word.length} letters…` };
    return true;
  };

  game.tick = (dt) => {
    if (game.screen !== 'play' || game.frozen) return;
    game.timeLeft -= dt;
    if (game.hintTiles.length > 0 && game.now >= game.hintUntil) game.hintTiles = [];
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      game.screen = 'gameOver';
      game.message = { kind: 'info', text: 'The sand ran out.' };
    }
  };

  game.timeText = () => {
    const s = Math.max(0, Math.ceil(game.timeLeft));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };

  return game;
}

export { LEVELS, TOTAL_COMPOUNDS };
