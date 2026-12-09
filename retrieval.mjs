import { corpus, holdout, labeledQueries } from './research-data.mjs';

const stop=new Set('a an and are as at be both by can could do for from had has have how i in is it my of on or so that the their this to two use was what when which why with'.split(' '));
const stems={immersed:'submerg',submerged:'submerg',inverses:'reciprocal',pump:'pipe',pumps:'pipe',percent:'percentag',percentages:'percentag',adjacent:'adjacen',next:'adjacen',simultaneously:'simultaneous',qualified:'qualify',qualifying:'qualify'};
export function tokens(value){
  const words=String(value).toLowerCase().match(/[a-z]{2,}/g)||[];
  return words.filter(word=>!stop.has(word)).map(word=>stems[word]||word.replace(/(ing|ed|es|s)$/,'')||word);
}

const documents=corpus.map(note=>{
  const words=tokens(note.title+' '+note.title+' '+note.body);
  const frequency=new Map();
  for(const word of words) frequency.set(word,(frequency.get(word)||0)+1);
  return {note,frequency,length:words.length};
});
const averageLength=documents.reduce((sum,entry)=>sum+entry.length,0)/documents.length;
const idf=new Map();
for(const document of documents){
  for(const word of document.frequency.keys()) idf.set(word,(idf.get(word)||0)+1);
}
for(const [word,count] of idf) idf.set(word,Math.log(1+(documents.length-count+0.5)/(count+0.5)));

function lexicalRank(query){
  const terms=[...new Set(tokens(query))];
  return documents.map(({note,frequency,length})=>{
    const score=terms.reduce((total,word)=>{
      const count=frequency.get(word)||0;
      return total+(idf.get(word)||0)*count*2.2/(count+1.2*(0.25+0.75*length/averageLength));
    },0);
    return {note,score};
  });
}

function softmax(values){
  const max=Math.max(...values);
  const powers=values.map(value=>Math.exp(value-max));
  const total=powers.reduce((sum,value)=>sum+value,0);
  return powers.map(value=>value/total);
}
function forward(layers,input){
  const outputs=[input];
  for(let i=0;i<layers.length;i++){
    const {weights,bias}=layers[i];
    const previous=outputs.at(-1);
    const values=weights.map((row,node)=>row.reduce((sum,weight,j)=>sum+weight*previous[j],bias[node]));
    outputs.push(i===layers.length-1?softmax(values):values.map(Math.tanh));
  }
  return outputs;
}
function vectorize(terms,lookup,width){
  const indexes=new Set(terms.map(term=>lookup.get(term)).filter(index=>index!==undefined));
  const value=1/Math.sqrt(Math.max(1,indexes.size));
  const vector=Array(width).fill(0);
  for(const index of indexes) vector[index]=value;
  return {vector,known:indexes.size};
}

export function trainTopicModel(){
  const labels=Object.keys(labeledQueries);
  const samples=labels.flatMap((label,target)=>[
    ...labeledQueries[label],
    ...corpus.filter(note=>note.topic===label).map(note=>note.title+' '+note.body)
  ].map(text=>({terms:tokens(text),target})));
  const vocab=[...new Set(samples.flatMap(sample=>sample.terms))].sort();
  const lookup=new Map(vocab.map((term,i)=>[term,i]));
  const examples=samples.map(({terms,target})=>({input:vectorize(terms,lookup,vocab.length).vector,target}));
  let seed=764103;
  const random=()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  };
  const widths=[vocab.length,18,12,labels.length];
  const layers=widths.slice(1).map((width,i)=>({
    weights:Array.from({length:width},()=>Array.from({length:widths[i]},()=> (random()*2-1)*Math.sqrt(6/(width+widths[i])))),
    bias:Array(width).fill(0)
  }));
  const order=examples.map((_,i)=>i);
  for(let epoch=0;epoch<100;epoch++){
    for(let i=order.length-1;i>0;i--){
      const j=Math.floor(random()*(i+1));
      [order[i],order[j]]=[order[j],order[i]];
    }
    for(const i of order){
      const {input,target}=examples[i];
      const outputs=forward(layers,input);
      let delta=outputs.at(-1).map((value,j)=>value-Number(j===target));
      for(let l=layers.length-1;l>=0;l--){
        const {weights,bias}=layers[l];
        const previous=outputs[l];
        const back=Array(previous.length).fill(0);
        for(let row=0;row<weights.length;row++){
          for(let col=0;col<previous.length;col++){
            back[col]+=weights[row][col]*delta[row];
            weights[row][col]-=0.075*delta[row]*previous[col];
          }
          bias[row]-=0.075*delta[row];
        }
        delta=back.map((value,j)=>value*(1-previous[j]**2));
      }
    }
  }
  return {labels,vocab,layers,samples:samples.length};
}

export function createRetriever(model){
  const lookup=new Map(model?.vocab.map((term,i)=>[term,i])||[]);
  return (query,{limit=3,neural=true}={})=>{
    const ranked=lexicalRank(query);
    const max=Math.max(...ranked.map(entry=>entry.score));
    if(max===0) return [];
    const {vector,known}=vectorize(tokens(query),lookup,lookup.size);
    const probabilities=neural && model && known>=2?forward(model.layers,vector).at(-1):null;
    return ranked.filter(entry=>entry.score>=max*0.14).map(({note,score})=>{
      const probability=probabilities?.[model.labels.indexOf(note.topic)]||0;
      return {note,score:score/max+0.14*probability};
    }).sort((a,b)=>b.score-a.score).slice(0,limit).map(entry=>entry.note);
  };
}

export function evaluateRetrieval(retrieve){
  return Object.fromEntries([false,true].map(neural=>{
    let top1=0,top3=0,reciprocal=0;
    const misses=[];
    for(const [query,id] of holdout){
      const rank=retrieve(query,{neural}).findIndex(note=>note.id===id);
      if(rank===0) top1++;
      if(rank>=0){ top3++; reciprocal+=1/(rank+1); }
      else misses.push(id);
    }
    return [neural?'hybrid':'bm25',{top1,top3,mrr:Number((reciprocal/holdout.length).toFixed(3)),misses}];
  }));
}
