'use strict';

const vocabularyRows=typeof module==='undefined'
  ? [...targetVolume1,...targetVolume2,...targetVolume3,...targetVolume4]
  : [1,2,3,4].flatMap(index=>require('./target-'+index+'.js'));

function vocabNormalize(text){
  return String(text).normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[–—]/g,'-').trim().replace(/\s+/g,' ');
}

const targetCards=(()=>{
  const words=new Map();
  for(const row of vocabularyRows){
    const term=vocabNormalize(row.term);
    if(!words.has(term)) words.set(term,{term,senses:[],sources:[]});
    const card=words.get(term);
    card.sources.push(row);
    for(const gloss of row.gloss.split(' | ')){
      if(!card.senses.some(sense=>vocabNormalize(sense)===vocabNormalize(gloss))) card.senses.push(gloss);
    }
  }
  return [...words.values()];
})();

const vocabDay=86400000;
const vocabIntervals=[0,1,3,7,14,30,60,120];

function vocabSchedule(previous,rating,direction,now=Date.now()){
  const state=previous||{};
  const level=state.level||0;
  const nextLevel=rating==='again'?0:rating==='hard'?level:Math.min(level+1,vocabIntervals.length-1);
  const delay=rating==='again'?10*60000:rating==='hard'?4*3600000:vocabIntervals[nextLevel]*vocabDay;
  return {
    level:nextLevel,due:now+delay,count:(state.count||0)+1,
    meaning:(state.meaning||0)+Number(rating==='got'&&direction==='meaning'),
    word:(state.word||0)+Number(rating==='got'&&direction==='word')
  };
}

function vocabSession(cards,reviews,now=Date.now(),size=12){
  const due=cards.filter(card=>reviews[card.term]?.due<=now)
    .sort((a,b)=>reviews[a.term].due-reviews[b.term].due);
  const fresh=cards.filter(card=>!reviews[card.term]);
  return [...due,...fresh].slice(0,size);
}

function vocabDirection(review){
  const {meaning=0,word=0}=review||{};
  return meaning<=word?'meaning':'word';
}

function vocabReference(card){
  const pages=[...new Set(card.sources.map(source=>source.page))].sort((a,b)=>a-b);
  return {id:'vocab-'+card.sources[0].id,title:card.term+' · Target Vocabulary',
    body:card.senses.map((sense,i)=>(i+1)+'. '+sense).join('\n'),
    provenance:'GRE_Vocab_28_Page_Target.pdf · PDF page'+(pages.length>1?'s ':' ')+pages.join(', ')};
}

if(typeof module!=='undefined') module.exports={targetCards,vocabularyRows,vocabNormalize,vocabReference,vocabSchedule,vocabSession,vocabDirection};
