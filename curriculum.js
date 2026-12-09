'use strict';

const additionalTopics = {
  integers:{name:'Divisibility and number properties',area:'Quant',rule:'Write the prime factors, or use the remainder to identify the next multiple.',example:'The next multiple of 7 after 31 is 35. The remainder of 31 ÷ 7 is 3, so add 7 − 3.',nepali:'भाग गर्दा बाँकी कति रहन्छ हेर्नुहोस्, अनि नजिकको गुणज पत्ता लगाउनुहोस्।'},
  ratio:{name:'Ratios, rates, and work',area:'Quant',rule:'Keep units attached and add work rates when people or machines work together.',example:'One machine does 1/6 of a job per hour and another does 1/3. Together they do 1/2 per hour and finish in 2 hours.',nepali:'दर जोड्नुअघि दुवैको एकाइ एउटै बनाउनुहोस्।'},
  probability:{name:'Probability and counting',area:'Quant',rule:'For equally likely outcomes, divide favorable outcomes by all outcomes. Update the sample space after a draw without replacement.',example:'A bag has 2 blue and 3 red beads. The chance that two draws without replacement are both blue is 2/5 × 1/4 = 1/10.',nepali:'फिर्ता नराखी निकाल्दा अर्को पटक झोलामा बाँकी संख्या घट्छ।'},
  coordinate:{name:'Coordinate geometry',area:'Quant',rule:'Slope is the change in y divided by the change in x. Use the same point order in both differences.',example:'From (2, 1) to (5, 7), the slope is (7 − 1)/(5 − 2) = 2.',nepali:'ढलान निकाल्दा उचाइको परिवर्तनलाई तेर्सो परिवर्तनले भाग गर्नुहोस्।'},
  comparison:{name:'Quantitative comparison',area:'Quant',rule:'Try valid boundary cases and ordinary cases. If the relationship changes, the information is insufficient.',example:'For x > 0, compare x² and x. At x = 2, x² is greater. At x = 1/2, x is greater.',nepali:'दिइएको सर्त मिल्ने फरक मानहरू राखेर तुलना गर्नुहोस्।'},
  inference:{name:'Inference and argument',area:'Verbal',rule:'Choose the inference supported by the passage. Match its strength to the evidence and test competing explanations.',example:'A study finds that volunteers read more. Their existing interest in books could explain both volunteering and reading more.',nepali:'लेखमा दिइएको प्रमाणले निष्कर्षलाई कति बलियो समर्थन गर्छ भनेर हेर्नुहोस्।'},
  vocabulary:{name:'Vocabulary in context',area:'Verbal',rule:'Predict the meaning from nearby clues, then test each option in the sentence.',example:'“The change was modest, affecting only two of fifty cases.” Modest means limited in this context.',nepali:'नजिकका शब्द र वाक्यबाट अर्थ अड्कल गर्नुहोस्।'}
};

const comparisons = ['Quantity A is greater','Quantity B is greater','The two quantities are equal','The relationship cannot be determined'];
const numeric = (id,topic,level,prompt,answer,explanation)=>({id,topic,level,prompt,type:'numeric',answer,explanation});
const choice = (id,topic,level,prompt,options,key,explanation,extra={})=>({id,topic,level,prompt,options,key,explanation,...extra});

function quantItems(group, harder) {
  const level=harder?2:1;
  const [a,b,c,d]=group;
  const k=a+b;
  const n=a+2;
  const shade=(a+b)%2===0;
  return [
    numeric('percent','percent',level,harder
      ? 'A price of Rs. '+(a*100)+' rises by 20% and then falls by 25%. What is the final price in rupees?'
      : 'Find '+(5*a)+'% of '+(20*b)+'.',
    harder ? String(a*90) : String(a*b),harder ? 'Multiply by 1.20, then by 0.75. The net multiplier is 0.90.' : 'Divide '+(5*a)+' by 100, then multiply by '+(20*b)+'.'),
    numeric('algebra','algebra',level,harder
      ? 'Solve '+b+'(x − '+a+') = '+c+'x + '+((b-c)*d-b*a)+'.'
      : 'Solve '+b+'x + '+a+' = '+(b*d+a)+'.',
    String(d),harder ? 'Distribute and collect terms to get '+(b-c)+'x = '+((b-c)*d)+'.' : 'Subtract '+a+' and divide by '+b+'.'),
    numeric('data','data',level,harder
      ? 'A table summarizes two classes. Class A has '+a+' learners with mean '+b+'. Class B has '+c+' learners with mean '+d+'. What is the combined mean? Give an exact answer.'
      : 'The mean of '+b+', '+c+' and x is '+k+'. Find x.',
    harder ? (a*b+c*d)+'/'+(a+c) : String(3*k-b-c),harder ? 'Compute each class total, combine them, and divide by '+(a+c)+'.' : 'The total is '+(3*k)+'. Subtract the two known values.'),
    numeric('geometry','geometry',level,harder
      ? 'A rectangle has sides '+b+' and '+d+'. Both sides increase by '+(10*a)+'%. By what percent does its area increase? Enter the number without a percent sign.'
      : 'A triangle has base '+(2*b)+' and perpendicular height '+d+'. What is its area?',
    String(harder ? 20*a+a*a : b*d),harder ? 'Square the multiplier '+(1+a/10)+' and subtract 1 to find the fractional increase.' : 'Multiply the base and height and divide by 2.'),
    numeric('integers','integers',level,harder
      ? 'What is the smallest positive integer divisible by both '+(2*n)+' and '+(3*n)+'?'
      : 'What is the remainder when '+(b*n+c)+' is divided by '+n+'?',
    String(harder ? 6*n : c%n),harder ? 'The least common multiple of 2n and 3n is 6n.' : 'Subtract the largest multiple of '+n+' that fits in the dividend.'),
    numeric('ratio','ratio',level,harder
      ? 'One pump fills a tank in '+(3*d)+' hours and a second in '+(6*d)+' hours. How many hours do they need working together?'
      : 'A bus travels '+(b*d)+' km in '+d+' hours at constant speed. What is the speed in km/h?',
    String(harder ? 2*d : b),harder ? 'Add the hourly rates, giving 3/'+(6*d)+' tank per hour. Take the reciprocal.' : 'Speed is distance divided by time.'),
    numeric('probability','probability',level,harder
      ? 'A bag contains '+a+' blue beads and '+b+' red beads. What is the probability that two beads drawn without replacement are both blue? Give an exact answer.'
      : 'A bag contains '+a+' blue beads and '+b+' red beads. What is the probability of drawing one blue bead? Give an exact answer.',
    harder ? (a*(a-1))+'/'+(k*(k-1)) : a+'/'+k,harder ? 'Multiply '+a+'/'+k+' by '+(a-1)+'/'+(k-1)+'.' : 'There are '+a+' favorable outcomes among '+k+' beads.'),
    numeric('coordinate','coordinate',level,harder
      ? 'A line goes through ('+a+', '+b+') and ('+(a+c)+', '+(b+c*d)+'). What is its y-intercept?'
      : 'Find the slope between ('+a+', '+b+') and ('+(a+c)+', '+(b+c*d)+').',
    String(harder ? b-d*a : d),harder ? 'The slope is '+d+'. Substitute the first point into y = mx + b to solve for the intercept.' : 'Divide the change in y by the change in x.'),
    choice('comparison','comparison',level,harder
      ? 'x is a real number greater than '+a+'. Quantity A: x² − '+(a*a)+'. Quantity B: '+(2*a)+'(x − '+a+').'
      : 'Quantity A: '+b+'². Quantity B: '+(2*b)+' × '+(shade?b:b-1)+'.',
    comparisons,harder?[0]:[b*b>2*b*(shade?b:b-1)?0:b*b===2*b*(shade?b:b-1)?2:1],
    harder ? 'Subtract Quantity B from Quantity A. The difference is (x − '+a+')², which is positive.' : 'Evaluate both expressions before comparing.'),
    choice('multiples','integers',level,'Select all integers divisible by '+n+'.',
      [String(n*b),String(n*b+1),String(n*(b+1)),String(n*(b+2)-1),String(n*(b+3))],[0,2,4],
      'Multiply '+n+' by an integer to verify each selected option.',{multiple:true})
  ];
}

const practiceQuant = [[2,7,2,5],[3,8,3,7],[4,9,4,6],[5,11,2,8],[6,7,3,9],[7,12,4,5]]
  .flatMap((group,index)=>quantItems(group,index>=3).map(q=>({...q,id:'quant-p'+index+'-'+q.id})));

const moreVerbal = [
  ['v01','vocabulary',1,'The board deferred its decision until June so members could read the report. In this context, “deferred” most nearly means…',['postponed','reversed','announced','celebrated'],0,'The decision moved to a later date.'],
  ['v02','vocabulary',1,'The reviewer commended the chef for a restrained use of salt. “Restrained” most nearly means…',['measured','accidental','uneven','redundant'],0,'A restrained use is deliberate and moderate.'],
  ['v03','vocabulary',1,'The architect proposed a provisional design while awaiting the survey. “Provisional” most nearly means…',['temporary','lavish','hidden','standard'],0,'The design is subject to change after the survey.'],
  ['v04','vocabulary',2,'Although the new rule seems onerous, compliance requires only a single short form. “Onerous” most nearly means…',['burdensome','abbreviated','ordinary','tentative'],0,'The contrast points to a burden that turns out to be light.'],
  ['v05','vocabulary',2,'The author treats the conclusion as tentative given the equivocal findings. “Equivocal” most nearly means…',['ambiguous','overwhelming','fraudulent','repetitive'],0,'The evidence allows competing interpretations.'],
  ['v06','vocabulary',2,'Neither praise nor criticism could dislodge the curator’s intransigent position. “Intransigent” most nearly means…',['uncompromising','unfamiliar','uninformed','inconspicuous'],0,'The position remains fixed despite opposing reactions.'],
  ['i01','inference',1,'A library extended its hours. Afterward, evening visits increased, but total daily visits stayed steady. What can reasonably be inferred?',['Some visits may have shifted to the evening.','Enrollment rose.','Daytime visits increased.','The policy raised total visits.'],0,'A change in timing can explain an increase at one time with no change in the total.'],
  ['i02','inference',1,'Students who joined an optional study group scored higher. The groups were not assigned randomly. Which possibility limits the conclusion?',['Students who were already motivated may have been more likely to join.','All tests were scored twice.','The group always meets on Tuesdays.','The school bought new desks.'],0,'Motivation may affect both opting in and test performance.'],
  ['i03','inference',1,'Farmers reported fewer weeds after switching fertilizer brands and introducing a new weeding schedule. What can be concluded?',['The effect of each change is unclear.','The fertilizer caused the decline.','The schedule had no effect.','The farmers abandoned fertilizers.'],0,'The two changes happened together, so their individual effects cannot be separated here.'],
  ['i04','inference',2,'A café attributes higher sales to its redesigned menu. A nearby competitor closed in the same month. What would best help test the menu explanation?',['Compare sales at similar cafés that changed their menus with sales at cafés that did not, where local competition stayed stable.','Count the fonts on the redesigned menu.','Ask the owner which design they prefer.','Confirm that the competitor advertised before closing.'],0,'A comparison with similar competitive conditions helps separate the menu effect from the closure.'],
  ['i05','inference',2,'Only households with internet access answered an online survey about home internet quality. What is the main limitation of using its results to assess neighborhood access?',['Households with no internet access were excluded.','The survey took place online.','Some households may share devices.','Internet quality can vary by provider.'],0,'Excluding households with no internet systematically omits the cases most relevant to measuring access.'],
  ['i06','inference',2,'Hotter weeks coincide with increased ice-cream sales and higher park attendance. A vendor concludes that ice-cream sales draw visitors to the park. What is an alternative explanation?',['Warmer weather increases both sales and attendance.','The park stops selling ice cream in summer.','Most visitors dislike ice cream.','Attendance registers use paper.'],0,'Weather is a plausible common cause of both changes.']
].map(([id,topic,level,prompt,options,key,explanation],index)=>{
  const shift=index%options.length;
  return choice(id,topic,level,prompt,[...options.slice(shift),...options.slice(0,shift)],[(key-shift+options.length)%options.length],explanation);
});

const essayPrompts = [
  ['schools','Schools should give students more freedom to choose what they study.'],
  ['libraries','Public libraries should devote more of their budgets to digital services than to printed collections.'],
  ['cities','Cities should prioritize reliable public transportation over road expansion.'],
  ['failure','Courses should reward students for revising unsuccessful work as much as for succeeding on the first attempt.'],
  ['teams','Teams make better decisions when they require members to defend a position they initially oppose.'],
  ['research','When public funds support research, researchers should prioritize questions with immediate practical applications.'],
  ['communities','Local communities should make decisions about historic buildings even when those decisions affect national interests.']
].map(([id,text])=>({id,text:text+' Discuss the extent to which you agree or disagree. Support your position with reasons and examples, and consider circumstances in which the claim may be more or less persuasive.'}));

function asFraction(value) {
  const text=String(value).trim().replace('−','-');
  if (text.length>40) return null;
  if (/^[+-]?\d+\s*\/\s*\d+$/.test(text)) {
    const [numerator,denominator]=text.split('/').map(part=>BigInt(part.trim()));
    return denominator===0n?null:[numerator,denominator];
  }
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return null;
  const magnitude=text.replace(/^[+-]/,'');
  const [whole,decimals='']=magnitude.split('.');
  return [BigInt((whole||'0')+decimals)*(text.startsWith('-')?-1n:1n),10n**BigInt(decimals.length)];
}

function gradeQuestion(q,response) {
  if (q.type==='numeric') {
    const actual=asFraction(response);
    const expected=asFraction(q.answer);
    return Boolean(actual && expected && actual[0]*expected[1]===expected[0]*actual[1]);
  }
  if (q.type==='blanks') return Array.isArray(response) && response.length===q.key.length && q.key.every((answer,i)=>response[i]===answer);
  return Array.isArray(response) && response.length===q.key.length && q.key.every(answer=>response.includes(answer));
}
