'use strict';
const visualLessons=[
 {
  "id": "percent",
  "subject": "QUANT",
  "title": "Two percentage changes",
  "topic": "percent",
  "duration": 48,
  "chapters": [
   [
    "Do two changes cancel?",
    "A price rises by twenty percent and then falls by twenty percent. Before calculating, predict whether it returns to one hundred.",
    0
   ],
   [
    "Start with the original price",
    "Twenty percent of one hundred is twenty. Add twenty to the original price. Our new price is one hundred twenty.",
    9.7
   ],
   [
    "The starting point changed",
    "Now take twenty percent of one hundred twenty. That gives twenty four. We subtract a bigger amount than we added.",
    18.7
   ],
   [
    "Compare the endpoints",
    "The price finishes at ninety six. We lost four out of the original hundred, so the overall decrease is four percent.",
    27.7
   ],
   [
    "Use multipliers on test day",
    "A shortcut is to multiply the growth factors. One point two times zero point eight is zero point nine six. Try a different rate below.",
    36.8
   ]
  ]
 },
 {
  "id": "mean",
  "subject": "QUANT",
  "title": "Weighted averages",
  "topic": "data",
  "duration": 45,
  "chapters": [
   [
    "Can we average the averages?",
    "Two students average sixty. Six others average eighty. If we put them together, should the mean be seventy?",
    0
   ],
   [
    "Recover the first total",
    "A mean tells us the total divided by the number of people. Reverse that operation. Two times sixty gives one hundred twenty points.",
    9.1
   ],
   [
    "Give the larger group its weight",
    "The second group contributes six times eighty, or four hundred eighty points. Each square represents one student.",
    19.4
   ],
   [
    "Divide by the full head count",
    "Together the groups have six hundred points across eight students. Divide by eight to get seventy five.",
    28.1
   ],
   [
    "Check where the answer lands",
    "Seventy five is closer to eighty because more students belong to that group. The midpoint would work if the groups were equal in size.",
    35.7
   ]
  ]
 },
 {
  "id": "area",
  "subject": "QUANT",
  "title": "Scaling a square",
  "topic": "geometry",
  "duration": 42,
  "chapters": [
   [
    "Double the side of a square",
    "A square has side length three. If we double the side, what happens to the area? Look at the grid.",
    0
   ],
   [
    "Count the original tiles",
    "Three rows of three tiles cover the original square. Its area is nine square units.",
    8.4
   ],
   [
    "Stretch one dimension",
    "Double the width first. There are still three rows, but each holds six tiles. The rectangle has twice the original area.",
    15.3
   ],
   [
    "Now double the height",
    "Doubling the height creates six rows of six. The new square holds four copies of the original square.",
    25.1
   ],
   [
    "Separate length from area",
    "When every length changes by the same factor, area changes by the square of that factor. What if each length triples?",
    32.7
   ]
  ]
 },
 {
  "id": "reading",
  "subject": "VERBAL",
  "title": "Evidence and cause",
  "topic": "reading",
  "duration": 53,
  "chapters": [
   [
    "What does the evidence prove?",
    "A museum extended its weekend hours. Visits went up. The director credits the new hours. Which part is an observation and which is a claim?",
    0
   ],
   [
    "Separate fact from explanation",
    "Both changes were recorded. The statement that longer hours caused the extra visits goes beyond what was measured.",
    11.5
   ],
   [
    "Look for a competing cause",
    "Suppose admission also became free that weekend. Either change could explain the increase. The director might be right, but the evidence is incomplete.",
    19.7
   ],
   [
    "Test the wording",
    "Compare two possible conclusions. Longer hours may have helped. Longer hours must have helped. Only the first leaves room for another cause.",
    30.8
   ],
   [
    "Ask what would settle it",
    "A better comparison keeps the admission fee fixed while changing hours on similar weekends. On the test, look for a choice that isolates the disputed factor.",
    42.1
   ]
  ]
 },
 {
  "id": "issue",
  "subject": "WRITING",
  "title": "A stronger paragraph",
  "topic": "issue",
  "duration": 52,
  "chapters": [
   [
    "Build one convincing paragraph",
    "Should every student choose a project? A persuasive paragraph needs a position, an example, and an explanation of why the example matters.",
    0
   ],
   [
    "Set a condition",
    "Take a qualified position. Schools should allow project choice when students can demonstrate the same skills. That condition makes the claim easier to defend.",
    9.9
   ],
   [
    "Make the example concrete",
    "One class measures river quality. Another tracks a garden. Both groups must collect observations and justify a conclusion.",
    21.5
   ],
   [
    "Explain the connection",
    "Explain why this matters. A shared method lets the teacher evaluate reasoning fairly even when students investigate different topics.",
    31.4
   ],
   [
    "Address the strongest objection",
    "Some students may lack equipment. Offer a common data set as an alternative. Now the objection changes your proposal and strengthens the reasoning.",
    40.9
   ]
  ]
 }
];
const visualQuestions={
  percent:['A fee of 200 rises by 10% and falls by 10%. What is the final fee?',['200','198','202'],1,'The second change is 10% of 220. Subtract 22 to get 198.'],
  mean:['Three people average 60 and one scores 80. What is the combined average?',['65','70','75'],0,'Add 180 and 80, then divide the 260 points by four.'],
  area:['A square’s side triples. How many original squares fit in the new one?',['3','6','9'],2,'Three rows of three original squares cover the new square.'],
  reading:['A town opened a bus route and cut fares in June. Ridership grew. Which conclusion is supported?',['The route caused the increase.','Ridership grew after both changes.','Lower fares caused the entire increase.'],1,'Both events happened. We cannot separate their effects from this observation.'],
  issue:['Which sentence best connects a shared rubric to fair grading across projects?',['Teachers often use rubrics.','Students choose different topics.','A shared standard lets teachers compare reasoning even when the topics differ.'],2,'The third option explains how common criteria make unlike projects comparable.']
};
function visualNext(){
  const progress=learner.visual || {};
  const pending=visualLessons.filter(v=>!progress[v.id]?.passed);
  return pending.find(v=>v.id===progress.last)||pending[0]||visualLessons[0];
}
function visualHub(){
  const done=visualLessons.filter(v=>learner.visual?.[v.id]?.passed).length;
  const next=visualNext();
  const head=element('section','','visual-head');
  head.append(element('p','Visual lessons · '+done+' of 5 checks passed','label'),element('h1','Watch, try, explain'),
    element('p','Choose a short lesson. Try the example yourself, then answer a fresh question. You can skip straight to the activity.'),
    button((done===5?'Review ':learner.visual?.last===next.id?'Continue ':'Start ')+next.title.toLowerCase(),()=>visualOpen(next),true));
  const list=element('div','','visual-catalog');
  for(const v of visualLessons){
    const row=element('section','','visual-row');
    const thumb=element('div','','visual-thumb');
    thumb.setAttribute('aria-hidden','true');
    if(v.id==='percent'||v.id==='mean'){
      for(const n of v.id==='percent'?[70,84,67]:[50,50,75,75,75,75]){
        const bar=element('i');bar.style.height=n+'%';thumb.append(bar);
      }
    }else if(v.id==='area'){
      const t=element('div','','tiles');t.style.gridTemplateColumns='repeat(4,1fr)';
      for(let i=0;i<16;i++)t.append(element('i','',i<8&&i%4<2?'lit':''));
      thumb.append(t);
    }else thumb.append(element('strong',v.id==='reading'?'may ≠ must':'Why?'));
    const info=element('div'),record=learner.visual?.[v.id];
    info.append(element('p',v.subject+' · '+v.duration+' sec'+(record?.passed?' · Passed':record?.watched?' · Watched':''),'label'),element('h2',v.title),
      button(record?.passed?'Review lesson':'Watch lesson',()=>visualOpen(v)),button('Try it',()=>visualOpen(v,true)));
    row.append(thumb,info);list.append(row);
  }
  main.append(head,list);
}
function visualValue(id,n){
  if(id==='percent')return [100,100+n,(10000-n*n)/100];
  if(id==='mean')return [120,n*80,(120+n*80)/(2+n)];
  if(id==='area')return [3,3*n,9*n*n];
}
function visualActivity(v,record){
  const box=element('section','','card visual-tool');
  box.append(element('p','02   /   Try it','label'));
  if(['percent','mean','area'].includes(v.id)){
    const [title,min,max,step,start]={
      percent:['Change the rate in both directions',0,60,5,20],
      mean:['Change the number of students scoring 80',1,10,1,6],
      area:['Scale both sides by the same factor',1,4,1,2]
    }[v.id];
    const control=element('input'),label=element('label',title),figure=element('div','','visual-figure'),explain=element('p');
    control.type='range';control.min=min;control.max=max;control.step=step;control.value=start;
    const output=element('output');
    label.append(output,control);figure.setAttribute('aria-hidden','true');
    explain.setAttribute('aria-live','polite');
    function update(){
      const n=Number(control.value);
      const [a,b,c]=visualValue(v.id,n);
      const fmt=x=>String(Math.round(x*100)/100);
      figure.replaceChildren();
      if(v.id==='percent'){
        output.textContent=n+'%';
        for(const [i,value] of [a,b,c].entries()){
          const line=element('div','','visual-bar');
          const strip=element('span');strip.style.width=(value/160*100)+'%';
          const track=element('div');track.append(strip);
          line.append(element('small',['Start','Rise','Fall'][i]),track,element('b',fmt(value)));figure.append(line);
        }
        explain.textContent='Start at 100. Add '+n+', then subtract '+n+'% of '+b+' ('+fmt(b*n/100)+'). You finish at '+fmt(c)+'. Net loss = '+fmt(100-c)+'%.';
      }else if(v.id==='mean'){
        output.textContent=n+(n===1?' student':' students');
        const dots=element('div','','visual-dots');
        for(let i=0;i<n+2;i++)dots.append(element('span',i<2?'60':'80'));
        figure.append(dots);
        explain.textContent='('+a+' + '+b+') ÷ '+(n+2)+' = '+fmt(c)+'. '+(n===2?'The groups are the same size.':n>2?'More students scored 80, so the mean moves toward 80.':'More students scored 60, so the mean moves toward 60.');
      }else{
        output.textContent='× '+n;
        const tiles=element('div','','tiles');tiles.style.gridTemplateColumns='repeat('+b+',1fr)';tiles.style.width=(n*24)+'%';
        for(let i=0;i<c;i++)tiles.append(element('i','',i%b<3&&i<3*b?'lit':''));
        figure.append(tiles);
        explain.textContent='The original square is 3 × 3. The new square is '+b+' × '+b+' = '+c+' square units. That is '+n*n+' times the original area.';
      }
    }
    control.oninput=update;update();box.append(label,figure,explain);
  }else if(v.id==='reading'){
    box.append(element('h2','Find the unsupported leap'),element('p','A college added a study lounge and extended library hours in September. Library visits rose. Which statement goes beyond the evidence?'));
    const out=element('p');out.setAttribute('role','status');
    ['Library hours increased.','The lounge caused the rise in visits.','The library recorded more visits.'].forEach((s,i)=>box.append(button(s,()=>{out.textContent=i===1?'Exactly. Longer hours could also explain the increase. Compare colleges with the same hours and different lounge access.':'That fact appears in the passage. Look for a claim that explains why visits rose.';})));
    box.append(out);
  }else{
    box.append(element('h2','Build a paragraph'),element('p','Should universities require a course outside your major? Write one sentence for each step.'));
    const preview=element('blockquote');record.plan ||= ['','',''];
    const refresh=()=>{preview.textContent=record.plan.filter(Boolean).join(' ')||'Your paragraph will appear here.';};
    ['Position and condition','Concrete example','Why the example supports your position','Objection and response'].forEach((name,i)=>{
      const label=element('label',name),field=element('textarea');field.rows=2;field.maxLength=650;field.value=record.plan[i]||'';
      field.oninput=()=>{record.plan[i]=field.value;refresh();save();};label.append(field);box.append(label);
    });
    refresh();box.append(preview);
    tutorPanel(box,{mode:'essay',prompt:'Should universities require a course outside your major? Give feedback on this single paragraph.'},()=>record.plan.join(' '));
  }
  return box;
}
function visualCheck(v,record){
  const box=element('section','','card visual-tool');
  const [prompt,options,key,why]=visualQuestions[v.id];
  const feedback=element('div');feedback.setAttribute('aria-live','polite');
  box.append(element('p','03   /   Check your understanding','label'),element('h2',prompt));
  const answers=options.map((s,i)=>button(s,()=>{
    feedback.replaceChildren();
    if(i!==key){feedback.append(element('p','Try again. '+why));return;}
    record.passed=true;save();
    answers.forEach(b=>b.disabled=true);
    feedback.append(element('h3','Correct'),element('p',why));
    const next=visualNext();
    if(!learner.visual[next.id]?.passed)feedback.append(button('Next lesson · '+next.title,()=>visualOpen(next),true));
    feedback.append(button('All visual lessons',()=>go('Videos')));
  }));
  box.append(...answers,feedback);
  const recall=element('details');recall.append(element('summary','Explain it from memory'),element('p','Close the transcript. Explain the main idea out loud in 30 seconds, then compare it with the last chapter. Give one example with a different number or situation.'));
  box.append(recall,button(v.id==='issue'?'Practise a full essay':v.id==='reading'?'Open reading room':'Practise this skill',()=>v.id==='issue'?go('Writing'):v.id==='reading'?go('Reading'):lesson(v.topic)));
  return box;
}
function visualOpen(v,skip=false){
  go('Videos',()=>{
    learner.visual ||= {};
    learner.visual.last=v.id;
    const record=learner.visual[v.id] ||= {};
    save();
    const card=element('div','','visual-player');
    const clip=element('video'),track=element('track');
    clip.controls=true;clip.playsInline=true;clip.preload='metadata';
    clip.src='./media/'+v.id+'.mp4';clip.setAttribute('aria-label',v.title);
    track.kind='captions';track.label='English';track.srclang='en';track.src='./media/'+v.id+'.vtt';track.default=true;
    clip.append(track);
    const transcript=element('details','','visual-text');
    transcript.append(element('summary','Transcript and chapter links'));
    const tools=element('div','','video-controls');
    const activity=visualActivity(v,record);
    const jump=()=>{clip.pause();activity.tabIndex=-1;activity.focus({preventScroll:true});activity.scrollIntoView({block:'start'});};
    for(const [name,line,seconds] of v.chapters){
      transcript.append(button('0:'+String(Math.floor(seconds)).padStart(2,'0')+'   '+name,()=>{clip.currentTime=seconds;clip.play().catch(()=>{});clip.scrollIntoView({block:'center'});}),element('p',line));
    }
    const speed=element('select');speed.setAttribute('aria-label','Playback speed');
    for(const rate of [.75,1,1.25,1.5,2]){const opt=element('option',rate+'×');opt.value=rate;opt.selected=rate===1;speed.append(opt);}
    speed.onchange=()=>{clip.playbackRate=Number(speed.value);};
    const wide=button('Wide view',()=>{
      const on=wrap.classList.toggle('wide');
      wide.setAttribute('aria-pressed',String(on));
      wide.textContent=on?'Split view':'Wide view';
      clip.scrollIntoView({block:'center'});
    });
    wide.className='wide-toggle';
    wide.setAttribute('aria-pressed','false');
    const startActivity=button('Try activity ↓',jump,true);
    startActivity.classList.add('try-activity');
    const replay=button('Replay 10s',()=>{clip.currentTime=Math.max(0,clip.currentTime-10);});
    tools.append(replay,speed,wide,startActivity);
    clip.onratechange=()=>{if([...speed.options].some(o=>Number(o.value)===clip.playbackRate))speed.value=String(clip.playbackRate);};
    const landscape=matchMedia('(orientation:landscape) and (max-height:520px)');
    const fitVideo=()=>{
      if(landscape.matches&&!clip.paused&&!document.fullscreenElement)
        requestAnimationFrame(()=>clip.scrollIntoView({block:'center'}));
    };
    landscape.addEventListener('change',fitVideo);
    clip.onplay=fitVideo;
    clip.onended=()=>{record.watched=true;record.at=0;save();};
    clip.onloadedmetadata=()=>{if(record.at>2 && record.at<clip.duration-2)clip.currentTime=record.at;};
    const remember=()=>{if(!clip.ended && clip.currentTime>0){record.at=Math.floor(clip.currentTime);save();}};
    clip.onpause=remember;
    leavePage=()=>{landscape.removeEventListener('change',fitVideo);clip.onpause=null;clip.pause();remember();};
    clip.onerror=()=>{wide.remove();speed.remove();replay.remove();transcript.open=true;clip.replaceWith(element('p','Video unavailable. Read the transcript or go straight to the activity.'));};
    card.append(button('← All visual lessons',()=>go('Videos')),element('p',String(visualLessons.indexOf(v)+1).padStart(2,'0')+'   /   '+v.subject+' · '+v.duration+' sec · Original GRE practice','label'),element('h1',v.title),clip,tools,transcript);
    const side=element('div');side.append(activity,visualCheck(v,record));
    const wrap=element('div','','visual-layout');wrap.append(card,side);main.append(wrap);
    if(skip)requestAnimationFrame(jump);
  });
}
