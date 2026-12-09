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

const vocabularyHooks={
  tycoon:['Picture one person owning a skyline of office towers.','The shipping tycoon owned ports on three continents.'],
  affluence:['Picture a neighborhood where many households have money to spare.','The influx of high-paying jobs brought affluence to the district.'],
  affluent:['Picture a wealthy neighborhood with more resources than it needs.','The survey compared affluent suburbs with lower-income districts.'],
  opulent:['Picture a hotel room with gold trim and thick velvet curtains.','The palace was opulent, with marble floors and silk walls.'],
  opulence:['Picture the luxury of a palace rather than a single wealthy person.','Visitors were struck by the opulence of the royal hall.'],
  harbinger:['Picture the first robin as a sign that spring is approaching.','The first cracks were a harbinger of larger problems with the dam.'],
  herald:['Picture a messenger announcing something before the crowd can see it.','The first autumn rain heralded a change in the weather.'],
  precursor:['Picture a working prototype that comes before the finished invention.','The workshop’s early prototype was a precursor to the modern device.'],
  portent:['Picture a dark cloud low on the horizon as a sign of trouble ahead.','For the sailors, the sudden drop in pressure was a portent of a storm.'],
  portentous:['Picture a warning sign that seems to announce something ominous.','A portentous silence settled over the room.'],
  portend:['Picture a warning light that tells you a bigger problem might follow.','The unexplained outages portend more serious trouble for the network.'],
  iconoclast:['Picture someone challenging a rule everyone else treats as sacred.','The architect was an iconoclast who rejected the city’s traditional designs.'],
  iconoclastic:['Picture a proposal that openly challenges a respected tradition.','Her iconoclastic research questioned assumptions her field rarely examined.'],
  iconoclasm:['Picture resistance to an institution or belief that people treat as untouchable.','His iconoclasm drew criticism from defenders of the old school.'],
  umbra:['Picture the completely dark center of a shadow during an eclipse.','The moon moved into the Earth’s umbra.'],
  penumbra:['Picture the lighter border surrounding the darkest part of a shadow.','Observers in the penumbra saw only part of the sun covered.'],
  adumbrate:['Picture an artist drawing a faint outline and leaving the details for later.','The opening paragraph adumbrates an argument developed in the final chapter.'],
  apprise:['Pair apprise with inform. Picture a supervisor sending a quick update.','Please apprise the team of the delay.'],
  appraise:['Pair appraise with assess. Picture an expert estimating an item’s value.','The jeweler appraised the ring before it was sold.'],
  assuage:['Picture a reassuring message turning the volume down on someone’s fear.','The new safety measures assuaged the residents’ fears.'],
  perfunctory:['Picture someone ticking a checklist on autopilot and missing a crucial detail.','A perfunctory inspection missed the cracked support.'],
  sanguine:['Picture a person remaining optimistic when everyone else expects setbacks.','Despite the delays, the director remained sanguine about the launch.'],
  specious:['Picture a convincing-looking argument that falls apart when checked.','The claim sounded reasonable at first, but its supporting comparison was specious.'],
  taciturn:['Picture the quietest person at a table answering in a word or two.','The usually taciturn witness offered little detail.']
};

function vocabMemoryHook(term){
  return Object.hasOwn(vocabularyHooks,term)?vocabularyHooks[term]:null;
}

function vocabReference(card){
  const pages=[...new Set(card.sources.map(source=>source.page))].sort((a,b)=>a-b);
  return {id:'vocab-'+card.sources[0].id,title:card.term+' · Target Vocabulary',
    body:card.senses.map((sense,i)=>(i+1)+'. '+sense).join('\n'),
    provenance:'GRE_Vocab_28_Page_Target.pdf · PDF page'+(pages.length>1?'s ':' ')+pages.join(', ')};
}

if(typeof module!=='undefined') module.exports={targetCards,vocabularyRows,vocabNormalize,vocabReference,vocabSchedule,vocabSession,vocabDirection,vocabMemoryHook};
