'use strict';
function referenceLink(title,url){
  const a=element('a',title);
  a.href=url;
  a.target='_blank';
  a.rel='noopener noreferrer';
  return a;
}
function workBook(){
  const {pdf,sections,correct,items,scale}=greEvidence;
  const record=learner.ets3 ||= {answers:{},submitted:{},marked:{}};
  const intro=element('article');
  intro.append(element('p','Official materials · Separate score record','label'),element('h1','ETS Practice Test 3'),
    element('p','Open the original ETS paper alongside this answer sheet. The paper has 35 questions per measure. For the current computer format, use POWERPREP.'),
    referenceLink('Free ETS POWERPREP tests ↗','https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html'));
  main.append(intro);
  const missed=[];
  for(const [i,s] of sections.entries()){
    const box=element('article');
    const answeredCount=s.items.filter(q=>record.answers[q.id]).length;
    const done=record.submitted[s.section];
    const right=s.items.filter(q=>correct(q,record.answers[q.id])).length;
    const start=s.items.findIndex(q=>!record.answers[q.id]);
    box.append(element('h2',s.measure+' · Section '+s.section),element('p',(done?right+' correct':answeredCount+' answered')+' of '+s.items.length),
      button(done?'Review section':answeredCount?'Continue section':'Open answer sheet',()=>workQuestion(i,done?0:Math.max(0,start)),!done));
    if(done){
      missed.push(...s.items.filter(q=>!correct(q,record.answers[q.id])));
      if(i%2 && record.submitted[s.section-1]){
        const total=right+sections[i-1].items.filter(q=>correct(q,record.answers[q.id])).length;
        box.append(element('h3',s.measure+' · '+total+'/35 → '+scale[total][i<2?0:1]),
          element('p','Practice Test 3 conversion only. This is not a prediction of your next score.'),
          referenceLink('Check the ETS conversion table ↗',pdf('evaluating-performance',10)));
      }
    }
    main.append(box);
  }
  if(missed.length){
    const review=element('article');
    review.append(element('h2','Review first'),element('p','Start with misses that more test takers answered correctly. P+ is the percentage who got this item right in the ETS reference group. It is not a percentile rank.'));
    for(const q of missed.sort((a,b)=>b.pct-a.pct).slice(0,5)){
      review.append(button('§'+q.id+' · '+q.skill+' · '+q.pct+'% correct',()=>workQuestion(q.section-2,q.number-1)));
    }
    main.append(review);
  }
  const writing=element('article');
  writing.append(element('h2','Compare real scored essays'),element('p','Read the response first, then compare your judgment with the ETS reader’s comments. Track how each example supports the position.'));
  for(const [level,start,comment] of [[6,14,18],[5,20,23],[4,24,26],[3,28,30]]){
    const line=element('p');
    line.append(referenceLink('Score '+level+' sample',pdf('writing-responses',start)),' · ',referenceLink('Reader comments ↗',pdf('writing-responses',comment)));
    writing.append(line);
  }
  main.append(writing);
}
function workQuestion(i,index){
  go('ETS',()=>{
    const {sections,correct,valid}=greEvidence;
    const s=sections[i],q=s.items[index],r=learner.ets3,done=r.submitted[s.section];
    const box=element('article'),buttons=element('div','','actions'),grid=element('div','','sheet-grid');
    const show=k=>workQuestion(i,k);
    box.append(button('All sections',()=>go('ETS')),element('p','ETS Practice Test 3 · '+s.measure+' · Section '+s.section,'label'),
      element('h1','Question '+q.number+' of '+s.items.length),
      referenceLink('Read the original ETS question ↗',q.url),
      element('p','Find question '+q.number+' on PDF page '+q.page+'. The link starts at the passage or chart where needed. Keep the PDF open in a second window.'));
    const tally=element('p','','muted');
    const drawGrid=()=>{
      grid.replaceChildren();
      tally.textContent=s.items.filter(x=>r.answers[x.id]).length+' answered · '+s.items.filter(x=>r.marked[x.id]).length+' marked';
      s.items.forEach((x,k)=>{
        const mark=r.marked[x.id]?' ★':'';
        const state=done?(correct(x,r.answers[x.id])?' ✓':' ×'):r.answers[x.id]?' •':'';
        const b=button(String(k+1)+state+mark,()=>show(k),index===k);
        b.setAttribute('aria-label','Question '+(k+1)+(state===' •'? ', answered':state)+(mark?', marked':''));
        grid.append(b);
      });
    };
    const field=element('fieldset'),warning=element('p');
    const format=a=>!a?'Blank':q.type==='Numeric'?a:[...a].join(', ');
    if(!done){
      const update=a=>{r.answers[q.id]=a;save();drawGrid();warning.textContent='';};
      if(q.type==='Numeric'){
        const label=element('label',q.id==='4.8'?'Enter a fraction, e.g. 3/4':'Enter the number without units');
        const input=element('input');
        input.value=r.answers[q.id]||'';
        input.maxLength=22;
        input.oninput=()=>update(input.value.trim());
        label.append(input);
        field.append(label);
      }else if(q.type==='Completion'&&q.key.length>1){
        field.append(element('legend','Select the row in each column, counting from the top.'));
        const digits=[...(r.answers[q.id]||'0'.repeat(q.key.length))];
        digits.forEach((d,k)=>{
          const label=element('label','Blank '+(k+1)+' '),select=element('select');
          ['Choose','Top','Middle','Bottom'].forEach((name,j)=>{const opt=element('option',name);opt.value=j;select.append(opt);});
          select.value=d;
          select.onchange=()=>{digits[k]=select.value;update(digits.some(n=>n!=='0')?digits.join(''):'');};
          label.append(select);
          field.append(label);
        });
      }else{
        const qc=['Quantity A is larger','Quantity B is larger','Equal','Insufficient information'];
        field.append(element('legend',(q.type==='Equivalence'?'Choose two':q.multi?'Select all that apply':'Choose one')+' · Count options from the top'));
        for(let j=1;j<=(q.multi||(q.type==='Comparison'?4:5));j++){
          const label=element('label','','choice'),input=element('input');
          input.type=q.multi?'checkbox':'radio';input.name='ets';input.value=String(j);
          input.checked=Boolean(r.answers[q.id]?.includes(String(j)));
          input.onchange=()=>update(Array.from(field.querySelectorAll('input:checked'),node=>node.value).join(''));
          label.append(input,' '+j+' · '+(q.type==='Comparison'?qc[j-1]:'Choice '+String.fromCharCode(64+j)));
          field.append(label);
        }
      }
      box.append(field,warning);
      const flag=button(r.marked[q.id]?'Unmark':'Mark for review',()=>{r.marked[q.id]=!r.marked[q.id];flag.textContent=r.marked[q.id]?'Unmark':'Mark for review';save();drawGrid();});
      buttons.append(flag,button('Clear',()=>{update('');show(index);}));
    }else{
      box.append(element('h2',correct(q,r.answers[q.id])?'Correct':'Review · '+q.skill),
        element('p','Your entry · '+format(r.answers[q.id])+'   /   Key · '+format(q.key)),
        element('p',q.type==='Completion'&&q.key.length>1?'Numbers are row positions for successive blanks.':'Numbers indicate option positions or the numeric response.'),
        element('p',q.guidance),element('p',q.pct+'% of the ETS reference group answered correctly.'),
        referenceLink('Verify answer ↗',q.keyUrl),' · ',referenceLink('Verify difficulty ↗',q.statsUrl));
      tutorPanel(box,{mode:'coach',evidenceId:q.id,topic:q.skill,prompt:'My answer positions or numeric entry: '+format(r.answers[q.id])+'. Explain the method using the verified reference. Ask me for details if necessary.'});
    }
    if(index)buttons.append(button('Back',()=>show(index-1)));
    if(index+1<s.items.length)buttons.append(button('Next',()=>show(index+1),true));
    box.append(buttons,tally,grid);
    drawGrid();
    if(!done)box.append(button('Submit section',()=>{
      const bad=s.items.find(x=>r.answers[x.id]&&!valid(x,r.answers[x.id]));
      if(bad){warning.textContent='Check the entry format or number of selections on question '+bad.number+'.';return;}
      const blanks=s.items.filter(x=>!r.answers[x.id]).length;
      if(!window.confirm('Lock this section? '+blanks+' blank answers will count as incorrect.'))return;
      r.submitted[s.section]=Date.now();save();go('ETS');
    }));
    main.append(box);
  });
}
