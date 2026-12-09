import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import vocabulary from '../vocabulary/review.js';
import { tutorMessages } from '../tutor-contract.mjs';

const {targetCards,vocabularyRows,vocabReference}=vocabulary;
const idSet=new Set(vocabularyRows.map(row=>row.id));
assert.equal(idSet.size,vocabularyRows.length);
assert.equal(vocabularyRows.filter(row=>row.label!==null).length,1205);
assert.equal(new Set(vocabularyRows.map(row=>row.page)).size,29);
assert.ok(targetCards.every(card=>card.senses.length&&card.senses.every(sense=>sense.trim())));

// Hold out whole headwords, spaced evenly through the PDF, including their duplicate senses.
const heldoutTerms=new Set(Array.from({length:24},(_,i)=>targetCards[Math.floor((i+0.5)*targetCards.length/24)].term));
const train=[];
const heldout=[];
for(const [index,card] of targetCards.entries()){
  const reference=vocabReference(card);
  const isHeldout=heldoutTerms.has(card.term);
  const messages=tutorMessages({
    mode:'vocabulary',word:card.term,text:isHeldout?'I have just reviewed this card. Tell me what I should remember.':
      ['What English meaning should I remember for this word?','I tried the recall card. Can you explain the meaning?','Help me review the English meaning of this vocabulary word.'][index%3],
    exercise:'',skill:'GRE vocabulary',options:[],language:'English',recentWork:[],conversation:[],search:false,
    references:[{id:reference.id,title:reference.title,body:reference.body}]
  });
  if(isHeldout){
    heldout.push({id:reference.id,term:card.term,messages,criteria:'Explain “'+card.term+'” using the supplied English senses. Give a valid citation and brief recall prompt. Do not add unsupported senses.'});
  }else{
    const meanings=card.senses.length===1?card.senses[0]:card.senses.map((sense,i)=>(i+1)+'. '+sense).join('\n');
    const recall=['Cover the meaning and say it in your own words.','Try recalling the word from its meaning on your next review.','Recall the meaning first, then use the word in a sentence of your own.'][index%3];
    messages.push({role:'assistant',content:card.term+' ['+reference.id+']\n'+meanings+'\n\n'+recall});
    train.push({id:reference.id,term:card.term,messages});
  }
}
assert.equal(new Set([...train,...heldout].map(row=>row.id)).size,targetCards.length);
assert.equal(train.length+heldout.length,targetCards.length);
if(!process.argv.includes('--check')){
  const out=new URL('./data/',import.meta.url);
  await mkdir(out,{recursive:true});
  await Promise.all(Object.entries({'vocabulary-corpus.jsonl':vocabularyRows,'vocabulary-train.jsonl':train,'vocabulary-heldout.jsonl':heldout}).map(
    ([name,rows])=>writeFile(new URL(name,out),rows.map(row=>JSON.stringify(row)).join('\n')+'\n')));
}
console.log(vocabularyRows.length+' vocabulary entries, '+train.length+' training headwords, '+heldout.length+' held-out headwords validated.');
