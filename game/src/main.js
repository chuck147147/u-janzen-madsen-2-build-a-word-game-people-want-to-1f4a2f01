import {
  addTile,
  createGame,
  forge,
  melt,
  removeLast,
  removeSelected,
  rng,
  shuffleRack,
  start,
  tick,
} from './forge.js';
import { bindInput } from './input.js';
import { render } from './render.js';
import { scene } from './shots.js';

const app = document.querySelector('#app');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed')) || 1;
const shot = params.get('shot');

let game = shot ? scene(shot, seed) : createGame(rng(seed));
let lastDisplayedSecond = 0;
let lastFrameTime = performance.now();

function draw() {
  render(app, game);
}

function beginRound() {
  start(game);
  lastFrameTime = performance.now();
  draw();
}

function submitWord() {
  const result = forge(game);

  if (!result.ok) {
    const forgeBox = document.querySelector('#forgebox');
    if (forgeBox) {
      forgeBox.classList.remove('fizzle');
      void forgeBox.offsetWidth;
      forgeBox.classList.add('fizzle');
    }
  }

  draw();
}

const api = {
  start: beginRound,
  forge: submitWord,
  add(index) {
    if (game.screen === 'play') {
      addTile(game, index);
      draw();
    }
  },
  remove(index) {
    removeSelected(game, index);
    draw();
  },
  removeLast() {
    if (game.screen === 'play') {
      removeLast(game);
      draw();
    }
  },
  shuffle() {
    if (game.screen === 'play') {
      shuffleRack(game);
      draw();
    }
  },
  melt() {
    if (melt(game)) {
      draw();
    }
  },
  type(character) {
    if (game.screen !== 'play') {
      return;
    }

    const index = game.rack.findIndex((tile) => tile.startsWith(character));
    if (index >= 0) {
      addTile(game, index);
      draw();
    }
  },
};

bindInput(app, game, api);
draw();

function gameLoop(now) {
  const elapsed = Math.min(0.2, (now - lastFrameTime) / 1000);
  lastFrameTime = now;

  if (game.screen === 'play') {
    tick(game, elapsed);

    if (game.screen === 'end') {
      draw();
    } else if (Math.floor(game.time) !== lastDisplayedSecond) {
      lastDisplayedSecond = Math.floor(game.time);
      draw();
    }
  }

  requestAnimationFrame(gameLoop);
}

if (shot) {
  window.__shotReady = true;
} else {
  requestAnimationFrame(gameLoop);
}
