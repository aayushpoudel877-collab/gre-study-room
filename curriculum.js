'use strict';

const additionalTopics = {
  integers:{name:'Divisibility and number properties',area:'Quant',rule:'Write the prime factors, or use the remainder to identify the next multiple.',example:'The next multiple of 7 after 31 is 35. The remainder of 31 ÷ 7 is 3, so add 7 − 3.',nepali:'भाग गर्दा बाँकी कति रहन्छ हेर्नुहोस्, अनि नजिकको गुणज पत्ता लगाउनुहोस्।'},
  ratio:{name:'Ratios, rates, and work',area:'Quant',rule:'Keep units attached and add work rates when people or machines work together.',example:'One machine does 1/6 of a job per hour and another does 1/3. Together they do 1/2 per hour and finish in 2 hours.',nepali:'दर जोड्नुअघि दुवैको एकाइ एउटै बनाउनुहोस्।'},
  probability:{name:'Probability and counting',area:'Quant',rule:'For equally likely outcomes, divide favorable outcomes by all outcomes. Update the sample space after a draw without replacement.',example:'A bag has 2 blue and 3 red beads. The chance that two draws without replacement are both blue is 2/5 × 1/4 = 1/10.',nepali:'फिर्ता नराखी निकाल्दा अर्को पटक झोलामा बाँकी संख्या घट्छ।'},
  coordinate:{name:'Coordinate geometry',area:'Quant',rule:'Slope is the change in y divided by the change in x. Use the same point order in both differences.',example:'From (2, 1) to (5, 7), the slope is (7 − 1)/(5 − 2) = 2.',nepali:'ढलान निकाल्दा उचाइको परिवर्तनलाई तेर्सो परिवर्तनले भाग गर्नुहोस्।'},
  comparison:{name:'Quantitative comparison',area:'Quant',rule:'Try valid boundary cases and ordinary cases. If the relationship changes, the information is insufficient.',example:'For x > 0, compare x² and x. At x = 2, x² is greater. At x = 1/2, x is greater.',nepali:'दिइएको सर्त मिल्ने फरक मानहरू राखेर तुलना गर्नुहोस्।'},
  powers:{name:'Exponents and roots',area:'Quant',rule:'When multiplying powers of the same base, add the exponents. A square root by itself refers to the nonnegative root.',example:'2³ × 2⁴ = 2⁷ = 128. The solutions to x² = 16 are −4 and 4, while the square root of 16 is 4.',nepali:'एउटै आधारका घातहरू गुणा गर्दा घातहरू जोड्नुहोस्।'},
  absolute:{name:'Absolute value and inequalities',area:'Quant',rule:'Absolute value measures distance. Split an inequality into the appropriate interval or two cases before solving.',example:'|x − 4| < 2 means x is within 2 units of 4, so 2 < x < 6.',nepali:'निरपेक्ष मानलाई संख्या रेखामा दूरीका रूपमा बुझ्नुहोस्।'},
  sets:{name:'Sets, arrangements, and selection',area:'Quant',rule:'Subtract the overlap once when counting members of either set. For arrangements, decide whether order is meaningful.',example:'If 12 students study French, 9 study Spanish, and 4 study both, then 12 + 9 − 4 = 17 study at least one.',nepali:'दुई समूहमा पर्ने सदस्य दोहोरिएर गनिन्छन्, त्यसैले साझा संख्या एक पटक घटाउनुहोस्।'},
  distribution:{name:'Median, spread, and distributions',area:'Quant',rule:'Sort data before finding its median. Adding the same constant shifts the center while leaving the spread unchanged.',example:'Adding 5 to each value of [2, 3, 7] moves the median from 3 to 8. The range stays 5.',nepali:'मध्यिका निकाल्नुअघि संख्याहरूलाई क्रमबद्ध गर्नुहोस्।'},
  table:{name:'Data interpretation from tables',area:'Quant',rule:'Check the measure, unit, and denominator before comparing rows. The same count can mean different things in groups of different sizes.',example:'If 20 of 50 applicants and 30 of 100 applicants qualify, the smaller group has the higher qualifying rate, 40% versus 30%.',nepali:'तालिकाको एकाइ र प्रत्येक समूहको जम्मा संख्या हेरेर मात्र दर तुलना गर्नुहोस्।'},
  circles:{name:'Circles and three-dimensional figures',area:'Quant',rule:'Choose the formula that matches the requested measure. Area uses square units and volume uses cubic units.',example:'A circle of radius 3 has circumference 6π and area 9π. A cylinder with that base and height 4 has volume 36π.',nepali:'परिधि, क्षेत्रफल र आयतनमध्ये प्रश्नले के मागेको छ पहिले हेर्नुहोस्।'},
  multiblank:{name:'Multi-blank text completion',area:'Verbal',rule:'Solve the blank with the strongest clue first. Use it to predict the others, then read the completed sentence.',example:'“Initially skeptical, the editor became ___ after finding evidence that ___ the claim.” Evidence that supported the claim could make the editor convinced.',nepali:'सबैभन्दा स्पष्ट संकेत भएको खाली ठाउँ पहिले भर्नुहोस्।'},
  structure:{name:'Passage structure and sentence function',area:'Verbal',rule:'Identify what each sentence does for the argument, such as introducing a claim, qualifying it, or giving an example.',example:'“The approach worked in the trial. However, the sample was unusually small.” The second sentence qualifies the strength of the first.',nepali:'प्रत्येक वाक्यले तर्कमा के काम गर्छ भनेर छुट्याउनुहोस्।'},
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

const multis=[
  ['blank-a',1,'The first report was ___ because its data were incomplete. Once the missing records arrived, the conclusion became ___.',[['definitive','provisional','unrelated'],['better supported','more doubtful','obsolete']],[1,0],'Incomplete data call for a provisional report. The added records improve support.'],
  ['blank-b',1,'The map was ___ about locations: it marked every trail, although it ___ all information about their difficulty.',[['inaccurate','detailed','outdated'],['verified','omitted','included']],[1,1],'Marking every trail shows detail. The contrast indicates that difficulty information was omitted.'],
  ['blank-c',1,'Her first draft was too ___. She revised it to include fewer claims and ___ the two strongest examples.',[['narrow','broad','precise'],['develop','discard','conceal']],[1,0],'Fewer claims narrow the scope. Developing strong examples gives depth to the remaining claims.'],
  ['blank-d',2,'The new evidence neither ___ the old theory nor rendered it wholly ___. Instead, it required a ___ revision of one assumption.',[['confirmed','discarded','borrowed'],['untenable','plausible','familiar'],['targeted','wholesale','irrelevant']],[0,0,0],'The evidence falls between confirmatkm=�h��춻�q�^wne verified counterexample refutes the universal claim.'],
  ['reticent','reserved or reluctant to speak','She was reticent about plans she had yet to finalize.'],
  ['salient','especially noticeable or important','The salient difference was the time each group spent practicing.'],
  ['skeptical','inclined to doubt or require evidence','The reviewers remained skeptical until the finding was replicated.'],
  ['spurious','false or only apparently valid','A common cause may account for the spurious correlation.'],
  ['substantiated','supported by evidence','The claim was substantiated with two independent records.'],
  ['tacit','understood without being stated','Their tacit agreement was clear from their consistent actions.'],
  ['tenuous','weak or thinly supported','The connection between the events was tenuous.'],
  ['tractable','manageable or easy to work on','Breaking the question into pieces made it tractable.'],
  ['ubiquitous','present nearly everywhere','Smartphones are ubiquitous in many cities.'],
  ['undermine','weaken the basis for something','The missing observations undermine the conclusion.'],
  ['vacillate','repeatedly change between options','The board vacillated between two proposals.'],
  ['viable','capable of working successfully','The smaller design is viable within the budget.'],
  ['vindicate','show that something or someone was right','The repeat trial vindicated the original method.'],
  ['wary','cautious about possible danger or difficulty','The buyer was wary of the unusually low estimate.']
];
