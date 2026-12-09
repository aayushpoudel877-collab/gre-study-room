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
