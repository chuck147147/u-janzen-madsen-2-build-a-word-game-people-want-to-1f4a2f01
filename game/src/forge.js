import {BAG,WORD_MAP} from './words.js';import{scoreWord}from'./config.js';
export function rng(seed=1){let x=seed>>>0;return()=>{x=(x+0x6d2b79f5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
export function createGame(random=Math.random){const bag=[...BAG];let cursor=0;function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}shuffle(bag);const draw=n=>{let out=[];while(out.length<n){if(cursor>=bag.length){shuffle(bag);cursor=0}out.push(bag[cursor++])}return out};return{screen:'title',time:90,score:0,rack:draw(12),selected:[],words:[],melted:false,notice:'',random,draw}}
export function joined(g){return g.selected.join('')}
export function addTile(g,index){if(g.screen!=='play'||index<0||index>=g.rack.length)return false;g.selected.push(g.rack.splice(index,1)[0]);g.notice='';return true}
export function removeLast(g){return g.selected.pop()??null}
export function removeSelected(g,i){if(i<0||i>=g.selected.length)return null;return g.selected.splice(i,1)[0]}
export function shuffleRack(g){for(let i=g.rack.length-1;i>0;i--){let j=Math.floor(g.random()*(i+1));[g.rack[i],g.rack[j]]=[g.rack[j],g.rack[i]]}}
export function melt(g){if(g.melted||g.score<15||g.screen!=='play')return false;g.score-=15;g.melted=true;g.selected=[];g.rack=g.draw(12);return true}
export function forge(g){if(g.screen!=='play'||!g.selected.length)return{ok:false,reason:'Choose syllables first.'};let word=joined(g),path=WORD_MAP.get(word);if(!path||path.length!==g.selected.length){g.notice='The syllables fizzle. Try another combination.';return{ok:false,reason:'Not in the word list.'}}let points=scoreWord(path.length,word.length);const item={word,points,syllables:path.length};g.words.push(item);g.score+=points;g.rack.push(...g.draw(12-g.rack.length));g.selected=[];g.notice=path.length===4?'GOLD FORGE!':'Forged!';return{ok:true,...item}}
export function tick(g,seconds){if(g.screen!=='play')return;g.time=Math.max(0,g.time-seconds);if(g.time===0)g.screen='end'}
export function start(g){g.screen='play';g.time=90;g.score=0;g.words=[];g.melted=false;g.rack=g.draw(12);g.selected=[];g.notice='';return g}
