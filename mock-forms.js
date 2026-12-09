'use strict';
// Mock forms 3 and 4: original questions in the current GRE format. Verbal adds longer passages,
// select-in-passage and select-all reading questions, and five-choice single-blank completions.
// Quant sections mix comparisons, five-choice items, select-all, numeric entry and a shared data table.

let mockOrder=0;
// Rotate choices so correct answers do not always sit in the same position.
function rotated(options,keys){
  const shift=(mockOrder++)%options.length;
  return [[...options.slice(shift),...options.slice(0,shift)],keys.map(key=>(key-shift+options.length)%options.length)];
}
function rc(id,topic,level,passage,prompt,options,keys,explanation){
  const [list,key]=rotated(options,keys);
  return choice(id,topic,level,prompt,list,key,explanation,{passage,...(keys.length>1||options.length===3?{multiple:true}:{})});
}
function sentencePick(id,level,sentences,prompt,key,explanation){
  return {id,topic:'structure',level,prompt,type:'sentence',sentences,passage:sentences.join(' '),key:[key],explanation};
}
function single(id,level,prompt,options,key,explanation){
  const [list,keys]=rotated(options,[key]);
  return choice(id,'completion',level,prompt,list,keys,explanation);
}
function pair(id,level,prompt,options,explanation){
  const [list,keys]=rotated(options,[0,2]);
  return choice(id,'equivalence',level,'Select two. '+prompt,list,keys.sort((a,b)=>a-b),explanation);
}
function multiBlank(id,level,prompt,blanks,explanation){
  const rotatedBlanks=blanks.map(([options,key])=>rotated(options,[key]));
  return choice(id,'multiblank',level,prompt,null,rotatedBlanks.map(([,keys])=>keys[0]),explanation,{type:'blanks',blanks:rotatedBlanks.map(([list])=>list)});
}
const selectAll='Consider each of the choices separately and select all that apply. ';
const qcItem=(id,level,prompt,key,explanation)=>choice(id,'comparison',level,prompt,comparisons,[key],explanation);
const mcItem=(id,topic,level,prompt,options,key,explanation,extra={})=>choice(id,topic,level,prompt,options,[key],explanation,extra);
const manyItem=(id,topic,level,prompt,options,keys,explanation,extra={})=>choice(id,topic,level,prompt+' Indicate all such answers.',options,keys,explanation,{multiple:true,...extra});
const entry=(id,topic,level,prompt,answer,explanation,extra={})=>({...numeric(id,topic,level,prompt,answer,explanation),...extra});

// ---------- Mock 3 ----------
const notebooks=[
  'For much of the twentieth century, historians of science treated the laboratory notebook as a private record, useful mainly for dating discoveries.',
  'More recent work reads notebooks differently: as places where researchers rehearsed arguments they expected to face.',
  'Entries anticipate objections, test alternative explanations, and sometimes record experiments that were never meant to succeed but to rule out a rival account.',
  'On this view, the notebook is less a diary than a draft of persuasion.',
  'The revision has costs.',
  'If every entry is read as strategic, historians risk attributing to scientists a foresight they did not possess; much of what a notebook records is simply confusion.',
  'The most careful recent studies therefore distinguish entries whose later use can be documented from those that left no trace in publications or correspondence.'
];
const notebookText=notebooks.join(' ');
const bees='Some ecologists argue that urban parks act as refuges for pollinators displaced by farmland expansion. A survey of bees in one city found more species in parks than on surrounding farms. Yet the survey sampled parks in late spring, when flowering is heaviest, and farms in midsummer, after most crops had bloomed.';
const lights='Town officials note that since the town replaced its streetlights with brighter LED fixtures, reported nighttime burglaries have fallen by 20 percent. They conclude that brighter lighting deters burglars.';
const reefs=[
  'Coral reefs are often described as fragile, and in one sense the description is accurate: a few weeks of unusually warm water can cause corals to expel the algae that feed them.',
  'Yet reefs have also survived dramatic changes in sea level and temperature over hundreds of thousands of years.',
  'The apparent paradox dissolves once one distinguishes individual colonies from reef systems.',
  'Individual colonies may die quickly, but a reef system can recover if larvae from distant, undamaged reefs are able to settle on it.',
  'The danger posed by current warming is therefore less the loss of any single reef than simultaneous damage to many reefs, which removes the sources of larvae on which recovery depends.'
];
const reefText=reefs.join(' ');
const radio='In the 1920s, many radio stations broadcast live music performed in their own studios. Recorded music was available, but early recordings sounded noticeably worse over the air, and some listeners regarded playing them as a kind of deception. As recording quality improved, stations shifted toward records, which cost far less than paying musicians. The change was not simply technological: it depended on audiences coming to accept recorded sound as a legitimate substitute for performance.';
const archives='Archivists sometimes face a choice between digitizing a fragile document, which requires handling it, and leaving it untouched, which preserves it but limits access. Some archives now photograph such documents only once, at the highest available resolution, so that later users need never request the original.';
const breaks='A study found that employees who took regular short breaks reported higher job satisfaction than employees who did not. A manager concludes that requiring all employees to take short breaks will raise job satisfaction.';
const lighting=[
  'Economists have long assumed that when a good becomes cheaper to produce, consumers benefit chiefly through lower prices.',
  'Studies of nineteenth-century lighting complicate this picture.',
  'As gas and then electric lighting reduced the cost of illumination by orders of magnitude, households did not spend less on light; they consumed vastly more of it, reading and working into hours that had previously been dark.',
  'Conventional price indexes, which track the cost of a fixed basket of goods, registered little of this change, because they compared the price of candles with the price of candles rather than the price of light with the price of light.',
  'The resulting measures, some historians argue, understate real gains in living standards during the period by a wide margin.',
  'Critics of this argument accept the mismeasurement but question its scale.',
  'Much of the additional light, they note, went to uses such as advertising and decoration, whose contribution to well-being is harder to assess than the extension of the working or reading day.',
  'The dispute is thus less about whether the indexes erred than about how to value what the indexes missed.'
];
const lightingText=lighting.join(' ');
const serials='Literary scholars once dismissed the serialized fiction of the nineteenth century as hurried work, shaped by deadlines rather than design. Recent critics have reversed the judgment, arguing that serialization encouraged formal innovation: authors learned to end installments on unresolved questions and to adjust plots in response to readers’ letters. This revaluation, however, sometimes credits authors with control they lacked. Publishers frequently cut or rearranged installments to fit the space available, so features now praised as deliberate may reflect editorial necessity.';
const deepSea='Because many deep-sea fish produce their own light, biologists once assumed that bioluminescence evolved mainly to attract mates. Genetic studies now indicate that the trait arose independently dozens of times, often in species whose light organs face downward, a placement that makes a fish harder to see from below against the faint light from the surface.';
const philosophy='Over the past decade, the number of students majoring in philosophy at a university fell by a third, while enrollment in philosophy courses taken as electives rose. The department chair argues that students’ interest in philosophy has increased.';

const formThreeVerbal={
  v1:[
    single('mock-c-v1-1',1,'Critics who expected the sequel to be a mere ___ of the original were surprised to find that it reworked the earlier film’s premise into something genuinely new.',['rehash','critique','refinement','parody','prequel'],0,'“Mere” and the contrast with “genuinely new” point to a repetition of old material.'),
    multiBlank('mock-c-v1-2',1,'Although the senator was known for her (i) ___ speeches, her remarks at the hearing were notably (ii) ___, consisting of a few short sentences delivered without flourish.',[[['florid','terse','candid'],0],[['expansive','laconic','combative'],1]],'“Although” sets up a contrast: elaborate speeches versus a few short sentences.'),
    multiBlank('mock-c-v1-3',1,'The historian’s account is (i) ___ rather than exhaustive: she (ii) ___ the minor episodes in order to keep attention on the decisive events.',[[['selective','polemical','derivative'],0],[['elaborates','omits','invents'],1]],'The opposite of exhaustive is selective, and keeping focus requires leaving minor episodes out.'),
    multiBlank('mock-c-v1-4',2,'Early reviewers found the novel’s structure (i) ___, but later readers came to see the apparent disorder as (ii) ___: each digression, it turned out, (iii) ___ a theme the main plot leaves unstated.',[[['haphazard','conventional','austere'],0],[['accidental','deliberate','superficial'],1],[['obscures','abandons','develops'],2]],'“Apparent disorder” follows “haphazard”; later readers saw a plan, because each digression develops a theme.'),
    rc('mock-c-v1-5','structure',1,notebookText,'The passage is primarily concerned with',['describing a change in how historians interpret a type of source and noting a limitation of the new approach','arguing that laboratory notebooks are unreliable for dating discoveries','explaining why scientists stopped keeping private records','defending the older view of notebooks against recent criticism','comparing notebooks with published papers as evidence of scientific confusion'],[0],'The passage presents the newer reading of notebooks and then its cost.'),
    rc('mock-c-v1-6','inference',1,notebookText,selectAll+'The passage suggests that the “most careful recent studies” would',['treat an entry as strategic only when its later use can be documented','regard some notebook entries as records of confusion rather than rehearsed argument','reject the idea that notebooks ever served persuasive purposes'],[0,1],'They separate documented, strategic entries from the rest, which may be confusion. They do not reject the persuasive reading altogether.'),
    sentencePick('mock-c-v1-7',1,notebooks,'Select the sentence that describes the specific error the newer reading can lead historians to make.',5,'The sixth sentence names the error: attributing foresight scientists did not have.'),
    pair('mock-c-v1-8',1,'The mayor’s ___ manner at the press conference surprised reporters who had expected her to be evasive.',['forthright','guarded','candid','cryptic','aloof','rehearsed'],'The surprise is that she was open; forthright and candid both mean that.'),
    pair('mock-c-v1-9',1,'Because the data set was ___, the researchers were cautious about generalizing from it.',['meager','robust','sparse','diverse','current','accurate'],'Caution about generalizing fits too little data: meager and sparse.'),
    rc('mock-c-v1-10','inference',1,bees,'The author mentions the timing of the samples most likely in order to',['suggest that the comparison may overstate the parks’ advantage','show that farms support more bee species than parks','explain why ecologists study pollinators in cities','argue that crops bloom earlier than park plants','question whether bees can survive in urban areas'],[0],'Parks were sampled at peak flowering and farms after bloom, which favors parks.'),
    pair('mock-c-v1-11',1,'Far from being ___, the committee’s final report recommended sweeping changes to the program.',['timid','radical','cautious','lengthy','ambiguous','overdue'],'“Far from” contrasts with sweeping changes: timid and cautious.'),
    rc('mock-c-v1-12','inference',1,lights,'Which of the following, if true, most seriously weakens the officials’ conclusion?',['During the same period, the town doubled its nighttime police patrols.','LED fixtures cost less to operate than the old streetlights.','Some residents complained that the new lights were too bright.','Burglaries in the town had been rising for several years before the change.','Neighboring towns that kept their old lights saw no change in burglaries.'],[0],'Doubled patrols offer another cause for the drop. The last choice would strengthen the conclusion.')
  ],
  v2low:[
    single('mock-c-v2l-1',1,'The guide’s instructions were so ___ that even first-time visitors found the trail without difficulty.',['lucid','terse','ornate','sporadic','ambivalent'],0,'Instructions that let anyone find the trail are clear: lucid.'),
    single('mock-c-v2l-2',1,'Despite the company’s ___ public statements, its internal emails showed that executives were deeply worried about the product.',['anxious','sanguine','evasive','apologetic','belated'],1,'“Despite” contrasts public statements with private worry, so the statements were optimistic: sanguine.'),
    multiBlank('mock-c-v2l-3',1,'The new regulation was meant to (i) ___ paperwork, but in practice it (ii) ___ it by requiring a second form for every application.',[[['streamline','document','standardize'],0],[['reduced','doubled','concealed'],1]],'The intent was to simplify; a second form for every application doubled the paperwork.'),
    multiBlank('mock-c-v2l-4',1,'The scientist was (i) ___ about her early results, declining to announce them until other laboratories had (ii) ___ them.',[[['boastful','reticent','careless'],1],[['replicated','dismissed','funded'],0]],'Declining to announce shows reticence; she waited for other labs to replicate the results.'),
    rc('mock-c-v2l-5','structure',1,reefText,'The author mentions the survival of reefs over “hundreds of thousands of years” primarily to',['present evidence that seems to conflict with the description of reefs as fragile','show that current warming poses no real danger','explain how corals expel the algae that feed them','argue that individual colonies live for very long periods','suggest that sea levels have changed less than once thought'],[0],'The survival record sets up the “apparent paradox” with fragility.'),
    rc('mock-c-v2l-6','reading',1,reefText,'According to the passage, a damaged reef system is most likely to recover when',['undamaged reefs elsewhere can supply larvae','water temperatures rise for only a few weeks','individual colonies avoid expelling their algae','sea levels remain constant','many reefs are damaged at the same time'],[0],'The fourth sentence says recovery depends on larvae from distant, undamaged reefs.'),
    sentencePick('mock-c-v2l-7',1,reefs,'Select the sentence that introduces the distinction the author uses to explain the paradox.',2,'The third sentence distinguishes individual colonies from reef systems.'),
    pair('mock-c-v2l-8',1,'The professor’s lectures were notoriously ___, wandering from topic to topic without apparent plan.',['digressive','rigorous','rambling','concise','popular','technical'],'Wandering from topic to topic is digressive or rambling.'),
    pair('mock-c-v2l-9',1,'The treaty’s language was deliberately ___, allowing each side to claim it had prevailed.',['ambiguous','precise','equivocal','hostile','archaic','binding'],'Language both sides can read as a win is ambiguous or equivocal.'),
    rc('mock-c-v2l-10','reading',1,radio,'Which of the following best states the main point of the passage?',['The shift to recorded music on radio depended on changes in both technology and attitudes.','Radio stations in the 1920s could not afford to pay musicians.','Live music on radio sounded worse than recorded music.','Listeners preferred recorded music from the start.','Recording technology stopped improving after the 1920s.'],[0],'The last sentence says the change was not simply technological; acceptance mattered too.'),
    rc('mock-c-v2l-11','inference',1,radio,selectAll+'The passage indicates which of the following about recorded music on early radio?',['Its sound quality was a drawback.','Some listeners viewed its use as misleading.','It cost more than live performance.'],[0,1],'Early recordings sounded worse and some saw them as deception. Records cost less, not more.'),
    pair('mock-c-v2l-12',1,'The young chess player’s ___ was evident: she studied openings for hours every day.',['diligence','arrogance','industry','talent','indifference','luck'],'Hours of daily study show diligence or industry.'),
    pair('mock-c-v2l-13',1,'The critic’s review was ___, praising nothing and condemning nearly everything.',['scathing','balanced','withering','tepid','glowing','cursory'],'Condemning nearly everything is scathing or withering.'),
    rc('mock-c-v2l-14','reading',1,archives,'The practice described in the last sentence is designed to',['limit handling of fragile documents while still allowing access to their contents','replace all original documents with copies','reduce the cost of photographing documents','prevent users from studying fragile documents','determine which documents are fragile'],[0],'One high-quality photograph means the original need not be handled again.'),
    rc('mock-c-v2l-15','inference',1,breaks,'The manager’s conclusion depends on which of the following assumptions?',['The breaks themselves, rather than some other difference between the two groups, account for the higher satisfaction.','Most employees already take short breaks.','Job satisfaction is the most important measure of productivity.','Employees who take breaks work fewer hours overall.','Short breaks are more effective than long breaks.'],[0],'A required policy only helps if the breaks cause the satisfaction.')
  ],
  v2high:[
    single('mock-c-v2h-1',2,'The biographer avoids both hagiography and ___: she neither idealizes her subject nor dwells only on his failings.',['iconoclasm','denigration','chronology','pedantry','sentimentality'],1,'The blank pairs with “dwells only on his failings”: denigration.'),
    multiBlank('mock-c-v2h-2',2,'The theory’s appeal lay in its (i) ___: a single principle seemed to account for phenomena that had previously required a (ii) ___ of separate explanations.',[[['parsimony','novelty','obscurity'],0],[['paucity','profusion','synthesis'],1]],'One principle replacing many explanations is parsimony; before, there was a profusion of them.'),
    multiBlank('mock-c-v2h-3',2,'Though the treaty was hailed as a (i) ___ achievement, its provisions were so (ii) ___ that each signatory could read into them whatever it wished, and its practical effect was accordingly (iii) ___.',[[['landmark','modest','dubious'],0],[['stringent','elastic','explicit'],1],[['profound','immediate','negligible'],2]],'“Though” contrasts high praise with elastic provisions that had little effect.'),
    multiBlank('mock-c-v2h-4',2,'Her colleagues mistook her (i) ___ for indifference; in fact she was weighing every proposal with unusual care before (ii) ___ an opinion.',[[['deliberation','enthusiasm','impatience'],0],[['retracting','venturing','disguising'],1]],'Careful weighing is deliberation, and it comes before offering, or venturing, an opinion.'),
    rc('mock-c-v2h-5','structure',2,lightingText,'The primary purpose of the passage is to',['examine a problem in measuring the benefits of cheaper production and a disagreement about its size','argue that nineteenth-century households spent too much on lighting','show that price indexes are reliable measures of living standards','explain why gas lighting replaced candles','defend economists’ assumption about lower prices'],[0],'The passage explains the measurement problem and then the dispute about its scale.'),
    rc('mock-c-v2h-6','reading',2,lightingText,'According to the passage, conventional price indexes missed much of the change in lighting because they',['tracked the prices of specific products rather than the cost of the service those products provided','ignored the cost of gas and electricity entirely','were calculated only for wealthy households','counted spending on advertising as a lighting cost','were revised too often to show long-term trends'],[0],'They compared candles with candles, not the price of light itself.'),
    rc('mock-c-v2h-7','inference',2,lightingText,selectAll+'The critics mentioned in the passage would most likely agree that',['conventional indexes failed to capture some gains from cheaper lighting','not every additional use of light contributed equally clearly to well-being','living standards in the period were understated by a wide margin'],[0,1],'They accept the mismeasurement but doubt its scale, so they reject “a wide margin”.'),
    sentencePick('mock-c-v2h-8',2,lighting,'Select the sentence that gives the critics’ reason for doubting how large the error was.',6,'The seventh sentence explains that much of the extra light went to uses that are hard to value.'),
    pair('mock-c-v2h-9',2,'The senator’s reputation for ___ made her sudden reversal on the issue all the more startling.',['consistency','volatility','steadfastness','eloquence','pragmatism','ambition'],'A reversal startles most when one is known for consistency or steadfastness.'),
    pair('mock-c-v2h-10',2,'The essay’s argument is ___: each step follows so directly from the last that objections are hard to find.',['cogent','tendentious','compelling','discursive','speculative','elliptical'],'A tightly reasoned argument is cogent or compelling.'),
    rc('mock-c-v2h-11','structure',2,serials,'The author’s attitude toward the recent critics is best described as',['qualified agreement','unreserved admiration','dismissive contempt','puzzled neutrality','reluctant hostility'],[0],'The author accepts the revaluation but warns that it sometimes goes too far.'),
    rc('mock-c-v2h-12','inference',2,serials,'Which of the following, if true, would most strengthen the author’s concern about the revaluation?',['Surviving manuscripts show that several celebrated installment endings were created when editors divided a longer chapter.','Many readers wrote letters to authors of serialized novels.','Some serialized novels were later published as single volumes.','Authors of serialized fiction often worked under tight deadlines.','Recent critics have studied a wide range of serialized novels.'],[0],'Evidence that praised endings came from editors supports the worry about credit for control.'),
    pair('mock-c-v2h-13',2,'Though the proposal was ___ at first, the board gradually came to see its merits.',['derided','embraced','ridiculed','adopted','amended','ignored'],'“Though” contrasts early scorn with later approval: derided and ridiculed.'),
    rc('mock-c-v2h-14','inference',2,deepSea,'The passage suggests that downward-facing light organs are most consistent with which function?',['concealment from predators below','attracting mates','illuminating prey on the sea floor','communication between species','signaling to fish above'],[0],'Light facing down blends with faint light from above, hiding the fish from below.'),
    rc('mock-c-v2h-15','inference',2,philosophy,'Which of the following, if true, most supports the chair’s argument?',['The university did not add any requirement that would oblige students to take philosophy courses.','Total enrollment at the university rose over the decade.','Other humanities departments also lost majors.','Philosophy majors take more philosophy courses than other students do.','The department hired two new professors.'],[0],'Ruling out a new requirement makes the rise in electives a better sign of interest. Rising total enrollment would weaken it.')
  ]
};

// ---------- Mock 4 ----------
const invaders=[
  'When a new species arrives in an ecosystem, ecologists often describe its success in terms of what it brings: a novel weapon, a faster growth rate, an ability to tolerate drought.',
  'An alternative explanation focuses on what the newcomer leaves behind.',
  'Many invasive plants arrive without the insects and fungi that attacked them in their native range, and, freed from these enemies, they can devote more resources to growth.',
  'The “enemy release” hypothesis predicts that an invader’s advantage should fade as local enemies adapt to it.',
  'Some long-established invaders do appear to have lost ground in this way, but others remain dominant after more than a century, suggesting that enemy release cannot be the whole story.'
];
const invaderText=invaders.join(' ');
const bridges='Stone bridges built in ancient Rome are still in use, while many concrete bridges built in the twentieth century already need repair. The difference is sometimes taken as evidence that Roman engineers knew secrets modern engineers have lost. But the comparison is skewed: the Roman bridges that survive are only those built well enough to last, while the failures disappeared long ago.';
const gardens='A city found that neighborhoods with more community gardens have lower rates of childhood obesity. The city plans to reduce childhood obesity by building gardens in neighborhoods that lack them.';
const sleep=[
  'Sleep researchers have long known that people deprived of sleep perform worse on tests of attention.',
  'Less obvious is that sleep-deprived people are often poor judges of their own impairment.',
  'In several studies, participants kept awake for a full night rated themselves as only slightly affected, even as their reaction times slowed markedly.',
  'The mismatch has practical consequences: workers who believe they are alert may decline to rest even when their performance has deteriorated.'
];
const sleepText=sleep.join(' ');
const railroads='Many small towns in the nineteenth century competed to attract a railroad line, offering land and money to railroad companies. Towns that succeeded usually grew, while those that were bypassed often declined. Historians caution, however, that railroads tended to choose towns that were already growing, so part of the apparent effect of the railroad on growth may reflect the railroads’ choices rather than their influence.';
const dance='Honeybees returning to the hive perform a “waggle dance” whose angle indicates the direction of a food source relative to the sun. Because the sun moves across the sky, a bee that dances an hour after finding food must adjust the angle. Observations show that bees do so, even when they have spent that hour inside the dark hive.';
const cereal='Sales of a brand of cereal rose 15 percent in the month after the company redesigned its box. The marketing director concludes that the new design caused the increase.';
const printing=[
  'The standard account of the printing press holds that it spread literacy by making books cheap.',
  'Recent scholarship complicates the causal story.',
  'Literacy rates in several regions began rising decades before presses became common there, driven by the needs of merchants and local administrators for written records.',
  'In these places the press may have responded to an existing demand for reading material as much as it created one.',
  'Yet the revisionist view has its own difficulty.',
  'The early demand for literacy was concentrated in a small professional class, and the much broader growth of reading in later centuries is hard to explain without the low prices that printing made possible.',
  'A plausible synthesis is that rising literacy and printing reinforced each other, with the direction of influence shifting over time.'
];
const printingText=printing.join(' ');
const colors='Linguists once believed that a language’s vocabulary for colors developed in a fixed order, beginning with black and white and adding red before green or blue. Later fieldwork found languages that do not fit the sequence, and some researchers concluded that color vocabulary reflects cultural needs rather than a universal pattern. Others reply that the exceptions are few and that the broad tendency remains striking even if it is not a law.';
const returns='Some museums have begun returning artifacts to the countries where they were made. Critics argue that returned objects will be seen by fewer visitors. Supporters respond that the number of viewers is not the only measure of an artifact’s value; its meaning for the community that produced it also matters.';
const tea='Researchers found that people who drink green tea daily have lower rates of heart disease than people who do not. They conclude that green tea protects against heart disease.';

const formFourVerbal={
  v1:[
    single('mock-d-v1-1',1,'The committee’s decision seemed ___ to outsiders, but members insisted it followed directly from rules they had adopted a year earlier.',['arbitrary','inevitable','unanimous','provisional','overdue'],0,'The contrast is with following directly from rules: to outsiders it looked arbitrary.'),
    single('mock-d-v1-2',1,'Rather than ___ the opposing evidence, the author addresses it directly and explains why it does not undermine her thesis.',['examining','sidestepping','presenting','citing','weighing'],1,'“Rather than” contrasts with addressing it directly: sidestepping.'),
    multiBlank('mock-d-v1-3',1,'The documentary is (i) ___ in its research but (ii) ___ in its conclusions, which go well beyond what its evidence supports.',[[['meticulous','cursory','derivative'],0],[['measured','overreaching','tentative'],1]],'“But” contrasts careful research with conclusions that go too far.'),
    multiBlank('mock-d-v1-4',2,'Initially (i) ___ by the scale of the archive, the researchers soon found that a simple (ii) ___ allowed them to (iii) ___ the documents into manageable groups.',[[['daunted','unmoved','encouraged'],0],[['obstacle','heuristic','ambiguity'],1],[['scatter','sort','conceal'],2]],'A huge archive is daunting at first; a rule of thumb, a heuristic, lets them sort it.'),
    rc('mock-d-v1-5','structure',1,invaderText,'The passage is primarily concerned with',['presenting a hypothesis about invasive species and evidence bearing on its limits','arguing that invasive species harm ecosystems','describing how ecologists measure plant growth','explaining why insects attack native plants','rejecting the idea that newcomers bring novel traits'],[0],'The passage explains enemy release and ends with evidence that it is not the whole story.'),
    rc('mock-d-v1-6','inference',1,invaderText,selectAll+'According to the passage, the enemy release hypothesis',['attributes an invader’s success partly to the absence of its usual enemies','predicts that an invader’s advantage may decline over time','is contradicted by every long-established invader'],[0,1],'Some long-established invaders did lose ground, so it is not contradicted by every one.'),
    sentencePick('mock-d-v1-7',1,invaders,'Select the sentence that presents evidence suggesting the hypothesis is incomplete.',4,'The last sentence notes invaders still dominant after a century.'),
    pair('mock-d-v1-8',1,'The explorer’s journal is remarkably ___, recording even minor events in exhaustive detail.',['thorough','sporadic','comprehensive','vivid','brief','unreliable'],'Exhaustive detail is thorough or comprehensive.'),
    pair('mock-d-v1-9',1,'The company’s ___ response to the complaint only angered customers further.',['dismissive','prompt','cavalier','generous','thoughtful','public'],'A response that angers customers further is dismissive or cavalier.'),
    rc('mock-d-v1-10','inference',1,bridges,'The author’s point about the surviving Roman bridges is that',['they are not a representative sample of Roman construction','they were built with concrete','modern bridges are better designed','Roman engineers kept their methods secret','they need more repair than modern bridges'],[0],'Only the well-built bridges survived, so the sample is skewed.'),
    pair('mock-d-v1-11',1,'After years of ___ funding, the laboratory finally received a grant large enough to replace its equipment.',['meager','lavish','scant','steady','private','annual'],'“Finally” a large grant implies earlier funding was meager or scant.'),
    rc('mock-d-v1-12','inference',1,gardens,'Which of the following, if true, most weakens the reasoning behind the city’s plan?',['Neighborhoods with many gardens also have more parks and more grocery stores selling fresh produce.','Community gardens are inexpensive to build.','Children in the city enjoy gardening.','Obesity rates in the city have been falling.','Some gardens are used mainly by adults.'],[0],'Other features of those neighborhoods could explain the lower obesity rates.')
  ],
  v2low:[
    single('mock-d-v2l-1',1,'The speaker’s jokes fell flat; the audience, expecting a serious lecture, found her humor ___.',['incongruous','hilarious','subtle','timely','original'],0,'Humor that does not fit a serious lecture is incongruous.'),
    single('mock-d-v2l-2',1,'The museum’s new wing is strikingly ___, with bare walls and no decoration to distract from the paintings.',['austere','ornate','cramped','temporary','crowded'],0,'Bare walls and no decoration are austere.'),
    multiBlank('mock-d-v2l-3',1,'Although the plan was (i) ___ on paper, it proved (ii) ___ in practice because it required more staff than the agency had.',[[['sound','flawed','vague'],0],[['workable','unfeasible','inexpensive'],1]],'“Although” contrasts a good plan on paper with one that could not be carried out.'),
    multiBlank('mock-d-v2l-4',1,'The novelist’s early work was (i) ___ by critics, but her later books won (ii) ___ praise.',[[['ignored','celebrated','imitated'],0],[['grudging','widespread','ironic'],1]],'“But” contrasts neglect with broad praise.'),
    rc('mock-d-v2l-5','reading',1,sleepText,'Which of the following best states the main idea of the passage?',['Sleep deprivation impairs both performance and people’s ability to recognize that impairment.','Reaction time is the best measure of sleep deprivation.','Workers should be required to sleep at least eight hours.','Sleep-deprived people overestimate how tired they are.','Attention tests are unreliable.'],[0],'The passage pairs worse performance with poor self-judgment.'),
    rc('mock-d-v2l-6','reading',1,sleepText,'The studies described in the passage found that participants',['underestimated how much their performance had declined','performed better after a night without sleep','refused to take attention tests','accurately predicted their reaction times','slept longer than usual afterward'],[0],'They rated themselves slightly affected while reaction times slowed markedly.'),
    sentencePick('mock-d-v2l-7',1,sleep,'Select the sentence that explains why the finding matters outside the laboratory.',3,'The last sentence gives the practical consequence for workers.'),
    pair('mock-d-v2l-8',1,'The instructions were ___, so the new employees made many mistakes.',['ambiguous','clear','vague','lengthy','written','simple'],'Unclear instructions, ambiguous or vague, lead to mistakes.'),
    pair('mock-d-v2l-9',1,'The athlete’s ___ performance in the final surprised fans who had watched her struggle all season.',['dominant','mediocre','commanding','nervous','brief','delayed'],'After a season of struggle, a dominant or commanding final is the surprise.'),
    rc('mock-d-v2l-10','inference',1,railroads,'The historians’ caution concerns the possibility that',['the link between railroads and growth partly reflects which towns the railroads chose','railroads harmed the towns they served','towns did not offer land to railroads','bypassed towns grew faster than others','railroads were not built until the twentieth century'],[0],'Railroads picked towns already growing, so growth may not be the railroad’s effect.'),
    rc('mock-d-v2l-11','reading',1,railroads,selectAll+'The passage states which of the following?',['Towns offered incentives to railroad companies.','Towns bypassed by railroads often declined.','Railroads avoided towns that were already growing.'],[0,1],'Railroads tended to choose growing towns, the opposite of the third choice.'),
    pair('mock-d-v2l-12',1,'The old map was ___, showing roads that had not existed for decades.',['outdated','accurate','obsolete','detailed','colorful','rare'],'Showing long-gone roads makes it outdated or obsolete.'),
    pair('mock-d-v2l-13',1,'Her argument was so ___ that even her opponents conceded the point.',['persuasive','weak','convincing','long','emotional','recent'],'Opponents conceding implies a persuasive, convincing argument.'),
    rc('mock-d-v2l-14','inference',1,dance,'The observation in the last sentence suggests that bees',['can account for the sun’s movement without seeing it','dance only when the sun is visible','cannot find food after an hour','learn the dance from other species','ignore the position of the sun'],[0],'They adjust the angle even after an hour in the dark hive.'),
    rc('mock-d-v2l-15','inference',1,cereal,'Which of the following, if true, most weakens the director’s conclusion?',['In the same month, the cereal was sold at a reduced price in most stores.','The new box is made of recycled cardboard.','The redesign cost less than expected.','Customers had praised the old design.','Other cereals did not change their boxes.'],[0],'A price cut offers another explanation for higher sales.')
  ],
  v2high:[
    single('mock-d-v2h-1',2,'Far from being ___, the scientist’s claims were carefully hedged, each one qualified by a note on the limits of her data.',['tentative','sweeping','modest','technical','derivative'],1,'“Far from” contrasts with hedged claims: sweeping.'),
    multiBlank('mock-d-v2h-2',2,'The critic’s (i) ___ prose, dense with allusions and subordinate clauses, can (ii) ___ readers unfamiliar with the works she discusses.',[[['limpid','convoluted','spare'],1],[['alienate','enlighten','flatter'],0]],'Dense, allusive prose is convoluted and can alienate newcomers.'),
    multiBlank('mock-d-v2h-3',2,'What seemed to contemporaries an (i) ___ shift in policy was in fact the (ii) ___ of changes that had been accumulating for years; the announcement merely made (iii) ___ what was already true in practice.',[[['abrupt','gradual','minor'],0],[['reversal','culmination','rejection'],1],[['official','uncertain','obsolete'],0]],'It looked sudden but completed years of change; the announcement made it official.'),
    multiBlank('mock-d-v2h-4',2,'Though she is (i) ___ about her own achievements, her memoir is (ii) ___ in its praise of the colleagues who helped her.',[[['self-effacing','boastful','candid'],0],[['grudging','lavish','perfunctory'],1]],'“Though” contrasts modesty about herself with generous praise of others.'),
    rc('mock-d-v2h-5','structure',2,printingText,'The primary purpose of the passage is to',['evaluate competing explanations of a historical relationship and propose a reconciliation','argue that printing had no effect on literacy','describe how printing presses worked','show that merchants opposed the spread of books','defend the standard account against all criticism'],[0],'It weighs the standard and revisionist views, then offers a synthesis.'),
    rc('mock-d-v2h-6','inference',2,printingText,'The passage suggests that the revisionist view would have the most difficulty explaining',['the broad growth of reading among people outside the professional class','why merchants needed written records','why literacy rose before presses were common','the needs of local administrators','why books became cheaper'],[0],'The sixth sentence says broad later growth is hard to explain without cheap printing.'),
    sentencePick('mock-d-v2h-7',2,printing,'Select the sentence that presents evidence against the standard account.',2,'Literacy rising before presses arrived challenges the claim that printing drove it.'),
    rc('mock-d-v2h-8','inference',2,printingText,selectAll+'The author would most likely agree that',['the influence of printing on literacy may have changed over time','demand for reading existed in some places before printing became common','the standard account should be abandoned entirely'],[0,1],'The synthesis keeps part of the standard account, so it is not abandoned.'),
    pair('mock-d-v2h-9',2,'The diplomat’s ___ remarks, which could be read as either praise or criticism, left both delegations uncertain of her position.',['equivocal','forthright','ambiguous','hostile','laudatory','brief'],'Remarks open to two readings are equivocal or ambiguous.'),
    pair('mock-d-v2h-10',2,'The policy was intended to ___ tensions between the two departments, but it only intensified them.',['allay','exacerbate','assuage','reveal','document','ignite'],'“But it only intensified them” means it was meant to calm them: allay or assuage.'),
    rc('mock-d-v2h-11','inference',2,colors,'The “others” mentioned in the last sentence would most likely regard the exceptions as',['insufficient to overturn a general tendency','proof that color vocabulary is entirely cultural','evidence of errors in the fieldwork','irrelevant to the study of language','a reason to abandon the study of color terms'],[0],'They say the exceptions are few and the tendency is still striking.'),
    rc('mock-d-v2h-12','structure',2,colors,'The passage is primarily concerned with',['a debate about whether color vocabulary follows a universal pattern','the history of fieldwork in linguistics','how people perceive the color red','why some languages have few words','the origins of the words for black and white'],[0],'It sets the fixed-order view against the cultural view and a reply.'),
    pair('mock-d-v2h-13',2,'The young senator’s speech was ___, offering sweeping promises but few specifics.',['grandiloquent','understated','bombastic','precise','conciliatory','technical'],'Big promises without substance are grandiloquent or bombastic.'),
    rc('mock-d-v2h-14','structure',2,returns,'The supporters’ response does which of the following?',['challenges an assumption underlying the critics’ argument','concedes that returned objects will be lost','provides attendance figures for museums','argues that museums should charge admission','denies that the objects were made abroad'],[0],'The critics assume value is measured by viewers; supporters reject that.'),
    rc('mock-d-v2h-15','inference',2,tea,'Which of the following, if true, would most strengthen the researchers’ conclusion?',['Among people with similar diets, exercise habits and incomes, daily green-tea drinkers still had lower rates of heart disease.','Green tea is popular in many countries.','Some people who drink green tea develop heart disease.','Black tea contains some of the same compounds as green tea.','Heart disease rates have fallen overall.'],[0],'Holding other factors constant makes green tea a more likely cause.')
  ]
};

// ---------- Quant ----------
const spendingTable={caption:'Household spending at a store, by category (dollars)',columns:['Category','January','February'],rows:[['Groceries',320,280],['Household goods',80,120],['Clothing',100,150]]};
const enrollmentTable={caption:'Students enrolled in three courses',columns:['Course','Year 1','Year 2'],rows:[['Biology',120,150],['Chemistry',80,110],['Physics',50,50]]};
const revenueTable={caption:'Annual revenue of Company X by region (millions of dollars)',columns:['Region','2024','2025'],rows:[['North',40,46],['South',25,30],['West',35,34]]};
const booksTable={caption:'Books sold at a book fair, by type',columns:['Type','Saturday','Sunday'],rows:[['Fiction',60,90],['Nonfiction',40,30],['Children’s',50,80]]};
const rainTable={caption:'Monthly rainfall in two towns (millimeters)',columns:['Month','Town A','Town B'],rows:[['April',80,60],['May',70,90],['June',50,40]]};
const museumTable={caption:'Visitors to a museum (thousands)',columns:['Year','Adults','Children'],rows:[['2022',120,30],['2023',150,45],['2024',165,60]]};

const formThreeQuant={
  q1:[
    qcItem('mock-c-q1-1',1,'x = 3 and y = −2. Quantity A: x² − y². Quantity B: (x − y)².',1,'A is 9 − 4 = 5 and B is 5² = 25.'),
    qcItem('mock-c-q1-2',1,'Quantity A: the average of 18, 22 and 26. Quantity B: the median of 18, 22 and 26.',2,'Both equal 22.'),
    qcItem('mock-c-q1-3',1,'k is a positive integer. Quantity A: k/(k + 1). Quantity B: (k + 1)/(k + 2).',1,'Fractions of the form n/(n + 1) increase with n.'),
    qcItem('mock-c-q1-4',1,'Quantity A: the number of positive divisors of 36. Quantity B: the number of positive divisors of 40.',0,'36 = 2²·3² has 9 divisors; 40 = 2³·5 has 8.'),
    mcItem('mock-c-q1-5','integers',1,'What is the remainder when 2¹⁰ is divided by 7?',['0','1','2','3','4'],2,'2¹⁰ = 1,024 = 7 × 146 + 2.'),
    mcItem('mock-c-q1-6','algebra',1,'If 4x + 3 = 2x + 15, what is the value of 3x?',['6','12','15','18','24'],3,'x = 6, so 3x = 18.'),
    entry('mock-c-q1-7','ratio',1,'A runner completes 3 laps of a 400-meter track in 4 minutes. At this rate, how many meters does the runner cover in 10 minutes?','3000','The rate is 1,200 meters per 4 minutes, or 300 meters per minute.'),
    entry('mock-c-q1-8','table',1,'By what percent did total spending increase from January to February? Enter the number without a percent sign.','10','January totals 500 and February 550; the increase of 50 is 10% of 500.',{table:spendingTable}),
    mcItem('mock-c-q1-9','table',1,'In January, groceries made up what fraction of total spending?',['8/25','2/5','16/25','7/10','4/5'],2,'320/500 = 16/25.',{table:spendingTable}),
    manyItem('mock-c-q1-10','integers',1,'Which of the following are factors of 84?',['6','8','12','14','21'],[0,2,3,4],'84 = 2²·3·7. Only 8 needs 2³.'),
    mcItem('mock-c-q1-11','geometry',1,'In a right triangle, one leg is 5 and the hypotenuse is 13. What is the area of the triangle?',['30','32.5','60','65','78'],0,'The other leg is 12, and ½ × 5 × 12 = 30.'),
    mcItem('mock-c-q1-12','percent',1,'The price of a book rose from $40 to $50. By what percent did the price increase?',['10%','20%','25%','30%','50%'],2,'The increase of 10 is 25% of 40.')
  ],
  q2low:[
    qcItem('mock-c-q2l-1',1,'Quantity A: 3/4 of 60. Quantity B: 4/5 of 55.',0,'45 versus 44.'),
    qcItem('mock-c-q2l-2',1,'The perimeter of a square is 24. Quantity A: the area of the square. Quantity B: 36.',2,'The side is 6, so the area is 36.'),
    qcItem('mock-c-q2l-3',1,'a > b. Quantity A: a − b. Quantity B: b − a.',0,'A is positive and B is negative.'),
    qcItem('mock-c-q2l-4',1,'x is an integer and 2 < x < 5. Quantity A: x². Quantity B: 10.',3,'x = 3 gives 9 and x = 4 gives 16.'),
    qcItem('mock-c-q2l-5',1,'Quantity A: 25% of 25% of 400. Quantity B: 25.',2,'25% of 400 is 100, and 25% of 100 is 25.'),
    mcItem('mock-c-q2l-6','data',1,'The mean of five numbers is 12. If one of the numbers, 20, is removed, what is the mean of the remaining four?',['8','9','10','11','12'],2,'The total falls from 60 to 40, and 40/4 = 10.'),
    mcItem('mock-c-q2l-7','ratio',1,'If 3 pens cost $4.50, how much do 7 pens cost at the same price per pen?',['$9.00','$10.00','$10.50','$11.25','$13.50'],2,'Each pen costs $1.50.'),
    entry('mock-c-q2l-8','percent',1,'A store sells a shirt for $36 after a 10% discount. What was the original price, in dollars?','40','36 is 90% of the original, and 36 ÷ 0.9 = 40.'),
    mcItem('mock-c-q2l-9','table',1,'Which course had the greatest percent increase in enrollment from Year 1 to Year 2?',['Biology','Chemistry','Physics','Biology and Chemistry equally','None of the courses increased'],1,'Biology rose 25%, Chemistry 37.5% and Physics 0%.',{table:enrollmentTable}),
    entry('mock-c-q2l-10','table',1,'In Year 2, what percent of the students in these three courses were in Biology? Give your answer to the nearest whole percent.','48','150 of 310 students is about 48.4%.',{table:enrollmentTable}),
    manyItem('mock-c-q2l-11','algebra',1,'Which of the following values of x satisfy 2x − 3 > 5?',['2','4','5','7','10'],[2,3,4],'The inequality gives x > 4.'),
    mcItem('mock-c-q2l-12','coordinate',1,'What is the slope of the line through (2, 5) and (6, 13)?',['2','3','4','6','8'],0,'The rise is 8 over a run of 4.'),
    mcItem('mock-c-q2l-13','probability',1,'A box holds 4 red, 5 green and 6 blue marbles. One is drawn at random. What is the probability that it is not green?',['1/3','2/5','1/2','3/5','2/3'],4,'10 of the 15 marbles are not green.'),
    entry('mock-c-q2l-14','integers',1,'What is the sum of all prime numbers less than 20?','77','2 + 3 + 5 + 7 + 11 + 13 + 17 + 19 = 77.'),
    mcItem('mock-c-q2l-15','circles',1,'A circle has circumference 10π. What is its area?',['10π','20π','25π','50π','100π'],2,'The radius is 5, so the area is 25π.')
  ],
  q2high:[
    qcItem('mock-c-q2h-1',2,'x > 0. Quantity A: (x + 1)². Quantity B: x² + 1.',0,'A exceeds B by 2x, which is positive.'),
    qcItem('mock-c-q2h-2',2,'n is an odd integer. Quantity A: the remainder when n² is divided by 8. Quantity B: 1.',2,'(2k + 1)² = 4k(k + 1) + 1, and k(k + 1) is even.'),
    qcItem('mock-c-q2h-3',2,'In a circle with center O and radius 7, chord AB has length 10. Quantity A: the distance from O to chord AB. Quantity B: 5.',1,'The distance is √(49 − 25) = √24, a little less than 5.'),
    qcItem('mock-c-q2h-4',2,'p and q are positive and p + q = 1. Quantity A: pq. Quantity B: 1/4.',3,'pq = 1/4 when p = q = 1/2 and is smaller otherwise.'),
    qcItem('mock-c-q2h-5',2,'A list of 6 numbers has mean 10. The number 10 is added to the list. Quantity A: the standard deviation of the new list. Quantity B: the standard deviation of the original list.',3,'If all six numbers are 10, both are 0. Otherwise adding a value at the mean lowers the standard deviation.'),
    mcItem('mock-c-q2h-6','ratio',2,'Machine A makes 120 parts per hour and machine B makes 80 parts per hour. Working together, how many minutes do they need to make 300 parts?',['75','90','100','112.5','150'],1,'Together they make 200 parts per hour, so 300 parts take 1.5 hours.'),
    mcItem('mock-c-q2h-7','probability',2,'Three fair coins are tossed. What is the probability of getting at least two heads?',['1/8','3/8','1/2','5/8','7/8'],2,'3 outcomes have exactly two heads and 1 has three, out of 8.'),
    entry('mock-c-q2h-8','geometry',2,'A rectangular box has edges of length 3, 4 and 12. What is the length of the longest line segment that fits inside the box?','13','The space diagonal is √(9 + 16 + 144) = 13.'),
    mcItem('mock-c-q2h-9','table',2,'By approximately what percent did Company X’s total revenue increase from 2024 to 2025?',['6%','8%','10%','12%','15%'],2,'Total revenue rose from 100 to 110.',{table:revenueTable}),
    manyItem('mock-c-q2h-10','table',2,'For which regions was 2025 revenue more than 15 percent higher than 2024 revenue?',['North','South','West'],[1],'North rose exactly 15%, South 20%, and West fell.',{table:revenueTable}),
    manyItem('mock-c-q2h-11','integers',2,'n is a positive integer divisible by both 6 and 15. Which of the following must be divisors of n?',['9','10','12','30','45'],[1,3],'n must be a multiple of 30, which guarantees 10 and 30 but not 9, 12 or 45.'),
    mcItem('mock-c-q2h-12','algebra',2,'If x² − y² = 48 and x + y = 12, what is the value of x?',['6','8','10','12','16'],1,'x − y = 4, and adding the equations gives 2x = 16.'),
    mcItem('mock-c-q2h-13','powers',2,'Which of the following is equal to (2²⁰ + 2²⁰)/2¹⁰?',['2²','2¹⁰','2¹¹','2²⁰','2³⁰'],2,'The numerator is 2²¹.'),
    entry('mock-c-q2h-14','distribution',2,'A list of 7 integers has median 10 and mean 12. If the largest number is increased by 14, what is the new mean?','14','The total rises by 14, so the mean rises by 2.'),
    mcItem('mock-c-q2h-15','sets',2,'A committee of 3 is chosen from 7 people. Two particular people refuse to serve together. How many committees are possible?',['20','25','30','32','35'],2,'There are 35 committees in all, and 5 include both of those people.')
  ]
};

const formFourQuant={
  q1:[
    qcItem('mock-d-q1-1',1,'Quantity A: 0.25 × 48. Quantity B: 48 ÷ 4.',2,'Multiplying by 0.25 is dividing by 4.'),
    qcItem('mock-d-q1-2',1,'y = 2x + 1 and x = 4. Quantity A: y. Quantity B: 10.',1,'y = 9.'),
    qcItem('mock-d-q1-3',1,'Quantity A: the number of seconds in 2 hours. Quantity B: 7,000.',0,'2 × 3,600 = 7,200.'),
    qcItem('mock-d-q1-4',1,'|x| = 5. Quantity A: x. Quantity B: 0.',3,'x can be 5 or −5.'),
    mcItem('mock-d-q1-5','percent',1,'What is 15% of 240?',['24','30','36','40','48'],2,'0.15 × 240 = 36.'),
    mcItem('mock-d-q1-6','algebra',1,'If 5(x − 2) = 3x + 4, what is the value of x?',['7','9','11','12','14'],0,'5x − 10 = 3x + 4, so 2x = 14.'),
    entry('mock-d-q1-7','ratio',1,'A recipe for 4 servings uses 300 grams of flour. How many grams of flour are needed for 10 servings?','750','That is 75 grams per serving.'),
    entry('mock-d-q1-8','table',1,'How many more books were sold on Sunday than on Saturday?','50','Sunday totals 200 and Saturday 150.',{table:booksTable}),
    mcItem('mock-d-q1-9','table',1,'On Sunday, fiction made up what percent of all books sold?',['30%','40%','45%','50%','60%'],2,'90 of 200 books.',{table:booksTable}),
    manyItem('mock-d-q1-10','distribution',1,'For the list 3, 7, 7, 10, 13, which of the following statements are true?',['The mode is 7.','The median is 7.','The mean is 8.','The range is 13.'],[0,1,2],'The range is 13 − 3 = 10, not 13.'),
    mcItem('mock-d-q1-11','geometry',1,'The angles of a triangle are in the ratio 2:3:4. What is the measure of the largest angle?',['40°','60°','75°','80°','90°'],3,'Each part is 180/9 = 20 degrees.'),
    mcItem('mock-d-q1-12','coordinate',1,'What is the midpoint of the segment joining (−2, 7) and (6, −1)?',['(2, 3)','(4, 4)','(2, 4)','(−4, 4)','(8, −8)'],0,'Average the coordinates: (4/2, 6/2).')
  ],
  q2low:[
    qcItem('mock-d-q2l-1',1,'Quantity A: 2/3 + 1/6. Quantity B: 5/6.',2,'2/3 = 4/6.'),
    qcItem('mock-d-q2l-2',1,'A rectangle has length 8 and width 5. Quantity A: its perimeter. Quantity B: its area.',1,'26 versus 40.'),
    qcItem('mock-d-q2l-3',1,'n > 0. Quantity A: n/2. Quantity B: n/3.',0,'Half of a positive number is more than a third of it.'),
    qcItem('mock-d-q2l-4',1,'Quantity A: (−1)¹⁵. Quantity B: (−1)¹⁶.',1,'An odd power of −1 is −1 and an even power is 1.'),
    qcItem('mock-d-q2l-5',1,'x and y are integers and x + y = 10. Quantity A: x. Quantity B: y.',3,'x = 7, y = 3 or x = 3, y = 7.'),
    mcItem('mock-d-q2l-6','integers',1,'What is the least common multiple of 8 and 12?',['4','12','24','48','96'],2,'8 = 2³ and 12 = 2²·3, so the LCM is 2³·3.'),
    mcItem('mock-d-q2l-7','data',1,'A student scored 80, 85 and 90 on three tests. What score does she need on a fourth test to average 87?',['87','90','91','93','95'],3,'She needs a total of 348, and 348 − 255 = 93.'),
    entry('mock-d-q2l-8','algebra',1,'If 3a = 12 and 2b = a + 6, what is a + b?','9','a = 4 and b = 5.'),
    entry('mock-d-q2l-9','table',1,'What was the total rainfall in Town B over the three months, in millimeters?','190','60 + 90 + 40.',{table:rainTable}),
    mcItem('mock-d-q2l-10','table',1,'In how many of the three months did Town A receive more rain than Town B?',['0','1','2','3','It cannot be determined from the table.'],2,'April and June.',{table:rainTable}),
    manyItem('mock-d-q2l-11','powers',1,'Which of the following are equal to 2⁶?',['4³','8²','2³ + 2³','(2²)³','16 × 4'],[0,1,3,4],'2³ + 2³ = 16, not 64.'),
    mcItem('mock-d-q2l-12','percent',1,'A town’s population fell from 5,000 to 4,600. What was the percent decrease?',['4%','6%','8%','9%','10%'],2,'400 is 8% of 5,000.'),
    mcItem('mock-d-q2l-13','geometry',1,'A rectangle has area 48 and length 8. What is the length of its diagonal?',['8','9','10','12','14'],2,'The width is 6, and √(64 + 36) = 10.'),
    entry('mock-d-q2l-14','ratio',1,'A car uses 6 liters of fuel to travel 90 kilometers. How many liters does it need to travel 150 kilometers?','10','It uses 1 liter per 15 kilometers.'),
    mcItem('mock-d-q2l-15','probability',1,'An integer is chosen at random from 1 through 20. What is the probability that it is a multiple of 3 or of 5?',['1/4','2/5','9/20','1/2','11/20'],2,'6 multiples of 3 plus 4 of 5, minus 15 counted twice: 9 of 20.')
  ],
  q2high:[
    qcItem('mock-d-q2h-1',2,'0 < x < 1. Quantity A: 1/x. Quantity B: x.',0,'1/x is greater than 1 and x is less than 1.'),
    qcItem('mock-d-q2h-2',2,'The ratio of men to women in a group is 3:4. Quantity A: the fraction of the group who are men. Quantity B: 3/7.',2,'3 of every 7 people are men.'),
    qcItem('mock-d-q2h-3',2,'a and b are integers and ab = 12. Quantity A: a + b. Quantity B: 7.',3,'3 + 4 = 7, 2 + 6 = 8, and −1 + (−12) = −13.'),
    qcItem('mock-d-q2h-4',2,'Quantity A: the area of an equilateral triangle with side 4. Quantity B: 7.',1,'The area is 4√3, about 6.93.'),
    qcItem('mock-d-q2h-5',2,'x² − 5x + 6 = 0. Quantity A: x. Quantity B: 2.',3,'x can be 2 or 3.'),
    mcItem('mock-d-q2h-6','percent',2,'A stock’s price rose 25% and then fell 20%. The final price is what percent of the original price?',['95%','98%','100%','102%','105%'],2,'1.25 × 0.80 = 1.'),
    mcItem('mock-d-q2h-7','ratio',2,'Two trains leave the same station at noon, one traveling east at 60 km/h and the other west at 80 km/h. At what time will they be 350 km apart?',['1:30 p.m.','2:00 p.m.','2:30 p.m.','3:00 p.m.','5:50 p.m.'],2,'They separate at 140 km/h, and 350/140 = 2.5 hours.'),
    entry('mock-d-q2h-8','sets',2,'In a group of 50 students, 30 study French, 25 study Spanish and 10 study neither language. How many students study both?','15','40 study at least one, so 30 + 25 − 40 = 15 study both.'),
    mcItem('mock-d-q2h-9','table',2,'By what percent did the total number of visitors increase from 2022 to 2024?',['25%','40%','50%','60%','75%'],2,'Totals went from 150 to 225 thousand.',{table:museumTable}),
    entry('mock-d-q2h-10','table',2,'In 2023, what fraction of the museum’s visitors were children? Give your answer as a fraction.','3/13','45 of 195 thousand, which reduces to 3/13.',{table:museumTable}),
    manyItem('mock-d-q2h-11','absolute',2,'Which of the following values of x satisfy |x − 3| < 4?',['−2','−1','0','5','7'],[2,3],'The solution is −1 < x < 7, which excludes both endpoints.'),
    mcItem('mock-d-q2h-12','probability',2,'Two cards are drawn without replacement from five cards numbered 1 through 5. What is the probability that the sum of the two numbers is even?',['1/5','2/5','1/2','3/5','4/5'],1,'Of 10 pairs, 3 are both odd and 1 is both even.'),
    mcItem('mock-d-q2h-13','circles',2,'A cylinder has volume 72π and height 8. What is the radius of its base?',['2','3','4','6','9'],1,'πr² × 8 = 72π gives r² = 9.'),
    entry('mock-d-q2h-14','integers',2,'What is the greatest integer n for which 2ⁿ is a factor of 40! (the product of the integers from 1 through 40)?','38','Count factors of 2: 20 + 10 + 5 + 2 + 1 = 38.'),
    mcItem('mock-d-q2h-15','coordinate',2,'Line k passes through (0, 4) and is perpendicular to the line y = 2x − 1. At what value of x does line k cross the x-axis?',['−8','2','4','6','8'],4,'Line k is y = −x/2 + 4, which is 0 when x = 8.')
  ]
};

assessmentForms.push({...formThreeQuant,...formThreeVerbal},{...formFourQuant,...formFourVerbal});
{
  const tail=essayPrompts[0].text.slice(essayPrompts[0].text.indexOf(' Discuss'));
  essayPrompts.push(
    {id:'arts',text:'Governments should continue to fund the arts even when public interest in them is low.'+tail},
    {id:'routines',text:'The best way to understand a society is to study its everyday routines rather than its major events.'+tail}
  );
}

// ---------- Upgrade of mocks 1 and 2 ----------
// Single-blank completions get the fifth choice the real test has, and each verbal section opens with a
// longer passage carrying a five-choice question, a select-all question and a select-in-passage question.
const fifthChoice={'mock-fill-2':'anomalous','mock-fill-6':'conceal','mock-fill-12':'overly cautious','mock-fill-13':'abbreviated','mock-fill-17':'exhaustive',
  'mock-b-fill-1':'reticent','mock-b-fill-7':'obscure','mock-b-fill-10':'general','mock-b-fill-12':'overlook'};
for (const q of [...mockFill,...alternateFill]) if (fifthChoice[q.id] && q.options.length===4) q.options.push(fifthChoice[q.id]);

function passageSet(id,sentences,single,many,pick){
  const text=sentences.join(' ');
  return [
    rc(id+'-a','reading',2,text,single[0],single[1],[0],single[2]),
    rc(id+'-b','inference',2,text,selectAll+many[0],many[1],many[2],many[3]),
    sentencePick(id+'-c',2,sentences,pick[0],pick[1],pick[2])
  ];
}
const upgradePassages=[
  passageSet('mock-u-marsh',[
    'When engineers in the nineteenth century proposed draining a large marsh for farmland, their opponents argued mainly from cost rather than from ecology.',
    'The marsh, they said, would need pumps running for decades, and the reclaimed soil might prove too acidic to farm.',
    'Both predictions turned out to be correct, yet the project went ahead because the promised harvests were counted in advance while the running costs were not.',
    'Only a century later did historians begin to treat the marsh as something lost rather than something conquered.',
    'That shift says less about new evidence than about new questions: the records of fish catches and bird counts had existed all along, but no one had thought them relevant to the story of the project.'
  ],['The passage suggests that the project went ahead mainly because',['its expected benefits were counted while its ongoing costs were left out','its opponents made no predictions about cost','the soil proved better for farming than expected','historians at the time supported it','the records of fish catches were lost'],'The third sentence says the harvests “were counted in advance while the running costs were not.”'],
  ['The passage indicates which of the following about the opponents’ predictions?',['They concerned the cost of running pumps.','They concerned the quality of the reclaimed soil.','They were based mainly on ecological records.'],[0,1],'The opponents predicted decades of pumping and acidic soil. They argued “from cost rather than from ecology”, so the third choice is false.'],
  ['Select the sentence that explains why historians’ view of the marsh changed.',4,'The last sentence gives the reason: new questions made old records of fish and birds relevant.']),
  passageSet('mock-u-translation',[
    'Translators of poetry are often asked whether they aim to preserve meaning or sound, as if the two could be separated cleanly.',
    'In practice, a translator’s choices are rarely so tidy.',
    'A rhyme kept at the end of a line may force an unnatural word earlier in it, and a word chosen for precise sense may break a rhythm that carried part of the poem’s meaning.',
    'Some translators respond by publishing two versions, one literal and one free, and leaving readers to compare them.',
    'Critics of this practice say that it shifts the translator’s central task, which is judgment, onto the reader.'
  ],['The author’s main point is that',['meaning and sound in a poem are bound together in ways that make translation choices difficult','translators should always preserve sound before meaning','literal translations are more accurate than free ones','readers prefer to compare two versions of a poem','rhyme is the least important feature of poetry'],'The first three sentences argue that meaning and sound cannot be “separated cleanly”.'],
  ['According to the passage, which of the following can happen when a translator makes a choice?',['Keeping a rhyme can force an unnatural word elsewhere in the line.','Choosing a precise word can break a rhythm that carried meaning.','Publishing two versions removes the need for any judgment by readers.'],[0,1],'The third sentence gives both effects. Critics say two versions push judgment onto readers, the opposite of the third choice.'],
  ['Select the sentence that presents an objection to a practice described in the passage.',4,'The critics object that publishing two versions shifts the translator’s judgment onto the reader.']),
  passageSet('mock-u-sleep',[
    'A study reported that students who slept at least eight hours before an exam scored higher than students who slept less.',
    'Many readers took the result as evidence that more sleep improves performance.',
    'The authors were more cautious.',
    'Students who feel prepared may sleep more easily, so preparation could explain both the sleep and the scores.',
    'To separate these explanations, a later study assigned students at random to either a normal bedtime or a bedtime one hour later and found a smaller but still measurable difference.',
    'The later result supports a causal role for sleep while suggesting that the first study overstated its size.'
  ],['The later study described in the passage was designed primarily to',['rule out preparation as the only explanation for the link between sleep and scores','measure how many hours students usually sleep','show that the first study’s data were invented','compare students at two different schools','test whether later bedtimes improve scores'],'Random assignment breaks the link between preparation and sleep, so it can test whether sleep itself matters.'],
  ['Which of the following can be inferred from the passage?',['The effect of sleep on scores is probably smaller than the first study suggested.','Preparation may influence how well students sleep.','The first study assigned bedtimes at random.'],[0,1],'The last sentence says the first study “overstated” the effect, and the fourth says prepared students may sleep more easily. Only the later study assigned bedtimes.'],
  ['Select the sentence that states the authors’ alternative explanation for the first study’s finding.',3,'Preparation could cause both more sleep and higher scores.']),
  passageSet('mock-u-bridges',[
    'Engineers once judged a suspension bridge by how much load it could carry, on the assumption that a structure strong enough to bear its heaviest traffic was safe.',
    'The collapse of several bridges in moderate winds showed that the assumption was incomplete.',
    'These bridges had not been overloaded; they failed because wind set their decks swaying at a frequency that each new gust reinforced.',
    'Designers responded by testing scale models in wind tunnels and by making decks stiffer and more aerodynamic.',
    'The lesson extends beyond bridges: a design can satisfy every test its makers think to apply and still fail a test they did not think of.'
  ],['The author mentions the collapse of several bridges primarily to',['show that judging bridges only by the load they could bear was insufficient','argue that suspension bridges should no longer be built','prove that winds had grown stronger over time','explain how wind tunnels were invented','suggest that engineers had overloaded the bridges'],'The collapses showed that the load-only assumption “was incomplete”.'],
  ['The passage indicates which of the following about the bridges that collapsed?',['They were not carrying more than their designed load.','Wind made their decks sway in a self-reinforcing way.','They had been tested in wind tunnels before construction.'],[0,1],'They “had not been overloaded”, and each gust reinforced the swaying. Wind-tunnel testing came afterwards, as a response.'],
  ['Select the sentence in which the author draws a general conclusion from the example.',4,'The last sentence extends the lesson “beyond bridges”.']),
  passageSet('mock-u-museums',[
    'Museums that display objects taken from other countries face growing demands to return them.',
    'Some museums answer that they preserve the objects better than the countries of origin could, and that more people see them in a large collection.',
    'Critics reply that this argument assumes the museum’s standards of care and access are the only ones that matter.',
    'A community may value an object for its use in ceremonies, not for its display behind glass.',
    'Several museums have recently agreed to long-term loans, which return objects to their countries of origin while allowing them to be shown abroad from time to time.'
  ],['The critics mentioned in the passage object chiefly that the museums’ argument',['treats the museums’ own idea of care and access as the only standard','exaggerates the number of visitors to large collections','ignores the cost of returning objects','relies on outdated records of ownership','fails to mention long-term loans'],'The critics say the argument “assumes the museum’s standards of care and access are the only ones that matter.”'],
  ['According to the passage, museums that keep the objects argue that',['they can preserve the objects better','more people see the objects in a large collection','the objects were never used in ceremonies'],[0,1],'The second sentence gives both arguments. Ceremonial use is raised by the critics, not denied by the museums.'],
  ['Select the sentence that describes an arrangement meant to address both sides of the dispute.',4,'Long-term loans return objects while still letting them be shown abroad.']),
  passageSet('mock-u-forecasts',[
    'Weather forecasts are now stated as probabilities, but many people still read a forecast of a 30 percent chance of rain as a prediction that it will not rain.',
    'When it does rain, they conclude that the forecast was wrong.',
    'Yet a well-calibrated forecaster should see rain on about three of every ten days given that forecast; if it never rained on such days, the forecasts would be poorly calibrated.',
    'Judging a single forecast as right or wrong therefore misses what a probability claims.',
    'The proper test is a long record: across many days given the same forecast, does the frequency of rain match the stated chance?'
  ],['The passage suggests that a forecaster whose 30 percent forecasts were never followed by rain would be',['poorly calibrated, because rain should follow about three in ten such forecasts','unusually accurate','well calibrated, because no rain fell','unaffected by how people read forecasts','using a method that cannot be tested'],'The third sentence says such forecasts “would be poorly calibrated”.'],
  ['Which of the following does the author present as mistaken?',['Reading a 30 percent chance of rain as a prediction of no rain','Concluding that a forecast was wrong because it rained on one day','Testing forecasts against a long record of days'],[0,1],'The author criticizes the first two readings and recommends the third.'],
  ['Select the sentence that describes how forecasts should be evaluated.',4,'The last sentence names “the proper test”: a long record of days.'])
];
// Each set replaces the first three short-passage questions of one verbal section, keeping section sizes.
[['v1','v2low','v2high'].map(id=>assessmentForms[0][id]),['v1','v2low','v2high'].map(id=>assessmentForms[1][id])].flat()
  .forEach((section,index)=>section.splice(0,3,...upgradePassages[index]));
