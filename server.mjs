import './benchmarks.js';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { timingSafeEqual } from 'node:crypto';
import { corpus, resources } from './research-data.mjs';
import { createRetriever, trainTopicModel } from './retrieval.mjs';
import { tutorMessages } from './tutor-contract.mjs';
import vocabulary from './vocabulary/review.js';
import { openStore, validSyncId } from './progress-store.mjs';

const pages = new Map(await Promise.all([
  ['/index.html','text/html; charset=utf-8'],
  ['/curriculum.js','text/javascript; charset=utf-8'],
  ['/notebook.js','text/javascript; charset=utf-8'],
  ['/foundations.js','text/javascript; charset=utf-8'],
  ['/learning.js','text/javascript; charset=utf-8'],
  ['/advanced.js','text/javascript; charset=utf-8'],
  ...['target-1','target-2','target-3','target-4','review'].map(name=>['/vocabulary/'+name+'.js','text/javascript; charset=utf-8']),
  ['/assessment.js','text/javascript; charset=utf-8'],
  ['/learner-model.js','text/javascript; charset=utf-8'],
  ['/personal.js','text/javascript; charset=utf-8'],
  ['/visual.js','text/javascript; charset=utf-8'],
  ...['percent','area','mean','reading','issue'].flatMap(name=>[
    ['/media/'+name+'.mp4','video/mp4'],['/media/'+name+'.vtt','text/vtt; charset=utf-8']
  ]),
  ['/games.js','text/javascript; charset=utf-8'],
  ['/mock-forms.js','text/javascript; charset=utf-8'],
  ['/real-mock.js','text/javascript; charset=utf-8'],
  ['/practice-extra.js','text/javascript; charset=utf-8'],
  ['/mock-six.js','text/javascript; charset=utf-8'],
  ['/practice-hard.js','text/javascript; charset=utf-8'],
  ['/traps.js','text/javascript; charset=utf-8'],
  ['/book-quant.js','text/javascript; charset=utf-8'],
  ['/book-verbal.js','text/javascript; charset=utf-8'],
  ['/long-reading.js','text/javascript; charset=utf-8'],
  ['/book.js','text/javascript; charset=utf-8'],
  ['/library.js','text/javascript; charset=utf-8'],
  ['/study-cards.js','text/javascript; charset=utf-8'],
  ['/vendor/pdfjs/pdf.min.mjs','text/javascript; charset=utf-8'],
  ['/vendor/pdfjs/pdf.worker.min.mjs','text/javascript; charset=utf-8'],
  ['/mock-seven.js','text/javascript; charset=utf-8'],
  ['/strategy-notes.js','text/javascript; charset=utf-8'],
  ['/benchmarks.js','text/javascript; charset=utf-8'],
  ['/workbook.js','text/javascript; charset=utf-8'],
  ['/reading-lab.js','text/javascript; charset=utf-8'],
  ['/classic-reading.js','text/javascript; charset=utf-8'],
  ['/practice-more.js','text/javascript; charset=utf-8']
].map(async ([path,type])=>[path,{type,body:await readFile(new URL('.'+path,import.meta.url))}])));
const accessToken = process.env.GRE_TUTOR_ACCESS_TOKEN?.trim();
// Free OpenAI-compatible chat endpoint: Pollinations (no key) by default; Ollama, Groq or a self-hosted adapter by env.
const groq=process.env.GROQ_API_KEY?.trim() && !process.env.GRE_AI_ENDPOINT?.trim();
const aiEnabled=process.env.GRE_AI!=='off' && Boolean(groq || process.env.GRE_AI_ENDPOINT?.trim());
const aiUrl=new URL(process.env.GRE_AI_ENDPOINT?.trim()||'https://api.groq.com/openai/v1/chat/completions');
const aiModel=process.env.GRE_AI_MODEL?.trim()||(groq?'openai/gpt-oss-120b':'openai');
const aiKey=groq?process.env.GROQ_API_KEY.trim():process.env.GRE_AI_API_KEY?.trim();
const loopback=['127.0.0.1','localhost','[::1]','host.docker.internal','ollama'];
if(aiUrl.username || aiUrl.password || aiUrl.hash || !(aiUrl.protocol==='https:' || (aiUrl.protocol==='http:' && loopback.includes(aiUrl.hostname)))){
  throw new Error('GRE_AI_ENDPOINT must be HTTPS or a local http address.');
}
const port = Number(process.env.PORT || 3000);
let spentRequests = 0;
setInterval(()=>{spentRequests=0;},3600000).unref();
let inFlight = 0;
const requestLimit = 60;
const retrieve=createRetriever(trainTopicModel());
const store=await openStore();
const privateWorkspace=process.env.CODESPACES==='true' && Boolean(process.env.CODESPACE_NAME);
if ((store.kind==='turso' || groq) && !accessToken && !privateWorkspace) throw new Error('Set GRE_TUTOR_ACCESS_TOKEN before using cloud services.');
const notesById=new Map(corpus.map(note=>[note.id,note]));
const wordNotes=new Map(vocabulary.targetCards.map(card=>[card.term,vocabulary.vocabReference(card)]));
for(const note of wordNotes.values()) notesById.set(note.id,note);

function escapeHtml(value){
  return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function referencePage(res,title,content){
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'"});
  res.end('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+escapeHtml(title)+'</title><style>body{max-width:45rem;margin:3rem auto;padding:0 1.2rem;background:#f5f5ef;color:#182c25;font:1rem/1.65 system-ui}h1,h2{line-height:1.2}a{color:#145742}li{margin:.65rem 0}</style><main><p><a href="/">GRE Study Room</a></p><h1>'+escapeHtml(title)+'</h1>'+content+'</main></html>');
}

function authorized(request) {
  const prefix = 'Basic ';
  if (!request.headers.authorization?.startsWith(prefix)) return false;
  const got = Buffer.from(request.headers.authorization.slice(prefix.length), 'base64');
  const expected = Buffer.from('student:' + accessToken);
  return got.length === expected.length && timingSafeEqual(got, expected);
}

function json(res, status, body) {
  res.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  res.end(JSON.stringify(body));
}

async function readInput(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 50000) throw new Error('Request is too large.');
    chunks.push(chunk);
  }
  const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  if (!['essay','coach','vocabulary','debrief'].includes(body?.mode)) throw new Error('Select an exercise or a word.');
  const text = typeof body.text === 'string' ? body.text.trim() : '';
  const essay = body.mode === 'essay';
  if (text.length < (essay ? 150 : 1) || text.length > (essay ? 11000 : 1500)) throw new Error('Check the length of your submission.');
  const recentWork = Array.isArray(body.recentWork) && !essay ? body.recentWork.slice(-8).filter(item=>typeof item?.topic === 'string').map(item=>({
    topic:item.topic.slice(0,80),correct:item.correct===true,hinted:item.hinted===true,
    seconds:Number.isFinite(item.seconds)?Math.max(0,Math.min(7200,item.seconds)):null,
    signal:typeof item.signal==='string'?item.signal.slice(0,80):''
  })) : [];
  const conversation=['coach','vocabulary'].includes(body.mode) && Array.isArray(body.conversation)?body.conversation.slice(-3).filter(turn=>
    typeof turn?.question==='string' && typeof turn?.guidance==='string').map(turn=>({
    question:turn.question.slice(0,700),guidance:turn.guidance.slice(0,1400)
  })):[];
  const word=body.mode==='vocabulary'&&typeof body.word==='string'?vocabulary.vocabNormalize(body.word):null;
  if(body.mode==='vocabulary' && !wordNotes.has(word)) throw new Error('Choose a word from the target deck.');
  return {
    mode:body.mode,
    evidenceId:typeof body.evidenceId==='string'?body.evidenceId.slice(0,15):'',
    ...(word?{word}:{}),
    text,
    exercise:typeof body.prompt === 'string' ? body.prompt.slice(0,2500) : '',
    skill:typeof body.topic === 'string' ? body.topic.slice(0,120) : '',
    options:Array.isArray(body.options) ? body.options.slice(0,6).map(option=>String(option).slice(0,300)) : [],
    language:!word&&body.language==='English + Nepali' ? body.language : 'English',
    recentWork,
    conversation,
    profile:typeof body.profile==='string'?body.profile.slice(0,400):''
  };
}

async function coach(input) {
  const essay = input.mode === 'essay';
  const notes=input.mode==='vocabulary'?[wordNotes.get(input.word)]:retrieve(essay?'issue essay rubric thesis argument revision':[
    input.skill,input.exercise,input.text
  ].filter(Boolean).join(' '));
  const {items,pdf,census}=globalThis.greEvidence;
  const item=items.find(q=>q.id===input.evidenceId);
  const evidence=[];
  if(essay){
    evidence.push({id:'ets-issue',title:'ETS · Practice Test 3 reader commentary',url:pdf('writing-responses',18),
      body:'Comparison notes on published examples. Pages 18–19: the level 6 writer connects persuasive evidence to a nuanced position. Pages 23–24: level 5 is clear but some examples need more development. Pages 26–27: level 4 addresses a competing view yet leaves part of the reasoning underdeveloped. Page 30: at level 3, recurring language problems obscure ideas. These examples do not establish a numerical grade for a different essay.'});
  }else if(input.evidenceId==='census'){
    evidence.push({id:'census-regions',title:census.title,url:census.url,body:'US resident counts, columns region, 2010, 2020. '+JSON.stringify(census.rows)});
  }else if(item){
    evidence.push({id:'ets-item',title:'ETS · Question '+item.id,url:item.url,body:'Practice Test 3 section '+item.section+' item '+item.number+', PDF page '+item.page+'. '+item.skill+'. Study Room guidance: '+item.guidance},
      {id:'ets-answer',title:'ETS · Answer key',url:item.keyUrl,body:'Verified response: '+(item.type==='Numeric'?item.key:[...item.key].join(', '))+'. '+(item.type==='Numeric'?'Numeric entry.':item.type==='Completion'&&item.key.length>1?'Row positions in successive columns.':'Positions of choices counting from one.')},
      {id:'ets-difficulty',title:'ETS · Item performance',url:item.statsUrl,body:item.pct+' percent correct among reference test takers. This percentage is neither a percentile nor an individual prediction.'});
  }
  if(evidence.length) notes.splice(0,notes.length,...evidence);
  const payloadInput={...input,references:notes.map(({id,title,body})=>({id,title,body}))};
  function attachCitations(output){
    const allowed=new Set(notes.map(note=>note.id));
    const answer=output.answer.replace(/\s*\[([a-z]+(?:-[a-z0-9]+)+)\]/g,(citation,id)=>allowed.has(id)?citation:'');
    const cited=notes.filter(note=>note.url || output.answer.includes('['+note.id+']')).map(note=>({
      title:note.title,url:note.url||'/notes/'+note.id
    }));
    return {answer,sources:cited};
  }
  const messages=tutorMessages(payloadInput);
  const fallback=()=>({...attachCitations({answer:offlineAnswer(input,notes),sources:[]}),fallback:true});
  if(!aiEnabled) return fallback();
  try {
    const response=await fetch(aiUrl.href,{
      method:'POST',redirect:'error',
      headers:{'Content-Type':'application/json',...(aiKey?{Authorization:'Bearer '+aiKey}:{})},
      body:JSON.stringify({model:aiModel,messages,...(groq?{max_completion_tokens:2200,reasoning_effort:'low'}:{max_tokens:900}),temperature:0.2}),
      signal:AbortSignal.timeout(60000)
    });
    if(!response.ok) throw new Error('AI response '+response.status);
    const answer=(await response.json()).choices?.[0]?.message?.content;
    // shortcut: the keyless Pollinations tier answers quota errors as normal replies; match its notice text.
    if(typeof answer!=='string' || !answer.trim() || /pollinations\.ai\/|reached its budget|rate limit/i.test(answer)) throw new Error('AI returned no usable answer');
    return attachCitations({answer,sources:[]});
  } catch { return fallback(); }
}

function offlineAnswer(input,notes){
  if (input.mode==='debrief') return ['The AI service is unavailable, so here is your debrief with matching study notes.',input.exercise,...notes.map(note=>note.title+': '+note.body+' ['+note.id+']')].join('\n\n');
  const intro=input.mode==='essay'
    ? 'The AI service is unavailable, so here is the rubric checklist instead. Check that your essay takes a clear position in the first paragraph, gives two or three reasons with specific examples, answers the strongest objection, and stays organized with one idea per paragraph.'
    : 'The AI service is unavailable, so here are the study notes that match your question. Reread the worked explanation after you answer, then try a fresh question on the same skill.';
  return [intro,...notes.map(note=>note.title+': '+note.body+' ['+note.id+']')].join('\n\n');
}

export const server=createServer(async (req,res)=>{
  const path = req.url?.split('?')[0];
  if (accessToken && !authorized(req)) {
    res.writeHead(401,{'WWW-Authenticate':'Basic realm="GRE Study Room", charset="UTF-8"','Cache-Control':'no-store'});
    res.end('Sign in to GRE Study Room.');
    return;
  }
  if (req.method==='GET' && path==='/api/status') return json(res,200,{tutor:true,ai:aiEnabled,provider:aiEnabled?aiUrl.hostname:null,sync:store.kind,...(groq&&aiEnabled?{model:aiModel}:{})});
  if (req.method==='GET' && path==='/research'){
    const catalog=resources.map(item=>'<li><a href="'+escapeHtml(item.url)+'">'+escapeHtml(item.title)+'</a> · '+escapeHtml(item.owner)+'<br>'+escapeHtml(item.use)+' '+escapeHtml(item.policy)+'</li>').join('');
    const notes=corpus.map(note=>'<li><a href="/notes/'+note.id+'">'+escapeHtml(note.title)+'</a></li>').join('');
    return referencePage(res,'Advanced study sources','<h2>External resources</h2><ul>'+catalog+'</ul><h2>Teaching notes used by the tutor</h2><ul>'+notes+'</ul>');
  }
  if(req.method==='GET' && path?.startsWith('/notes/')){
    const note=notesById.get(path.slice('/notes/'.length));
    if(!note) return json(res,404,{error:'Study note not found.'});
    return referencePage(res,note.title,'<p>'+escapeHtml(note.body)+'</p><p>'+escapeHtml(note.provenance)+'</p><p><a href="/research">Browse all study sources</a></p>');
  }
  const page = pages.get(path==='/'?'/index.html':path);
  if (page?.type==='video/mp4' && ['GET','HEAD'].includes(req.method)){
    const length=page.body.length;
    const headers={'Content-Type':page.type,'Accept-Ranges':'bytes','Cache-Control':'private, max-age=3600'};
    const range=req.headers.range;
    let start=0,end=length-1;
    if(range){
      const match=/^bytes=(\d*)-(\d*)$/.exec(range);
      if(match?.[1]){
        start=Number(match[1]);
        if(match[2])end=Math.min(end,Number(match[2]));
      }else if(match?.[2])start=Math.max(0,length-Number(match[2]));
      else start=length;
      if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+length});return res.end();}
      headers['Content-Range']='bytes '+start+'-'+end+'/'+length;
    }
    res.writeHead(range?206:200,{...headers,'Content-Length':end-start+1});
    return res.end(req.method==='HEAD'?undefined:page.body.subarray(start,end+1));
  }
  if (req.method==='GET' && page) {
    res.writeHead(200,{'Content-Type':page.type,...(accessToken?{}:{'Cache-Control':'public, max-age=0, s-maxage=86400'}),'X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; media-src 'self'; img-src blob:; frame-src blob:; base-uri 'none'; form-action 'self'; frame-ancestors 'none'"});
    res.end(page.body);
    return;
  }
  if (path?.startsWith('/api/progress/')){
    if (store.kind==='unconfigured') return json(res,503,{error:'Connect Turso before saving.'});
    // The authenticated personal workspace shares one record across devices.
    const key=path.slice('/api/progress/'.length);
    const id=key==='me' && (accessToken || privateWorkspace) ? '00000000000000000000000000000000' : key;
    if (!validSyncId(id)) return json(res,400,{error:'Invalid sync code.'});
    if (req.method==='GET'){
      try { const row=await store.get(id); return row?json(res,200,{updated:row.updated,data:JSON.parse(row.data)}):json(res,404,{error:'No progress saved for this code.'}); }
      catch { return json(res,503,{error:'Progress storage is unavailable.'}); }
    }
    if (req.method!=='PUT') return json(res,405,{error:'Use GET or PUT.'});
    if (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site']!=='same-origin') return json(res,403,{error:'Save progress from the study room.'});
    let body='';
    try {
      let size=0;
      const chunks=[];
      for await (const chunk of req){ size+=chunk.length; if (size>2_000_000) throw new Error('too large'); chunks.push(chunk); }
      body=Buffer.concat(chunks).toString('utf8');
      const parsed=JSON.parse(body);
      if (!parsed || typeof parsed!=='object' || Array.isArray(parsed) || !Array.isArray(parsed.attempts)) throw new Error('shape');
    } catch { return json(res,400,{error:'Send your saved progress as JSON under 2 MB.'}); }
    const expected=Number(req.headers['x-progress-version']??0);
    if (!Number.isSafeInteger(expected)||expected<0||expected>=Number.MAX_SAFE_INTEGER) return json(res,400,{error:'Invalid revision.'});
    const updated=Math.max(Date.now(),expected+1);
    try {
      if (!await store.put(id,body,updated,expected)) return json(res,409,{error:'A different tab saved a newer copy.'}); return json(res,200,{updated}); }
    catch { return json(res,503,{error:'Progress storage is unavailable.'}); }
  }
  if (req.method!=='POST' || path!=='/api/tutor') return json(res,404,{error:'Page not found.'});
  if (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site']!=='same-origin') return json(res,403,{error:'Open the tutor directly to send a request.'});
  if (req.headers['content-type']?.split(';')[0]!=='application/json') return json(res,415,{error:'Send a JSON study request.'});
  // The limit protects the AI quota; built-in notes cost nothing.
  if (aiEnabled && (spentRequests>=requestLimit || inFlight>=2)) return json(res,429,{error:'The tutor has reached its session limit or is busy. You can continue with local practice.'});
  let input;
  try { input=await readInput(req); }
  catch { return json(res,400,{error:'Check the length and format of your submission.'}); }
  if (aiEnabled && (spentRequests>=requestLimit || inFlight>=2)) return json(res,429,{error:'The tutor is busy or has reached its session limit.'});
  spentRequests++;
  inFlight++;
  try { return json(res,200,await coach(input)); }
  finally { inFlight--; }
});
// On Vercel, api/index.mjs passes requests to this server.
if (!process.env.VERCEL) server.listen(port, '0.0.0.0',()=>console.log('Study Room listening on port '+port));
