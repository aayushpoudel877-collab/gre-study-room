'use strict';
// The learner's own files. They stay in this browser (IndexedDB) and are never sent to the server.
const libraryTypes={pdf:'application/pdf',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif',txt:'text/plain',md:'text/plain'};
const libraryType=name=>{const ext=name.toLowerCase().split('.').pop();return Object.hasOwn(libraryTypes,ext)?libraryTypes[ext]:null;};
const libraryBook=id=>(learner.library||[]).find(b=>b.id===id);
const missDays=[1,3,7,21];
const missDue=(m,now=Date.now())=>m.step<missDays.length&&m.due<=now;
function gradeMiss(m,right,now=Date.now()){
  m.step=right?m.step+1:0;
  m.due=now+(missDays[m.step]||0)*86400000;
}
const libraryDue=()=>(learner.library||[]).flatMap(b=>b.misses.filter(m=>missDue(m)).map(m=>[b,m]));
function libraryFiles(mode,run){
  return new Promise((resolve,reject)=>{
    const open=indexedDB.open('gre-library',1);
    open.onupgradeneeded=()=>open.result.createObjectStore('files');
    open.onerror=()=>reject(open.error);
    open.onsuccess=()=>{
      const db=open.result,tx=db.transaction('files',mode),request=run(tx.objectStore('files'));
      tx.oncomplete=()=>{db.close();resolve(request.result);};
      tx.onerror=tx.onabort=()=>{db.close();reject(tx.error);};
    };
  });
}
async function storeFile(id,file){
  // Asking the browser to keep the files lowers the chance that it clears them when space runs low.
  navigator.storage?.persist?.().catch(()=>{});
  await libraryFiles('readwrite',s=>{s.delete(id+':study');return s.put(new Blob([file],{type:libraryType(file.name)}),id);});
}
function field(text,input,required){const label=element('label',text);input.required=!!required;label.append(input);return label;}
function textInput(max,area){const input=element(area?'textarea':'input');input.maxLength=max;if(area)input.rows=area;return input;}
function filePicker(){const input=element('input');input.type='file';input.accept=Object.keys(libraryTypes).map(x=>'.'+x).join(',');return input;}
function fileProblem(file){return !file?'Choose a file first.':!libraryType(file.name)?'Choose a PDF, image or text file.':'';}
const storeFailed='This browser could not store the file. It may be out of space or in a private window.';
function libraryView(){
  main.append(element('h2','My library'),element('p','Study from books and notes you own. Files stay in this browser and are never uploaded. Keep your originals, because clearing browser data removes these copies.'));
  if(libraryDue().length)main.append(libraryReview());
  const list=element('ul','','book-list');
  for(const b of learner.library||[]){
    const row=element('li'),text=element('div'),open=button('Open',()=>openLibraryBook(b.id));
    open.setAttribute('aria-label','Open '+b.title);
    text.append(element('b',b.title),element('span','Credit: '+b.credit),element('small',b.misses.length+(b.misses.length===1?' missed question logged':' missed questions logged')+(bookCardsDue(b)?', '+bookCardsDue(b)+' cards due':'')));
    row.append(text,open);list.append(row);
  }
  if(list.childElementCount)main.append(list);
  const form=element('form','','card library-form'),file=filePicker(),title=textInput(120),credit=textInput(200),problem=element('p'),add=element('button','Add to my library','primary');
  problem.setAttribute('role','alert');
  form.append(element('h2','Add a file'),field('PDF, image or text file',file,true),field('Title',title,true),field('Author and publisher, for the credit',credit,true),add,problem);
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    problem.textContent=fileProblem(file.files[0]);
    if(problem.textContent)return;
    if(!title.value.trim()||!credit.value.trim()){problem.textContent='Enter a title and a credit.';return;}
    add.disabled=true;
    const id=crypto.randomUUID();
    try{await storeFile(id,file.files[0]);}catch{problem.textContent=storeFailed;add.disabled=false;return;}
    (learner.library ||= []).push({id,title:title.value.trim(),credit:credit.value.trim(),notes:'',misses:[]});
    save();openLibraryBook(id);
  });
  main.append(form);
}
function missItem(b,m,redraw){
  const item=element('li'),more=element('details'),actions=element('div','','actions');
  item.append(element('p',m.where,'exercise-prompt'));
  more.append(element('summary','Show the answer and my note'),element('p','Answer: '+m.answer),element('p',m.why||'No note.'));
  item.append(more);
  if(missDue(m)){
    const grade=right=>{gradeMiss(m,right);save();redraw();};
    actions.append(button('Got it right',()=>grade(true)),button('Missed it again',()=>grade(false)));
    item.append(actions);
  }else item.append(element('small',m.step>=missDays.length?'Learned':'Next review '+new Date(m.due).toLocaleDateString('en-US',{month:'long',day:'numeric'})));
  return item;
}
function libraryReview(){
  const card=element('section','','card');
  const draw=()=>{
    const due=libraryDue(),list=element('ul','','exercise-list');
    for(const [b,m] of due){const item=missItem(b,m,draw);item.prepend(element('small',b.title));list.append(item);}
    card.replaceChildren(element('h2',due.length?'Questions to redo: '+due.length:'All reviewed for now'),...(due.length?[element('p','Solve each one again on paper before you show the answer.'),list]:[]));
  };
  draw();return card;
}
let libraryUrl;
async function showLibraryFile(b,box){
  let blob;
  try{blob=await libraryFiles('readonly',s=>s.get(b.id));}catch{}
  if(!box.isConnected)return;
  if(!blob){
    const file=filePicker(),problem=element('p');problem.setAttribute('role','alert');
    file.addEventListener('change',async()=>{
      problem.textContent=fileProblem(file.files[0]);if(problem.textContent)return;
      try{await storeFile(b.id,file.files[0]);}catch{problem.textContent=storeFailed;return;}
      openLibraryBook(b.id);
    });
    box.replaceChildren(element('p','This browser no longer has the file. Your notes are safe. Choose the file again to keep reading.'),field('File',file),problem);
    return;
  }
  if(libraryUrl)URL.revokeObjectURL(libraryUrl);
  libraryUrl=URL.createObjectURL(blob);
  let view;
  if(blob.type==='text/plain')view=element('pre',await blob.text());
  else if(blob.type==='application/pdf'){view=element('iframe');view.src=libraryUrl+'#navpanes=0';view.title=b.title;}
  else{view=element('img');view.src=libraryUrl;view.alt=b.title;}
  const frame=element('div','','library-frame'),mark=element('div','','library-mark'),link=element('a','Open the file in a new tab');
  mark.setAttribute('aria-hidden','true');
  for(let i=0;i<3;i++)mark.append(element('span',b.credit));
  link.href=libraryUrl;link.target='_blank';link.rel='noopener';
  frame.append(view,mark);box.replaceChildren(frame,element('p','Credit: '+b.title+', '+b.credit+'. Personal study copy.','muted'),link);
}
function openLibraryBook(id){
  const b=libraryBook(id);
  if(!b)return learnTab('library');
  go('Learn',()=>{
    const page=element('article','','library-page'),box=element('div'),notes=textInput(20000,8),missed=element('section'),plan=element('form','','library-form');
    page.append(button('My library',()=>learnTab('library')),element('h1',b.title),box,studyArea(b));
    notes.value=b.notes;notes.addEventListener('change',()=>{b.notes=notes.value;save();});
    page.append(element('h2','Notes'),field('Your notes on this book',notes));
    const draw=()=>{
      const form=element('form','','library-form'),where=textInput(200),answer=textInput(200),why=textInput(1000,3),list=element('ul','','exercise-list');
      form.append(field('Where it is, such as page 41, question 7',where,true),field('Correct answer',answer,true),field('Why you missed it',why),element('button','Save missed question'));
      form.addEventListener('submit',event=>{
        event.preventDefault();
        if(!where.value.trim()||!answer.value.trim())return;
        const m={where:where.value.trim(),answer:answer.value.trim(),why:why.value.trim(),step:0};gradeMiss(m,false);
        b.misses.push(m);save();draw();
      });
      for(const m of b.misses)list.append(missItem(b,m,draw));
      missed.replaceChildren(element('h2','Missed questions'),element('p','Log a question you got wrong. It comes back after 1, 3, 7 and 21 days.'),form,list);
    };
    draw();
    const week=element('select'),task=textInput(120),told=element('p');told.setAttribute('role','status');
    for(let n=0;n<16;n++){const option=element('option','Week '+(n+1));option.value=n;week.append(option);}
    week.value=Math.max(0,currentWeek());
    plan.append(field('Week',week),field('Task, such as “Do chapter 8”',task,true),element('button','Add to my plan'),told);
    plan.addEventListener('submit',event=>{
      event.preventDefault();
      if(!task.value.trim())return;
      (learner.ownTasks ||= []).push({week:Number(week.value),book:b.id,title:b.title+': '+task.value.trim(),done:false});
      save();told.textContent='Added to week '+(Number(week.value)+1)+'.';task.value='';
    });
    page.append(missed,element('h2','Add to the 16-week plan'),plan,button('Remove this book',async()=>{
      if(!confirm('Remove “'+b.title+'” with its notes, missed questions and plan tasks? Your original file is not affected.'))return;
      try{await libraryFiles('readwrite',s=>{s.delete(b.id+':study');return s.delete(b.id);});}catch{return alert('The file could not be removed. Try again.');}
      learner.library=learner.library.filter(x=>x!==b);learner.ownTasks=(learner.ownTasks||[]).filter(t=>t.book!==b.id);
      save();learnTab('library');
    }));
    main.append(page);showLibraryFile(b,box);
  });
}
