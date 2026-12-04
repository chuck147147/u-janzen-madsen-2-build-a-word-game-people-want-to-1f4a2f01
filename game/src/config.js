export const ROUND_SECONDS=90, MELT_COST=15, TARGET=550;
export const RANKS=[{min:550,title:'Master Smith'},{min:250,title:'Journeyman'},{min:0,title:'Apprentice'}];
export const scoreWord=(syllables,letters)=>syllables*syllables*10+Math.max(0,letters-6)*5+(syllables===4?25:0);
export const rankFor=score=>RANKS.find(r=>score>=r.min).title;
