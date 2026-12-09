import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { timingSafeEqual } from 'node:crypto';
import { corpus, resources } from './research-data.mjs';
import { createRetriever, trainTopicModel } from './retrieval.mjs';
import { tutorMessages } from './tutor-contract.mjs';
import vocabulary from './vocabulary/review.js';

const pages = new Map(await Promise.all([
  ['/index.html','text/html; charset=utf-8'],
  ['/curriculum.js','text/javascript; charset=utf-8'],
  ['/learning.js','text/javascript; charset=utf-8'],
  ['/advanced.js','text/javascript; charset=utf-8'],
  ...['target-1','target-2','target-3','target-4','review'].map(name=>['/vocabulary/'+name+'.js','text/javascript; charset=utf-8']),
  ['/assessment.js','text/javascript; charset=utf-8']
].map(async ([path,type])=>[path,{type,body:await readFile(new URL('.'+path,import.meta.url))}])));
const apiKey = process.env.OPENAI_API_KEY?.trim();
const deepSeekKey = process.env.DEEPSEEK_API_KEY?.trim();
const model = process.env.GRE_TUTOR_MODEL || 'gpt-6.2-astra';
const accessToken = process.env.GRE_TUTOR_ACCESS_TOKEN?.trim();
const adapterModel=process.env.GRE_ADAPTER_MODEL?.trim();
const adapterKey=process.env.GRE_ADAPTER_API_KEY?.trim();
const adapterEndpoint=process.env.GRE_ADAPTER_ENDPOINT?.trim();
const adapterUrl=adapterEndpoint?new URL(adapterEndpoint):null;
if(adapterEndpoint || adapterModel || adapterKey){
  if(!adapterModel || !adapterUrl || adapterUrl.username || adapterUrl.password || adapterUrl.search || adapterUrl.hash ||
    !adapterUrl.pathname.endsWith('/chat/completions') || !(adapterUrl.protocol==='https:' ||
      (adapterUrl.protocol==='http:' && ['127.0.0.1','localhost','[::1]'].includes(adapterUrl.hostname)))){
    throw new Error('Configure GRE_ADAPTER_MODEL and a trusted HTTPS or loopback chat/completions endpoint.');
  }
}
const onPrivateCodespace = process.env.CODESPACES === 'true';
const enabled = Boolean((apiKey || deepSeekKey || adapterUrl) && (onPrivateCodespace || accessToken));
const allowedDomains = ['ets.org','khanacademy.org'];
const port = Number(process.env.PORT || 3000);
let spentRequests = 0;
let inFlight = 0;
const requestLimit = 60;
const retrieve=createRetriever(trainTopicModel());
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
  if (!accessToken) return onPrivateCodespace;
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
  if (!['essay','coach','research','vocabulary'].includes(body?.mode)) throw new Error('Select an exercise, a word, or a resource lookup.');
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
    ...(word?{word}:{}),
    text,
    exercise:typeof body.prompt === 'string' ? body.prompt.slice(0,2500) : '',
    skill:typeof body.topic === 'string' ? body.topic.slice(0,120) : '',
    options:Array.isArray(body.options) ? body.options.slice(0,6).map(option=>String(option).slice(0,300)) : [],
    language:!word&&body.language==='English + Nepali' ? body.language : 'English',
    recentWork,
    conversation,
    search:body.mode==='research' || (body.mode==='coach' && body.search===true)
  };
}

function collectOutput(response) {
  const parts = [];
  const sources = new Map();
  for (const item of response.output || []) {
    if (item.type !== 'message') continue;
    for (const content of item.content || []) {
      if (content.type !== 'output_text') continue;
      parts.push(content.text);
      for (const source of content.annotations || []) {
        if (source.type !== 'url_citation') continue;
        try {
          const url = new URL(source.url);
          if (url.protocol !== 'https:' || !allowedDomains.some(domain=>url.hostname===domain || url.hostname.endsWith('.'+domain))) continue;
          sources.set(url.href,{url:url.href,title:String(source.title || url.hostname).slice(0,200)});
        } catch {}
      }
    }
  }
  return {answer:parts.join('\n\n'),sources:[...sources.values()]};
}

async function coach(input) {
  const essay = input.mode === 'essay';
  const notes=input.mode==='vocabulary'?[wordNotes.get(input.word)]:input.search?[]:retrieve(essay?'issue essay rubric thesis argument revision':[
    input.skill,input.exercise,input.text
  ].filter(Boolean).join(' '));
  const payloadInput={...input,references:notes.map(({id,title,body})=>({id,title,body}))};
  function attachCitations(output){
    const allowed=new Set(notes.map(note=>note.id));
    const answer=output.answer.replace(/\s*\[([a-z]+(?:-[a-z0-9]+)+)\]/g,(citation,id)=>allowed.has(id)?citation:'');
    const cited=notes.filter(note=>output.answer.includes('['+note.id+']')).map(note=>({
      title:note.title,url:'/notes/'+note.id
    }));
    return {answer,sources:[...output.sources,...cited]};
  }
  const messages=tutorMessages(payloadInput);
  if(adapterUrl && !input.search){
    const response=await fetch(adapterUrl.href,{
      method:'POST',redirect:'error',
      headers:{'Content-Type':'application/json',...(adapterKey?{Authorization:'Bearer '+adapterKey}:{})},
      body:JSON.stringify({model:adapterModel,messages,max_tokens:750,temperature:0,chat_template_kwargs:{enable_thinking:false}}),
      signal:AbortSignal.timeout(95000)
    });
    if(!response.ok) throw new Error('Adapter response '+response.status);
    const answer=(await response.json()).choices?.[0]?.message?.content;
    if(typeof answer!=='string' || !answer.trim()) throw new Error('Adapter returned no answer');
    return attachCitations({answer,sources:[]});
  }
  if (deepSeekKey && !input.search) {
    const response = await fetch('https://api.deepseek.com/chat/completions',{
      method:'POST',
      headers:{Authorization:'Bearer '+deepSeekKey,'Content-Type':'application/json'},
      body:JSON.stringify({
        model:'deepseek-v4-pro',
        messages,
        reasoning_effort:'high',
        max_tokens:4000
      }),
      signal:AbortSignal.timeout(95000)
    });
    if (!response.ok) throw new Error('Provider response '+response.status);
    const answer = (await response.json()).choices?.[0]?.message?.content;
    if (!answer) throw new Error('Provider returned no answer');
    return attachCitations({answer,sources:[]});
  }
  if (!apiKey) throw new Error('Web research provider unavailable');
  const payload = {model,instructions:messages[0].content,input:messages[1].content,store:false,max_output_tokens:2800};
  if (input.search) payload.tools=[{type:'web_search',filters:{allowed_domains:allowedDomains}}];
  const response = await fetch('https://api.openai.com/v1/responses',{
    method:'POST',
    headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json'},
    body:JSON.stringify(payload),
    signal:AbortSignal.timeout(95000)
  });
  if (!response.ok) throw new Error('Provider response '+response.status);
  const output = collectOutput(await response.json());
  if (!output.answer) throw new Error('Provider returned no answer');
  return attachCitations(output);
}

createServer(async (req,res)=>{
  const path = req.url?.split('?')[0];
  if (enabled && !authorized(req)) {
    res.writeHead(401,{'WWW-Authenticate':'Basic realm="GRE Study Room", charset="UTF-8"','Cache-Control':'no-store'});
    res.end('Sign in to GRE Study Room.');
    return;
  }
  if (req.method==='GET' && path==='/api/status') return json(res,200,{tutor:enabled,webSearch:Boolean(enabled && apiKey)});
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
  if (req.method==='GET' && page) {
    res.writeHead(200,{'Content-Type':page.type,'X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'"});
    res.end(page.body);
    return;
  }
  if (req.method!=='POST' || path!=='/api/tutor') return json(res,404,{error:'Page not found.'});
  if (!enabled) return json(res,503,{error:'The AI tutor is not configured.'});
  if (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site']!=='same-origin') return json(res,403,{error:'Open the tutor directly to send a request.'});
  if (req.headers['content-type']?.split(';')[0]!=='application/json') return json(res,415,{error:'Send a JSON study request.'});
  if (spentRequests>=requestLimit || inFlight>=2) return json(res,429,{error:'The tutor has reached its session limit or is busy. You can continue with local practice.'});
  let input;
  try { input=await readInput(req); }
  catch { return json(res,400,{error:'Check the length and format of your submission.'}); }
  if (input.search && !apiKey) return json(res,503,{error:'Online resource lookup is unavailable. Open Resources for the official prep links.'});
  if (spentRequests>=requestLimit || inFlight>=2) return json(res,429,{error:'The tutor is busy or has reached its session limit.'});
  spentRequests++;
  inFlight++;
  try { return json(res,200,await coach(input)); }
  catch { return json(res,502,{error:'The AI service could not answer. Try again shortly or use the worked explanation.'}); }
  finally { inFlight--; }
}).listen(port, '0.0.0.0',()=>console.log('Study Room listening on port '+port));
