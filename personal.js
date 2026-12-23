'use strict';
// Calendar days follow the learner's device, including daylight-saving transitions.
function dayKey(time=Date.now()){
  const d=new Date(time);
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
function independentAnswer(a){return a.correct&&!a.hinted&&a.confidence!=='guess';}
function unresolved(attempts){
  const latest=new Map();
  for(const a of attempts) latest.set(a.id,a);
  return [...latest.values()].filter(a=>!independentAnswer(a)&&questions.some(q=>q.id===a.id)).sort((a,b)=>b.when-a.when);
}
function focusSuggestion(now=Date.now()){
  const prefs=learner.preferences||{},goals=learner.goals||{};
  const latest=learner.officialScores?.at(-1);
  const gaps=['Quant','Verbal'].map(area=>{
    const k=area.toLowerCase();
    return [area,goals[k]&&latest?.[k]?Number(goals[k])-Number(latest[k]):0];
  }).sort((a,b)=>b[1]-a[1]);
  const area=['Quant','Verbal'].includes(prefs.focus)?prefs.focus:'Mixed';
  const keys=Object.keys(topics).filter(k=>(area==='Mixed'||topics[k].area===area)&&questions.some(q=>q.topic===k));
  const ranked=keys.map(k=>{
    const state=reviewInfo(k,now),history=recent(k),last=history.at(-1);
    const gap=gaps[0][1]>0&&gaps[0][1]>gaps[1][1]&&gaps[0][0]===topics[k].area;
    const priority=state.rank*100+(gap?-10:0)+history.filter(independentAnswer).length;
    return {k,state,last,gap,priority};
  }).sort((a,b)=>a.priority-b.priority||(a.state.due||0)-(b.state.due||0)||(b.last?.when||0)-(a.last?.when||0));
  const first=ranked[0];
  if(!first) return {key:'percent',why:'Try one short percentage question to get started.'};
  if(!learner.attempts.length&&!first.gap){
    return {key:area==='Verbal'?'reading':'percent',why:'Start with an example, then try a few questions. Your answers shape what comes next.'};
  }
  const {k,state,last,gap}=first;
  const prerequisite=prerequisiteToReview(k);
  if(prerequisite&&keys.includes(prerequisite))return {key:prerequisite,why:'This earlier skill will help with '+topics[k].name.toLowerCase()+'.'};
  let why;
  if(state.rank===0){
    why=!last.correct?(last.confidence==='sure'?'You felt sure but missed the last question. Check the reasoning before trying again.':'Your last attempt here was incorrect. Try a different example before returning to it.'):
      last.hinted?'You used a hint last time. Try one without help today.':'You guessed correctly last time. Test the idea on another question.';
  }else if(state.rank===1)why='Your spaced review is due. Try recalling the rule before opening the explanation.';
  else if(gap&&area==='Mixed')why='Your last recorded POWERPREP score was '+gaps[0][1]+' points below your '+gaps[0][0]+' target. This is the larger gap.';
  else why=last?'You have practised this skill. Try another question to see what stuck.':'You have not tried this skill yet. A short check will help place it in your plan.';
  return {key:k,why};
}
function sessionSize(minutes){return Math.max(2,Math.min(10,Math.floor(Number(minutes||10)/2)));}
function personalTutorContext(){
  const prefs=learner.preferences||{};
  const style={Example:'Start with a small worked analogy.',Video:'Explain visually with a concrete mental picture.',Practice:'Ask a short retrieval question before giving a hint.'}[prefs.style]||'';
  const cause=learner.attempts.at(-1)?.cause;
  return [style,cause?'Last reflection: '+cause+'.':'',learningProfile(learner.attempts).summary].filter(Boolean).join(' ').slice(0,400);
}
function nextSessionItem(session){
  const used=new Set(session.results.map(r=>r.id));
  const last=session.results.at(-1);
  const key=last&&!independentAnswer(last)?last.topic:focusSuggestion().key;
  const desired=levelFor(key);
  const previous=new Map(learner.attempts.map(a=>[a.id,a.when]));
  const pool=questions.filter(q=>q.topic===key&&!used.has(q.id));
  return pool.sort((a,b)=>Math.abs(Math.min(a.level,2)-desired)-Math.abs(Math.min(b.level,2)-desired)||(previous.get(a.id)||0)-(previous.get(b.id)||0))[0]||pick(key);
}
function dailyStart(minutes){
  learner.daily={day:dayKey(),minutes,count:sessionSize(minutes),results:[],current:null};
  dailyContinue();
}
function dailyContinue(){
  const s=learner.daily;
  if(!s||s.results.length>=s.count)return go('Today');
  const q=questions.find(q=>q.id===s.current)||nextSessionItem(s);
  s.current=q.id;
  save();
  showQuestion(q.topic,false,q,null,s);
}
function recordDaily(session,result){
  if(session.current!==result.id||session.results.length>=session.count)return;
  session.results.push({id:result.id,topic:result.topic,correct:result.correct,hinted:result.hinted,confidence:result.confidence});
  session.current=null;session.hints=0;
  if(session.results.length===session.count)session.finished=Date.now();
}
function personalFeedback(feedback,result){
  if(independentAnswer(result))return;
  const box=element('div','','reflection');
  box.append(element('p','What would help next time?','label'));
  const message=element('p','','muted');
  message.setAttribute('role','status');
  for(const [cause,tip] of [
    ['I rushed','Slow down for the last line. Underline the exact quantity or claim being asked for.'],
    ['I misread it','Restate the question in your own words before checking the choices.'],
    ['I need the rule',topics[result.topic].rule],
    ['I guessed','Explain why one other choice fails before committing to your answer.']
  ]){
    const b=button(cause,()=>{
      result.cause=cause;
      for(const node of box.querySelectorAll('button'))node.setAttribute('aria-pressed',String(node===b));
      message.textContent=tip;
      save();
    });
    b.setAttribute('aria-pressed','false');box.append(b);
  }
  box.append(message);feedback.append(box);
}
function personalSettings(open=false){
  const panel=element('details','','profile-settings');
  panel.open=open;
  panel.append(element('summary','Personalize my plan'));
  const form=element('form','','personal-fields'),prefs=learner.preferences||{};
  const add=(title,field)=>{const label=element('label',title);label.append(field);form.append(label);return field;};
  const name=add('First name or nickname',element('input'));
  name.placeholder='Optional';name.maxLength=28;name.value=prefs.name||'';
  const choose=(title,values,current)=>{
    const field=add(title,element('select'));
    for(const [key,label] of values){
      const o=element('option',label);o.value=key;o.selected=current===key;field.append(o);
    }
    return field;
  };
  const focus=choose('Focus',[['Mixed','Balance both sections'],['Quant','Quantitative reasoning'],['Verbal','Verbal reasoning']],prefs.focus);
  const style=choose('How should we begin?',[['Example','A worked example'],['Video','A video when available'],['Practice','A question first']],prefs.style);
  const lang=choose('Explanations',[['English','English'],['English + Nepali','English + Nepali']],learner.language);
  const minutes=add('Daily minutes',element('input'));
  minutes.type='number';minutes.min='5';minutes.max='240';minutes.step='5';minutes.required=true;minutes.value=learner.goals?.minutes||10;
  const exam=add('Exam date (optional)',element('input'));
  exam.type='date';exam.value=learner.goals?.date||'';
  const targets={};
  for(const [key,title,min,max,step] of [['quant','Target Quant',130,170,1],['verbal','Target Verbal',130,170,1],['writing','Target Writing',0,6,0.5]]){
    const input=add(title,element('input'));
    Object.assign(input,{type:'number',min,max,step,value:learner.goals?.[key]??''});
    targets[key]=input;
  }
  form.append(element('button','Update plan','primary'));
  form.onsubmit=e=>{
    e.preventDefault();
    learner.preferences={name:name.value.trim(),focus:focus.value,style:style.value};
    learner.language=lang.value;
    learner.goals={...learner.goals,minutes:minutes.value,date:exam.value};
    for(const [key,input] of Object.entries(targets))learner.goals[key]=input.value;
    save();go('Today');
  };
  panel.append(form,element('p','Practice sets run up to 20 minutes. Enter POWERPREP results in Progress to prioritize your larger score gap.','muted'));
  return panel;
}
function activityWeek(now=Date.now()){
  const dates=Array.from({length:7},(_,i)=>{const d=new Date(now);d.setDate(d.getDate()-6+i);return d;});
  const all=learner.attempts;
  const days=dates.map(d=>all.filter(a=>dayKey(a.when)===dayKey(d)));
  const total=days.reduce((sum,list)=>sum+list.length,0),peak=Math.max(1,...days.map(list=>list.length));
  const card=element('section','','card week-chart');
  card.append(element('p','Last seven days','label'),element('h2',total+' practice '+(total===1?'answer':'answers')));
  const plot=element('div','','week-plot');
  days.forEach((list,i)=>{
    const group=element('div'),bar=element('div','','week-column');
    const clean=list.filter(independentAnswer).length;
    for(const n of [clean,list.length-clean]){
      const piece=element('i');piece.style.height=n/peak*100+'%';bar.append(piece);
    }
    group.setAttribute('role','img');
    group.setAttribute('aria-label',dates[i].toLocaleDateString()+': '+clean+' independent correct out of '+list.length);
    group.append(element('b',String(list.length)),bar,element('small',dates[i].toLocaleDateString('en',{weekday:'short'})));plot.append(group);
  });
  card.append(plot,element('p',days.flat().filter(independentAnswer).length+' correct without a hint or guess · '+days.filter(d=>d.length).length+' active days','muted'));
  return card;
}
function retryBook(){
  const list=unresolved(learner.attempts);
  const panel=element('section','','card retry-book');
  panel.append(element('p','Review list','label'),element('h2',list.length?list.length+' to revisit':'No reviews due'));
  if(!list.length)panel.append(element('p','Questions you miss, guess or need help with will appear here for another try.','muted'),button('Browse practice',()=>go('Practice')));
  for(const a of list.slice(0,4)){
    const q=questions.find(x=>x.id===a.id),row=element('div','','retry-row');
    const info=element('div');
    info.append(element('b',topics[q.topic].name),element('small',a.cause||(!a.correct?'Incorrect':a.hinted?'Used a hint':'Guessed')));
    const retry=()=>showQuestion(q.topic,false,q,()=>showQuestion(q.topic));
    const b=button('Retry',retry);b.setAttribute('aria-label','Retry '+topics[q.topic].name+' '+q.id);
    row.append(info,b);panel.append(row);
  }
  if(list.length>4)panel.append(element('p','Complete these to uncover the next '+(list.length-4)+'.','muted'));
  return panel;
}

// A small vector field drawn at display resolution, independent of screen density.
function studyWaves(){
  const ns='http://www.w3.org/2000/svg';
  const art=document.createElementNS(ns,'svg');
  art.setAttribute('class','study-waves');
  art.setAttribute('aria-hidden','true');
  art.setAttribute('viewBox','0 0 1000 400');
  art.setAttribute('preserveAspectRatio','none');
  for(let i=0;i<64;i++){
    const curve=document.createElementNS(ns,'path'),t=i/63;
    curve.setAttribute('d',`M220 ${440-125*t} C490 ${500-470*t} 580 ${-80+630*t} 810 ${172+98*t} S1020 ${-90+310*t} 1150 ${50+260*t}`);
    curve.setAttribute('stroke',`hsl(${194+t*68} 100% ${80-t*12}%)`);
    art.append(curve);
  }
  return art;
}
function personalToday(){
  const prefs=learner.preferences||{}, goals=learner.goals||{}, s=learner.daily;
  const active=s&&!s.finished, completed=s?.finished&&dayKey(s.finished)===dayKey();
  let {key,why}=focusSuggestion();
  if(active){
    const next=questions.find(q=>q.id===s.current)||nextSessionItem(s);
    if(next.topic!==key)why='Continue your set where you left off.';
    key=next.topic;
  }
  const top=element('div','','plan-heading');
  let heading=prefs.name?'Welcome, '+prefs.name:'Today';
  const days=(Date.parse(goals.date)-Date.parse(dayKey()))/86400000;
  if(days>=0)heading+=days===0?' · Exam day':' · '+days+(days===1?' day':' days')+' until your exam';
  const intro=element('div');
  intro.append(element('span',new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'}),'date-line'),element('h1',heading));
  top.append(intro,personalSettings());
  main.append(top);
  const recallDue=forReview(studyEntries()).length;
  if(recallDue)main.append(notebookSummary());
  if(learner.assessment&&!learner.assessment.finished)main.append(button('Resume timed test',openAssessment,true));
  const beginner=!active&&!completed&&!learner.attempts.length&&!learner.courseRead?.length&&prefs.style!=='Practice'&&starterHome();
  if(!beginner){
  const hero=element('section','','hero plan-hero');
  const minutes=active?s.minutes:Math.min(20,Number(goals.minutes)||10);
  const count=active||completed?s.count:sessionSize(minutes);
  const done=active||completed?s.results.length:0;
  const ring=element('div','','set-ring');
  ring.style.setProperty('--done',done/count*360+'deg');
  const dial=element('div','','dial');
  dial.append(element('b',done+' / '+count),element('span','Questions'));
  ring.append(dial);
  ring.setAttribute('role','img');
  ring.setAttribute('aria-label',done+' of '+count+' questions complete');
  hero.append(studyWaves(),ring,element('p',completed?'Set complete · Next focus':topics[key].area+' · '+minutes+' min','label'),element('h2',topics[key].name));
  if(completed)hero.append(element('strong',s.results.filter(independentAnswer).length+' of '+count+' correct without hints or guesses.'));
  hero.append(element('p',why));
  const actions=element('div','','actions'), v=visualLessons.find(item=>item.topic===key);
  const example=button('Worked example',()=>lesson(key));
  const video=v&&button('Watch '+v.duration+'s',()=>visualOpen(v));
  const start=button(active?'Continue set':completed?'Another set':'Start practice',()=>active?dailyContinue():dailyStart(minutes));
  if(video)video.className='play-lesson';
  const order=active||prefs.style==='Practice'?[start,example,video]:prefs.style==='Video'&&v?[video,example,start]:[example,video,start];
  order[0].classList.add('primary');
  actions.append(...order.filter(Boolean));
  hero.append(actions);
  main.append(hero);
  if(Number(goals.minutes)>20)hero.append(element('p','Daily goal · '+goals.minutes+' minutes. Use the remaining '+(goals.minutes-20)+' minutes for your review list and a timed drill.'));
  const grid=element('div','','grid');
  const primer=nextPrimer();
  if(primer){
    const resume=element('div','','card');
    resume.append(element('p','Foundations · '+paths[primer.track][0],'label'),element('h2',primer.title),button(learner.lastPrimer?'Continue learning':'Learn the basics',()=>openPrimer(primer),true),button('All beginner lessons',pathMenu));
    main.append(resume);
  }
  grid.append(retryBook(),activityWeek());
  main.append(grid);
  }
  main.querySelector('.hero').after(planCard(),...(libraryDue().length?[libraryReview()]:[]),...cardsDueCard(),trapCard());
  if(!recallDue)main.append(notebookSummary());
  const extra=element('section','','study-links'), links=element('div','','actions'),d=learner.diagnostic;
  const next=visualNext();
  extra.append(element('h2','More ways to study'));
  links.append(button((next.id===learner.visual?.last?'Resume video · ':'▶ ')+next.title,()=>visualOpen(next)),button('All videos',()=>go('Videos')),button('ETS Practice Test 3',()=>go('ETS')),button('Timed tests',()=>go('Tests')),button('Writing',()=>go('Writing')),button('View progress',()=>go('Progress')));
  if(!d||d.answers.length<d.ids.length)links.append(button(d?'Resume diagnostic':'Start skill diagnostic',startDiagnostic));
  links.append(button('Course book',()=>learnTab('book')),button('Practice by skill',()=>go('Practice')));
  extra.append(links);main.append(extra);
}
