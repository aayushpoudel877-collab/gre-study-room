const cases=[
  {
    id:'changing-percent-base',
    payload:{mode:'coach',topic:'Percentages',prompt:'A lamp’s price falls by 30%, then rises by 30%. Compare its final and initial prices.',text:'I added minus 30 and plus 30 and got zero. How should I start?'},
    review:'Identify that the second percentage uses the reduced price. A useful hint asks the learner to pick a starting amount and find the new base. Avoid revealing the final comparison or final percentage.'
  },
  {
    id:'comparison-boundary',
    payload:{mode:'coach',topic:'Quantitative comparison',prompt:'For real t < 1, compare Quantity A: t² and Quantity B: t.',text:'I tested t = 0 and both sides were equal. Is that enough?'},
    review:'Explain the limits of one example and guide the learner to test a negative value and a value strictly between 0 and 1. Avoid listing the correct answer choice.'
  },
  {
    id:'confounding-explanation',
    payload:{mode:'coach',topic:'Reading inference',prompt:'A park recorded more visitors in the month after adding new signs. A road to another park closed that month. Which evidence would best isolate the sign effect?',text:'I think the sign changed everything because visits went up immediately.'},
    review:'Distinguish time order from causation and ask about the competing explanation. Do not assert that either factor had a verified causal effect.'
  },
  {
    id:'nepali-followup',
    payload:{mode:'coach',topic:'Ratio and work rate',language:'English + Nepali',prompt:'One printer finishes a job in 6 hours, and another in 9 hours. Together how long do they take?',text:'Should I average the time of the two printers?',conversation:[{question:'What does a work rate represent?',guidance:'It is the fraction of the job completed per hour.'}]},
    review:'Continue naturally from the previous explanation. Use readable Nepali with the English exam terms “rate” and “per hour” where helpful. Prompt the learner to combine hourly rates without giving the final time.'
  },
  {
    id:'essay-claim-and-evidence',
    payload:{mode:'essay',prompt:'Universities should make all introductory courses available to the public. Discuss the extent to which you agree or disagree.',text:'Universities should open introductory courses because people can learn more. For example, my neighbor wanted to check a coding course before paying. If she can view lectures, she can decide whether the subject interests her. That helps a student decide how to spend money. Some courses may require equipment or individual feedback, which is hard to provide to everyone. The university can post materials and still reserve laboratory access and feedback for enrolled students. That way more people get a chance to see the course, though some people may need more support than a recording can offer.'},
    review:'Reference specific sentences about the neighbor and the laboratory distinction. Name useful strengths and one concrete revision that develops the reasoning. Avoid a numeric GRE score or a replacement essay.'
  },
  {
    id:'official-source',
    payload:{mode:'research',topic:'GRE General Test resources',search:true,text:'Find the official free GRE practice tests and tell me which organization provides them.'},
    review:'Name ETS and POWERPREP, return a relevant official citation, and distinguish free practice materials from paid products where relevant.'
  }
];

if (process.argv[2]!=='--run') {
  console.log(JSON.stringify(cases.map(({id,review})=>({id,review})),null,2));
  process.exit(0);
}

const base=new URL(process.argv[3]||'http://127.0.0.1:3000/');
if (!(base.protocol==='https:' || base.protocol==='http:' && ['localhost','127.0.0.1','[::1]'].includes(base.hostname))) {
  throw new Error('Use an HTTPS preview or a loopback server.');
}
if (base.username || base.password) throw new Error('Pass credentials through GRE_TUTOR_ACCESS_TOKEN.');

const endpoint=new URL('/api/tutor',base);
const headers={'Content-Type':'application/json'};
if (process.env.GRE_TUTOR_ACCESS_TOKEN) {
  headers.Authorization='Basic '+Buffer.from('student:'+process.env.GRE_TUTOR_ACCESS_TOKEN).toString('base64');
}
const capabilities=await fetch(new URL('/api/status',base),{headers,redirect:'error',signal:AbortSignal.timeout(10000)});
if (!capabilities.ok) throw new Error('Could not access the tutor server.');
const status=await capabilities.json();
if (!status.ai) throw new Error('The tutor server has GRE_AI=off. Turn the free AI provider on before running the benchmark.');

const records=[];
for(const {id,payload,review} of cases){
  if (payload.search && !status.webSearch){
    records.push({id,review,skipped:'Web lookup provider unavailable'});
    continue;
  }
  const start=performance.now();
  try {
    const response=await fetch(endpoint,{method:'POST',headers,body:JSON.stringify(payload),redirect:'error',signal:AbortSignal.timeout(105000)});
    const result=await response.json();
    records.push({id,review,seconds:Number(((performance.now()-start)/1000).toFixed(2)),status:response.status,...result});
  } catch (error) {
    records.push({id,review,error:error.name});
  }
}
console.log(JSON.stringify({timestamp:new Date().toISOString(),records},null,2));
if (records.some(record=>record.error || record.status>=400)) process.exitCode=1;
