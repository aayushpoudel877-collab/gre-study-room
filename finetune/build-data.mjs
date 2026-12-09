import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { corpus } from '../research-data.mjs';
import { createRetriever, trainTopicModel } from '../retrieval.mjs';
import { tutorMessages } from '../tutor-contract.mjs';
import { train, heldout } from './tutor-examples.mjs';

const catalog=new Map(corpus.map(note=>[note.id,note]));
const retrieve=createRetriever(trainTopicModel());
const all=[...train,...heldout];
assert.equal(new Set(all.map(row=>row.id)).size,all.length);
assert.equal(new Set(all.map(row=>row.exercise)).size,all.length);
assert.ok(train.length>=30 && heldout.length>=6);
assert.ok(train.some(row=>row.mode==='essay') && train.some(row=>row.language==='English + Nepali'));

function build(row,training){
  assert.ok(['coach','essay'].includes(row.mode) && row.text.trim() && row.exercise.trim(),row.id);
  assert.ok(row.mode!=='essay' || row.text.length>=150,row.id);
  assert.ok(!row.ref || catalog.has(row.ref),row.id);
  const query=row.mode==='essay'?'issue essay rubric thesis argument revision':[row.skill,row.exercise,row.text].join(' ');
  const predicted=retrieve(query);
  // Training may supply an authored target note. Held-out cases get only ordinary retrieval.
  const refs=training && row.ref?[catalog.get(row.ref),...predicted.filter(note=>note.id!==row.ref)].slice(0,3):predicted;
  const input={mode:row.mode,text:row.text,exercise:row.exercise,skill:row.skill,options:[],
    language:row.language||'English',recentWork:[],conversation:row.conversation||[],search:false,
    references:refs.map(({id,title,body})=>({id,title,body}))};
  const messages=tutorMessages(input);
  if(training){
    assert.ok(row.answer?.trim(),row.id);
    for(const [,id] of row.answer.matchAll(/\[([a-z-]+)\]/g)) assert.ok(refs.some(note=>note.id===id),row.id);
    messages.push({role:'assistant',content:row.answer});
  }
  return training?{id:row.id,messages}:{id:row.id,messages,criteria:row.criteria};
}

const trainRows=train.map(row=>build(row,true));
const heldoutRows=heldout.map(row=>build(row,false));
if(!process.argv.includes('--check')){
  const destination=new URL('./data/',import.meta.url);
  await mkdir(destination,{recursive:true});
  await Promise.all([['train.jsonl',trainRows],['heldout.jsonl',heldoutRows]].map(([name,rows])=>
    writeFile(new URL(name,destination),rows.map(row=>JSON.stringify(row)).join('\n')+'\n')));
}
console.log(trainRows.length+' original tutoring demonstrations and '+heldoutRows.length+' separate evaluation cases validated.');
