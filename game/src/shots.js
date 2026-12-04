import { TARGET } from './config.js';
import { addTile, createGame, forge, rng, start } from './forge.js';
import { WORD_MAP } from './words.js';

function stageWord(game, word) {
  const path = WORD_MAP.get(word);
  if (!path) {
    return false;
  }

  const needed = new Map();
  for (const tile of path) {
    needed.set(tile, (needed.get(tile) ?? 0) + 1);
  }

  for (let attempt = 0; attempt < 4000; attempt += 1) {
    const available = new Map();
    for (const tile of game.rack) {
      available.set(tile, (available.get(tile) ?? 0) + 1);
    }

    const canBuild = [...needed].every(([tile, count]) => (available.get(tile) ?? 0) >= count);
    if (canBuild) {
      for (const tile of path) {
        addTile(game, game.rack.indexOf(tile));
      }
      return forge(game).ok;
    }

    game.rack = game.draw(12);
  }

  return false;
}

export function scene(name, seed = 1) {
  const game = createGame(rng(seed));
  if (name === 'start') {
    return game;
  }

  start(game);
  game.screen = 'play';

  if (name === 'play') {
    stageWord(game, 'REMEMBER');
    stageWord(game, 'PLAYGROUND');
    game.time = 47;

    const partialWord = WORD_MAP.get('SUNLIGHT');
    for (let attempt = 0; attempt < 4000; attempt += 1) {
      const available = new Set(game.rack);
      if (partialWord.every((tile) => available.has(tile))) {
        for (const tile of partialWord) {
          addTile(game, game.rack.indexOf(tile));
        }
        break;
      }
      game.rack = game.draw(12);
    }

    return game;
  }

  const wordsToForge = [
    'REMEMBER',
    'PLAYGROUND',
    'SUNLIGHT',
    'UNDERSTAND',
    'TOGETHER',
    'WORKSHOP',
    'YESTERDAY',
    'UNFRIENDLINESS',
  ];

  for (const word of wordsToForge) {
    if (game.score >= TARGET) {
      break;
    }
    stageWord(game, word);
  }

  if (game.score < TARGET) {
    throw new Error('End scene autopilot failed to reach Master Smith.');
  }

  game.time = 0;
  game.screen = 'end';
  return game;
}
