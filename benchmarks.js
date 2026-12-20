'use strict';
// The PDFs remain at ETS. This index stores coordinates, response positions,
// empirical percent correct (Tables 1A–1D) and the form-specific grid (Table 2).
globalThis.greEvidence=(()=>{
  const pdf=(name,page=1)=>'https://www.ets.org/pdfs/gre/gre-practice-test-3-'+name+'-18-point.pdf#page='+page;
  const pct=[[60,75,60,76,22,26,67,82,26,65,67,43,72,53,50],[57,49,43,80,59,69,58,76,53,36,89,50,62,33,90,60,23,81,20,19],[76,72,61,51,27,87,60,63,50,47,43,59,34,26,44],[85,63,60,55,47,50,24,88,71,67,64,73,78,36,47,41,61,40,38,24]];
  const scale=[[130,130],[130,130],[130,130],[132,130],[134,132],[136,134],[138,136],[139,137],[141,138],[142,140],[144,141],[145,142],[146,143],[147,144],[148,145],[149,146],[150,147],[151,148],[152,149],[153,149],[154,150],[155,151],[156,152],[157,153],[158,154],[159,155],[160,156],[161,157],[162,159],[163,160],[165,162],[166,163],[167,165],[169,167],[170,170],[170,170]];
  // Columns use one-based rows per blank. Multiple responses use one-based positions in ascending order.
  const positions=[
    '1 3 12 23 311 4 13 13 14 5 1 12 1 5 13',
    '5 5 12 11 331 122 2 4 2 3 36 16 12 24 2 1 3 13 1 3',
    '3 2 3 4 2 5 4 14/5 2 2 3 2 4 123456 2',
    '3 2 4 3 2 2 4 2 14.4 3 3 14 4 1 3 729 5 3 3 345'
  ];
  const pages=[
    [22,23,24,25,26,29,30,31,32,35,36,39,40,42,44],
    [46,47,48,49,50,51,54,55,56,59,60,61,62,63,66,68,70,73,74,77],
    [22,23,24,25,26,33,33,34,36,37,38,39,40,41,42],
    [48,49,50,51,52,53,53,59,60,61,62,63,65,66,67,68,69,70,71,72]
  ];
  const reading={
    '2.6':[28,'Habitat change','Trace the prediction from more forest edge to traffic exposure. Which link could fail?'],
    '2.10':[34,'Food history','Separate a new ingredient from a new culinary purpose.'],
    '2.11':[34,'Argument structure','Mark the popular belief, then find where the author turns against it.'],
    '2.12':[38,'Evolutionary evidence','Test each proposed study against the exact dispute over ancestry.'],
    '2.13':[38,'Vocabulary in context','Use the contrast between agreement and dispute to infer intensity.'],
    '2.14':[41,'Portrait conventions','A concession can acknowledge an explanation before challenging its reach.'],
    '2.15':[41,'Evidence for a convention','Ask whether each source explains the choice of this pose over alternatives.'],
    '3.7':[52,'Legal history','Separate the author’s account of scholarship from a claim about how courts operated.'],
    '3.8':[52,'Function of an example','Connect the list to the generalization that comes before it.'],
    '3.9':[52,'Interpreting a claim','Paraphrase the highlighted phrase before comparing possible readings.'],
    '3.10':[58,'Public accountability','What evidence would separate political selection from the underlying prevalence of misconduct?'],
    '3.15':[64,'Sensory adaptation','Distinguish a change in perception from a change in the stimulus.'],
    '3.16':[64,'Experimental conditions','Compare how long each observer encounters the stimulus.'],
    '3.17':[64,'Function of an experiment','Identify which proposed mechanism the example tests.'],
    '3.18':[72,'Renaissance prints','Contrast a record of existing beliefs with an image that can shape them.'],
    '3.19':[72,'Word sense','Decide whether the adjective describes neutrality, physical weakness or obedience.'],
    '3.20':[76,'Alternative explanations','Distinguish what might cause illness from what might accumulate after illness.']
  };
  const skills=[
    ['Political expression','Literary priority','Agency criticism','Nature and art','Historical paradox','','Parallel trends','An unexpected obstacle','Editorial restraint'],
    ['Style and clarity','Risk over time','Everyday subjects','Biography','Observation','Shifting baselines','','','','','Cooperation','Language learning','Influence','Detective reasoning'],
    ['Parallel lines','Proportions','Circumference','Sign of a variable','Standard deviation','Rational equations','Simple interest','Means and totals','Inequalities','Function notation','Overlapping groups','Divisibility','Probability','Right triangles','Fixed costs'],
    ['Similarity','Rational expressions','Slopes','Remainders','Cylinder volume','Integer bounds','Prime factors','Combined rates','Conditional percentages','Coordinates','Area','Decimal place value','Reading categories','Relative frequencies','Median','Exponents','Normal distribution','Parity','Reciprocal substitution','Range']
  ];
  const tips={
    '4.2':'Translate the percentages into a ratio. For equal products, which positive variable needs the smaller multiplier?',
    '4.4':'Subtract the expressions. The difference is twice the second variable. Test both signs while keeping the ordering true.',
    '4.8':'Recover a sum by multiplying the mean by the count. Include only the two new entries before dividing by the new count.',
    '4.11':'Use inclusion–exclusion. Count each group, subtract their intersection once, then take the complement.',
    '4.15':'The change in total cost divided by the change in output gives the variable cost per unit. Substitute it back to isolate the fixed part.',
    '5.9':'Use 100 attendees as the base. The second percentage applies only to a subgroup.',
    '5.12':'Find the ratio of the erroneous multiplier to the intended one. Test each proposed operation independently.',
    '5.15':'Locate both central positions using cumulative counts before choosing a category.',
    '5.19':'Substitute a single variable for the reciprocal, solve the quadratic, and undo the substitution.'
  };
  const sections=positions.map((line,i)=>{
    const section=i+2, measure=i<2?'Verbal':'Quant';
    const items=line.split(' ').map((key,k)=>{
      const number=k+1,id=section+'.'+number,rc=reading[id],page=pages[i][k];
      const type=rc?'Reading':i<2?(number<=(i?6:5)?'Completion':'Equivalence'):
        number<=(i===2?5:7)?'Comparison':['4.8','5.9','5.16'].includes(id)?'Numeric':'Quant';
      const multi={'2.12':3,'2.15':3,'3.18':3,'4.9':3,'4.14':6,'5.12':4,'5.20':6}[id]||(type==='Equivalence'?6:0);
      const guidance=rc?.[2]||tips[id]||({
        Completion:'Predict the tone from the logical connectors. Reread the entire completed sentence.',
        Equivalence:'Both words must fit the sentence and produce equivalent meanings.',
        Comparison:'Test boundary cases and changes of sign before claiming a fixed relationship.',
        Numeric:'Check the unit and requested entry format. Verify by substitution.'
      }[type]||'List the givens and check each condition against your result.');
      return {id,number,page,section,measure,key,pct:pct[i][k],type,multi,guidance,skill:rc?.[1]||skills[i][k],
        url:pdf(i<2?'verbal':'quant',rc?.[0]||([13,14,15].includes(number)&&section===5?64:page)),
        keyUrl:pdf('answers',[2,6,10,12][i]),statsUrl:pdf('evaluating-performance',6+i)};
    });
    return {section,measure,items};
  });
  function valid(q,answer){
    if(typeof answer!=='string'||!answer) return false;
    if(q.id==='4.8')return /^\d{1,8}\/[1-9]\d{0,7}$/.test(answer);
    if(q.type==='Numeric')return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(answer);
    if(q.type==='Completion'&&q.key.length>1)return answer.length===q.key.length&&/^[123]+$/.test(answer);
    if(q.multi)return [...answer].every((x,i)=>Number(x)>=1&&Number(x)<=q.multi&&(!i||x>answer[i-1]))&&(q.type!=='Equivalence'||answer.length===2);
    return /^[1-5]$/.test(answer)&&!(q.type==='Comparison'&&answer==='5');
  }
  function correct(q,a){
    if(!valid(q,a))return false;
    if(q.id==='4.8'){const [x,y]=a.split('/').map(Number);return 5*x===14*y;}
    return q.type==='Numeric'?Number(a)===Number(q.key):a===q.key;
  }
  const census={
    url:'https://www.census.gov/data/tables/time-series/dec/popchange-data-text.html',
    title:'US Census Bureau · Historical population change',
    rows:[['Northeast',55317240,57609148],['Midwest',66927001,68985454],['South',114555744,126266107],['West',71945553,78588572]]
  };
  return {pdf,sections,scale,valid,correct,census,items:sections.flatMap(s=>s.items)};
})();
