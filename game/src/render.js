// Wordbrew's drawing: turns the game state into DOM. No rules live here —
// game.js decides, this file only shows. Called after every action and on a
// short timer tick so the sand bar moves smoothly.

export function buildRenderer(els) {
  let lastMessage = null;
  let lastLevel = -1;
  let lastRecipesKey = '';

  function showScreen(name) {
    for (const [key, el] of Object.entries(els.screens)) {
      el.classList.toggle('hidden', key !== name);
    }
  }

  function renderTiles(game) {
    if (game.levelIndex !== lastLevel) {
      els.shelf.innerHTML = '';
      for (const tile of game.tiles) {
        const btn = document.createElement('button');
        btn.className = 'tile';
        btn.type = 'button';
        btn.dataset.id = tile.id;
        btn.textContent = tile.text;
        btn.setAttribute('aria-label', `tile ${tile.text}`);
        els.shelf.appendChild(btn);
      }
      lastLevel = game.levelIndex;
    }
    for (const tile of game.tiles) {
      const btn = els.shelf.querySelector(`[data-id="${tile.id}"]`);
      if (!btn) continue;
      btn.classList.toggle('used', tile.used);
      btn.classList.toggle('selected', game.selected.includes(tile.id));
      btn.classList.toggle('hint-glow', game.hintTiles.includes(tile.id));
      btn.disabled = tile.used || game.screen !== 'play';
    }
  }

  function renderRecipes(game) {
    const key = `${game.levelIndex}|${game.found.length}`;
    if (key === lastRecipesKey) return;
    lastRecipesKey = key;
    const level = game.level();
    els.recipes.innerHTML = '';
    for (const c of level.compounds) {
      const found = game.found.includes(c);
      const li = document.createElement('li');
      li.className = found ? 'recipe found' : 'recipe';
      const word = document.createElement('span');
      word.className = 'recipe-word';
      word.textContent = found ? c.word : '？'.repeat(Math.min(c.word.length, 8));
      const clue = document.createElement('span');
      clue.className = 'recipe-clue';
      clue.textContent = c.clue;
      li.append(word, clue);
      els.recipes.appendChild(li);
    }
  }

  function renderHud(game) {
    const level = game.level();
    els.hudLevel.textContent = `Level ${game.levelIndex + 1} · ${level.name}`;
    els.hudScore.textContent = String(game.score);
    els.hudStreak.textContent = game.streak > 1 ? `🔥 ×${game.streak}` : '—';
    els.hudTime.textContent = game.timeText();
    const frac = Math.max(0, game.timeLeft / game.levelSeconds);
    els.timeFill.style.width = `${(frac * 100).toFixed(1)}%`;
    els.timeFill.classList.toggle('low', frac < 0.25);
    els.progress.textContent = `${game.found.length} / ${level.compounds.length} brewed`;
  }

  function renderCauldron(game) {
    els.cauldronSlots.innerHTML = '';
    for (const id of game.selected) {
      const tile = game.tileById(id);
      if (!tile) continue;
      const chip = document.createElement('span');
      chip.className = 'cauldron-tile';
      chip.textContent = tile.text;
      els.cauldronSlots.appendChild(chip);
    }
    if (game.selected.length === 0 && game.message.kind !== 'brew') {
      const hint = document.createElement('span');
      hint.className = 'cauldron-empty';
      hint.textContent = 'drop two tiles here';
      els.cauldronSlots.appendChild(hint);
    }
    if (game.message !== lastMessage) {
      els.cauldronMessage.textContent = game.message.text;
      els.cauldronMessage.className = `cauldron-message ${game.message.kind}`;
      if (game.message.kind === 'fizzle') {
        els.cauldron.classList.remove('shake');
        void els.cauldron.offsetWidth;
        els.cauldron.classList.add('shake');
      }
      if (game.message.kind === 'brew') {
        els.cauldron.classList.remove('brew-pop');
        void els.cauldron.offsetWidth;
        els.cauldron.classList.add('brew-pop');
      }
      lastMessage = game.message;
    }
  }

  function renderEndScreens(game) {
    if (game.screen === 'levelDone') {
      els.ldTitle.textContent = `Level ${game.levelIndex + 1} · ${game.level().name} complete!`;
      els.ldBreakdown.innerHTML = '';
      const rows = [
        ['Words brewed', `+${game.levelPoints - game.timeBonus}`],
        ['Time bonus', `+${game.timeBonus}`],
        ['Total score', String(game.score)],
      ];
      for (const [label, value] of rows) {
        const div = document.createElement('div');
        div.className = 'break-row';
        div.innerHTML = `<span>${label}</span><strong>${value}</strong>`;
        els.ldBreakdown.appendChild(div);
      }
      els.btnNext.textContent = game.isLastLevel() ? 'Claim the Master Brew →' : 'Next level →';
    }
    if (game.screen === 'gameOver') {
      els.goStats.innerHTML = '';
      const rows = [
        ['Score', String(game.score)],
        ['Reached', `Level ${game.levelIndex + 1} · ${game.level().name}`],
        ['Words brewed', String(game.brewedTotal)],
        ['Best streak', `×${game.bestStreak}`],
      ];
      for (const [label, value] of rows) {
        const div = document.createElement('div');
        div.className = 'break-row';
        div.innerHTML = `<span>${label}</span><strong>${value}</strong>`;
        els.goStats.appendChild(div);
      }
    }
    if (game.screen === 'win') {
      els.winStats.innerHTML = '';
      const rows = [
        ['Final score', String(game.score)],
        ['Words brewed', String(game.brewedTotal)],
        ['Best streak', `×${game.bestStreak}`],
      ];
      for (const [label, value] of rows) {
        const div = document.createElement('div');
        div.className = 'break-row';
        div.innerHTML = `<span>${label}</span><strong>${value}</strong>`;
        els.winStats.appendChild(div);
      }
    }
  }

  function render(game) {
    // levelDone is an overlay on top of the play screen.
    showScreen(game.screen === 'title' ? 'title' : game.screen === 'gameOver' ? 'gameOver' : game.screen === 'win' ? 'win' : 'play');
    els.overlayLevelDone.classList.toggle('hidden', game.screen !== 'levelDone');
    if (game.screen !== 'title') {
      renderTiles(game);
      renderRecipes(game);
      renderHud(game);
      renderCauldron(game);
      renderEndScreens(game);
    }
    if (game.screen === 'title') {
      lastLevel = -1;
      lastRecipesKey = '';
    }
  }

  return { render };
}
