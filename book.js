'use strict';
// Course book pages and the 16-week plan that ties the whole study room together.
const chapterById=id=>bookChapters.find(c=>c.id===id);
const chapterRight=c=>c.exercises.filter((_,i)=>learner.book?.[c.id]?.[i]).length;
const chapterPass=c=>Math.ceil(c.exercises.length*.8);
const chapterDone=c=>chapterRight(c)>=chapterPass(c);
const bookOrder=['b-integers','b-percent','b-completion','b-ratio','b-algebra','b-reading','b-writing','b-powers','b-inequalities','b-coordinate','b-argument','b-triangles','b-circles','b-statistics','b-counting','b-comparison'];
const powerprep='https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html';
const mathReview='https://www.ets.org/pdfs/gre/gre-math-review.pdf';
const trapTask=['Take the 12-question trap check',()=>trapCheck()],testTask=n=>['Take Mock '+n+' under timed conditions, then review every miss',()=>go('Tests')];
const essayTask=['Write one timed Issue essay and compare it with the sample essays',()=>go('Writing')];
const planExtras=[
 [['Take POWERPREP Test 1 for a starting score and enter it in Progress',powerprep]],
 [trapTask,['Read the Arithmetic chapter of the official ETS Math Review',mathReview]],
 [['Learn Verbal question formats from the official workbook',()=>go('ETS')]],
 [testTask(1)],
 [['Read the Algebra chapter of the official ETS Math Review',mathReview],trapTask],
 [['Complete the Verbal sections of ETS Practice Test 3',()=>go('ETS')]],
 [essayTask,testTask(2)],
 [['Beat every trap that is due',()=>go('Traps')]],
 [essayTask],
 [testTask(3)],
 [['Reread one passage you missed and write its outline',()=>go('Reading')]],
 [['Read the Geometry chapter of the official ETS Math Review',mathReview],testTask(4)],
 [['Complete the Quant sections of ETS Practice Test 3',()=>go('ETS')],essayTask],
 [['Read the Data Analysis chapter of the official ETS Math Review',mathReview],testTask(5)],
 [testTask(6),trapTask],
 [testTask(7),['Take POWERPREP Test 2 and compare it with your starting score',powerprep]]
];
// Built on first use because the topic names load after this file.
let planWeeks;
const studyPlan=()=>planWeeks ||= bookOrder.map((id,week)=>{
  const c=chapterById(id);
  return {chapter:c,tasks:[
    ['Study “'+c.title+'” and get '+chapterPass(c)+' of '+c.exercises.length+' exercises right',()=>openChapter(id),()=>chapterDone(c)],
    c.topic?['Answer 10 practice questions on '+topics[c.topic].name.toLowerCase(),()=>showQuestion(c.topic)]:essayTask,
    ['Learn 80 new words and clear the words that are due',()=>{learningView='vocabulary';go('Learn');}],
    week%2||week>11?['Finish one set in the reading room',()=>go('Reading')]:['Read “'+longReadings[week/2].title+'” and answer its questions',()=>readSet(longReadings[week/2])],
    ...planExtras[week],
    ['Retry the questions on your review list',()=>go('Today')]
  ]};
});
const weekTasks=n=>[...studyPlan()[n].tasks,...(learner.ownTasks||[]).filter(t=>t.week===n).map(t=>[t.title,()=>openLibraryBook(t.book),null,t])];
const taskDone=(week,i)=>{const [,,auto,own]=weekTasks(week)[i];return own?own.done:auto?auto():!!learner.plan?.[week+'-'+i];};
const weekDone=week=>weekTasks(week).every((_,i)=>taskDone(week,i));
const currentWeek=()=>studyPlan().findIndex((_,week)=>!weekDone(week));
function learnTab(id){learningView=id;go('Learn');}
function taskLink([title,action]){
  if(typeof action==='function'){const b=button('Open',action);b.setAttribute('aria-label','Open: '+title);return b;}
  const a=element('a','Open at ETS');a.href=action;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label','Open at ETS: '+title);return a;
}
function planView(){
  const now=currentWeek();
  main.append(element('h2','16-week plan'),element('p','One chapter a week, with practice, words, reading and official tests around it. Finish a week’s tasks before moving on. If your exam is sooner, do two weeks at a time.'));
  studyPlan().forEach((week,n)=>{
    const box=element('details','','plan-week'),done=()=>weekTasks(n).filter((_,i)=>taskDone(n,i)).length;
    box.open=n===now;
    const count=element('small',done()+' of '+weekTasks(n).length+' done');
    const summary=element('summary');summary.append(element('b','Week '+(n+1)+': '+week.chapter.title),count);
    const list=element('ul');
    weekTasks(n).forEach((task,i)=>{
      const row=element('li'),label=element('label'),tick=element('input');
      tick.type='checkbox';tick.checked=taskDone(n,i);tick.disabled=!!task[2];
      tick.addEventListener('change',()=>{if(task[3])task[3].done=tick.checked;else (learner.plan ||= {})[n+'-'+i]=tick.checked;save();count.textContent=done()+' of '+weekTasks(n).length+' done';});
      label.append(tick,element('span',task[0]+(task[2]?' (ticks itself)':'')));
      row.append(label,taskLink(task));list.append(row);
    });
    box.append(summary,list);main.append(box);
  });
}
function planCard(){
  const n=currentWeek(),card=element('section','','card'),actions=element('div','','actions');
  if(n<0){card.append(element('h2','You finished the 16-week plan'),button('See the plan',()=>learnTab('plan')));return card;}
  const week=studyPlan()[n],i=weekTasks(n).findIndex((_,i)=>!taskDone(n,i)),[title,action]=weekTasks(n)[i];
  if(typeof action==='function')actions.append(button('Open this task',action,true));else actions.append(taskLink(weekTasks(n)[i]));
  actions.append(button('See the 16-week plan',()=>learnTab('plan')));
  card.append(element('p','Week '+(n+1)+' of 16','label'),element('h2',week.chapter.title),element('p','Next: '+title+'.'),actions);
  return card;
}
function bookView(){
  main.append(element('h2','Course book'),element('p','Sixteen chapters, each with full explanations, worked examples and graded exercises. Work through them in this order or open the one you need.'));
  const list=element('ol','','book-list');
  for(const id of bookOrder){
    const c=chapterById(id),row=element('li'),text=element('div'),right=chapterRight(c);
    text.append(element('b',c.title),element('span',c.goal),element('small',right?right+' of '+c.exercises.length+' exercises right'+(chapterDone(c)?'. Chapter passed':''):c.exercises.length+' exercises'));
    const open=button(right&&!chapterDone(c)?'Continue':right?'Review':'Open',()=>openChapter(id));open.setAttribute('aria-label','Open '+c.title);
    row.append(text,open);list.append(row);
  }
  main.append(list);
}
function exerciseItem(c,i,onScore){
  const [prompt,answer,solution,options]=c.exercises[i],item=element('li'),form=element('form'),result=element('div','','exercise-result');
  const saved=learner.book?.[c.id]?.[i];
  result.setAttribute('aria-live','polite');
  form.append(element('p',prompt,'exercise-prompt'));
  let read;
  if(options){
    const set=element('fieldset');
    set.setAttribute('aria-label','Choices for exercise '+(i+1));
    options.forEach((text,n)=>{const label=element('label','','choice'),input=element('input');input.type='radio';input.name=c.id+i;input.value=n;label.append(input,element('span',text));set.append(label);});
    form.append(set);read=()=>{const hit=set.querySelector('input:checked');return hit?Number(hit.value):null;};
  }else{
    const label=element('label','Your answer '),input=element('input');
    input.type='text';input.maxLength=40;input.autocomplete='off';label.append(input);form.append(label);
    read=()=>{const text=input.value.replace(/[,$%\s]/g,'');return asFraction(text)?text:null;};
  }
  const actions=element('div','','actions'),explain=()=>result.append(element('p',(options?'Answer: '+options[answer]:'Answer: '+Number(answer).toString().replace('NaN',answer).replace('-','−'))+'. '+solution));
  actions.append(element('button','Check'),button('Show solution',()=>{result.replaceChildren();explain();}));
  form.append(actions,result);item.append(form);
  const mark=()=>item.classList.toggle('right',!!learner.book?.[c.id]?.[i]);
  if(saved)result.append(element('p','You got this one right.','muted'));
  mark();
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const value=read();
    if(value===null){result.textContent=options?'Choose an answer first.':'Enter a whole number, decimal or fraction, such as 5/36.';return;}
    const right=options?value===answer:gradeQuestion({type:'numeric',answer},value);
    if(right){((learner.book ||= {})[c.id] ||= {})[i]=true;save();result.replaceChildren(element('b','Correct.'));explain();}
    else result.replaceChildren(element('b','Not yet. Try again, or show the solution.'));
    mark();onScore();
  });
  return item;
}
function openChapter(id){
  const c=chapterById(id),index=bookOrder.indexOf(id);
  go('Learn',()=>{
    const page=element('article','','book-page');
    page.append(button('Course book',()=>learnTab('book')),element('p','Chapter '+(index+1)+' of 16','label'),element('h1',c.title),element('p',c.goal,'book-goal'));
    const nepali=element('p',c.nepali,'course-note');nepali.lang='ne';page.append(nepali);
    for(const [title,paragraphs] of c.sections)page.append(element('h2',title),...paragraphs.map(text=>element('p',text)));
    page.append(element('h2','Worked examples'),element('p','Try each one on paper before you open the solution.'));
    for(const [problem,steps,answer] of c.examples){
      const box=element('section','','lesson-example'),more=element('details'),list=element('ol');
      for(const step of steps)list.append(element('li',step));
      more.append(element('summary','Show solution'),list,element('p','Answer: '+answer));
      box.append(element('p',problem),more);page.append(box);
    }
    const score=element('p','','status-line'),items=element('ol','','exercise-list');
    const update=()=>{score.textContent=chapterRight(c)+' of '+c.exercises.length+' right. '+(chapterDone(c)?'You passed this chapter.':'Get '+chapterPass(c)+' right to pass the chapter.');};
    c.exercises.forEach((_,i)=>items.append(exerciseItem(c,i,update)));
    update();score.setAttribute('aria-live','polite');
    page.append(element('h2','Exercises'),score,items);
    const actions=element('div','','actions'),next=bookOrder[index+1];
    if(next)actions.append(button('Next chapter: '+chapterById(next).title,()=>openChapter(next),true));
    actions.append(c.topic?button('Practice '+topics[c.topic].name.toLowerCase(),()=>showQuestion(c.topic)):button('Write an essay',()=>go('Writing')),button('16-week plan',()=>learnTab('plan')));
    page.append(actions);main.append(page);
  });
}
