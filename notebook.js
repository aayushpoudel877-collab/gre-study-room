'use strict';
// Original, untimed concept checks. Keep these separate from test scoring.
const conceptChecks={
  fractions:['A class has 12 students. Nine walk to school. What fraction of the class walks?',1,
    ['3/12','9/12','9/3'],['Three students do not walk. Count the group named in the question.','The whole class supplies the denominator. Nine of twelve is three quarters, or 75%.','This compares walkers with non-walkers. The denominator needs to include everyone.']],
  'number-line':['A lift starts on floor −2 and travels down four floors. Where does it stop?',2,
    ['2','−4','−6'],['Adding four moves the lift up. Down means moving left on the number line.','Four is the distance traveled. Include the starting floor.','Count four steps down from −2 through −3, −4, −5 and −6.']],
  rates:['A paint mix has 3 parts blue and 2 parts white. How much blue is in 20 litres?',0,
    ['12 litres','8 litres','15 litres'],['Five equal parts make 20 litres, so one part is 4 litres. Blue takes three parts.','Eight litres fills the two white parts. Check which colour you need.','Use all five parts as the denominator. A blue share of 15 out of 20 would be a 3 to 1 mix.']],
  linear:['A delivery costs Rs 40 plus Rs 15 per kilometre. The bill is Rs 130. How far did it travel?',1,
    ['8⅔ km','6 km','9 km'],['Dividing the whole bill by 15 treats the fixed charge as distance. Remove Rs 40 first.','Subtract the flat charge, then divide 90 by 15. Check that 40 + 15 × 6 = 130.','Nine kilometres alone cost Rs 135, already above the total bill.']],
  polygons:['A 3 m by 5 m garden needs a fence on every side. How much fencing is needed?',2,
    ['15 m','8 m','16 m'],['Multiplication gives the area in square metres. Trace the edges instead.','This covers two adjacent sides. The opposite sides need fencing too.','The four sides measure 3, 5, 3 and 5 metres. Their sum is 16 metres.']],
  averages:['The values 2, 4, 6, 8, 10 become 2, 4, 6, 8, 60. What changes?',0,
    ['The mean rises by 10 and the median stays 6.','Both rise by 10.','The mean rises by 50 and the median stays 6.'],['The total increases by 50 across five values. The middle value is still 6.','The median depends on the middle position. Which number is third in both lists?','The sum rises by 50. Divide that increase across five observations to find the change in the mean.']],
  probability:['A fair six-sided die is rolled once. What is the probability of getting at least 5?',1,
    ['1/6','1/3','5/6'],['At least includes 5 itself as well as 6.','Both 5 and 6 qualify. Two out of six simplifies to one third.','Five sixths describes a set with five qualifying faces. List the faces meeting the condition.']],
  'read-main':['“The new bus lane shortened journeys downtown. Outside the centre, however, delays increased. Across the city, average travel time barely changed.” Which summary fits?',2,
    ['The bus lane made every trip faster.','Delays rose throughout the city.','The effects differed by area, with little overall change.'],['This extends the downtown result to the entire city. Read the sentence after “however.”','This overlooks the improvement downtown.','This captures the contrast between areas and the citywide conclusion.']],
  'single-blank':['“Despite the committee’s initial doubts, its final report was _____ about the proposal.” Which word signals a reversal?',0,
    ['enthusiastic','skeptical','lengthy'],['Enthusiasm reverses the earlier doubt, which gives “despite” a purpose.','Skepticism repeats the original attitude. The connector points toward a change.','Length describes the document, but tells us little about the committee’s attitude.']],
  'read-inference':['Of 50 survey respondents, 30 said they read before bed. Which conclusion follows?',1,
    ['Most people in the city read before bed.','Most respondents said they read before bed.','Reading improves sleep.'],['The statement covers only the surveyed group. We do not know how it was chosen.','Thirty is more than half of fifty. This conclusion preserves the group and the self-reported nature of the evidence.','The survey gives no information about sleep quality or cause.']],
  'read-tone':['“The guide is admirably clear, although its examples are dated.” How does the writer feel?',0,
    ['Approving with reservations','Entirely dismissive','Unconditionally enthusiastic'],['“Admirably” expresses approval. “Although” introduces a specific reservation.','This ignores the explicit praise for clarity.','The criticism of dated examples rules out unconditional praise.']],
  vocab:['Which example best illustrates “mitigate”?',2,
    ['A report measures noise levels.','A horn increases street noise.','New windows reduce indoor noise.'],['Measuring a problem does not by itself reduce its impact.','An increase makes the problem worse.','Reducing the amount of noise reaching residents lessens the harm, even if some noise remains.']],
  equivalence:['“With more data expected, the team called its estimate _____.” Which pair gives two similar, coherent readings?',1,
    ['exact / approximate','preliminary / provisional','permanent / irreversible'],['These words differ in precision and lead to different meanings.','Both suggest the estimate may change when new evidence arrives.','This pair suggests finality. The expected data provides a reason to withhold a final judgment.']],
  'writing-task':['“Every town should make buses free.” Which question directly examines the scope of this proposal?',2,
    ['Who invented the first bus?','Are trains comfortable?','Would the same policy work in towns with very different budgets?'],['The history of transport leaves the proposed policy unexamined.','Comfort on another mode of travel misses the central issue.','“Every” invites you to compare circumstances where the same rule might have different consequences.']],
  'writing-thesis':['Which thesis offers a position and a reason on whether schools should delay their start time?',0,
    ['Schools should start later when transport permits because extra sleep may support attention.','Many schools start early.','Start times have advantages and disadvantages.'],['This commits to a recommendation, gives a reason and specifies a condition.','This describes current practice without taking a position.','This acknowledges a debate but leaves your own conclusion unclear.']],
  'writing-examples':['A student argues that community gardens help neighbours cooperate. Which detail most directly supports this?',1,
    ['The garden covers 400 square metres.','Neighbours negotiated a watering rota during a shortage.','The garden grows six crops.'],['Size describes the garden. Look for people coordinating their actions.','Negotiating a shared schedule shows cooperation in action. Explain how the garden made that coordination necessary.','Crop variety tells us what grows there, but nothing about how people work together.']],
  'writing-sample':['A critic says remote courses isolate learners. Which reply takes that concern seriously?',2,
    ['Critics dislike technology.','Internet speeds have risen.','Isolation is possible, so courses should include small discussion groups.'],['This speculates about the critic’s motives. Address the concern itself.','Faster connections alone do not establish that learners interact.','The response accepts the risk and proposes a concrete way to reduce it.']],
  'writing-revise':['A pilot in one school found that average attendance rose after free breakfasts began. Which revision stays closest to the evidence?',0,
    ['At the pilot school, average attendance rose after breakfast service began.','Breakfast always improves attendance.','The pilot proved that hunger causes every absence.'],['It names the setting, the measured outcome and the timing without assuming a cause.','“Always” goes beyond a single school and a single period.','A change after a program begins cannot establish the cause of every absence.']]
};
function conceptPanel(p,record){
  const [prompt,key,options,why]=conceptChecks[p.id];
  const panel=element('section','','mini-check');
  const answers=element('div','','check-options'),feedback=element('div','','feedback');
  feedback.setAttribute('role','status');
  const buttons=options.map((option,i)=>button(option,()=>{
    if(buttons[i].disabled)return;
    const correct=i===key;
    buttons[i].disabled=true;
    buttons[i].classList.add(correct?'is-right':'rethink');
    feedback.replaceChildren(element('strong',correct?'That’s right.':'Take another look.'),element('p',why[i]));
    if(correct)buttons.forEach(b=>b.disabled=true);
    record.check=correct?'understood':'revisit';
    if(!correct)reviewLesson(record,false);
    else if(!record.due)record.due=afterDays(1);
    save();
  }));
  answers.append(...buttons);
  panel.append(element('p','Optional · Untimed · Outside your test score','label'),element('h2','Try a new example'),element('p',prompt),answers,feedback);
  return panel;
}
function afterDays(days,now=Date.now()){
  const date=new Date(now);
  date.setDate(date.getDate()+days);
  date.setHours(0,0,0,0);
  return date.getTime();
}
function reviewLesson(record,remembered,now=Date.now()){
  if(remembered && record.due>now && record.stage>0)return;
  const intervals=[1,3,7,14,30];
  const stage=remembered?Math.min(intervals.length,(record.stage||0)+1):0;
  record.stage=stage;
  record.due=remembered?afterDays(intervals[stage-1],now):now;
  record.lastReview=now;
}
function studyEntries(){
  return [
    ...primers.map(p=>({id:p.id,area:paths[p.track][0],kind:'Beginner',title:p.title,question:p.recall,answer:p.model,open:()=>openPrimer(p),record:learner.foundations?.[p.id]||{},done:learned(p)})),
    ...courseIndex.map(({track,content:c})=>({id:c.id,area:track.title,kind:'Course',title:c.title,question:c.check,answer:c.answer,open:()=>openCourseLesson(c.id),record:learner.courseNotes?.[c.id]||{},done:!!learner.courseRead?.includes(c.id)}))
  ];
}
function forReview(entries,now=Date.now()){
  return entries.filter(e=>e.record.due!=null?e.record.due<=now:e.done).sort((a,b)=>(a.record.due||0)-(b.record.due||0));
}
function notebookRecord(e){
  const field=e.kind==='Beginner'?'foundations':'courseNotes';
  learner[field] ||= {};
  return learner[field][e.id] ||= {};
}
function pinLesson(record){
  const pin=button('',()=>{record.pinned=!record.pinned;paint();save();});
  function paint(){pin.textContent=record.pinned?'★ Saved':'☆ Save lesson';pin.setAttribute('aria-pressed',String(!!record.pinned));}
  paint();return pin;
}
function courseJournal(id){
  const book=learner.courseNotes ||= {},record=book[id] ||= {};
  const journal=element('details','','lesson-check');
  journal.append(element('summary',record.note?'My notes':'Add a note'));
  const label=element('label','What would you like to remember?'),note=element('textarea');
  note.value=record.note||'';note.maxLength=1500;
  note.oninput=()=>{record.note=note.value;save();};
  label.append(note);journal.append(label);
  return journal;
}
function openNotebook(){learningView='notebook';go('Learn');}
function notebookSummary(){
  const all=studyEntries(),due=forReview(all);
  const box=element('section','','card notebook-summary'),info=element('div');
  const total=all.filter(e=>e.done).length;
  info.append(element('p','My notebook','label'),element('h2',total+' of '+all.length+' lessons completed'),element('p',all.filter(e=>e.record.note?.trim()).length+' notes · '+all.filter(e=>e.record.pinned).length+' saved · '+due.length+' due for recall','muted'));
  const actions=element('div','','actions');
  if(due.length)actions.append(button('Review '+Math.min(5,due.length)+' now',()=>recallSession(due.slice(0,5)),true));
  actions.append(button('Open notebook',openNotebook));
  box.append(info,actions);return box;
}
function recallSession(queue,index=0,remembered=0){
  go('Learn',()=>{
    const card=element('article','','recall-room'),entry=queue[index];
    card.append(button('← My notebook',openNotebook));
    if(!entry){
      card.append(element('h1','Review complete'),element('p','You recalled '+remembered+' of '+queue.length+' without help. The other cards stay available for another try.'),button('Back to Today',()=>go('Today'),true));
      main.append(card);return;
    }
    const answer=element('div','','lesson-example'),reveal=button('Reveal explanation',()=>{
      reveal.disabled=true;
      answer.hidden=false;
      answer.focus();
    },true);
    card.append(element('p',entry.area+' · '+(index+1)+' of '+queue.length,'label'),element('h1',entry.title),element('p',entry.question,'recall-question'),element('p','Think it through or say it aloud before revealing the explanation.','muted'),reveal);
    answer.hidden=true;answer.tabIndex=-1;
    answer.append(element('h2','Sample explanation'),element('p',entry.answer));
    if(entry.record.note?.trim())answer.append(element('h3','Your note'),element('p',entry.record.note,'answer'));
    const controls=element('div','','actions');
    let rated=false;
    function rate(ok){
      if(rated)return;
      rated=true;reviewLesson(notebookRecord(entry),ok);save();
      recallSession(queue,index+1,remembered+Number(ok));
    }
    const early=entry.record.due>Date.now()&&entry.record.stage>0;
    const days=[1,3,7,14,30][Math.min(4,entry.record.stage||0)];
    controls.append(button('Review again today',()=>rate(false)),button(early?'I knew it · Keep schedule':'I knew it · '+days+(days===1?' day':' days'),()=>rate(true),true));
    answer.append(controls,button('Read the lesson',entry.open));card.append(answer);main.append(card);
  });
}
function notebookView(){
  const all=studyEntries(),due=forReview(all),box=element('section','','card');
  box.append(element('h2','My notebook'),element('p','Keep a lesson with ☆ Save lesson. Your own explanations and course notes appear here automatically.','muted'));
  if(due.length)box.append(button('Review '+Math.min(5,due.length)+' of '+due.length+' due',()=>recallSession(due.slice(0,5)),true));
  else box.append(element('p','Nothing due today. Complete a lesson to schedule a review for tomorrow.'));
  const filters=element('div','','library-controls'),label=element('label','Search titles and notes','library-search'),input=element('input'),list=element('section');
  input.type='search';input.placeholder='Try fractions, tone or a phrase from your notes';label.append(input);
  let selected='All lessons';
  const groups={'All lessons':all,'Saved':all.filter(e=>e.record.pinned),'Notes':all.filter(e=>e.record.note?.trim()),'Completed':all.filter(e=>e.done),'Due':due};
  const buttons=Object.entries(groups).map(([name,group])=>button(name+' · '+group.length,()=>{selected=name;render();}));
  const count=element('p','','muted');count.setAttribute('role','status');
  function render(){
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(Object.keys(groups)[i]===selected)));
    list.replaceChildren();
    const matches=groups[selected].filter(e=>[e.title,e.area,e.kind,e.record.note].join(' ').toLowerCase().includes(input.value.trim().toLowerCase()));
    count.textContent=matches.length?matches.length+' '+(matches.length===1?'lesson':'lessons'):'No matching lessons. Try another filter or search term.';
    for(const entry of matches){
      const row=element('section','','notebook-entry'),body=element('div');
      const when=due.includes(entry)?' · Due now':entry.record.due?' · Review '+new Date(entry.record.due).toLocaleDateString('en',{month:'short',day:'numeric'}):'';
      body.append(element('small',entry.kind+' · '+entry.area+when),element('h3',(entry.record.pinned?'★ ':'')+entry.title));
      if(entry.record.note?.trim())body.append(element('p',entry.record.note,'answer'));
      const actions=element('div','','actions');
      const read=button('Read',entry.open),recall=button('Recall',()=>recallSession([entry]));
      read.setAttribute('aria-label','Read '+entry.title);recall.setAttribute('aria-label','Recall '+entry.title);
      actions.append(read,recall);row.append(body,actions);list.append(row);
    }
  }
  filters.append(...buttons);input.oninput=render;box.append(label,filters,count);main.append(box,list);render();
}
