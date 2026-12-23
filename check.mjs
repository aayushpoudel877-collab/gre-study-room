import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { createRetriever, evaluateRetrieval, trainTopicModel } from './retrieval.mjs';
import { corpus, holdout, labeledQueries } from './research-data.mjs';
import { bookSolutions } from './book-check.mjs';

const page = await readFile(new URL('./index.html', import.meta.url), 'utf8');
const script = page.match(/<script>([\s\S]+)<\/script>/)[1];
const assetNames=['curriculum.js','learning.js','foundations.js','notebook.js','advanced.js','assessment.js','mock-forms.js','real-mock.js','classic-reading.js','practice-more.js','practice-extra.js','mock-six.js','practice-hard.js','mock-seven.js','strategy-notes.js','learner-model.js',
  ...['target-1','target-2','target-3','target-4','review'].map(name=>'vocabulary/'+name+'.js'),'benchmarks.js','workbook.js','reading-lab.js','games.js','visual.js','traps.js','book-quant.js','book-verbal.js','long-reading.js','book.js','library.js','study-cards.js','personal.js'];
const assets=await Promise.all(assetNames.map(path=>readFile(new URL('./'+path,import.meta.url),'utf8')));
new vm.Script(script);
const sandbox = {
  document:{querySelector:()=>({}),documentElement:{dataset:{}},getElementById:()=>null},
  localStorage:{getItem:()=>null,setItem:()=>{}},
  window:{addEventListener:()=>{}},
  setInterval:()=>0,clearInterval:()=>{},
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
    validKeys:questions.every(q=>q.type==='numeric'?asFraction(q.answer):q.key.length && q.key.every((answer,i)=>answer>=0 && answer<(q.blanks?.[i]||q.options||q.sentences).length)),
    uniqueOptions:questions.every(q=>q.type==='numeric' || (q.blanks || [q.options||q.sentences]).every(options=>new Set(options).size===options.length)),
    repeated,distinct,hinted,
    recommended:recommended(),
    checks:[[2,0],[0],[0,1]].map(choice=>attempt(multiple,choice,false,Date.now(),'practice').correct)
  });
`, sandbox);
assert.deepEqual(JSON.parse(checks),{
  count:514,uniqueIds:514,validKeys:true,uniqueOptions:true,repeated:1,distinct:2,hinted:1,recommended:'percent',checks:[true,false,false]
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
assert.ok(courseChecks.referenceCount>=21);
assert.equal(courseChecks.complete,true);
assert.equal(courseChecks.validLinks,true);
assert.deepEqual(courseChecks.uncoveredSkills,[]);
console.log('Course checks passed for '+courseChecks.lessonCount+' lessons, '+courseChecks.wordCount+' vocabulary cards and '+courseChecks.referenceCount+' references.');

const retrieval=createRetriever(trainTopicModel());
const retrievalScores=evaluateRetrieval(retrieval);
assert.ok(retrievalScores.hybrid.top3>=14 && retrievalScores.hybrid.mrr>=retrievalScores.bm25.mrr);
assert.deepEqual(retrieval('zzzzzz qqqqqq'),[]);
assert.equal(new Set(corpus.map(note=>note.id)).size,corpus.length);
assert.equal(corpus.length,38);
assert.deepEqual(JSON.parse(vm.runInContext(`JSON.stringify({
  notes:Object.keys(topics).every(topic=>strategyNotes.filter(note=>note.topic===topic).length===1),
  prompts:issuePrompts.length,unique:new Set([...essayPrompts,...issuePrompts].map(item=>item.id)).size===essayPrompts.length+issuePrompts.length,
  scoring:essayScoring.map(([score])=>score).join()})`,sandbox)),{notes:true,prompts:20,unique:true,scoring:'6,5,4,3,2–1'});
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
  const blank=newAssessment('mock',[],100,0,['essay','v1','v2','q1','q2']);
  const end=[100,200,300,400,500];
  let visited=0;
  while(!blank.finished){
    const now=end[visited++];
    startSection(blank,now);
    finishSection(blank,now+9999999);
  }
  const strong=newAssessment('mock',[],100,0,['essay','v1','v2','q1','q2']);
  startSection(strong,100);
  finishSection(strong,200);
  startSection(strong,300);
  for(const q of strong.sections[1].items) strong.sections[1].answers[q.id]=q.key;
  finishSection(strong,400);
  const timed=newAssessment('mock',[],100,1,['essay','v1','v2','q1','q2']);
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
    alternateFirst:newAssessment('mock',[],100,1,['essay','v1','v2','q1','q2']).sections[1].items[0].id!==strong.sections[1].items[0].id,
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

const modelChecks=JSON.parse(vm.runInContext(`
  const right=topic=>({topic,correct:true,hinted:false,level:1,seenBefore:false});
  const wrong=topic=>({...right(topic),correct:false});
  const strongLog=Array.from({length:30},(_,i)=>i%5?right('algebra'):wrong('algebra'));
  const weakLog=Array.from({length:30},(_,i)=>i%5?wrong('algebra'):right('algebra'));
  const strongModel=trainCorrectnessModel(strongLog,()=>true);
  const weakModel=trainCorrectnessModel(weakLog,()=>true);
  JSON.stringify({
    rises:bktMastery([right('x'),right('x'),right('x')],'x')>bktMastery([right('x')],'x'),
    falls:bktMastery([right('x'),wrong('x')],'x')<bktMastery([right('x')],'x'),
    hintIgnored:bktMastery([{...right('x'),hinted:true}],'x')<bktMastery([right('x')],'x'),
    otherTopic:bktMastery([right('y')],'x')===bktParams.init,
    strongPredicts:predictCorrect(strongModel,bktMastery(strongLog,'algebra'),2,false,true)>0.65,
    weakPredicts:predictCorrect(weakModel,bktMastery(weakLog,'algebra'),2,false,true)<0.4,
    harderLower:predictCorrect(strongModel,0.5,3,false,true)<predictCorrect(strongModel,0.5,1,false,true),
    trained:strongModel.trainedOn,
    topScore:scaledEstimate(12,15,'high'),
    lowRouteCap:scaledEstimate(12,15,'low').score,
    floor:scaledEstimate(0,0,'low').score,
    routeMatters:scaledEstimate(8,10,'high').score>scaledEstimate(8,10,'low').score,
    essays:[essayEstimate(''),essayEstimate('Too short to judge.'),essayEstimate(('Although critics disagree, I hold this view because evidence matters. For example, cities that tested the policy saw gains. However, costs rose, and therefore the policy needs limits. '.repeat(5)+'\\n').repeat(5)),essayEstimate('However, for example, therefore, although critics disagree. '.repeat(20))],
    calc:[calcEvaluate('2+3×4'),calcEvaluate('(2+3)×4'),calcEvaluate('−6÷4'),calcEvaluate('1/3*3'),calcEvaluate('2+'),calcEvaluate('alert(1)'),calcEvaluate('1/0')]
  });
`,sandbox));
assert.deepEqual(modelChecks,{
  rises:true,falls:true,hintIgnored:true,otherTopic:true,strongPredicts:true,weakPredicts:true,harderLower:true,trained:30,
  topScore:{score:170,low:166,high:170},lowRouteCap:163,floor:130,routeMatters:true,
  essays:[0,1,6,2.5],calc:[14,20,-1.5,1,null,null,null]
});
assert.equal(vm.runInContext(`Array.from({length:100},(_,i)=>newAssessment('mock',questions,1,i%6)).every(m=>m.sections.length===5 && m.sections[0].id==='essay' && m.sections.reduce((n,s)=>n+s.minutes,0)===118 && !m.sections.some(s=>s.unscored))`,sandbox),true);
assert.equal(vm.runInContext(`readingSets().flatMap(s=>s.items).length===classicReading.length+21+longReadings.length*4 && closeReadings.every(s=>s.items.every(q=>topics[q.topic] && gradeQuestion(q,q.key)))`,sandbox),true);
assert.equal(vm.runInContext(`(()=>{
  const {items,sections,valid,correct,scale}=greEvidence;
  return items.length===70 && new Set(items.map(q=>q.id)).size===70 &&
    items.every(q=>correct(q,q.key)&&!correct(q,'')&&q.skill&&q.pct>0&&q.pct<=100&&q.url.startsWith('https://www.ets.org/')) &&
    sections.map(s=>s.items.length).join()==='15,20,15,20' &&
    correct(sections[2].items[7],'28/10') && !valid(sections[2].items[7],'0/0') &&
    !correct(sections[2].items[13],'12345') && correct(sections[3].items[8],'14.40') &&
    scale.length===36 && scale[25][0]===159 && scale[25][1]===155 &&
    scale.every((s,i)=>!i||s.every((v,j)=>v>=scale[i-1][j])) &&
    censusSet.items.every(q=>gradeQuestion(q,q.key));
})()`,sandbox),true);
assert.doesNotMatch(script,/scaledEstimate\(|essayEstimate\(/);
// The only browser write is the one guarded by localOnly; the saving check below proves a Turso record stays out of it.
assert.equal(script.match(/localStorage\.setItem/g).length,1);
assert.equal(vm.runInContext(`(()=>{
  const original={...learner};
  try {
    Object.assign(learner,{attempts:[],preferences:{focus:'Verbal'},goals:{},officialScores:[]});
    if(focusSuggestion().key!=='reading')return 'verbal';
    learner.preferences.focus='Mixed';
    if(focusSuggestion().key!=='percent')return 'start';
    learner.goals={quant:165,verbal:165};
    learner.officialScores=[{quant:162,verbal:150}];
    if(topics[focusSuggestion().key].area!=='Verbal')return 'gap';
    const q=questions.find(q=>q.topic==='percent');
    const result={id:q.id,topic:q.topic,correct:false,when:Date.now()};
    learner.attempts.push(result);
    if(focusSuggestion().key!==q.topic)return 'priority';
    const set={results:[],current:q.id,count:2};
    recordDaily(set,result);recordDaily(set,result);
    if(set.results.length!==1||nextSessionItem(set).id===q.id)return 'duplicate';
    for(const a of [result,{...result,correct:true,hinted:true},{...result,correct:true,confidence:'guess'}]){
      if(unresolved([a]).length!==1||unresolved([a,{...result,correct:true}]).length)return 'retry';
    }
    return 'ok';
  } finally {for(const k of Object.keys(learner))delete learner[k];Object.assign(learner,original);}
})()`,sandbox),'ok');
assert.equal(vm.runInContext(`(()=>{
  const original={...learner};
  try{
    Object.assign(learner,{foundations:{},lastPrimer:null,preferences:{}});
    if(primers.length!==18||new Set(primers.map(p=>p.id)).size!==18)return 'count';
    for(const p of primers){
      if(!nepaliPrimer[p.id]||!courseById.has(p.id)||p.steps.length!==3||!p.idea||!p.recall||!p.model)return p.id;
      if(nextPrimer(p.track)!==p)return 'order '+p.id;
      learner.lastPrimer=p.id;
      if(nextPrimer()!==p)return 'resume';
      learner.foundations[p.id]={done:true};
    }
    return nextPrimer()?'finish':'ok';
  }finally{for(const k of Object.keys(learner))delete learner[k];Object.assign(learner,original);}
})()`,sandbox),'ok');
assert.equal(vm.runInContext(`(()=>{
  const original={...learner};
  try{
    Object.assign(learner,{foundations:{},courseNotes:{},courseRead:[]});
    if(Object.keys(conceptChecks).length!==primers.length)return 'check count';
    for(const p of primers){
      const [question,key,opts,reasons]=conceptChecks[p.id];
      if(!question||!opts[key]||new Set(opts).size!==3||reasons.length!==3||reasons.some(t=>!t))return p.id;
    }
    const all=studyEntries(),first=all[0],other=all.find(e=>e.kind==='Course'&&e.id===first.id);
    if(all.length!==59||all.some(e=>!e.question||!e.answer)||forReview(all).length)return 'empty';
    const r=notebookRecord(first),at=new Date(2026,11,29,16).getTime();
    r.note='test';r.pinned=true;
    if(notebookRecord(other).note||notebookRecord(other).pinned)return 'collision';
    reviewLesson(r,false,at);
    if(forReview(studyEntries(),at).length!==1)return 'miss';
    let now=at;
    for(const days of [1,3,7,14,30,30]){
      reviewLesson(r,true,now);
      if(r.due!==afterDays(days,now)||forReview(studyEntries(),r.due-1).length||forReview(studyEntries(),r.due).length!==1)return 'spacing';
      const expected=r.due;reviewLesson(r,true,now+1000);if(r.due!==expected)return 'early';
      now=r.due;
    }
    reviewLesson(r,false,now);
    if(r.stage!==0||r.due!==now)return 'reset';
    learner.courseRead.push(other.id);
    if(forReview(studyEntries(),now).length!==2)return 'legacy';
    return 'ok';
  }finally{for(const k of Object.keys(learner))delete learner[k];Object.assign(learner,original);}
})()`,sandbox),'ok');
const layoutChecks=JSON.parse(vm.runInContext(`
  let seed=7;
  const random=()=>(seed=(seed*48271)%2147483647)/2147483647;
  const layouts=Array.from({length:400},()=>mockLayout(random,true));
  const shuffled=newAssessment('mock',questions,100,0,['essay','qx','q1','v1','q2','v2'],random);
  const unscored=shuffled.sections[1];
  for(const section of shuffled.sections){
    startSection(shuffled,shuffled.current+1000);
    if(section.id==='q1') for(const q of section.items) section.answers[q.id]=q.type==='numeric'?q.answer:q.key;
    finishSection(shuffled,shuffled.current+2000);
  }
  JSON.stringify({
    essayFirst:layouts.every(layout=>layout[0]==='essay' && layout.length===6),
    ordered:layouts.every(layout=>layout.indexOf('v1')<layout.indexOf('v2') && layout.indexOf('q1')<layout.indexOf('q2')),
    oneUnscored:layouts.every(layout=>layout.filter(id=>id.endsWith('x')).length===1),
    distinctOrders:new Set(layouts.map(layout=>layout.join())).size,
    unscoredSize:unscored.items.length,
    unscoredQuant:unscored.items.every(q=>topics[q.topic].area==='Quant'),
    unscoredFromPractice:unscored.items.every(q=>questions.includes(q)),
    routes:[shuffled.sections.find(s=>s.id==='q2').route,shuffled.sections.find(s=>s.id==='v2').route],
    finished:Boolean(shuffled.finished)
  });
`,sandbox));
assert.deepEqual(layoutChecks,{essayFirst:true,ordered:true,oneUnscored:true,distinctOrders:60,unscoredSize:12,unscoredQuant:true,unscoredFromPractice:true,routes:['high','low'],finished:true});
const coachChecks=JSON.parse(vm.runInContext(`(()=>{
  const blankMock=newAssessment('mock',[],100,0,['essay','v1','v2','q1','q2']);
  let time=1000;
  while(!blankMock.finished){ startSection(blankMock,time); const section=blankMock.sections[blankMock.current]; finishSection(blankMock,section.deadline+1000); time=section.deadline+5000; }
  const debrief=mockDebrief(blankMock);
  const rushed=Array.from({length:12},(_,i)=>({id:'r'+i,topic:'percent',correct:i%3===0,hinted:false,seconds:8,confidence:'sure',when:i}));
  const profile=learningProfile(rushed);
  return JSON.stringify({
    blanks:debrief.findings.some(text=>text.includes('left blank')),
    timeout:debrief.findings.some(text=>text.includes('ran out of time')),
    lowRoute:debrief.findings.some(text=>text.includes('harder second section')),
    essay:debrief.findings.some(text=>text.startsWith('Essay')),
    planEnds:debrief.plan.at(-1).startsWith('Take the next mock'),
    rushes:profile.traits.includes('rushes'), over:profile.traits.includes('overconfident'),
    early:learningProfile(rushed.slice(0,3)).ready
  });
})()`,sandbox));
assert.deepEqual(coachChecks,{blanks:true,timeout:true,lowRoute:true,essay:true,planEnds:true,rushes:true,over:true,early:false});
console.log('Mock debrief and learning profile checks passed.');
const classicChecks=JSON.parse(vm.runInContext(`JSON.stringify({
  count:classicReading.length, inBank:classicReading.every(q=>questions.includes(q)),
  sourced:classicReading.every(q=>q.source?.url.startsWith('https://www.gutenberg.org/ebooks/') && q.source.year<1929),
  sentencesRejoin:Object.entries(classicSentences).every(([key,list])=>list.join(' ')===classicTexts[key]),
  keysGrade:classicReading.every(q=>gradeQuestion(q,q.key)),
  selectAll:classicReading.filter(q=>q.multiple).length, sentence:classicReading.filter(q=>q.type==='sentence').length
})`,sandbox));
assert.deepEqual(classicChecks,{count:42,inBank:true,sourced:true,sentencesRejoin:true,keysGrade:true,selectAll:14,sentence:8});
console.log('Public-domain reading set checks passed.');
const upgradeChecks=JSON.parse(vm.runInContext(`JSON.stringify(assessmentForms.map(form=>{
  const verbal=['v1','v2low','v2high'].map(id=>form[id]);
  return {
    sentence:verbal.every(section=>section.some(q=>q.type==='sentence')),
    selectAll:verbal.every(section=>section.some(q=>q.passage && q.multiple && q.options.length===3)),
    fiveChoiceSingles:verbal.flat().filter(q=>q.topic==='completion' && q.options).every(q=>q.options.length===5),
    graded:verbal.flat().every(q=>gradeQuestion(q,q.key))
  };
}))`,sandbox));
assert.deepEqual(upgradeChecks,Array(7).fill({sentence:true,selectAll:true,fiveChoiceSingles:true,graded:true}));
console.log('All seven mocks have five-choice completions and every reading format in each verbal section.');
const kindChecks=JSON.parse(vm.runInContext(`(()=>{
  const kinds={};
  for (const q of questions) kinds[questionKind(q)]=(kinds[questionKind(q)]||0)+1;
  const items=proseDrillItems(questions,(()=>{let seed=7;return ()=>(seed=(seed*16807)%2147483647)/2147483647;})());
  const prose=newAssessment('prose',items,100);
  const passageWhole=section=>[...new Set(section.items.filter(q=>q.source).map(q=>q.source.url))].every(url=>section.items.filter(q=>q.source?.url===url).length===3);
  return JSON.stringify({
    kinds:Object.keys(kinds).length, smallest:Math.min(...Object.values(kinds)),
    sizes:prose.sections.map(section=>section.items.length), minutes:prose.sections.map(section=>section.minutes),
    whole:prose.sections.every(passageWhole), unique:new Set(items.map(q=>q.id)).size===27,
    mix:prose.sections.every(section=>section.items.some(q=>q.topic==='equivalence') && section.items.some(q=>q.source))
  });
})()`,sandbox));
assert.deepEqual(kindChecks,{kinds:13,smallest:17,sizes:[12,15],minutes:[18,23],whole:true,unique:true,mix:true});
console.log('Question-type sets and real-prose Verbal sections passed.');
const gameChecks=JSON.parse(vm.runInContext(`JSON.stringify({
  exact:typedWordMatches(' Laconic ','laconic'), typo:typedWordMatches('laconik','laconic'),
  shortTypo:typedWordMatches('ert','art'), empty:typedWordMatches('','art'),
  meaningYes:meaningMatches('using very few words',['Using very few words','brief']),
  meaningLoose:meaningMatches('brief, terse',['Brief and to the point']),
  meaningNo:meaningMatches('very angry',['Using very few words']),
  points:[gamePoints(false,10,3),gamePoints('exact',10,0),gamePoints('close',0,9)],
  sprint:Array.from({length:300},()=>sprintProblem()).every(p=>p.prompt && Number.isFinite(p.answer))
})`,sandbox));
assert.deepEqual(gameChecks,{exact:'exact',typo:'close',shortTypo:false,empty:false,meaningYes:true,meaningLoose:true,meaningNo:false,points:[0,15,16],sprint:true});
console.log('Word game grading and math sprint checks passed.');
const formChecks=JSON.parse(vm.runInContext(`
  const sizes=assessmentForms.map(form=>['q1','q2low','q2high','v1','v2low','v2high'].map(id=>form[id].length));
  const later=assessmentForms.slice(2).flatMap(form=>Object.values(form).flat());
  const verbal=later.filter(q=>topics[q.topic].area==='Verbal');
  const quant=later.filter(q=>topics[q.topic].area==='Quant');
  const passageText=q=>(q.passage||'').split(' ').length;
  JSON.stringify({
    sizes,
    sentence:verbal.filter(q=>q.type==='sentence').length,
    selectAllReading:verbal.filter(q=>q.passage && q.options?.length===3 && q.multiple).length,
    fiveChoiceSingle:verbal.filter(q=>q.topic==='completion' && !q.type).every(q=>q.options.length===5),
    fiveChoiceReading:verbal.filter(q=>q.passage && q.options?.length===5).every(q=>q.key.length===1),
    longPassages:verbal.filter(q=>passageText(q)>=100).length>0,
    sentenceKeys:verbal.filter(q=>q.type==='sentence').every(q=>q.key[0]<q.sentences.length && q.passage===q.sentences.join(' ')),
    quantTypes:['comparison','table'].every(topic=>quant.some(q=>q.topic===topic)) && quant.some(q=>q.multiple) && quant.some(q=>q.type==='numeric'),
    keyPositions:new Set(verbal.filter(q=>q.passage && q.options?.length===5).map(q=>q.key[0])).size,
    prompts:essayPrompts.length>=5+assessmentForms.length,
    sentenceLabel:responseLabel(verbal.find(q=>q.type==='sentence'),[0]).length>20
  });
`,sandbox));
assert.deepEqual(formChecks,{sizes:Array(7).fill([12,15,15,12,15,15]),sentence:19,selectAllReading:16,fiveChoiceSingle:true,fiveChoiceReading:true,
  longPassages:true,sentenceKeys:true,quantTypes:true,keyPositions:5,prompts:true,sentenceLabel:true});
console.log('Seven mock forms, select-in-passage and select-all reading checks passed.');
const realMockChecks=JSON.parse(vm.runInContext(`(()=>{
  const items=Object.values(assessmentForms[4]).flat();
  const host=q=>q.source.url.split('/')[2];
  return JSON.stringify({
    sourced:items.every(q=>q.source?.author && q.source.year && q.source.url.startsWith('https://')),
    textbook:items.filter(q=>host(q)==='openstax.org').every(q=>topics[q.topic].area==='Quant' && q.source.note.includes('CC BY 4.0')),
    books:items.filter(q=>host(q)==='www.gutenberg.org').every(q=>topics[q.topic].area==='Verbal'),
    counts:[items.filter(q=>host(q)==='openstax.org').length,items.filter(q=>host(q)==='www.gutenberg.org').length],
    essay:essayPrompts[9].text.includes('John Stuart Mill')
  });
})()`,sandbox));
assert.deepEqual(realMockChecks,{sourced:true,textbook:true,books:true,counts:[42,42],essay:true});
console.log('Mock 5 sources every question to OpenStax or Project Gutenberg.');
// Recompute every answer that carries check(): numeric entry, the correct choice, select-all, or the comparison.
const recomputed=JSON.parse(vm.runInContext(`(()=>{
  const close=(a,b)=>Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(a),Math.abs(b));
  const value=text=>{
    const t=String(text).replace(/−/g,'-').replace(/[,$%°]/g,'').trim();
    const fraction=t.match(/^(-?\\d+(?:\\.\\d+)?)\\/(\\d+(?:\\.\\d+)?)$/);
    if (fraction) return Number(fraction[1])/Number(fraction[2]);
    const term=t.match(/^(-?\\d*(?:\\.\\d+)?)(?:√(\\d+))?(π)?$/);
    if (!term || t==='' || t==='-') return NaN;
    const coefficient=term[1]===''?1:term[1]==='-'?-1:Number(term[1]);
    return coefficient*(term[2]?Math.sqrt(Number(term[2])):1)*(term[3]?Math.PI:1);
  };
  const same=(option,expected)=>typeof expected==='number'?close(value(option),expected):option===expected;
  const order=([a,b])=>close(a,b)?2:a>b?0:1;
  const items=[...questions,...advancedQuestions,...assessmentForms.flatMap(form=>Object.values(form).flat())].filter(q=>q.check);
  const failures=items.filter(q=>{
    const result=q.check();
    if (q.type==='numeric') return !close(value(q.answer),result);
    if (q.topic==='comparison'){
      const keys=new Set((Array.isArray(result[0])?result:[result]).map(order));
      return (keys.size>1?3:[...keys][0])!==q.key[0];
    }
    const expected=q.multiple?result:[result];
    const matches=q.options.flatMap((option,index)=>expected.some(e=>same(option,e))?[index]:[]);
    return matches.length!==expected.length || matches.join()!==[...q.key].sort((a,b)=>a-b).join();
  }).map(q=>q.id);
  const quant=[...extraPractice,...hardPractice,...assessmentForms.slice(5).flatMap(form=>Object.values(form).flat())].filter(q=>topics[q.topic].area==='Quant');
  return JSON.stringify({checked:items.length,failures,unchecked:quant.filter(q=>!q.check).map(q=>q.id)});
})()`,sandbox));
assert.deepEqual(recomputed.failures,[],'Recomputed answers disagree with the key');
assert.deepEqual(recomputed.unchecked,[]);
console.log('Recomputed and confirmed '+recomputed.checked+' Quant answers from their own numbers.');
const thinTopics=JSON.parse(vm.runInContext(`JSON.stringify(Object.keys(topics).filter(topic=>questions.filter(q=>q.topic===topic).length<14))`,sandbox));
assert.deepEqual(thinTopics,[],'Every practice topic needs at least 14 questions');
const depth=JSON.parse(vm.runInContext(`(()=>{
  const inBank=topic=>questions.filter(q=>q.topic===topic);
  const quant=Object.keys(topics).filter(topic=>topics[topic].area==='Quant');
  const text=q=>[q.passage,q.prompt,...(q.options||[])].join('|');
  const others=[...questions,...advancedQuestions,...assessmentForms.slice(0,6).flatMap(form=>Object.values(form).flat())];
  const seen=new Set(others.map(text));
  const ids=[...others,...Object.values(assessmentForms[6]).flat()].map(q=>q.id);
  const before=learner.attempts;
  const unserved=Object.keys(topics).filter(topic=>{
    learner.attempts=inBank(topic).filter(q=>q.level<3).map((q,when)=>({id:q.id,topic,level:q.level,correct:true,hinted:false,confidence:'',when}));
    return pick(topic).level!==3 || nextSessionItem({results:[{id:'',topic,correct:false}]}).level!==3;
  });
  learner.attempts=before;
  return JSON.stringify({
    thin:quant.filter(topic=>inBank(topic).length<19 || inBank(topic).filter(q=>q.level===3).length<3),
    unserved,
    shared:Object.values(assessmentForms[6]).flat().filter(q=>seen.has(text(q))).map(q=>q.id),
    repeatedIds:ids.length-new Set(ids).size,
    samples:sampleEssays.map(item=>item.score+issuePrompts.some(prompt=>prompt.id===item.promptId))
  });
})()`,sandbox));
assert.deepEqual(depth,{thin:[],unserved:[],shared:[],repeatedIds:0,samples:['6true','4true','2true']});
console.log('Every topic reaches hard questions, and Mock 7 shares none with practice or other mocks.');
// Course book: every numbered answer matches a second calculation, and every choice question is well formed.
{
  const book=vm.runInContext('bookChapters',sandbox),grade=vm.runInContext('gradeQuestion',sandbox),keys=[];
  let solved=0;
  for(const c of book){
    assert.ok(c.sections.length>=4&&c.examples.length===4&&c.exercises.length>=8,c.id);
    assert.match(c.nepali,/[\u0900-\u097f]/);
    assert.ok(!c.topic||vm.runInContext('topics',sandbox)[c.topic],c.id+' topic');
    c.exercises.forEach(([prompt,answer,solution,options],i)=>{
      assert.ok(prompt&&solution,c.id+' '+i);
      if(options){assert.ok(options.length>=4&&new Set(options).size===options.length&&options[answer],c.id+' '+i);if(options.length===5)keys.push(answer);}
      else assert.ok(grade({type:'numeric',answer},String(answer)),c.id+' '+i);
      if(!bookSolutions[c.id])return;
      const value=typeof answer==='string'?answer.split('/').reduce((a,b)=>a/b):answer;
      assert.ok(Math.abs(value-bookSolutions[c.id][i])<1e-6,c.id+' exercise '+(i+1)+': '+prompt);
      solved++;
    });
  }
  for(let key=0;key<5;key++)assert.ok(keys.filter(k=>k===key).length>=keys.length/10,'answer positions are uneven');
  const plan=vm.runInContext('studyPlan()',sandbox),long=vm.runInContext('longReadings',sandbox);
  assert.equal(new Set(plan.map(w=>w.chapter.id)).size,book.length);
  assert.ok(plan.every(w=>w.tasks.length>=6&&w.tasks.every(([title,action])=>title&&(typeof action==='function'||action.startsWith('https://www.ets.org/')))));
  assert.equal(long.length,6);
  for(const q of long.flatMap(set=>[...set.items]))assert.ok(q.passage.split(' ').length>200&&new Set(q.options).size===5&&q.options[q.key[0]]&&q.source.url,q.id);
  const progress=JSON.parse(vm.runInContext(`(()=>{const c=bookChapters[0],before=[chapterDone(c),currentWeek()];learner.book={[c.id]:Object.fromEntries(Array.from({length:10},(_,i)=>[i,true]))};const after=chapterDone(c);learner.plan=Object.fromEntries(studyPlan()[0].tasks.map((_,i)=>['0-'+i,true]));const week=currentWeek();delete learner.book;const undone=currentWeek();delete learner.plan;return JSON.stringify({before,after,week,undone});})()`,sandbox));
  assert.deepEqual(progress,{before:[false,0],after:true,week:1,undone:0});
  console.log('Course book: '+book.length+' chapters, '+solved+' numbered answers confirmed by a second calculation, plan and long readings passed.');
}
// My library: safe file types only, spaced return of missed questions, and own tasks count in the plan.
{
  const run=code=>JSON.parse(vm.runInContext('JSON.stringify((()=>{'+code+'})())',sandbox));
  assert.deepEqual(run("return ['a.PDF','b.jpeg','c.txt','d.html','e.svg','f','g.constructor'].map(libraryType)"),['application/pdf','image/jpeg','text/plain',null,null,null,null]);
  assert.deepEqual(run("const day=86400000,m={step:0};gradeMiss(m,false,0);const out=[m.due/day,missDue(m,0),missDue(m,day)];for(let i=0;i<3;i++){gradeMiss(m,true,0);out.push(m.due/day);}gradeMiss(m,false,0);out.push(m.due/day);for(let i=0;i<4;i++)gradeMiss(m,true,0);out.push(missDue(m,1e15));return out"),[1,false,true,3,7,21,1,false]);
  assert.deepEqual(run("const c=studyPlan()[0].chapter;learner.book={[c.id]:Object.fromEntries(c.exercises.map((_,i)=>[i,true]))};learner.plan=Object.fromEntries(studyPlan()[0].tasks.map((_,i)=>['0-'+i,true]));learner.ownTasks=[{week:0,book:'x',title:'t',done:false}];const a=currentWeek();learner.ownTasks[0].done=true;const b=currentWeek();delete learner.book;delete learner.plan;delete learner.ownTasks;return [a,b]"),[0,1]);
  for(const file of ['library.js','study-cards.js'])assert.ok(!/fetch\(|XMLHttpRequest|sendBeacon/.test(await readFile(new URL('./'+file,import.meta.url),'utf8')),'library files must never be sent');
  console.log('My library file types, review spacing and plan tasks passed.');
}
// Study cards: a small made-up book with running headers, page numbers, a split word and a word list.
{
  const L=(text,h=10,gap=12)=>({text,h,gap}),prose=['A glacier is a river of ice that moves slowly downhill under its own weight.','The glacier carries rocks, and the rocks scrape the valley floor.','Dr. Rao measured the glacier for ten years.','Therefore the valley left by a glacier is wide, and the floor is smooth.','A tycoon paid for the survey of the glacier and the valley.'];
  const book=[
    [L('The Ice Book',8),L('Chapter 1 Moving ice',18,30),...prose.map(t=>L(t)),L('Some observers were scep-'),L('tical of the result at first.'),L('1',8,40)],
    [L('The Ice Book',8),L('Meltwater',18,30),L('Meltwater is the water released when ice melts in warm weather.'),L('Meltwater collects under the ice, and meltwater helps the ice slide.'),L('2',8,40)],
    [L('The Ice Book',8),L('Word list',18,30),L('1. Moraine (n): rocks left by ice'),L('Crevasse - a deep crack'),L('in the ice',10,12),L('Firn: old packed snow'),L('Serac = a tower of ice'),L('3',8,40)]];
  const s=JSON.parse(vm.runInContext('JSON.stringify(makeStudy('+JSON.stringify(book)+'))',sandbox)),all=JSON.stringify(s.sections);
  assert.ok(!all.includes('The Ice Book')&&all.includes('sceptical of the result'));
  assert.deepEqual(s.sections.map(x=>x.title),['Chapter 1 Moving ice','Meltwater'].slice(0,s.sections.length));
  const text=book.flat().map(l=>l.text).join(' ');
  assert.ok(s.sections.every(x=>x.key.every(k=>text.includes(k.text))),'summaries must quote the book');
  assert.deepEqual(s.vocab.filter(w=>w.own).map(w=>[w.term,w.meaning]),[['Moraine','rocks left by ice'],['Crevasse','a deep crack in the ice'],['Firn','old packed snow'],['Serac','a tower of ice']]);
  assert.equal(s.vocab.find(w=>w.term==='tycoon').sentence,prose[4]);
  assert.ok(s.cards.some(c=>c.front.includes('“glacier”')&&c.back===prose[0]));
  const blanks=s.cards.filter(c=>c.front.startsWith('Fill in'));
  assert.ok(blanks.length&&blanks.every(c=>c.front.includes('_____')&&!c.front.toLowerCase().split(/\W+/).includes(c.back.split('.')[0])));
  const messy=[[L('5.1 Overview of the Code..................38'),L('a = max (0, b)',18),L('model=Forest(n=1)'),L('cv=folds'),L('out=rows.copy()'),L('x=y'),L('5.1 Overview',10,30),L('The page holds real text about the market and the price of rice.')]];
  const m=JSON.parse(vm.runInContext('JSON.stringify(makeStudy('+JSON.stringify(messy)+'))',sandbox));
  assert.deepEqual([m.vocab.filter(w=>w.own).length,m.sections.some(x=>x.title.includes('max')),JSON.stringify(m).includes('....')],[0,false,false]);
  const plain=JSON.parse(vm.runInContext("JSON.stringify([studySentences('Dr. Rao came. He left at 5 p.m. It rained. यो राम्रो छ। त्यो पनि।'),textPages('# One\\nab\\n\\ncd').flat(),makeStudy([[]]).cards])",sandbox));
  assert.equal(plain[0][0],'Dr. Rao came.');assert.equal(plain[0].at(-1),'त्यो पनि।');
  assert.deepEqual(plain[1].map(l=>[l.text,l.h]),[['One',2],['ab',1],['cd',1]]);assert.deepEqual(plain[2],[]);
  console.log('Study cards quote the book, drop page headers and read word lists.');
}
// Traps: solve each generated question by a second method, mostly by counting or simulating.
{
  const near=(a,b)=>Math.abs(a-b)<1e-6;
  const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
  const pairs=(r,b,test)=>{const bag=[...Array(r).fill('r'),...Array(b).fill('b')];let hit=0,all=0;bag.forEach((x,i)=>bag.forEach((y,j)=>{if(i!==j){all++;if(test(x,y))hit++;}}));return hit/all;};
  const members=(both,...sizes)=>{const a=new Set(range(1,sizes[0])),b=new Set(range(sizes[0]-both+1,sizes[0]-both+sizes[1]));return [a,b];};
  const solve={
    twoRises:v=>{let p=100;p+=p*v.a/100;p+=p*v.b/100;return p-100;},
    reversePercent:v=>range(1,2000).find(o=>near(o-o*v.p/100,v.s)),
    percentDrop:v=>range(1,2000).map(i=>i/20).find(p=>near(v.o*(1-p/100),v.s)),
    mixedGroups:v=>{const girls=1000*v.a/100;return (girls*v.b/100+(1000-girls)*v.c/100)/10;},
    roundTrip:v=>240/(120/v.a+120/v.b),
    missingAverage:v=>range(1,200).find(x=>near((v.n*v.a+v.m*x)/(v.n+v.m),v.c)),
    shareRatio:v=>range(1,v.t).find(x=>x*v.b===(v.t-x)*v.a),
    bothRed:v=>pairs(v.r,v.b,(x,y)=>x==='r'&&y==='r'),
    oneEach:v=>pairs(v.r,v.b,(x,y)=>x!==y),
    committee:v=>{let n=0;for(let i=0;i<v.n;i++)for(let j=i+1;j<v.n;j++)for(let k=j+1;k<v.n;k++)n++;return n;},
    neither:v=>{const [a,b]=members(v.x,v.a,v.b);return range(1,v.n).filter(i=>!a.has(i)&&!b.has(i)).length;},
    exactlyOne:v=>{const [a,b]=members(v.x,v.a,v.b);return range(1,200).filter(i=>a.has(i)!==b.has(i)).length;},
    multiples:v=>range(v.lo,v.hi).filter(i=>i%v.k===0).length,
    posts:v=>range(0,v.l).filter(i=>i%v.d===0).length*v.c,
    enlarge:v=>(2*v.k)*(v.a/2*v.k),
    circleGrowth:v=>{const r=1+v.p/100;return (r*r-1)*100;},
    circleArea:v=>(v.d/2)**2,
    rightTriangle:v=>{const other=range(1,v.hyp).find(x=>x*x+v.leg*v.leg===v.hyp*v.hyp);return v.leg*other/2;},
    twoRoots:v=>range(-50,50).filter(x=>(x-v.a)**2===v.b**2).reduce((a,b)=>a*b,1),
    greatestSquare:v=>Math.max(...range(-v.a,v.b).map(x=>x*x)),
    sumSquares:v=>{const x=range(1,v.s).find(x=>x*(v.s-x)===v.p);return x*x+(v.s-x)**2;},
    powerOfPower:v=>range(1,99).find(n=>2n**BigInt(n)===(2n**BigInt(v.a))**BigInt(v.b)*2n**BigInt(v.c)),
    workTogether:v=>range(1,400).map(i=>i/4).find(t=>near(t/v.a+t/v.b,1))
  };
  const plain=s=>s.replace(/−/g,'-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>'**'+[...m].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join(''));
  const number=s=>{const t=plain(s).replace(/[$%π]| cm\*\*2/g,'');return t.includes('/')?t.split('/').reduce((a,b)=>a/b):Number(t);};
  const points=range(-120,120).map(i=>i/4);
  const holds=(rule,x)=>{const p=plain(rule).split(' ').map(t=>t==='x'?x:t==='<'||t==='>'?t:Number(t));for(let i=1;i<p.length;i+=2)if(!(p[i]==='<'?p[i-1]<p[i+1]:p[i-1]>p[i+1]))return false;return true;};
  const special={
    flipOne:(q,s)=>points.every(x=>holds(s,x)===(q.v.b-q.v.a*x<q.v.c)),
    flipRange:(q,s)=>points.every(x=>holds(s,x)===(q.v.a<-x&&-x<q.v.b)),
    addPowers:(q,s)=>{const [b,e]=plain(s).split('**');return BigInt(b)**BigInt(e)===BigInt(q.v.k)*BigInt(q.v.k)**BigInt(q.v.a);},
    compareKind:(q,s)=>{
      const value=(t,x)=>{const e=t.replace('x²','(x*x)').replace(/(\d)([x(])/,'$1*$2');return Function('x','return '+e)(x);};
      const ok={'x > 0':x=>x>0,'x is a real number':()=>true,'x is an integer greater than 1':x=>Number.isInteger(x)&&x>1,'0 < x < 1':x=>x>0&&x<1}[q.v.given];
      const signs=new Set(points.filter(ok).map(x=>Math.sign(value(q.v.A,x)-value(q.v.B,x))));
      return vm.runInContext('comparison',sandbox)[signs.size>1?3:signs.has(1)?0:signs.has(-1)?1:2]===s;
    }
  };
  const types=vm.runInContext('Object.keys(trapTypes)',sandbox),names=vm.runInContext('Object.keys(mistakes)',sandbox);
  assert.deepEqual([...types].sort(),[...Object.keys(solve),...Object.keys(special)].sort());
  for(const type of types)for(let i=0;i<200;i++){
    const q=vm.runInContext('makeTrap',sandbox)(type);
    assert.equal(new Set(q.options.map(o=>o.value)).size,4);
    for(const o of q.options){
      const right=special[type]?special[type](q,o.value):near(number(o.value),solve[type](q.v));
      assert.equal(right,!o.mistake,type+': '+q.prompt+' -> '+o.value);
      if(o.mistake)assert.ok(names.includes(o.mistake)&&o.why);
    }
    assert.doesNotMatch([q.prompt,q.work,...q.options.flatMap(o=>[o.value,o.why||''])].join(' | '),/NaN|Infinity|null|--|\^|\d\.\d{5}/);
  }
  const reach=vm.runInContext('trapReach',sandbox);
  for(const id of names){
    assert.ok(id==='assume'||Object.values(reach).filter(list=>list.includes(id)).length>=2,id+' needs two question types');
    assert.match(vm.runInContext('mistakes',sandbox)[id].nepali,/[\u0900-\u097f]/);
  }
  for(let i=0;i<50;i++){
    const route=vm.runInContext('trapCheckTypes()',sandbox);
    assert.equal(new Set(route).size,12);
    assert.equal(new Set(route.flatMap(type=>[...reach[type]])).size,names.length);
  }
  const plan=JSON.parse(vm.runInContext(`(()=>{
    const s={},q=makeTrap('percentDrop'),bad=q.options.find(o=>o.mistake==='base'),good=q.options.find(o=>!o.mistake),day=86400000,out=[];
    const step=(choice,now)=>{recordTrap(s,q,choice,now);out.push([s.base.caught,s.base.streak,(s.base.due-now)/day]);};
    step(bad,0);step(good,1);step(good,2);step(good,3);step(good,4*day);step(bad,5*day);
    return JSON.stringify({out,only:Object.keys(s)});
  })()`,sandbox));
  assert.deepEqual(plan.only,['base']);
  assert.deepEqual(plan.out.map(row=>row.slice(0,2)),[[1,0],[1,1],[1,2],[1,2],[1,3],[2,0]]);
  assert.equal(plan.out[2][2],3);assert.equal(plan.out[4][2],7);assert.equal(plan.out[5][2],0);
  console.log('Solved '+types.length*200+' generated trap questions by a second method. Repeat checks and coverage passed.');
}

const localSave=JSON.parse(vm.runInContext(`(()=>{
  const box={},real=localStorage;
  localStorage={getItem:key=>box[key]??null,setItem:(key,value)=>{box[key]=value;}};
  const learnerId=()=>JSON.parse(box[localKey]||'{}').probe;
  learner.probe=1; save(); const before=learnerId()??null;
  localOnly=true; save(); const kept=learnerId();
  conflict=true; learner.probe=2; save(); const blocked=learnerId();
  localOnly=conflict=false; delete learner.probe; localStorage=real;
  return JSON.stringify({before,kept,blocked});
})()`,sandbox));
assert.deepEqual(localSave,{before:null,kept:1,blocked:1});
console.log('Browser-only saving works and stops when another tab has newer work.');
console.log('Mastery tracing, correctness model, scaled estimates and calculator checks passed.');

async function checkServer(check,{env={},args=[]}={}) {
  const socket=createServer();
  socket.listen(0);
  await once(socket,'listening');
  const {port}=socket.address();
  socket.close();
  await once(socket,'close');
  const child=spawn(process.execPath,[...args,'server.mjs'],{
    cwd:new URL('.',import.meta.url),
    env:{...process.env,PORT:String(port),GRE_AI:'off',GRE_AI_ENDPOINT:'',GRE_AI_MODEL:'',GRE_AI_API_KEY:'',GRE_TUTOR_ACCESS_TOKEN:'',GRE_DB_PATH:':memory:',TURSO_DATABASE_URL:'',TURSO_AUTH_TOKEN:'',GROQ_API_KEY:'',CODESPACES:'',...env}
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
  assert.match(home.headers.get('content-security-policy'),/media-src 'self'/);
  const videos=JSON.parse(vm.runInContext('JSON.stringify(visualLessons)',sandbox));
  assert.equal(videos.length,5);
  assert.equal(vm.runInContext("visualValue('area',3)[2]===81&&visualValue('percent',10)[2]===99&&visualValue('mean',6)[2]===75",sandbox),true);
  for(const v of videos){
    const url=base+'/media/'+v.id;
    const partial=await fetch(url+'.mp4',{headers:{Range:'bytes=0-15'}});
    assert.equal(partial.status,206);
    assert.equal(Buffer.from(await partial.arrayBuffer()).subarray(4,8).toString(),'ftyp');
    assert.equal((await fetch(url+'.mp4',{headers:{Range:'bytes=9000000-'}})).status,416);
    const cc=await (await fetch(url+'.vtt')).text();
    assert.match(cc,/^WEBVTT/);
    for(const [,line] of v.chapters)assert.ok(cc.includes(line.split(/(?<=[.?]) /)[0]));
  }
  console.log('Visual lesson math, streaming, captions and chapter checks passed.');
  assert.equal(await home.text(),page);
  assert.deepEqual(await status.json(),{tutor:true,ai:false,provider:null,sync:'sqlite'});
  const code='0123456789abcdef0123456789abcdef';
  const progressUrl=base+'/api/progress/'+code;
  assert.equal((await fetch(progressUrl)).status,404);
  assert.equal((await fetch(base+'/api/progress/not-a-code')).status,400);
  assert.equal((await fetch(progressUrl,{method:'PUT',body:'{"attempts":5}'})).status,400);
  assert.equal((await fetch(progressUrl,{method:'PUT',body:JSON.stringify({attempts:[{id:'p1'}],savedAt:7})})).status,200);
  assert.deepEqual((await (await fetch(progressUrl)).json()).data,{attempts:[{id:'p1'}],savedAt:7});
  const version=(await (await fetch(progressUrl)).json()).updated;
  const put=()=>fetch(progressUrl,{method:'PUT',headers:{'X-Progress-Version':String(version)},body:JSON.stringify({attempts:[]})});
  assert.equal((await put()).status,200);
  assert.equal((await put()).status,409);
  assert.equal(disabled.status,415);
  const offline=await (await fetch(base+'/api/tutor',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({mode:'coach',text:'How do I count conditioned outcomes?',topic:'Conditional probability given at least one'})})).json();
  assert.equal(offline.fallback,true);
  assert.match(offline.answer,/built-in|study notes/);
  assert.ok(offline.sources.some(source=>source.url==='/notes/prob-condition'));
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
    assert.equal(url,'https://free-ai.example.test/v1/chat/completions');
    assert.equal(payload.model,'fixture-model');
    assert.equal(options.redirect,'error');
    assert.equal(options.headers.Authorization,undefined);
    const exercise=JSON.parse(payload.messages[1].content);
    if (exercise.evidenceId==='4.8'){
      assert.equal(exercise.references.length,3);
      assert.match(exercise.references[1].body,/14[/]5/);
      assert.match(exercise.references[2].body,/63 percent/);
      return Response.json({choices:[{message:{content:'Check your total.'}}]});
    }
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
      assert.ok(exercise.references.some(note=>note.id==='prob-condition'));
      return Response.json({choices:[{message:{content:'Restrict your pool before counting. [prob-condition] [missing-note]'}}]});
    }
    if (exercise.text==='Simulate provider failure') return Response.json({}, {status:503});
    if (exercise.text==='Simulate quota notice') return Response.json({choices:[{message:{content:'The API key used for this request has reached its budget. See https://enter.pollinations.ai/'}}]});
    return Response.json({choices:[{message:{content:exercise.mode==='essay'?'Revision notes':'One next-step hint'}}]});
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
  assert.deepEqual(await (await fetch(base+'/api/status',{headers})).json(),{tutor:true,ai:true,provider:'free-ai.example.test',sync:'sqlite'});
  assert.deepEqual(await (await request('Where do I start?')).json(),{answer:'One next-step hint',sources:[]});
  assert.deepEqual(await (await request('Can you check my next step?',{conversation:[{question:'Where do I start?',guidance:'One next-step hint'}]})).json(),{answer:'Check the percentage base again.',sources:[]});
  assert.deepEqual(await (await request('How do I count conditioned outcomes?',{topic:'Conditional probability given at least one',prompt:'Draw without replacement.'})).json(),{
    answer:'Restrict your pool before counting. [prob-condition]',sources:[{title:'Conditional probability and complements',url:'/notes/prob-condition'}]
  });
  const essayReview=await (await request('One example supports my argument. '.repeat(10),{mode:'essay'})).json();
  assert.equal(essayReview.answer,'Revision notes');
  assert.match(essayReview.sources[0].url,/writing-responses/);
  const evidence=await (await request('Check my method',{evidenceId:'4.8'})).json();
  assert.equal(evidence.answer,'Check your total.');
  assert.equal(evidence.sources.length,3);
  assert.ok(evidence.sources.every(ref=>ref.url.startsWith('https://www.ets.org/')));
  assert.equal((await request('Find a lesson on ratios.',{mode:'research'})).status,400);
  assert.equal((await request('Tiny draft.',{mode:'essay'})).status,400);
  const vocabResponse=await request('What does this mean?',{mode:'vocabulary',word:'  Adumbrate ',language:'English + Nepali'});
  assert.equal(vocabResponse.status,200);
  const wordSource=(await vocabResponse.json()).sources[0];
  assert.match(wordSource.title,/adumbrate/);
  assert.match(await (await fetch(base+wordSource.url,{headers})).text(),/PDF page 1/);
  assert.equal((await request('What is this?',{mode:'vocabulary',word:'not-found-word'})).status,400);
  for (const failure of ['Simulate provider failure','Simulate quota notice']){
    const fallback=await request(failure);
    assert.equal(fallback.status,200);
    assert.equal((await fallback.json()).fallback,true);
  }
},{
  args:['--import',stubModule],
  env:{GRE_AI:'',GRE_AI_ENDPOINT:'https://free-ai.example.test/v1/chat/completions',GRE_AI_MODEL:'fixture-model',GRE_TUTOR_ACCESS_TOKEN:'test-local-only'}
});

console.log('Question bank, adaptive review, assessment routes, HTTP and mocked provider checks passed.');
