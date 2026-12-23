'use strict';
// Independent teaching examples. The final link in each lesson goes to a deeper course unit.
const paths=[
  ['Quant','Understand the math','Start with parts of a whole. Build up to equations, shapes and chance.','quantitative-reasoning.html'],
  ['Verbal','Read with purpose','Follow a writer’s argument, decode unfamiliar words and weigh the evidence.','verbal-reasoning.html'],
  ['Writing','Build an essay','Turn a broad opinion into a position you can defend, one paragraph at a time.','analytical-writing/issue.html']
];
function primer(track,id,title,idea,term,meaning,example,steps,trap,recall,model){
  return {track,id,title,idea,term,meaning,example,steps,trap,recall,model};
}
const primers=[
primer(0,'fractions','What does a fraction mean?',
'Cut a roti into four equal pieces. Each piece is one fourth of that roti. If you eat three pieces, you have eaten three fourths. The bottom number tells you how many equal pieces make one whole. The top counts the pieces you have.',
'Denominator','The bottom number. It sets the size of each share, so more shares in the same whole means smaller pieces.',
'Three of four equal seats on a bench are occupied. How full is the bench?',[
'Count all seats, including the empty one. Four seats make the whole, so the fraction starts with a denominator of 4.',
'Count the occupied seats. Write 3/4. This also means 3 divided by 4, which equals 0.75.',
'Percent means per hundred. Split each fourth into 25 equal parts. Three groups of 25 make 75, so 3/4 is 75%.'],
'Comparing 3 occupied seats with 1 empty seat gives a ratio of 3 to 1. The fraction occupied compares 3 with all 4.',
'How can 6/8 and 3/4 represent the same amount?',
'Cut each fourth in half. The whole now has eight pieces and the three occupied fourths cover six of them. The amount stayed the same.'),
primer(0,'number-line','Move through negative numbers',
'Picture a lift with ground level marked zero. Above ground the floor numbers increase. Below ground they are negative. A number tells you where the lift is. Adding a signed number tells you which way it travels.',
'Absolute value','Distance from zero. Both −4 and 4 are four units from zero, so their absolute values are equal.',
'At dawn it was −3°C. The temperature rose by 7 degrees, then fell by 5.',[
'Start three steps below zero. Of the seven steps up, the first three get you to zero.',
'Four upward steps remain. The new temperature is 4°C.',
'Five steps down from 4 land at −1°C. Check with the net change of +2 from the original −3.'],
'−8 is farther from zero than −2, but −8 lies to the left, so it is smaller.',
'Why is the distance from −3 to 4 equal to 7?',
'You travel three units to zero and four more to reach 4. Distance counts all seven units.'),
primer(0,'rates','Scale a recipe with ratios',
'A ratio keeps a relationship fixed while the total changes. A drink made with two parts juice and three parts water can fill a glass or a jug. All five parts must grow by the same factor to keep the taste.',
'Unit rate','The amount for one unit. If three notebooks cost Rs 150, the cost per notebook is Rs 50.',
'Make 750 mL of the drink using a juice to water ratio of 2 to 3.',[
'Draw two equal blocks for juice and three for water. Together they make five blocks.',
'Share 750 mL among five blocks. Each block holds 150 mL.',
'Juice needs 2 × 150 = 300 mL. Water needs 3 × 150 = 450 mL. Together they give 750 mL.'],
'Using 2/3 of the total treats the water as the whole. Juice is 2/5 of the drink.',
'What stays fixed if you double the batch?',
'Both amounts double, so the ratio remains 2 to 3 and the juice fraction stays 2/5.'),
primer(0,'linear','Why equations stay balanced',
'The equals sign says both sides have the same value. Think of a balanced scale. Removing the same weight from both sides keeps it balanced. That is why you can undo operations to uncover an unknown number.',
'Variable','A letter standing for a number. In 3x the 3 means three copies of x.',
'Three identical notebooks and a Rs 20 pen cost Rs 170. Find the price of a notebook.',[
'Let x stand for one notebook. The total cost is 3x + 20 = 170.',
'Remove the pen from the purchase and subtract its price from the bill. Now 3x = 150.',
'Divide both sides by 3. Each notebook costs Rs 50. Check by putting 50 back into the original bill.'],
'Dividing only the 170 by 3 would also split the cost of the pen among the notebooks.',
'Why does subtracting 20 leave the value of x unchanged?',
'The new equation describes just the notebooks. Both descriptions agree on what each notebook costs.'),
primer(0,'polygons','See the difference between area and perimeter',
'Imagine laying tiles on a floor and running a trim around the wall. Tiles cover the inside. Trim follows the edge. Those two jobs measure different things even though both start with the same rectangle.',
'Area','The number of unit squares covering a surface. Perimeter is the total length around it.',
'A rectangular room is 6 m long and 4 m wide. Double both dimensions.',[
'The old floor has four rows of six unit squares. Its area is 24 m². Its perimeter is 6 + 4 + 6 + 4 = 20 m.',
'The new floor has eight rows of twelve squares. That gives 96 m² and a perimeter of 40 m.',
'Four old floors fit in the new room, two across and two down. Every edge simply doubled.'],
'The units tell you which number belongs on the bill. Buy trim in metres and flooring in square metres.',
'If only the length doubles, how does the area change?',
'Each row holds twice as many squares and the number of rows stays fixed. The area doubles.'),
primer(0,'averages','Find the story behind an average',
'The mean is what everyone would have after equal sharing. The median is the middle observation after sorting. A single extreme value can move the mean while leaving the middle observation in place.',
'Outlier','An observation far from the others. It may be genuine and still change your interpretation.',
'Five commutes take 10, 11, 12, 13 and 54 minutes.',[
'The minutes sum to 100. Share that total across five people to get a mean of 20 minutes.',
'The third value in order is 12. Two observations sit on either side, so 12 is the median.',
'Change 54 to 104. The total rises by 50, raising the mean by 10. The third observation is still 12.'],
'A mean of 20 does not imply that any individual took 20 minutes.',
'Why might a commuter prefer to know the median here?',
'Four journeys cluster near 12 minutes. The median reflects that cluster, while the mean includes the full cost of the long delay.'),
primer(0,'probability','Count possible outcomes',
'Probability describes the share of possible outcomes that satisfy a condition when each outcome is equally likely. Begin by naming exactly what can happen. For several events, listing outcomes often makes the calculation visible.',
'Complement','Everything outside the event you want. An event and its complement together have probability 1.',
'Toss a fair coin twice independently. Find the chance of at least one head.',[
'Record the first toss before the second. The four equally likely outcomes are HH, HT, TH and TT.',
'Three outcomes contain a head. The probability is 3/4.',
'Check by counting the opposite event. Only TT has no heads, so the required probability is 1 − 1/4.'],
'Zero, one and two heads are three categories with unequal probabilities. One head can happen in two ways.',
'Why do HT and TH count separately?',
'They describe different first tosses. Each ordered sequence has a probability of one fourth.'),

primer(1,'read-main','Read one paragraph for its main idea',
'Writers use individual facts to support a larger point. Read once for the subject, then ask what the author wants you to believe about it. A good summary accounts for the ending as well as the opening.',
'Main idea','The most important claim tying the passage together. A topic names the subject but makes no claim.',
'The library added evening hours to attract more readers. Visits after six rose sharply. Yet total weekly visits barely changed, suggesting that regular readers had simply shifted their schedules.',[
'The first sentence gives a goal. It tells us what the library hoped to accomplish.',
'The second sentence reports a local success. More people came in the evening.',
'“Yet” introduces the crucial qualification. Across the entire week, the change appears to have affected when people came more than how often.'],
'A summary about rising evening visits alone leaves out the weekly figures that change the interpretation.',
'How would you summarize the passage in one sentence?',
'Longer hours seem to have redistributed visits across the day with little effect on the weekly total.'),
primer(1,'single-blank','Use a clue before choosing a word',
'An unfamiliar blank becomes manageable if you predict its meaning in everyday language. Words such as although and despite set up a contrast. Because usually introduces an explanation. Trace the relationship before considering sophisticated vocabulary.',
'Contrast','A difference between two ideas that the writer wants you to notice.',
'Although her public lectures were lively, her written reports were surprisingly _____. Consider animated, dry and brief.',[
'The word “although” tells us to expect a difference between the lectures and the reports.',
'Describe the missing quality simply. The writing probably felt dull.',
'“Dry” can mean lacking liveliness. “Animated” repeats the first quality. “Brief” describes length and gives no clear contrast with lively.'],
'An interesting word may fit the grammar while missing the logic of the sentence.',
'How would replacing “Although” with “Just as” change your prediction if “surprisingly” were removed?',
'The new connector suggests similarity. I would expect the reports to be animated.'),
primer(1,'read-inference','Separate evidence from assumptions',
'An inference takes a small step from what is stated to what follows. Treat words about quantity, time and certainty as boundaries. If a proposed conclusion can be false while the whole passage remains true, the evidence does not force it.',
'Scope','The people, time period or conditions a claim covers.',
'Of 80 students who volunteered for a workshop, 52 reported using the planning method a week later. No one surveyed students who skipped the workshop.',[
'Mark the group. The evidence concerns volunteers and describes their own reports.',
'Since 52 exceeds half of 80, a majority of the volunteers reported using the method.',
'An improvement in grades would require grade data. A claim about all students would require evidence beyond the volunteers.'],
'Reporting that a method was used tells us nothing by itself about whether it worked.',
'What evidence would help evaluate the claim that the workshop raised grades?',
'Compare measured grades over time with an appropriate comparison group, and account for how students entered each group.'),
primer(1,'read-tone','Hear the author’s attitude',
'Tone is the attitude conveyed by the author’s own words. First separate the views of people being quoted from the writer’s evaluation. Then look for a few words that show approval, doubt or restraint.',
'Qualified praise','Approval with a stated limit. The writer can value an idea while questioning part of it.',
'Critics called the atlas useless. Its maps are undeniably precise, though the tiny labels make it difficult to use in the field.',[
'“Useless” is attributed to critics. Keep their judgment separate.',
'“Undeniably precise” is strong approval from the author.',
'The label size limits practical use. Together these clues support qualified praise.'],
'The strongest emotional word may belong to someone whose view the author disputes.',
'Why would “dismissive” misrepresent this writer?',
'The author explicitly credits the accuracy of the maps and limits the criticism to a usability problem.'),
primer(1,'vocab','Learn a word through a scene',
'A word sticks when you can recognize the situation it describes. Learn its meaning, a common word it pairs with and a nearby word whose meaning differs. Then retrieve it from a new scene.',
'Mitigate','To reduce the severity of something harmful. Common pairs include mitigate risk and mitigate damage.',
'The new drainage channels mitigated flooding. Water still entered some streets, but it drained within an hour.',[
'Picture the situation before and after. Flooding continues, but its effects are less severe.',
'Compare “prevent”. If the channels had prevented flooding entirely, the second sentence would be hard to explain.',
'Move the word to another scene. Shade trees can mitigate the effects of extreme heat.'],
'“Mitigate” describes a reduction in harm. It does not guarantee elimination of the problem.',
'How could a teacher mitigate exam anxiety?',
'A teacher could explain the format in advance and offer a low-pressure rehearsal. Some anxiety may remain.'),
primer(1,'equivalence','Compare two complete meanings',
'Two words can each fit a sentence while creating different messages. First infer the intended idea. Then read the complete sentence with each candidate and compare what a reader would conclude.',
'Equivalent','Having the same relevant meaning in this context. Outside this sentence the words may be used differently.',
'Since the results came from one small trial, the authors described their conclusion as _____. Compare tentative, provisional, concise, surprising, definitive and elegant.',[
'The opening gives a reason for caution. Predict “open to change”.',
'“Tentative” communicates uncertainty. “Provisional” says the conclusion may be revised. Both fit the reason and leave a similar impression.',
'“Concise” and “elegant” could describe scientific writing, but the sample size gives no reason to expect those qualities.'],
'Matching two words in isolation can lead you away from the evidence in the sentence.',
'What does “definitive” imply that conflicts with the clue?',
'It implies a settled answer. One small trial gives the authors a reason to reserve judgment.'),
primer(2,'writing-task','Read the exact claim',
'A good essay starts with a precise reading. Find the decision maker, the proposed action and any absolute words. A single word such as every can change how much a writer must defend.',
'Qualifier','A word that limits a claim, such as usually, under these conditions or in most cases.',
'Original practice claim — Universities should require every student to complete an internship before graduating.',[
'Identify the actor and action. Universities would make an internship a graduation requirement.',
'Circle “every”. The policy would include students already working as well as those without work experience.',
'Ask when the requirement helps and when it creates a barrier. These conditions give your essay a direction.'],
'Explaining that internships are useful leaves the mandatory part of this claim unanswered.',
'How does the issue change if “require” becomes “offer”?',
'Offering internships provides access while preserving choice. Requiring one raises the additional question of whether it is fair to delay graduation.'),
primer(2,'writing-thesis','Turn an opinion into a thesis',
'A thesis gives your answer and the reasoning that will organize the essay. An effective way to start is to state your position aloud, add a reason and then name a significant limit.',
'Thesis','The central position that the rest of an essay explains and defends.',
'First draft — I think internships are good, but they can also be bad.',[
'Choose a position on the actual policy. Universities should give students several ways to demonstrate practical skills.',
'Give the reason. Students can develop those skills through paid work as well as internships.',
'Combine them. Universities should accept relevant employment or supervised projects alongside internships because students have unequal access to formal placements.'],
'“There are advantages and disadvantages” can introduce a debate without telling the reader where you stand.',
'What two body paragraphs does this thesis suggest?',
'One can explain how alternative projects demonstrate comparable skills. Another can show how placement restrictions affect access.'),
primer(2,'writing-examples','Make an example prove a point',
'An example becomes evidence when you explain the connection. Give the reader a situation, a consequence and a sentence showing why that consequence matters to your argument.',
'Warrant','The reasoning connecting an example to the claim it supports.',
'Imagine a student who supports her family by working in a pharmacy. Her degree requires an unpaid daytime internship.',[
'Give the concrete constraint. She cannot take the placement without losing wages she needs for rent.',
'Show an alternative. A supervisor could assess her inventory project using the same criteria as a placement.',
'Connect it to the thesis. This route tests planning and responsibility while removing a financial barrier.'],
'A hypothetical case illustrates a mechanism. It cannot establish how frequently that problem occurs.',
'Which sentence connects the example to the wider policy?',
'If the same skills can be assessed through paid employment, a mandatory unpaid placement may exclude capable students for financial reasons.'),
primer(2,'writing-sample','Give the other side a fair hearing',
'A strong objection identifies a real cost of your preferred position. Explain why a thoughtful reader might disagree. Then specify which part of the objection you accept and how it changes your proposal.',
'Concession','A point you explicitly grant to the opposing side.',
'Objection — Allowing students to substitute ordinary jobs could make the standard inconsistent.',[
'Grant the risk. Some jobs involve repetitive tasks with few chances to learn.',
'Identify the underlying goal. Every student should demonstrate comparable skills and receive feedback.',
'Refine the proposal. Require a supervised project, shared assessment criteria and a review of the work before granting credit.'],
'Calling critics unreasonable avoids their strongest concern and weakens the response.',
'How did the objection improve the original position?',
'It added safeguards. Employment counts only if the student can show evidence of relevant learning.'),
primer(2,'writing-revise','Edit a paragraph for clarity',
'Revise in three passes. First check whether the paragraph advances the thesis. Next check whether each claim has support. Finally shorten phrases that hide the subject or action.',
'Revision','Improving a draft’s argument, organization or language. Proofreading is the final check for surface errors.',
'Draft — It is a fact that projects are always better. This is because they are useful in many different ways for all kinds of students.',[
'Remove “It is a fact that”. The phrase adds confidence without evidence. Limit “always” to a situation you can defend.',
'Replace “useful” with an observable skill. A team producing a budget must compare costs and explain its choices.',
'Revised paragraph — For students already employed, a supervised project can demonstrate practical judgment. Preparing a budget, for example, requires students to compare costs and defend the trade-offs they make.'],
'Longer sentences can sound formal while leaving the central idea vague.',
'What makes the revision easier to evaluate?',
'It identifies the student group, names a skill and gives an example a reader can inspect.')
];

const nepaliPrimer={
  fractions:'एउटा रोटीलाई चार बराबर भागमा बाँड्दा एक भाग १/४ हुन्छ। तीन भाग लिँदा ३/४ अर्थात् ७५ प्रतिशत हुन्छ। तलको अङ्कले जम्मा बराबर भाग र माथिको अङ्कले लिइएका भाग जनाउँछ।',
  'number-line':'शून्यलाई भुइँतला सम्झनुहोस्। तीन तला तलबाट सात तला माथि जाँदा चौथो तलामा पुगिन्छ। ऋणात्मक सङ्ख्या तुलना गर्दा दायाँतिरको सङ्ख्या ठूलो हुन्छ।',
  rates:'जुस र पानीको अनुपात २ र ३ भए जम्मा पाँच भाग हुन्छ। ७५० मिलिलिटरलाई पाँचले भाग गर्दा एक भाग १५० मिलिलिटर हुन्छ। जुस दुई भाग अर्थात् ३०० मिलिलिटर हुन्छ।',
  linear:'समीकरणलाई बराबर तौल भएको तराजु सम्झनुहोस्। दुवैतिरबाट २० घटाउँदा सन्तुलन कायम रहन्छ। अब तीनवटा कापीको मूल्य १५० छ भने एउटाको मूल्य ५० हुन्छ।',
  polygons:'कोठाको भुइँमा टायल लगाउन क्षेत्रफल चाहिन्छ। चारैतिर पट्टी लगाउन परिमिति चाहिन्छ। लम्बाइ र चौडाइ दुवै दोब्बर गर्दा क्षेत्रफल चार गुणा र परिमिति दुई गुणा हुन्छ।',
  averages:'सबै मानको योगलाई सङ्ख्याले भाग गर्दा औसत आउँछ। सानोदेखि ठूलो क्रममा राख्दा बीचको मान मध्यिका हो। एउटा धेरै ठूलो मानले औसत बढाए पनि मध्यिका उस्तै रहन सक्छ।',
  probability:'दुई पटक सिक्का उछाल्दा चारवटा समान सम्भावना भएका क्रम हुन्छन्। दुवै पटक पुच्छर आउने एउटा क्रम मात्र हो। त्यसैले कम्तीमा एक पटक टाउको आउने सम्भावना ३/४ हुन्छ।',
  'read-main':'अनुच्छेद के विषयमा छ भनेर मात्र हेर्दा पुग्दैन। लेखकले त्यो विषयमा के भन्न खोजेका छन् भनेर बुझ्नुहोस्। साँझ पाठक बढे पनि साताभरको कुल भ्रमण खासै बढेको छैन।',
  'single-blank':'Although ले विपरीत भाव आउने सङ्केत दिन्छ। बोल्दा रोचक तर लेख्दा कस्तो होला? यहाँ dry को अर्थ नीरस हो। पहिले भाव अनुमान गरेर मात्र विकल्प हेर्नुहोस्।',
  'read-inference':'दिइएको प्रमाणले कति कुरा पुष्टि गर्छ भन्ने हेर्नुहोस्। ८० मध्ये ५२ जनाले विधि प्रयोग गरेको बताए। यसबाट उनीहरूको अङ्क बढ्यो भन्ने निष्कर्ष निकाल्न मिल्दैन।',
  'read-tone':'आलोचक र लेखकको विचार छुट्याउनुहोस्। लेखकले नक्साको शुद्धताको प्रशंसा गरेका छन् तर साना अक्षर पढ्न गाह्रो भएको पनि बताएका छन्।',
  vocab:'Mitigate भनेको असर कम गर्नु हो। ढलले पानी छिटो बगायो भने डुबानको असर घट्छ। समस्या पूरै हट्नैपर्छ भन्ने छैन।',
  equivalence:'दुवै शब्द छुट्टाछुट्टै राखेर वाक्य पढ्नुहोस्। अर्थ उस्तै आउनुपर्छ। सानो अध्ययनको निष्कर्ष पछि बदलिन सक्छ भन्ने भाव tentative र provisional दुवैले दिन्छन्।',
  'writing-task':'विषयको मुख्य सर्त छुट्याउनुहोस्। इन्टर्नसिप उपयोगी छ कि छैन र सबैलाई अनिवार्य गर्नुपर्छ कि पर्दैन भन्ने दुई फरक प्रश्न हुन्।',
  'writing-thesis':'आफ्नो धारणा र त्यसको मुख्य कारण स्पष्ट लेख्नुहोस्। सबैले इन्टर्नसिप नपाउने भएकाले सम्बन्धित काम वा परियोजनालाई पनि मान्यता दिनुपर्छ भन्ने एउटा स्पष्ट धारणा हो।',
  'writing-examples':'उदाहरण दिएपछि त्यसले आफ्नो तर्क कसरी बलियो बनाउँछ भनेर लेख्नुहोस्। तलब गुम्ने डरले विद्यार्थीले बेतलबी इन्टर्नसिप गर्न नसक्ने अवस्था देखाउन सकिन्छ।',
  'writing-sample':'विपक्षको बलियो तर्क स्वीकारेर त्यसको समाधान दिनुहोस्। कामको स्तर फरक हुन सक्छ भने सबैका लागि एउटै मूल्याङ्कन मापदण्ड राख्ने प्रस्ताव गर्न सकिन्छ।',
  'writing-revise':'पहिले अनुच्छेदले मुख्य तर्कलाई सघाएको छ कि छैन हेर्नुहोस्। त्यसपछि प्रमाण जाँच्नुहोस्। अन्त्यमा अनावश्यक शब्द हटाएर कुरा सरल बनाउनुहोस्।'
};
function learned(p){return !!learner.foundations?.[p.id]?.done;}
function nextPrimer(track){
  const pool=primers.filter(p=>track===undefined||p.track===track);
  const recent=primers.find(p=>p.id===learner.lastPrimer);
  if(recent&&pool.includes(recent)&&!learned(recent))return recent;
  const preferred=track??recent?.track??(learner.preferences?.focus==='Verbal'?1:0);
  return pool.find(p=>p.track===preferred&&!learned(p))||pool.find(p=>!learned(p));
}
function pathMenu(){learningView='foundations';go('Learn');}
function starterHome(){
  const next=nextPrimer(),n=primers.filter(learned).length;
  if(!next)return false;
  const hero=element('section','','hero plan-hero');
  const ring=element('div','','set-ring'),dial=element('div','','dial');
  ring.style.setProperty('--done',n/primers.length*360+'deg');
  dial.append(element('b',n+' / '+primers.length),element('span','Lessons'));
  ring.append(dial);
  hero.append(studyWaves(),ring,element('p','Foundations · '+paths[next.track][0],'label'),
    element('h2',next.title),element('p',!learner.lastPrimer?'New to the GRE? Start with a short lesson and a guided example. No test or timer.':paths[next.track][2]));
  const actions=element('div','','actions');
  actions.append(button(learner.lastPrimer?'Continue learning':'Start learning',()=>openPrimer(next),true),button('All beginner lessons',pathMenu));
  hero.append(actions);main.append(hero);
  const cards=element('div','','grid');
  paths.forEach(([area,title,desc],i)=>{
    const p=nextPrimer(i),card=element('section','','card');
    card.append(element('p',area,'label'),element('h2',title),element('p',desc),button(p?'Learn '+area:'Review '+area,()=>openPrimer(p||primers.find(x=>x.track===i))));
    cards.append(card);
  });
  main.append(cards);
  return true;
}
function foundationIndex(){
  const next=nextPrimer(),done=primers.filter(learned).length;
  const top=element('section','','card');
  top.append(element('p',done+' of '+primers.length+' beginner lessons complete','label'),element('h2','Start with the basics'),
    element('p','Choose a path below. Quant develops math skills, Verbal builds reading skills and Writing teaches you to defend a position. You can switch paths at any time.'));
  if(next)top.append(button((learner.lastPrimer?'Continue · ':'Begin · ')+next.title,()=>openPrimer(next),true));
  const search=element('input');search.type='search';search.placeholder='Try ratios, evidence or thesis';
  const label=element('label','Find a topic or definition','library-search');label.append(search);
  const list=element('div','','grid');
  function show(){
    list.replaceChildren();
    paths.forEach(([area,title,desc],i)=>{
      const pool=primers.filter(p=>p.track===i);
      const matches=pool.filter(p=>[area,p.title,p.idea,p.term,p.meaning,p.example].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()));
      if(!matches.length)return;
      const part=element('section','','card path-list');
      part.append(element('p',area+' · '+pool.filter(learned).length+' / '+pool.length,'label'),element('h2',title));
      for(const p of matches){
        const row=button('',()=>openPrimer(p));
        row.append(element('strong',p.title),element('small',(learned(p)?'Completed · ':'')+p.term));
        part.append(row);
      }
      list.append(part);
    });
    if(!list.childElementCount)list.append(element('p','No match here. Try a shorter term or search the short lessons.'));
  }
  search.oninput=show;show();
  main.append(top,label,list,button('Explore all '+courseIndex.length+' course lessons',()=>{learningView='lessons';go('Learn')}));
}
function primerLab(p){
  const box=element('section','','lesson-example primer-lab');
  if(p.id==='fractions'||p.id==='averages'||p.id==='polygons'){
    const fraction=p.id==='fractions',mean=p.id==='averages';
    const input=element('input');input.type='range';input.min=mean?14:1;input.max=mean?104:fraction?8:10;input.value=mean?54:fraction?6:6;
    const label=element('label',mean?'Change the longest commute':fraction?'Change the number of shaded pieces':'Change the width of a four-metre room');
    label.append(input);
    const picture=element('div','','primer-picture'),out=element('output');
    picture.setAttribute('aria-hidden','true');
    input.oninput=()=>{
      const n=Number(input.value);picture.replaceChildren();
      if(mean){
        picture.className='primer-picture commute';
        for(const minutes of [10,11,12,13,n]){
          const bar=element('span');bar.style.height=(minutes/104*100)+'%';bar.textContent=minutes;picture.append(bar);
        }
        out.textContent='Mean '+Number(((46+n)/5).toFixed(1))+' min · Median 12 min';
      }else{
        picture.style.gridTemplateColumns='repeat('+(fraction?8:n)+',1fr)';
        if(!fraction)picture.style.width=n*10+'%';
        for(let i=0;i<(fraction?8:n*4);i++)picture.append(element('span','',i<n||!fraction?'filled':''));
        out.textContent=fraction?n+'/8 = '+n/8+' = '+n*12.5+'%':n+' m × 4 m · Area '+4*n+' m² · Perimeter '+(2*n+8)+' m';
      }
    };
    input.oninput();box.append(label,picture,out);
  }else if(p.id==='read-main'||p.id==='read-tone'||p.id==='writing-sample'){
    box.append(element('h3','Read sentence by sentence'),element('p','Select a sentence to see what it contributes.'));
    const lines=p.id==='writing-sample'?p.steps:p.example.match(/[^.]+\./g);
    const reasons=p.id==='writing-sample'?['Concession · This acknowledges the criticism.','Shared goal · Both sides want meaningful work.','Response · These conditions address the risk.']:p.id==='read-tone'?['Reported view · These words belong to critics.','Author’s view · Praise comes first. Notice how “though” introduces a limit.']:p.steps;
    lines.forEach((line,i)=>{
      const d=element('details','','lesson-check');d.append(element('summary',line.trim()),element('p',reasons[i]));box.append(d);
    });
  }else return null;
  return box;
}
function primerAudio(p){
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return null;
  const synth=window.speechSynthesis;
  const speak=button('Listen to lesson',()=>{
    if(active){stop();return;}
    active=true;speak.textContent='Stop reading';
    const lines=[p.title,p.idea,p.term,p.meaning,p.example,...p.steps,p.trap].flatMap(line=>line.split(/(?<=[.!?])\s+/));
    const read=()=>{
      if(!active)return;
      if(!lines.length){active=false;speak.textContent='Listen again';return;}
      const voice=new SpeechSynthesisUtterance(lines.shift());voice.lang='en-US';voice.rate=.93;
      voice.onend=read;voice.onerror=()=>{if(active){active=false;speak.textContent='Audio unavailable · Retry';}};
      synth.speak(voice);
    };
    read();
  });
  let active=false;
  function stop(){if(active){active=false;synth.cancel();speak.textContent='Listen to lesson';}}
  leavePage=stop;return speak;
}
function openPrimer(p){
  go('Learn',()=>{
    const book=learner.foundations ||= {},record=book[p.id] ||= {};
    learner.lastPrimer=p.id;save();
    const card=element('article','','primer'),track=paths[p.track],unit=primers.filter(x=>x.track===p.track);
    const nav=element('div','','actions'),audio=primerAudio(p);
    nav.append(button('← All beginner lessons',pathMenu));nav.append(pinLesson(record),button('My notebook',openNotebook));if(audio)nav.append(audio);
    card.append(nav,element('p',track[0]+' · Lesson '+(unit.indexOf(p)+1)+' of '+unit.length,'label'),element('h1',p.title),element('p',p.idea,'intro-text'));
    const term=element('div','','course-note');term.append(element('strong',p.term+' '),element('p',p.meaning));card.append(term);
    const course=courseById.get(p.id).content;
    const hint=element('details','','lesson-check');
    hint.open=learner.language==='English + Nepali';
    const ne=element('p',nepaliPrimer[p.id]);ne.lang='ne';
    hint.append(element('summary','नेपालीमा बुझ्नुहोस् · Explain in Nepali'),ne);card.append(hint);
    card.append(element('h2','Follow the example'),element('blockquote',p.example));
    const steps=element('ol'),control=element('div','','actions');
    const reveal=()=>{
      const i=steps.childElementCount;
      if(i<p.steps.length)steps.append(element('li',p.steps[i]));
      if(steps.childElementCount===p.steps.length)control.replaceChildren();
      else more.textContent='Show step '+(steps.childElementCount+1)+' of '+p.steps.length;
    };
    const more=button('Next step',reveal,true);
    control.append(more,button('Show all steps',()=>{while(steps.childElementCount<p.steps.length)reveal();}));
    reveal();card.append(steps,control);
    const lab=primerLab(p);if(lab)card.append(lab);
    card.append(element('h3','Watch for this'),element('p',p.trap));
    card.append(conceptPanel(p,record));
    const reflection=element('section','','lesson-example');
    const label=element('label',p.recall),note=element('textarea');
    note.value=record.note||'';note.maxLength=1500;note.placeholder='Optional · Write your explanation here';
    note.oninput=()=>{record.note=note.value;save();};
    label.append(note);
    const answer=element('details');answer.append(element('summary','Compare with a sample explanation'),element('p',p.model));
    reflection.append(element('h2','Explain it in your own words'),label,answer);card.append(reflection);
    const end=element('div','','actions');
    const finish=button(record.done?'Completed':'Mark as learned',()=>{
      record.done=true;record.due ??= afterDays(1);save();finish.disabled=true;finish.textContent='Completed';
    },true);
    finish.disabled=!!record.done;
    const next=unit[unit.indexOf(p)+1];
    end.append(finish,next?button('Next · '+next.title,()=>openPrimer(next)):button('Choose another path',pathMenu));
    card.append(end,element('h2','Go deeper'));
    const links=element('div','','actions');
    links.append(button(course.title,()=>openCourseLesson(p.id)));
    const video=visualLessons.find(v=>v.topic===course.practice||(course.practice==='writing'&&v.topic==='issue'));
    if(video)links.append(button('Watch · '+video.title,()=>visualOpen(video)));
    const source=element('a','Official ETS '+track[0]+' examples ↗');
    source.href='https://www.ets.org/gre/test-takers/general-test/prepare/content/'+track[3];source.target='_blank';source.rel='noopener noreferrer';
    card.append(links,element('p','These teaching examples are original. Explore official questions and guidance separately.','muted'),source);
    tutorPanel(card,{mode:'coach',topic:p.title,prompt:[p.idea,p.example,...p.steps].join(' ')});
    main.append(card);
  });
}
