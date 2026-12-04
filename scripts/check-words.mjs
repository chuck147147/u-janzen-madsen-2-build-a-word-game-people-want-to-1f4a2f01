import { BAG, INVENTORY, WORDS, WORD_PATHS } from '../game/src/words.js';

const inventory = new Set(INVENTORY);
const seenWords = new Set();
const errors = [];

for (const [index, word] of WORDS.entries()) {
  const path = WORD_PATHS[index];

  if (seenWords.has(word)) {
    errors.push(`duplicate ${word}`);
  }
  seenWords.add(word);

  if (path.length < 2 || path.length > 4) {
    errors.push(`${word}: syllables ${path.length}`);
  }
  if (path.some((syllable) => !inventory.has(syllable))) {
    errors.push(`${word}: outside inventory`);
  }
  if (path.join('') !== word) {
    errors.push(`${word}: path mismatch`);
  }
}

for (const syllable of BAG) {
  if (!WORD_PATHS.some((path) => path.includes(syllable))) {
    errors.push(`bag syllable unused: ${syllable}`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(`PASS ${WORDS.length} unique words, ${INVENTORY.length} syllables; every word splits into 2–4 inventory tiles.`);
