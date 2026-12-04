export function bindInput(app, game, api) {
  app.onclick = (event) => {
    const button = event.target.closest('button');
    if (!button) {
      return;
    }

    const { action, tile, selected } = button.dataset;
    if (action === 'start') {
      api.start();
      return;
    }
    if (action === 'forge') {
      api.forge();
      return;
    }
    if (action === 'shuffle') {
      api.shuffle();
      return;
    }
    if (action === 'melt') {
      api.melt();
      return;
    }
    if (tile !== undefined) {
      api.add(Number(tile));
      return;
    }
    if (selected !== undefined) {
      api.remove(Number(selected));
    }
  };

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      api.forge();
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      api.removeLast();
    } else if (event.key.toLowerCase() === 's') {
      api.shuffle();
    } else if (/^[a-z]$/i.test(event.key)) {
      api.type(event.key.toUpperCase());
    }
  });
}
