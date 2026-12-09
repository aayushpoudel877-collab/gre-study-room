import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';

const page = await readFile(new URL('./index.html', import.meta.url), 'utf8');
const script = page.match(/<script>([\s\S]+)<\/script>/)[1];
new vm.Script(script);
const sandbox = {
  document:{querySelector:()=>({})},
  localStorage:{getItem:()=>null,setItem:()=>{}},
  location:{protocol:'file:'}
};
vm.createContext(sandbox);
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
    validKeys:questions.every(q=>q.key.length && q.key.every(i=>i>=0 && i<q.options.length)),
    repeated,distinct,hinted,
    recommended:recommended(),
    checks:[[2,0],[0],[0,1]].map(choice=>attempt(multiple,choice,false,Date.now(),'practice').correct)
  });
`, sandbox);
assert.deepEqual(JSON.parse(checks),{
  count:21,uniqueIds:21,validKeys:true,repeated:1,distinct:2,hinted:1,recommended:'percent',checks:[true,false,false]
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
  const [home,status,disabled,missing] = await Promise.all([
    fetch(base),fetch(base+'/api/status'),fetch(base+'/api/tutor',{method:'POST'}),fetch(base+'/missing')
  ]);
  assert.equal(home.status,200);
  assert.equal(await home.text(),page);
  assert.deepEqual(await status.json(),{tutor:false,webSearch:false});
  assert.equal(disabled.status,503);
  assert.equal(missing.status,404);
} finally { child.kill(); }
console.log('Question bank, difficulty, multi-answer grading, recommendations and HTTP smoke checks passed.');
