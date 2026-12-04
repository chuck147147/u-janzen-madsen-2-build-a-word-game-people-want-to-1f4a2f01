export const ROUND_SECONDS = 90;
export const MELT_COST = 15;
export const TARGET = 550;

export const RANKS = [
  { min: 550, title: 'Master Smith' },
  { min: 250, title: 'Journeyman' },
  { min: 0, title: 'Apprentice' },
];

export const scoreWord = (syllables, letters) => {
  const base = syllables ** 2 * 10;
  const lengthBonus = Math.max(0, letters - 6) * 5;
  const goldBonus = syllables === 4 ? 25 : 0;
  return base + lengthBonus + goldBonus;
};

// The first forge establishes a streak; every continuation adds another +5 step.
export const comboBonus = (streak) => Math.max(0, streak - 1) * 5;

export const rankFor = (score) => RANKS.find((rank) => score >= rank.min).title;
