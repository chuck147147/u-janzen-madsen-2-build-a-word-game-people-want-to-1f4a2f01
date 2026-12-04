# SYLLABLE SMITH

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/chuck147147/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/chuck147147/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

An original 90-second browser word game. Words are forged from syllable tiles, not letters: snap metal syllables together in the forge to uncover real words. Longer words pay more, and a four-syllable word strikes a GOLD FORGE.

## Play

Open `game/index.html` in a desktop browser, or run `node serve.ts` and open `http://localhost:8080`.

- Click syllable tiles to build a word in the forge, then press FORGE (or Enter). Real words score; fizzles cost nothing.
- Score: each syllable is worth 10 × syllables², plus 5 per letter beyond six. Four syllables earn a GOLD FORGE +25.
- Combo: the first consecutive forge adds no bonus; the second adds +5, the third +10, and each continued forge adds another +5. An invalid word resets the streak.
- Backspace (or clicking a forged syllable) removes it. S shuffles the rack. One MELT per round discards the rack for a fresh one at −15 points.
- Reach 550 points in 90 seconds to become Master Smith (250–549 earns Journeyman).

All game assets are local files under `game/`; no network access or build step is needed. The word list (220 real English words, all built from the game's syllable inventory) lives in `game/src/words.js`.
