// Wordbrew's screenshot states: ?shot=start|play|end&seed=N puts the game into
// a fixed, readable scene for the entry's screenshots. Every state is reached
// through the game's own verbs (selectTile, useHint), so the pictures are real
// renders of real play, not mock-ups. The clock freezes so the shot is stable.

function param(name, fallback) {
  const value = new URLSearchParams(window.location.search).get(name);
  return value === null ? fallback : value;
}

function tileIdFor(game, text, nth = 0) {
  const matches = game.tiles.filter((t) => t.text === text && !t.used);
  return matches[nth] ? matches[nth].id : null;
}

function brewPair(game, first, second) {
  const a = tileIdFor(game, first);
  const b = tileIdFor(game, second);
  if (!a || !b) return false;
  game.selectTile(a);
  game.selectTile(b);
  return true;
}

export function applyShot(game) {
  const shot = param('shot', null);
  if (!shot) return false;
  const seed = Number(param('seed', '1')) || 1;
  if (shot === 'start') {
    game.screen = 'title';
    game.frozen = true;
    return true;
  }
  if (shot === 'play') {
    // Level 2 (Bloom) mid-round: two brews already in the collection, the
    // cauldron showing the latest success, 47 seconds left on the clock.
    game.startLevel(1, seed);
    brewPair(game, 'FIRE', 'FLY');
    brewPair(game, 'STAR', 'FISH');
    game.timeLeft = 47;
    game.frozen = true;
    return true;
  }
  if (shot === 'end') {
    // Level 1 (Sprout) just finished: all three words brewed, time bonus in.
    game.startLevel(0, seed);
    brewPair(game, 'SUN', 'FLOWER');
    brewPair(game, 'RAIN', 'BOW');
    brewPair(game, 'BUTTER', 'FLY');
    game.frozen = true;
    return true;
  }
  return false;
}
