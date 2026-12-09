import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { createRetriever, evaluateRetrieval, trainTopicModel } from './retrieval.mjs';
import { corpus, holdout, labeledQueries } from './research-data.mjs';

const page = await readFile(new URL('./index.html', import.meta.url), 'utf8');
const script = page.match(/<script>([\s\S]+)<\/script>/)[1];
const assetNames=['curriculum.js','learning.js','advanced.js','assessment.js',
  ...['target-1','target-2','target-3','target-4','review'].map(name=>'vocabulary/'+name+'.js')];
const assets=await Promise.all(assetNames.map(path=>readFile(new URL('./'+path,import.meta.url),'utf8')));
new vm.Script(script);
const sandbox = {
  document:{querySelector:()=>({})},
  localStorage:{getItem:()=>null,setItem:()=>{}},
  window:{addEventListener:()=>{}},
  location:{protocol:'file:'}
};
vm.createContext(sandbox);
for (const asset of assets) vm.runInContext(asset,sandbox);
const vocabularyChecks=JSON.parse(vm.runInContext(`
  const now=Date.UTC(2026,11,10);
  const firstVocab=targetCards[0];
  const recalled=vocabSchedule(null,'got','meaning',now);
  const next=vocabDirection(recalled);
  const recalledReverse=vocabSchedule(recalled,'got',next,now+vocabDay);
  const miss=vocabSchedule(recalledReverse,'again','meaning',now+2*vocabDay);
  const reviewDue=vocabSession(targetCards,{[firstVocab.term]:{due:10},[targetCards[30].term]:{due:5}},now);
  JSON.stringify({
    terms:targetCards.length,
    numbered:vocabularyRows.filter(row=>row.label!==null).length,
    pages:new Set(vocabularyRows.map(row=>row.page)).size,
    alternate:targetCards.find(card=>card.term==='lucid').sources.length,
    firstDue:recalled.due-now,
    next,
    recalledBoth:recalledReverse.meaning>0&&recalledReverse.word>0,
    missDue:miss.due-now-2*vocabDay,
    hardDue:vocabSchedule(null,'hard','meaning',now).due-now,
    normalized:vocabNormalize('  LION’S   SHARE  '),
    hooks:targetCards.filter(card=>vocabMemoryHook(card.term)?.length===2).length,
    noHook:vocabMemoryHook('not a known word')===null,
    priorities:reviewDue.slice(0,2).map(card=>card.term),
    dueFirst:reviewDue[0].term===targetCards[30].term && reviewDue[1].term===firstVocab.term,
    futureSkipped:!vocabSession(targetCards,{[firstVocab.term]:{due:now+1}},now).includes(firstVocab)
  });
`,sandbox));
assert.equal(vocabularyChecks.terms,1297);
assert.equal(vocabularyChecks.numbered,1205);
assert.equal(vocabularyChecks.pages,29);
assert.equal(vocabularyChecks.alternate,2);
assert.equal(vocabularyChecks.firstDue,86400000);
assert.equal(vocabularyChecks.next,'word');
assert.equal(vocabularyChecks.recalledBoth,true);
assert.equal(vocabularyChecks.missDue,600000);
assert.equal(vocabularyChecks.hardDue,14400000);
assert.equal(vocabularyChecks.normalized,"lion's share");
assert.equal(vocabularyChecks.hooks,24);
assert.equal(vocabularyChecks.noHook,true);
assert.equal(vocabularyChecks.dueFirst,true);
assert.equal(vocabularyChecks.futureSkipped,true);
console.log('Target vocabulary counts, both recall directions, and spaced reviews passed.');
const checks = vm.runInContext(script.replace("go('Today');","") + `
  const foundation=questions.find(q=>q.id==='p1');
  const second=questions.find(q=>q.id==='p3');
  const multiple=questions.find(q=>q.id==='e1');
  attempt(foundation,[1],false,Date.now(),'diagnostic');
  attempt(foundation,[1],false,Date.now(),'practice');
  const repeated=levelFor('percent');
  attempt(second,[2],false,Date.now(),'practice');
  const distinct=levelFor('percent');
  attempt(second,[2],true,Date.now(),'practice');
  const hinted=levelFor('percent');
  JSON.stringify({
    count:questions.length,
    uniqueIds:new Set(questions.map(q=>q.id)).size,
    validKeys:questions.every(q=>q.type==='numeric'?asFraction(q.answer):q.key.length && q.key.every((answer,i)=>answer>=0 && answer<(q.blanks?.[i]||q.options).length)),
    uniqueOptions:questions.every(q=>q.type==='numeric' || (q.blanks || [q.options]).every(options=>new Set(options).size===options.length)),
    repeated,distinct,hinted,
    recommended:recommended(),
    checks:[[2,0],[0],[0,1]].map(choice=>attempt(multiple,choice,false,Date.now(),'practice').correct)
  });
`, sandbox);
assert.deepEqual(JSON.parse(checks),{
  count:141,uniqueIds:141,validKeys:true,uniqueOptions:true,repeated:1,distinct:2,hinted:1,recommended:'percent',checks:[true,false,false]
});

const courseChecks=JSON.parse(vm.runInContext(`
  JSON.stringify({
    lessonCount:courseIndex.length,
    uniqueIds:new Set(courseIndex.map(entry=>entry.content.id)).size,
    complete:courseIndex.every(({content})=>content.concepts.length>=3 && content.steps.length>=2 &&
      [content.title,content.example,content.check,content.answer,content.trap].every(Boolean)),
    validLinks:courseIndex.every(({content})=>!content.practice || content.practice==='writing' || Boolean(topics[content.practice])),
    uncoveredSkills:Object.keys(topics).filter(topic=>!courseIndex.some(entry=>entry.content.practice===topic)),
    wordCount:vocabDeck.length,
    uniqueWords:new Set(vocabDeck.map(entry=>entry[0])).size,
    referenceCount:quickReference.length
  });
`,sandbox));
assert.equal(courseChecks.lessonCount,courseChecks.uniqueIds);
assert.ok(courseChecks.lessonCount>=35);
assert.equal(courseChecks.wordCount,60);
assert.equal(courseChecks.uniqueWords,60);
assert.ok(courseChecks.referenceCount>=13);
assert.equal(courseChecks.complete,true);
assert.equal(courseChecks.validLinks,true);
assert.deepEqual(courseChecks.uncoveredSkills,[]);
console.log('Course checks passed for '+courseChecks.lessonCount+' lessons, '+courseChecks.wordCount+' vocabulary cards and '+courseChecks.referenceCount+' references.');

const retrieval=createRetriever(trainTopicModel());
const retrievalScores=evaluateRetrieval(retrieval);
assert.ok(retrievalScores.hybrid.top3>=14 && retrievalScores.hybrid.mrr>=retrievalScores.bm25.mrr);
assert.deepEqual(retrieval('zzzzzz qqqqqq'),[]);
assert.equal(new Set(corpus.map(note=>note.id)).size,corpus.length);
assert.ok(holdout.every(([q,id])=>!Object.values(labeledQueries).flat().includes(q) && corpus.some(note=>note.id===id)));
console.log('Retrieval holdout: BM25 '+retrievalScores.bm25.top3+'/'+holdout.length+' vs hybrid '+retrievalScores.hybrid.top3+'/'+holdout.length+' at top 3.');

const hardChecks=JSON.parse(vm.runInContext(`
  const hardSession=newAssessment('advanced',[],100);
  const mathCases=new Map(advancedQuant.map(q=>[q.id,q]));
  const factors=[];
  for(let a=0;a<=5;a++) for(let b=0;b<=4;b++) for(let c=0;c<=2;c++) factors.push(2**a*3**b*5**c);
  const coin=Array.from({length:32},(_,i)=>i.toString(2).padStart(5,'0')).filter(value=>value.replaceAll('0','').length>=3);
  const modular=Array.from({length:64},(_,i)=>i+1).find(n=>2*n%7===3 && n%9===4);
  JSON.stringify({
    sizes:hardSession.sections.map(section=>section.items.length),
    times:hardSession.sections.map(section=>section.minutes),
    isolated:advancedQuestions.every(q=>q.level===3 && !questions.some(p=>p.id===q.id) && !assessmentForms.some(form=>Object.values(form).flat().some(p=>p.id===q.id))),
    valid:advancedQuestions.every(q=>Boolean(topics[q.topic]) && gradeQuestion(q,q.type==='numeric'?q.answer:q.key)),
    divisor:gradeQuestion(mathCases.get('adv-q16'),String(factors.filter(n=>Number.isInteger(Math.sqrt(n)) && !Number.isInteger(Math.cbrt(n))).length)),
    congruence:gradeQuestion(mathCases.get('adv-q01'),String(modular)),
    conditional:gradeQuestion(mathCases.get('adv-q02'),coin.filter(value=>!value.includes('00')).length+'/'+coin.length),
    keys:gradeQuestion(mathCases.get('adv-q12'),[2,3,4]) && !gradeQuestion(mathCases.get('adv-q12'),[2,3]),
    sign:gradeQuestion({type:'numeric',answer:'-1/2'},' 1 / −2 '),
    invalidNumeric:!gradeQuestion({type:'numeric',answer:'1'},[1]),
    incomplete:!answered(advancedVerbal.find(q=>q.type==='blanks'),[0,null])
  });
`,sandbox));
assert.deepEqual(hardChecks,{sizes:[16,12],times:[28,18],isolated:true,valid:true,divisor:true,congruence:true,conditional:true,keys:true,sign:true,invalidNumeric:true,incomplete:true});

assert.equal(vm.runInContext(`
  const ratio=questions.find(q=>q.topic==='ratio');
  attempt(ratio,'0',false,Date.now(),'practice');
  attempt(ratio,'0',false,Date.now(),'practice');
  prerequisiteToReview('ratio');
`,sandbox),'percent');

const assessments=JSON.parse(vm.runInContext(`
  const blank=newAssessment('mock',[],100);
  const end=[100,200,300,400,500];
  let visited=0;
  while(!blank.finished){
    const now=end[visited++];
    startSection(blank,now);
    finishSection(blank,now+9999999);
  }
  const strong=newAssessment('mock',[],100);
  startSection(strong,100);
  finishSection(strong,200);
  startSection(strong,300);
  for(const q of strong.sections[1].items) strong.sections[1].answers[q.id]=q.key;
  finishSection(strong,400);
  const timed=newAssessment('mock',[],100,1);
  let time=1000;
  while(!timed.finished){
    startSection(timed,time);
    const section=timed.sections[timed.current];
    for(const q of section.items) section.answers[q.id]=q.type==='numeric'?q.answer:q.key;
    const stored=JSON.parse(JSON.stringify(timed));
    finishSection(stored,section.deadline+1000);
    timed.sections=stored.sections;
    timed.current=stored.current;
    timed.finished=stored.finished;
    time=section.deadline+2000;
  }
  const timedItems=timed.sections.flatMap(section=>section.items.map(q=>[q,section.answers[q.id]]));
  const all=assessmentForms.flatMap(form=>Object.values(form).flat());
  JSON.stringify({
    sizes:blank.sections.map(s=>s.items.length),
    times:blank.sections.map(s=>s.minutes),
    deadline:blank.sections.every(s=>s.finished===s.deadline),
    blankRoute:blank.sections[2].route,
    strongRoute:strong.sections[2].route,
    unique:new Set(all.map(q=>q.id)).size===all.length,
    disjoint:!all.some(q=>questions.some(practice=>practice.id===q.id || practice.prompt===q.prompt && practice.passage===q.passage && q.type!=='numeric')),
    forms:Object.fromEntries(Object.entries(mockBanks).map(([key,value])=>[key,value.length])),
    alternateSizes:Object.values(alternateMockBanks).map(items=>items.length),
    alternateFirst:newAssessment('mock',[],100,1).sections[1].items[0].id!==strong.sections[1].items[0].id,
    alternateRoutes:[timed.sections[2].route,timed.sections[4].route],
    alternateScore:timedItems.filter(([q,response])=>gradeQuestion(q,response)).length,
    fraction:gradeQuestion({type:'numeric',answer:'1/2'},' 0.50 '),
    invalid:gradeQuestion({type:'numeric',answer:'1/2'},'1/0'),
    blanks:gradeQuestion({type:'blanks',key:[1,0]},[0,1]),
    valid:all.every(q=>gradeQuestion(q,q.type==='numeric'?q.answer:q.key))
  });
`,sandbox));
assert.deepEqual(assessments,{
  sizes:[0,12,15,12,15],times:[30,18,23,21,26],deadline:true,blankRoute:'low',strongRoute:'high',unique:true,disjoint:true,
  forms:{q1:12,q2low:15,q2high:15,v1:12,v2low:15,v2high:15},alternateSizes:[12,15,15,12,15,15],alternateFirst:true,
  alternateRoutes:['high','high'],alternateScore:54,fraction:true,invalid:false,blanks:false,valid:true
});

async function checkServer(check,{env={},args=[]}={}) {
  const socket=createServer();
  socket.listen(0);
  await once(socket,'listening');
  const {port}=socket.address();
  socket.close();
  await once(socket,'close');
  const child=spawn(process.execPath,[...args,'server.mjs'],{
    cwd:new URL('.',import.meta.url),
    env:{...process.env,PORT:String(port),OPENAI_API_KEY:'',DEEPSEEK_API_KEY:'',GRE_ADAPTER_MODEL:'',GRE_ADAPTER_ENDPOINT:'',GRE_ADAPTER_API_KEY:'',GRE_TUTOR_ACCESS_TOKEN:'',CODESPACES:'false',...env}
  });
  try {
    await Promise.race([
      once(child.stdout,'data',{signal:AbortSignal.timeout(5000)}),
      once(child,'exit').then(([code])=>{throw new Error('App exited '+code)})
    ]);
    await check('http://127.0.0.1:'+port);
  } finally { child.kill(); }
}

await checkServer(async base=>{
  const [home,status,disabled,missing,...scripts] = await Promise.all([
    fetch(base),fetch(base+'/api/status'),fetch(base+'/api/tutor',{method:'POST'}),fetch(base+'/missing'),
    ...assetNames.map(path=>fetch(base+'/'+path))
  ]);
  assert.equal(home.status,200);
  assert.equal(await home.text(),page);
  assert.deepEqual(await status.json(),{tutor:false,webSearch:false});
  assert.equal(disabled.status,503);
  assert.equal(missing.status,404);
  const catalog=await fetch(base+'/research');
  assert.equal(catalog.status,200);
  assert.match(await catalog.text(),/POWERPREP.*Link only/);
  assert.match(await (await fetch(base+'/notes/prob-condition')).text(),/Conditional probability and complements/);
  assert.equal((await fetch(base+'/notes/not-present')).status,404);
  for (let i=0;i<scripts.length;i++){
    assert.equal(scripts[i].status,200);
    assert.match(scripts[i].headers.get('content-type'),/javascript/);
    assert.equal(await scripts[i].text(),assets[i]);
  }
});

const providerStub=`
  import assert from 'node:assert/strict';
  globalThis.fetch=async function(url,options) {
    const payload=JSON.parse(options.body);
    if (url==='https://adapter.example.test/v1/chat/completions') {
      assert.equal(payload.model,'gre-coach');
      assert.equal(options.headers.Authorization,'Bearer adapter-fixture');
      assert.equal(options.redirect,'error');
      assert.equal(payload.chat_template_kwargs.enable_thinking,false);
      assert.ok(JSON.parse(payload.messages[1].content).references.some(note=>note.id==='prob-condition'));
      return Response.json({choices:[{message:{content:'Focus on the eligible outcomes. [prob-condition]'}}]});
    }
    if (url==='https://api.deepseek.com/chat/completions') {
      assert.equal(payload.model,'deepseek-v4-pro');
      assert.equal(options.headers.Authorization,'Bearer deepseek-fixture');
      const exercise=JSON.parse(payload.messages[1].content);
      assert.equal(exercise.search,false);
      if(exercise.mode==='vocabulary'){
        assert.equal(exercise.word,'adumbrate');
        assert.equal(exercise.language,'English');
        assert.match(exercise.references[0].body,/foreshadow/);
        return Response.json({choices:[{message:{content:'Sketch in outline. ['+exercise.references[0].id+']'}}]});
      }
      if (exercise.text==='Can you check my next step?') {
        assert.equal(exercise.conversation[0].guidance,'One next-step hint');
        return Response.json({choices:[{message:{content:'Check the percentage base again.'}}]});
      }
      if (exercise.text==='How do I count conditioned outcomes?') {
        assert.equal(payload.reasoning_effort,'high');
        assert.ok(exercise.references.some(note=>note.id==='prob-condition'));
        return Response.json({choices:[{message:{content:'Restrict your pool before counting. [prob-condition] [missing-note]'}}]});
      }
      if (exercise.text==='Simulate provider failure') return Response.json({}, {status:503});
      return Response.json({choices:[{message:{content:exercise.mode==='essay'?'Revision notes':'One next-step hint'}}]});
    }
    assert.equal(url,'https://api.openai.com/v1/responses');
    assert.equal(payload.store,false);
    assert.equal(options.headers.Authorization,'Bearer openai-fixture');
    assert.deepEqual(payload.tools,[{type:'web_search',filters:{allowed_domains:['ets.org','khanacademy.org']}}]);
    return Response.json({output:[{type:'message',content:[{type:'output_text',text:'Official practice materials',annotations:[
      {type:'url_citation',url:'https://www.ets.org/gre/',title:'ETS'},
      {type:'url_citation',url:'https://example.com/irrelevant',title:'Outside source'}
    ]}]}]});
  };
`;
const stubModule='data:text/javascript;base64,'+Buffer.from(providerStub).toString('base64');
await checkServer(async base=>{
  const auth='Basic '+Buffer.from('student:test-local-only').toString('base64');
  const headers={Authorization:auth,'Content-Type':'application/json'};
  const request=(text,overrides={})=>fetch(base+'/api/tutor',{
    method:'POST',headers,body:JSON.stringify({mode:'coach',text,prompt:'Find 20% of 40.',...overrides})
  });
  assert.equal((await fetch(base+'/api/status')).status,401);
  assert.deepEqual(await (await fetch(base+'/api/status',{headers})).json(),{tutor:true,webSearch:true});
  assert.deepEqual(await (await request('Where do I start?')).json(),{answer:'One next-step hint',sources:[]});
  assert.deepEqual(await (await request('Can you check my next step?',{conversation:[{question:'Where do I start?',guidance:'One next-step hint'}]})).json(),{answer:'Check the percentage base again.',sources:[]});
  assert.deepEqual(await (await request('How do I count conditioned outcomes?',{topic:'Conditional probability given at least one',prompt:'Draw without replacement.'})).json(),{
    answer:'Restrict your pool before counting. [prob-condition]',sources:[{title:'Conditional probability and complements',url:'/notes/prob-condition'}]
  });
  assert.deepEqual(await (await request('One example supports my argument. '.repeat(10),{mode:'essay'})).json(),{answer:'Revision notes',sources:[]});
  assert.deepEqual(await (await request('Find official practice.',{search:true})).json(),{answer:'Official practice materials',sources:[{url:'https://www.ets.org/gre/',title:'ETS'}]});
  assert.equal((await request('Find a lesson on ratios.',{mode:'research'})).status,200);
  assert.equal((await request('Tiny draft.',{mode:'essay'})).status,400);
  const vocabResponse=await request('What does this mean?',{mode:'vocabulary',word:'  Adumbrate ',language:'English + Nepali',search:true});
  assert.equal(vocabResponse.status,200);
  const wordSource=(await vocabResponse.json()).sources[0];
  assert.match(wordSource.title,/adumbrate/);
  assert.match(await (await fetch(base+wordSource.url,{headers})).text(),/PDF page 1/);
  assert.equal((await request('What is this?',{mode:'vocabulary',word:'not-found-word'})).status,400);
  assert.equal((await request('Simulate provider failure')).status,502);
},{
  args:['--import',stubModule],
  env:{DEEPSEEK_API_KEY:'deepseek-fixture',OPENAI_API_KEY:'openai-fixture',GRE_TUTOR_ACCESS_TOKEN:'test-local-only'}
});

await checkServer(async base=>{
  const headers={Authorization:'Basic '+Buffer.from('student:test-local-only').toString('base64'),'Content-Type':'application/json'};
  const request=body=>fetch(base+'/api/tutor',{method:'POST',headers,body:JSON.stringify(body)});
  const response=await request({mode:'coach',text:'What is the denominator for conditional probability?',topic:'Conditional probability given at least one'});
  assert.deepEqual(await response.json(),{answer:'Focus on the eligible outcomes. [prob-condition]',sources:[{
    title:'Conditional probability and complements',url:'/notes/prob-condition'
  }]});
  const search=await request({mode:'research',text:'Find official practice.'});
  assert.equal(search.status,200);
  assert.deepEqual((await search.json()).sources,[{url:'https://www.ets.org/gre/',title:'ETS'}]);
},{
  args:['--import',stubModule],
  env:{GRE_ADAPTER_ENDPOINT:'https://adapter.example.test/v1/chat/completions',GRE_ADAPTER_MODEL:'gre-coach',GRE_ADAPTER_API_KEY:'adapter-fixture',
    DEEPSEEK_API_KEY:'deepseek-fixture',OPENAI_API_KEY:'openai-fixture',GRE_TUTOR_ACCESS_TOKEN:'test-local-only'}
});

console.log('Question bank, adaptive review, assessment routes, HTTP and mocked provider checks passed.');
