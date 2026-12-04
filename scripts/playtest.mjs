import { rankFor } from '../game/src/config.js';
import { createGame, forge, rng, start, tick } from '../game/src/forge.js';
import { WORD_MAP } from '../game/src/words.js';

const game = createGame(rng(1));
start(game);

const validWords = [
  'REMEMBER',
  'PLAYGROUND',
  'SUNLIGHT',
  'UNDERSTAND',
  'EVERYTHING',
  'WORKSHOP',
];

for (const [index, word] of validWords.entries()) {
  game.selected = [...WORD_MAP.get(word)];
  const result = forge(game);

  if (!result.ok) {
    throw new Error(`rejected ${word}`);
  }
  if (result.comboBonus !== index * 5) {
    throw new Error(`${word}: expected combo bonus ${index * 5}, got ${result.comboBonus}`);
  }
}

game.selected = ['SUN', 'BOOK'];
if (forge(game).ok) {
  throw new Error('invalid word scored');
}
if (game.combo !== 0) {
  throw new Error('failed forge did not reset combo');
}

const goldWord = [...WORD_MAP.entries()].find(([, path]) => path.length === 4);
if (!goldWord) {
  throw new Error('no 4-syllable entry');
}

game.selected = [...goldWord[1]];
const goldResult = forge(game);
if (!goldResult.ok || goldResult.points < 25 || goldResult.comboBonus !== 0) {
  throw new Error('gold forge failed after combo reset');
}

tick(game, 90);
if (game.screen !== 'end') {
  throw new Error('timer did not end');
}

const finalScore = game.score;
const forgedCount = game.words.length;
start(game);
if (game.screen !== 'play' || game.time !== 90 || game.score !== 0 || game.words.length || game.combo !== 0) {
  throw new Error('restart did not reset');
}

console.log(
  `PASS: ${forgedCount} forges, combo bonuses verified, invalid rejected, GOLD ${goldWord[0]} +${goldResult.points}, timer ended at 0, final ${finalScore} (${rankFor(finalScore)}), restart reset.`,
);
