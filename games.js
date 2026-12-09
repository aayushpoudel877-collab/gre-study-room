'use strict';
// Study games: grading for the vocabulary typing game and problems for the mental-math sprint.

function editDistance(a,b){
  const row=Array.from({length:b.length+1},(_,i)=>i);
  for (let i=1;i<=a.length;i++){
    let previous=row[0];
    row[0]=i;
    for (let j=1;j<=b.length;j++){
      const saved=row[j];
      row[j]=Math.min(row[j]+1,row[j-1]+1,previous+(a[i-1]===b[j-1]?0:1));
      previous=saved;
    }
  }
  return row[b.length];
}

const gameClean=text=>vocabNormalize(text).replace(/[^a-z' -]/g,'').trim();

// 'exact', 'close' (one typo in a word of 6+ letters) or false.
function typedWordMatches(input,term){
  const typed=gameClean(input);
  const target=gameClean(term);
  if (!typed) return false;
  if (typed===target) return 'exact';
  return target.length>=6 && editDistance(typed,target)===1?'close':false;
}

const meaningStopwords=new Set('a an the of to in on for and or with by as at be is are was something someone that which who very not from into its it their them this one person thing state quality act way'.split(' '));
const stems=text=>new Set(gameClean(text).split(/[\s-]+/).filter(word=>word.length>2 && !meaningStopwords.has(word)).map(word=>word.slice(0,5)));

// A typed meaning counts when it shares enough content words (by 5-letter stem) with one listed sense.
// shortcut: word overlap misses true synonyms, so the game lets the learner overrule a "no".
function meaningMatches(input,senses){
  const typed=stems(input);
  if (!typed.size) return false;
  return senses.some(sense=>{
    const target=stems(sense);
    const shared=[...target].filter(stem=>typed.has(stem)).length;
    return target.size>0 && shared>=Math.max(1,Math.ceil(target.size*0.4));
  });
}

// Points reward speed and streaks, so the game stays quick without rewarding guessing blind.
function gamePoints(result,secondsLeft,streak){
  if (!result) return 0;
  return (result==='close'?6:10)+Math.max(0,Math.round(secondsLeft/2))+Math.min(streak,5)*2;
}

const sprintKinds=[
  random=>{const p=[5,10,15,20,25,40,50,75][Math.floor(random()*8)],b=20*(1+Math.floor(random()*20));return [p+'% of '+b,p*b/100]},
  random=>{const [n,d]=[[1,8],[3,8],[1,5],[2,5],[3,4],[1,20],[7,20],[1,40]][Math.floor(random()*8)];return [n+'/'+d+' as a percent',100*n/d]},
  random=>{const n=11+Math.floor(random()*10);return [n+'²',n*n]},
  random=>{const a=12+Math.floor(random()*80),b=3+Math.floor(random()*7);return [a+' × '+b,a*b]},
  random=>{const b=2+Math.floor(random()*8),c=1+Math.floor(random()*12),x=1+Math.floor(random()*12);return [b+'x + '+c+' = '+(b*x+c)+'. x = ?',x]},
  random=>{const items=Array.from({length:4},()=>2+Math.floor(random()*30));return ['Mean of '+items.join(', '),items.reduce((sum,n)=>sum+n,0)/4]}
];
function sprintProblem(random=Math.random){
  const [prompt,answer]=sprintKinds[Math.floor(random()*sprintKinds.length)](random);
  return {prompt,answer:Number(answer.toFixed(4))};
}
