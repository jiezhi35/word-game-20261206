// Wordbrew's controls: mouse and keyboard, no library. A tile can be brewed by
// clicking two tiles, by dragging one tile onto another (or onto the cauldron
// when one tile is already picked), or entirely from the keyboard: arrows move
// between tiles, Enter picks a tile, H asks for a hint, R starts a fresh game.

export function buildInput(game, els, render) {
  // --- tile clicks: keyboard activation fires click with detail 0; mouse and
  // touch go through the pointer handlers below, so clicks with detail > 0
  // are ignored here to avoid selecting twice.
  els.shelf.addEventListener('click', (event) => {
    const btn = event.target.closest('.tile');
    if (!btn || event.detail !== 0) return;
    game.selectTile(btn.dataset.id);
    render();
  });

  // --- drag and drop with the pointer: press, move past a few pixels, drop.
  let dragId = null;
  let dragGhost = null;
  let dragMoved = false;
  let dragStart = null;

  function clearGhost() {
    if (dragGhost) {
      dragGhost.remove();
      dragGhost = null;
    }
    document.querySelectorAll('.tile.dragging').forEach((el) => el.classList.remove('dragging'));
  }

  els.shelf.addEventListener('pointerdown', (event) => {
    const btn = event.target.closest('.tile');
    if (!btn || btn.disabled) return;
    dragId = btn.dataset.id;
    dragMoved = false;
    dragStart = { x: event.clientX, y: event.clientY };
    btn.setPointerCapture(event.pointerId);
  });

  els.shelf.addEventListener('pointermove', (event) => {
    if (!dragId || !dragStart) return;
    if (Math.hypot(event.clientX - dragStart.x, event.clientY - dragStart.y) < 8) return;
    if (!dragMoved) {
      dragMoved = true;
      const btn = els.shelf.querySelector(`[data-id="${dragId}"]`);
      if (btn) btn.classList.add('dragging');
      dragGhost = document.createElement('div');
      dragGhost.className = 'drag-ghost';
      dragGhost.textContent = game.tileById(dragId)?.text ?? '';
      document.body.appendChild(dragGhost);
    }
    if (dragGhost) {
      dragGhost.style.left = `${event.clientX + 12}px`;
      dragGhost.style.top = `${event.clientY + 12}px`;
    }
  });

  els.shelf.addEventListener('pointerup', (event) => {
    if (!dragId) return;
    const id = dragId;
    const wasDrag = dragMoved;
    clearGhost();
    dragId = null;
    dragStart = null;
    dragMoved = false;
    if (!wasDrag) {
      game.selectTile(id);
      render();
      return;
    }
    const under = document.elementFromPoint(event.clientX, event.clientY);
    const targetTile = under?.closest?.('.tile');
    if (targetTile && targetTile.dataset.id !== id && !targetTile.disabled) {
      game.selectTile(id);
      game.selectTile(targetTile.dataset.id);
      render();
      return;
    }
    if (under?.closest?.('#cauldron') && game.selected.length === 1 && game.selected[0] !== id) {
      game.selectTile(id);
      render();
    }
  });

  els.shelf.addEventListener('pointercancel', () => {
    clearGhost();
    dragId = null;
    dragStart = null;
    dragMoved = false;
  });

  // --- buttons -------------------------------------------------------------
  els.btnStart.addEventListener('click', () => {
    game.startGame();
    render();
  });
  els.btnHint.addEventListener('click', () => {
    game.useHint();
    render();
  });
  els.btnRestart.addEventListener('click', () => {
    game.startGame();
    render();
  });
  els.btnHowto.addEventListener('click', () => {
    game.screen = 'title';
    render();
  });
  els.btnNext.addEventListener('click', () => {
    game.nextLevel();
    render();
  });
  els.btnAgain.addEventListener('click', () => {
    game.startGame();
    render();
  });
  els.btnAgainWin.addEventListener('click', () => {
    game.startGame();
    render();
  });

  // --- keyboard shortcuts --------------------------------------------------
  document.addEventListener('keydown', (event) => {
    if (event.target.matches('input, textarea')) return;
    const key = event.key.toLowerCase();
    if (key === 'h' && game.screen === 'play') {
      game.useHint();
      render();
      return;
    }
    if (key === 'r' && game.screen !== 'title') {
      game.startGame();
      render();
      return;
    }
    if (key === 'escape') {
      game.clearSelection();
      render();
      return;
    }
    if ((key === 'arrowright' || key === 'arrowdown' || key === 'arrowleft' || key === 'arrowup') && game.screen === 'play') {
      event.preventDefault();
      const tiles = [...els.shelf.querySelectorAll('.tile:not(.used)')];
      if (tiles.length === 0) return;
      const current = document.activeElement;
      const at = tiles.indexOf(current);
      const step = key === 'arrowright' || key === 'arrowdown' ? 1 : -1;
      const next = tiles[(at + step + tiles.length) % tiles.length];
      next.focus();
    }
  });
}
