import { comboBonus, scoreWord } from './config.js';
import { BAG, WORD_MAP } from './words.js';

export function rng(seed = 1) {
  let state = seed >>> 0;

  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function createGame(random = Math.random) {
  const bag = [...BAG];
  let cursor = 0;

  function shuffle(items) {
    for (let index = items.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      [items[index], items[swapIndex]] = [items[swapIndex], items[index]];
    }
    return items;
  }

  function draw(count) {
    const tiles = [];

    while (tiles.length < count) {
      if (cursor >= bag.length) {
        shuffle(bag);
        cursor = 0;
      }
      tiles.push(bag[cursor]);
      cursor += 1;
    }

    return tiles;
  }

  shuffle(bag);

  return {
    screen: 'title',
    time: 90,
    score: 0,
    combo: 0,
    rack: draw(12),
    selected: [],
    words: [],
    melted: false,
    notice: '',
    random,
    draw,
  };
}

export function joined(game) {
  return game.selected.join('');
}

export function addTile(game, index) {
  if (game.screen !== 'play' || index < 0 || index >= game.rack.length) {
    return false;
  }

  game.selected.push(game.rack.splice(index, 1)[0]);
  game.notice = '';
  return true;
}

export function removeLast(game) {
  return game.selected.pop() ?? null;
}

export function removeSelected(game, index) {
  if (index < 0 || index >= game.selected.length) {
    return null;
  }

  return game.selected.splice(index, 1)[0];
}

export function shuffleRack(game) {
  for (let index = game.rack.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(game.random() * (index + 1));
    [game.rack[index], game.rack[swapIndex]] = [game.rack[swapIndex], game.rack[index]];
  }
}

export function melt(game) {
  if (game.melted || game.score < 15 || game.screen !== 'play') {
    return false;
  }

  game.score -= 15;
  game.melted = true;
  game.selected = [];
  game.rack = game.draw(12);
  return true;
}

export function forge(game) {
  if (game.screen !== 'play' || game.selected.length === 0) {
    game.combo = 0;
    return { ok: false, reason: 'Choose syllables first.' };
  }

  const word = joined(game);
  const path = WORD_MAP.get(word);

  if (!path || path.length !== game.selected.length) {
    game.combo = 0;
    game.notice = 'The syllables fizzle. Try another combination.';
    return { ok: false, reason: 'Not in the word list.' };
  }

  game.combo += 1;
  const basePoints = scoreWord(path.length, word.length);
  const streakBonus = comboBonus(game.combo);
  const points = basePoints + streakBonus;
  const forgedWord = {
    word,
    points,
    basePoints,
    comboBonus: streakBonus,
    combo: game.combo,
    syllables: path.length,
  };

  game.words.push(forgedWord);
  game.score += points;
  game.rack.push(...game.draw(12 - game.rack.length));
  game.selected = [];
  game.notice = path.length === 4 ? 'GOLD FORGE!' : 'Forged!';
  return { ok: true, ...forgedWord };
}

export function tick(game, seconds) {
  if (game.screen !== 'play') {
    return;
  }

  game.time = Math.max(0, game.time - seconds);
  if (game.time === 0) {
    game.screen = 'end';
  }
}

export function start(game) {
  game.screen = 'play';
  game.time = 90;
  game.score = 0;
  game.combo = 0;
  game.words = [];
  game.melted = false;
  game.rack = game.draw(12);
  game.selected = [];
  game.notice = '';
  return game;
}
