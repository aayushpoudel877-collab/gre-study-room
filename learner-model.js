'use strict';
// Per-skill Bayesian Knowledge Tracing plus a small logistic regression, trained online
// on this learner's own attempts, that predicts whether the next question will be answered correctly.

const bktParams={init:0.25,learn:0.12,guess:0.2,slip:0.1};

// Returns P(skill known) after each attempt in order. Hinted or guessed answers count as practice, not evidence.
function bktTrace(attempts,params=bktParams){
  let known=params.init;
  return attempts.map(entry=>{
    if (!entry.hinted && entry.confidence!=='guess'){
      const right=known*(1-params.slip);
      const wrong=(1-known)*params.guess;
      known=entry.correct
        ? right/(right+wrong)
        : known*params.slip/(known*params.slip+(1-known)*(1-params.guess));
    }
    known=known+(1-known)*params.learn;
    return known;
  });
}

function bktMastery(attempts,topic){
  const trace=bktTrace(attempts.filter(entry=>entry.topic===topic));
  return trace.length?trace.at(-1):bktParams.init;
}

const logit=p=>Math.log(Math.min(0.999,Math.max(0.001,p))/(1-Math.min(0.999,Math.max(0.001,p))));
const sigmoid=z=>1/(1+Math.exp(-z));
// Features: bias, logit(mastery before the item), difficulty level, item seen before, Quant item.
function correctnessFeatures(mastery,level,seenBefore,quant){
  return [1,logit(mastery),(level||1)-2,seenBefore?1:0,quant?1:0];
}
const priorWeights=[0,1,-0.7,0.5,0];

// Prequential SGD: each attempt is predicted from the state before it, then used to update the weights.
function trainCorrectnessModel(attempts,isQuant,{rate=0.05,decay=0.01}={}){
  const weights=priorWeights.slice();
  const history=new Map();
  let loss=0;
  let scored=0;
  for (const entry of attempts){
    const previous=history.get(entry.topic)||[];
    const mastery=previous.length?bktTrace(previous).at(-1):bktParams.init;
    history.set(entry.topic,[...previous,entry]);
    if (entry.hinted || entry.confidence==='guess') continue;
    const x=correctnessFeatures(mastery,entry.level,entry.seenBefore,isQuant(entry.topic));
    const p=sigmoid(x.reduce((sum,value,i)=>sum+value*weights[i],0));
    const y=entry.correct?1:0;
    loss-=y?Math.log(p):Math.log(1-p);
    scored++;
    for (let i=0;i<weights.length;i++) weights[i]-=rate*((p-y)*x[i]+decay*(weights[i]-priorWeights[i]));
  }
  return {weights,logLoss:scored?loss/scored:null,trainedOn:scored};
}

function predictCorrect(model,mastery,level,seenBefore,quant){
  return sigmoid(correctnessFeatures(mastery,level,seenBefore,quant).reduce((sum,value,i)=>sum+value*model.weights[i],0));
}

// How this learner learns, from practice history. The tutor receives it and adjusts how it teaches.
function learningProfile(attempts){
  const counted=attempts.filter(entry=>Number.isFinite(entry.seconds));
  if (counted.length<8) return {ready:false,summary:'Not enough practice yet to describe how you learn. Answer at least 8 questions.',tips:[]};
  const rate=list=>list.length?list.filter(entry=>entry.correct).length/list.length:null;
  const hinted=counted.filter(entry=>entry.hinted);
  // After a hinted attempt, is the next attempt on the same skill right? That shows whether hints teach this learner.
  const afterHint=hinted.map(entry=>counted.find(later=>later.when>entry.when && later.topic===entry.topic)).filter(Boolean);
  const wrong=counted.filter(entry=>!entry.correct);
  const fastWrong=wrong.filter(entry=>entry.seconds<25).length/Math.max(1,wrong.length);
  const sure=counted.filter(entry=>entry.confidence==='sure');
  const sureWrong=sure.length?sure.filter(entry=>!entry.correct).length/sure.length:0;
  const traits=[],tips=[];
  if (hinted.length/counted.length>0.35){
    traits.push('uses hints often');
    tips.push(rate(afterHint)!==null && rate(afterHint)>=0.6
      ?'Hints work for you: the next question on the same skill is usually right. Keep using one hint, then try a fresh question without one.'
      :'Hints are not sticking yet. Before opening a hint, write one line on what the question asks.');
  }
  if (fastWrong>0.5){ traits.push('rushes'); tips.push('Most of your misses come in under 25 seconds. Slow down on the first read and predict the answer before looking at the choices.'); }
  else if (wrong.length && wrong.every(entry=>entry.seconds>120)){ traits.push('gets stuck'); tips.push('Your misses take over two minutes. Set a 2-minute limit, guess, mark it and move on, as you would on the test.'); }
  if (sure.length>=5 && sureWrong>0.3){ traits.push('overconfident'); tips.push('About a third of the answers you mark as sure are wrong. Check the trap answers before you commit.'); }
  const verbal=counted.filter(entry=>topics[entry.topic]?.area==='Verbal'),quant=counted.filter(entry=>topics[entry.topic]?.area==='Quant');
  const [v,q]=[rate(verbal),rate(quant)];
  if (v!==null && q!==null && Math.abs(v-q)>0.15){
    const weak=v<q?'Verbal':'Quant';
    traits.push('weaker in '+weak);
    tips.push('Your '+weak+' accuracy is lower. Give it about two thirds of your practice until the gap closes.');
  }
  return {ready:true,traits,tips,summary:traits.length?'You '+traits.join(', ')+'.':'No strong habits stand out; your mistakes look like gaps in content.'};
}

// Post-mock debrief: what went wrong in this test and what to do before the next one.
function mockDebrief(session){
  const findings=[],plan=[];
  const scored=session.sections.filter(section=>!section.unscored && section.id!=='essay' && section.items);
  const missedTopics=new Map();
  for (const section of scored){
    const items=section.items;
    const blank=items.filter(q=>!answered(q,section.answers[q.id]));
    const wrong=items.filter(q=>answered(q,section.answers[q.id]) && !gradeQuestion(q,section.answers[q.id]));
    const pace=section.pace||{};
    const quick=wrong.filter(q=>(pace[q.id]||0)<20000);
    const markedWrong=wrong.filter(q=>section.marked?.[q.id]);
    const used=(section.finished-section.started)/60000;
    const name=section.title.replace(/ · /,' ');
    if (blank.length>=3) findings.push(name+': '+blank.length+' questions left blank. On the real test a blank is always wrong, so guess before time ends.');
    if (blank.length && used>=section.minutes-0.5) findings.push(name+': you ran out of time. Average about '+Math.round(section.minutes*60/items.length)+' seconds per question and mark slow ones to come back to.');
    if (quick.length>=2) findings.push(name+': '+quick.length+' wrong answers took under 20 seconds, which points to careless reading rather than missing knowledge.');
    if (markedWrong.length) findings.push(name+': '+markedWrong.length+' marked questions were still wrong. Use the Review screen to return to marked questions before submitting.');
    for (const q of wrong.concat(blank)) missedTopics.set(q.topic,(missedTopics.get(q.topic)||0)+1);
  }
  const second=id=>session.sections.find(section=>section.id===id);
  for (const [id,label] of [['v2','Verbal'],['q2','Quant']]) if (second(id)?.route==='low') findings.push(label+' section 1 did not reach the harder second section. More accuracy in section 1 raises the ceiling of your score.');
  const essay=session.sections.find(section=>section.id==='essay')?.essay||'';
  const words=essay.trim()?essay.trim().split(/\s+/).length:0;
  if (words<300) findings.push('Essay: '+(words?words+' words':'no draft')+'. Strong Issue essays usually reach 400 or more words with two or three developed examples.');
  const top=[...missedTopics].sort((a,b)=>b[1]-a[1]).slice(0,3);
  for (const [topic,count] of top) plan.push('Study the '+(topics[topic]?.name||topic)+' lesson ('+count+' missed), then do one practice set on it.');
  if (findings.some(text=>text.includes('ran out of time'))) plan.push('Do two timed drills this week and practise moving on after 2 minutes.');
  if (findings.some(text=>text.includes('careless'))) plan.push('In practice, predict the answer before reading the choices.');
  plan.push('Take the next mock after you finish these steps, and compare section 1 accuracy.');
  return {findings:findings.length?findings:['No pacing or blank-answer problems. Your misses are content gaps, listed in the plan.'],plan,topTopics:top.map(([topic])=>topics[topic]?.name||topic)};
}
