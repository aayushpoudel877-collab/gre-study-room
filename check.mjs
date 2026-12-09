import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';

const page = await readFile(new URL('./index.html', import.meta.url), 'utf8');
const script = page.match(/<script>([\s\S]+)<\/script>/)[1];
const assets=await Promise.all(['curriculum.js','assessment.js'].map(path=>readFile(new URL('./'+path,import.meta.url),'utf8')));
new vm.Script(script);
const sandbox = {
  document:{querySelector:()=>({})},
  localStorage:{getItem:()=>null,setItem:()=>{}},
  location:{protocol:'file:'}
};
vm.createContext(sandbox);
for (const asset of assets) vm.runInContext(asset,sandbox);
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
    validKeys:questions.every(q=>q.type==='numeric'?asFraction(q.answer):q.key.length && q.key.every(i=>i>=0 && i<q.options.length)),
    repeated,distinct,hinted,
    recommended:recommended(),
    checks:[[2,0],[0],[0,1]].map(choice=>attempt(multiple,choice,false,Date.now(),'practice').correct)
  });
`, sandbox);
assert.deepEqual(JSON.parse(checks),{
  count:93,uniqueIds:93,validKeys:true,repeated:1,distinct:2,hinted:1,recommended:'percent',checks:[true,false,false]
});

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
  const all=Object.values(mockBanks).flat();
  JSON.stringify({
    sizes:blank.sections.map(s=>s.items.length),
    times:blank.sections.map(s=>s.minutes),
    deadline:blank.sections.every(s=>s.finished===s.deadline),
    blankRoute:blank.sections[2].route,
    strongRoute:strong.sections[2].route,
    unique:new Set(all.map(q=>q.id)).size===all.length,
    disjoint:!all.some(q=>questions.some(practice=>practice.id===q.id || practice.prompt===q.prompt && practice.passage===q.passage && q.type!=='numeric')),
    forms:Object.fromEntries(Object.entries(mockBanks).map(([key,value])=>[key,value.length])),
    fraction:gradeQuestion({type:'numeric',answer:'1/2'},' 0.50 '),
    invalid:gradeQuestion({type:'numeric',answer:'1/2'},'1/0'),
    blanks:gradeQuestion({type:'blanks',key:[1,0]},[0,1]),
    valid:all.every(q=>gradeQuestion(q,q.type==='numeric'?q.answer:q.key))
  });
`,sandbox));
assert.deepEqual(assessments,{
  sizes:[0,12,15,12,15],times:[30,18,23,21,26],deadline:true,blankRoute:'low',strongRoute:'high',unique:true,disjoint:true,
  forms:{q1:12,q2low:15,q2high:15,v1:12,v2low:15,v2high:15},fraction:true,invalid:false,blanks:false,valid:true
});

const socket = createServer();
socket.listen(0);
await once(socket,'listening');
const {port} = socket.address();
socket.close();
await once(socket,'close');
const child = spawn(process.execPath,['server.mjs'],{
  cwd:new URL('.',import.meta.url),
  env:{...process.env,PORT:String(port),OPENAI_API_KEY:'',DEEPSEEK_API_KEY:'',GRE_TUTOR_ACCESS_TOKEN:'',CODESPACES:'false'}
});
try {
  await Promise.race([
    once(child.stdout,'data',{signal:AbortSignal.timeout(5000)}),
    once(child,'exit').then(([code])=>{throw new Error('App exited '+code)})
  ]);
  const base = 'http://127.0.0.1:'+port;
  const [home,status,disabled,missing,...scripts] = await Promise.all([
    fetch(base),fetch(base+'/api/status'),fetch(base+'/api/tutor',{method:'POST'}),fetch(base+'/missing'),
    fetch(base+'/curriculum.js'),fetch(base+'/assessment.js')
  ]);
  assert.equal(home.status,200);
  assert.equal(await home.text(),page);
  assert.deepEqual(await status.json(),{tutor:false,webSearch:false});
  assert.equal(disabled.status,503);
  assert.equal(missing.status,404);
  for (let i=0;i<scripts.length;i++){
    assert.equal(scripts[i].status,200);
    assert.match(scripts[i].headers.get('content-type'),/javascript/);
    assert.equal(await scripts[i].text(),assets[i]);
  }
} finally { child.kill(); }
console.log('Question bank, difficulty, multi-answer grading, recommendations and HTTP smoke checks passed.');
