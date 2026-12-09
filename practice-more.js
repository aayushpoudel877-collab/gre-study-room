'use strict';
// More original practice items for the question types the bank was thinnest in: five-choice and multi-blank
// Text Completion, Sentence Equivalence, Quantitative Comparison, short arguments and select-all Quant.
// Uses the rotation helpers from mock-forms.js so correct answers do not sit in one position.

const moreCompletion=[
  ['tc-x1',1,'The critic’s praise was oddly ___: she commended only the book’s cover design and its typeface.',['superficial','profound','unanimous','belated','grudging'],'Praise that touches only the cover and typeface stays on the surface.'],
  ['tc-x2',1,'Far from being ___, the scientist welcomed criticism and often revised her conclusions in light of it.',['dogmatic','meticulous','prolific','reclusive','skeptical'],'“Far from” sets up the opposite of welcoming criticism: dogmatic.'],
  ['tc-x3',1,'The new manager’s ___ style surprised staff used to her predecessor’s long, rambling memos; her messages rarely ran past two sentences.',['laconic','verbose','erratic','cordial','formal'],'Two-sentence messages, contrasted with rambling memos, are laconic.'],
  ['tc-x4',2,'Because the evidence was largely ___, the jury was asked to infer the defendant’s presence rather than rely on any eyewitness.',['circumstantial','conclusive','fabricated','irrelevant','anecdotal'],'Evidence from which a fact must be inferred, with no direct witness, is circumstantial.'],
  ['tc-x5',1,'The economist’s forecast proved ___: every trend she predicted in 2010 had appeared by 2015.',['prescient','premature','equivocal','contentious','obsolete'],'Predictions that all came true show foresight.'],
  ['tc-x6',2,'His apology, offered only after the evidence became public, struck many as ___ rather than sincere.',['expedient','heartfelt','spontaneous','eloquent','overdue'],'The contrast with “sincere” and the timing point to an apology made for convenience.'],
  ['tc-x7',1,'The once-thriving port had become ___; its warehouses stood empty and grass grew between the rails.',['moribund','bustling','prosperous','renovated','congested'],'Empty warehouses and overgrown rails describe a port near its end.'],
  ['tc-x8',1,'Although the theory was first greeted with ___, it gained acceptance as experiments confirmed its predictions.',['skepticism','acclaim','approval','gratitude','nostalgia'],'“Although” contrasts the first reception with later acceptance.'],
  ['tc-x9',2,'The author’s tone is ___ throughout; she never raises her voice, even when describing events that clearly angered her.',['restrained','strident','whimsical','frantic','sardonic'],'Never raising her voice about events that angered her is restraint.'],
  ['tc-x10',2,'Treating the anomaly as a mere ___, the researchers ignored the one result that later overturned their model.',['aberration','breakthrough','confirmation','hypothesis','consensus'],'They dismissed the result as a one-off deviation.'],
  ['tc-x11',1,'The senator was known for being ___: she changed her position whenever the polls shifted.',['fickle','steadfast','principled','taciturn','meticulous'],'Changing positions with the polls is fickle.'],
  ['tc-x12',2,'The documentary’s ___ approach, presenting interviews without narration or commentary, left viewers to reach their own conclusions.',['detached','didactic','partisan','sensational','sentimental'],'No narration and no commentary is a detached approach; didactic would mean the opposite.'],
  ['tc-x13',1,'The museum’s collection is ___, ranging from ancient coins to contemporary video installations.',['eclectic','meager','uniform','specialized','redundant'],'A range from coins to video art is eclectic.'],
  ['tc-x14',2,'What first appeared to be a ___ disagreement over wording turned out to reflect a deep divide over the purpose of the law.',['trivial','fundamental','bitter','public','prolonged'],'“First appeared” contrasts with the deep divide underneath.'],
  ['tc-x15',2,'The professor’s lectures were ___; even students who rejected her conclusions admired how clearly each step followed from the last.',['lucid','convoluted','tedious','impromptu','polemical'],'Steps that follow clearly describe lucid lectures.']
].map(([id,level,prompt,options,explanation])=>single(id,level,prompt,options,0,explanation));

// For pair(), the two correct words go in positions 0 and 2.
const moreEquivalence=[
  ['se-x1',2,'The novelist’s later work has a ___ that her early, ornate prose lacked; sentences are short and adjectives rare.',['spareness','exuberance','austerity','obscurity','grandeur','ambiguity'],'Short sentences and few adjectives describe spareness or austerity.'],
  ['se-x2',1,'The witness’s account was so ___ that investigators could not tell which events she had seen herself.',['muddled','detailed','confused','candid','vivid','brief'],'An account that leaves its source unclear is muddled or confused.'],
  ['se-x3',1,'Rather than ___ the dispute, the mediator’s remarks only deepened the parties’ mistrust.',['resolving','inflaming','settling','prolonging','reporting','ignoring'],'“Rather than” contrasts with deepening mistrust: resolving or settling.'],
  ['se-x4',1,'The scholar was ___ in her research, checking every citation against the original source.',['meticulous','cavalier','scrupulous','prolific','renowned','hasty'],'Checking every citation is meticulous or scrupulous.'],
  ['se-x5',1,'Given the ___ funding, the team had to abandon two of its planned experiments.',['meager','lavish','scant','steady','private','generous'],'Too little money explains the abandoned experiments.'],
  ['se-x6',2,'His reputation for ___ made his sudden, angry outburst all the more surprising.',['equanimity','irascibility','composure','eloquence','ambition','candor'],'An outburst surprises only someone known for calm.'],
  ['se-x7',1,'The committee’s decision was ___: no appeal could change it.',['irrevocable','provisional','final','controversial','unanimous','hasty'],'A decision no appeal can change is irrevocable or final.'],
  ['se-x8',2,'Early reviewers ___ the film, but within a decade it was widely regarded as a classic.',['disparaged','praised','derided','celebrated','reviewed','funded'],'“But” contrasts the early reception with later acclaim.'],
  ['se-x9',1,'The instructions were so ___ that even experienced users misread them.',['ambiguous','explicit','equivocal','concise','lengthy','printed'],'Instructions open to more than one reading are ambiguous or equivocal.'],
  ['se-x10',1,'The startup’s growth was ___, doubling its customers every few months.',['meteoric','sluggish','explosive','modest','erratic','steady'],'Doubling every few months is meteoric or explosive growth.'],
  ['se-x11',2,'Although she was ___ in private, the actor was outgoing and talkative on stage.',['reticent','gregarious','reserved','garrulous','arrogant','honest'],'“Although” contrasts with outgoing; gregarious and garrulous are the trap pair.'],
  ['se-x12',2,'The policy’s effects were ___, appearing only years after it was adopted.',['delayed','immediate','belated','obvious','harmful','partial'],'Effects that came years later are delayed or belated.'],
  ['se-x13',1,'The speaker’s ___ remarks offended several members of the audience.',['tactless','tactful','undiplomatic','lengthy','scholarly','timely'],'Offensive remarks are tactless or undiplomatic.'],
  ['se-x14',1,'The data were too ___ to support any firm conclusion.',['sparse','abundant','thin','precise','recent','public'],'Too little data: sparse or thin.'],
  ['se-x15',2,'The writer’s ___ style, full of puns and unexpected asides, delighted some readers and exasperated others.',['playful','somber','whimsical','terse','formal','plain'],'Puns and asides make a playful or whimsical style.']
].map(([id,level,prompt,options,explanation])=>pair(id,level,prompt,options,explanation));

// Each blank lists its correct word first; multiBlank() rotates the order.
const moreMultiBlank=[
  ['mb-x1',2,'The new evidence did not (i) ___ the theory so much as (ii) ___ it: the core idea survived, but several details had to change.',[['overturn','confirm','ignore'],['refine','abandon','celebrate']],'The core survived with changed details, so the evidence refined rather than overturned it.'],
  ['mb-x2',2,'Critics who called the policy (i) ___ were surprised when it proved (ii) ___, cutting costs within its first year.',[['ineffectual','prudent','popular'],['efficacious','unpopular','redundant']],'Surprise means the critics predicted failure and the policy worked.'],
  ['mb-x3',2,'The historian’s account is (i) ___, drawing on letters, diaries and government records, yet its conclusions remain (ii) ___ because the sources often contradict one another.',[['exhaustive','cursory','anecdotal'],['tentative','definitive','obvious']],'Many sources make it exhaustive; contradictory sources keep conclusions tentative.'],
  ['mb-x4',2,'Her (i) ___ manner in meetings belied a (ii) ___ determination: she rarely spoke, but she almost always got her way.',[['diffident','forceful','boastful'],['steely','wavering','casual']],'“Belied” means the quiet manner hid a strong will.'],
  ['mb-x5',1,'Because the treaty’s language was (i) ___, each side could claim that it had (ii) ___ its obligations.',[['vague','precise','novel'],['fulfilled','violated','forgotten']],'Vague wording lets both sides claim they kept the treaty.'],
  ['mb-x6',2,'Far from being (i) ___, the composer’s late works are (ii) ___, reworking themes he had first explored decades earlier.',[['innovative','derivative','popular'],['retrospective','unprecedented','unfinished']],'Reworking old themes is retrospective, the opposite of innovative.'],
  ['mb-x7',2,'Scientific consensus is often mistaken for (i) ___, but it is better understood as a (ii) ___ agreement, one that new evidence can (iii) ___.',[['certainty','controversy','fashion'],['provisional','permanent','reluctant'],['revise','confirm','ignore']],'The contrast with certainty points to an agreement that can be revised.'],
  ['mb-x8',2,'The memoir’s (i) ___ tone at first seems (ii) ___ its harrowing subject, but the restraint eventually (iii) ___ the horror rather than muting it.',[['understated','melodramatic','angry'],['at odds with','in keeping with','unrelated to'],['intensifies','diminishes','conceals']],'An understated tone seems at odds with a harrowing subject, and “rather than muting” points to intensifies.'],
  ['mb-x9',2,'Although the region’s economy appeared (i) ___, its reliance on a single crop made it (ii) ___ to drought, and one dry summer proved (iii) ___.',[['robust','stagnant','diverse'],['vulnerable','immune','indifferent'],['ruinous','beneficial','negligible']],'“Although” contrasts apparent strength with hidden vulnerability, which a drought exposed.'],
  ['mb-x10',2,'The reformer’s (i) ___ rhetoric won her attention but also (ii) ___ potential allies, who preferred a more (iii) ___ approach.',[['incendiary','measured','technical'],['alienated','attracted','informed'],['conciliatory','radical','theatrical']],'Inflammatory speech drew attention but drove off allies who wanted something gentler.']
].map(([id,level,prompt,blanks,explanation])=>multiBlank(id,level,prompt,blanks.map(options=>[options,0]),explanation));

// Quantitative Comparison keys: 0 A greater, 1 B greater, 2 equal, 3 cannot be determined.
const moreComparison=[
  ['qc-x1',2,'x > 0. Quantity A: x/(x + 1). Quantity B: (x + 1)/(x + 2).',1,'(x + 1)/(x + 2) − x/(x + 1) = 1/((x + 1)(x + 2)), which is positive for x > 0.'],
  ['qc-x2',1,'Quantity A: 0.3². Quantity B: 0.3³.',0,'0.09 is greater than 0.027. Powers of a number between 0 and 1 shrink.'],
  ['qc-x3',2,'n is an integer. Quantity A: n². Quantity B: n.',3,'For n = 0 or 1 they are equal; for n = 2, A is greater.'],
  ['qc-x4',1,'A circle has radius 3. Quantity A: its circumference. Quantity B: 18.',0,'6π ≈ 18.85, which is greater than 18.'],
  ['qc-x5',1,'Quantity A: the number of distinct prime factors of 60. Quantity B: the number of distinct prime factors of 210.',1,'60 = 2² × 3 × 5 has 3; 210 = 2 × 3 × 5 × 7 has 4.'],
  ['qc-x6',2,'x and y are positive and x + y = 10. Quantity A: xy. Quantity B: 25.',3,'xy = 25 when x = y = 5, and is less otherwise, so A can equal or be less than B.'],
  ['qc-x7',1,'Quantity A: 35% of 60. Quantity B: 60% of 35.',2,'Both equal 0.35 × 60 = 0.60 × 35 = 21. a% of b always equals b% of a.'],
  ['qc-x8',2,'Five numbers have a mean of 10. One of them, 20, is removed. Quantity A: the mean of the remaining four. Quantity B: 7.5.',2,'The total is 50; removing 20 leaves 30, and 30 ÷ 4 = 7.5.'],
  ['qc-x9',1,'Quantity A: (−2)⁵. Quantity B: (−2)⁴.',1,'−32 is less than 16.'],
  ['qc-x10',1,'A right triangle has legs 5 and 12. Quantity A: its hypotenuse. Quantity B: 13.',2,'√(25 + 144) = √169 = 13.'],
  ['qc-x11',2,'a < b < 0. Quantity A: a². Quantity B: b².',0,'a is further from zero than b, so its square is larger.'],
  ['qc-x12',1,'A price rises by 10% and then falls by 10%. Quantity A: the final price. Quantity B: the original price.',1,'1.1 × 0.9 = 0.99 of the original.'],
  ['qc-x13',1,'Quantity A: the probability of two heads in two tosses of a fair coin. Quantity B: 0.3.',1,'½ × ½ = 0.25.'],
  ['qc-x14',1,'x is a positive integer. Quantity A: the remainder when 7x is divided by 7. Quantity B: 0.',2,'7x is a multiple of 7, so the remainder is 0.'],
  ['qc-x15',1,'Quantity A: √50. Quantity B: 7.',0,'7² = 49 < 50, so √50 > 7.']
].map(([id,level,prompt,key,explanation])=>qcItem(id,level,prompt,key,explanation));

// Short arguments, as in GRE critical reasoning: the correct choice is listed first and rotated.
const moreArguments=[
  ['cr-x1',1,'A town that added bike lanes saw the share of people cycling to work double over two years. The council concludes that the lanes caused the increase.','Which of the following, if true, most weakens the council’s conclusion?',['During the same two years, the town’s largest employer moved to a site with no car parking.','Cyclists in the town say they feel safer in the bike lanes.','The bike lanes cost less than the council expected.','Some residents opposed the lanes before they were built.','Cycling also rose in other towns that added bike lanes.'],'An alternative cause for the increase weakens the claim. The second and fifth choices support it.'],
  ['cr-x2',2,'Employees who attended a company’s optional writing course received better performance reviews than those who did not. The company plans to require the course for everyone to raise performance.','The plan depends on which of the following assumptions?',['The course, rather than the traits of those who chose to attend, accounts for the better reviews.','Every employee wants to improve their writing.','Performance reviews measure only writing ability.','The course costs less than other training.','Employees who skipped the course received poor reviews.'],'If motivated people chose the course, requiring it would not raise everyone’s reviews.'],
  ['cr-x3',2,'Over five years, a newspaper’s print sales fell 30 percent while visits to its website tripled. The editor argues that the paper’s readership has grown.','Which of the following would be most useful to know in evaluating the editor’s argument?',['Whether the number of different people reading the paper, in print or online, has increased','Whether print advertising revenue has fallen','Whether other newspapers’ print sales also fell','Whether the website was redesigned during the period','Whether print readers are older than online readers'],'Website visits can come from the same few people; readership is about how many different readers there are.'],
  ['cr-x4',1,'A city lowered speed limits on its main roads, yet the number of traffic accidents rose the following year.','Which of the following, if true, best explains this result?',['The number of cars on the city’s roads rose sharply that year after a large housing development opened.','Most drivers in the city obey speed limits.','Accidents at lower speeds cause fewer injuries.','The city also repainted its crosswalks.','Neighboring cities did not lower their speed limits.'],'More traffic can raise the number of accidents even if each trip is safer.'],
  ['cr-x5',2,'Researchers claim that a new fertilizer, not the unusually wet spring, caused this year’s higher wheat yields on the farms that used it.','Which of the following, if true, most strengthens the claim?',['Nearby farms that did not use the fertilizer had normal yields despite the same rainfall.','The fertilizer costs more than older products.','Many farmers plan to use the fertilizer next year.','The wet spring delayed planting on some farms.','The fertilizer was developed at a university.'],'Farms with the same rain but no fertilizer act as a comparison group, ruling out the weather.'],
  ['cr-x6',2,'Since a museum began charging admission, attendance has fallen 20 percent while revenue has risen. The director concludes that the museum now serves the public better.','The conclusion depends on which of the following assumptions?',['Revenue, rather than the number of visitors, is the right measure of how well the museum serves the public.','The museum’s exhibits have improved.','Most visitors can afford the admission charge.','Other museums charge more.','Attendance will recover within a year.'],'Fewer visitors and more money count as better service only if money is the measure.'],
  ['cr-x7',1,'All of the gallery’s paintings from before 1900 are oil paintings. Some of the gallery’s watercolors are by artists who also painted in oil.','If the statements above are true, which of the following must also be true?',['None of the gallery’s watercolors were painted before 1900.','All of the gallery’s oil paintings were painted before 1900.','Some of the gallery’s watercolors were painted before 1900.','The gallery has more oil paintings than watercolors.','No artist in the gallery painted only watercolors.'],'Anything from before 1900 is an oil painting, so no watercolor can be from before 1900. The second choice reverses the rule.'],
  ['cr-x8',1,'A study found that people who drink green tea every day have lower rates of heart disease. A tea company concludes that green tea prevents heart disease.','Which of the following, if true, most weakens the company’s conclusion?',['The daily tea drinkers in the study also exercised more and smoked less than the other participants.','Green tea contains compounds that are studied in heart research.','Many people drink green tea for its taste.','The study lasted ten years.','Black tea was not included in the study.'],'Other healthy habits could explain the lower rates.'],
  ['cr-x9',2,'A library’s e-book loans rose after it extended its opening hours. The board argues that longer opening hours increase e-book borrowing.','Which of the following points to a flaw in the board’s reasoning?',['E-books can be borrowed online at any time, whether or not the library building is open.','Some patrons prefer printed books.','The library added staff when it extended its hours.','E-book loans also rose at libraries that did not change their hours.','The library’s e-book collection grew during the same period.'],'If e-books never needed the building, its hours cannot explain the rise. The fourth and fifth choices weaken the claim but do not expose a flaw in the reasoning itself.'],
  ['cr-x10',1,'Every applicant who passed the written test was interviewed. Maria was not interviewed.','If the statements above are true, which of the following must be true?',['Maria did not pass the written test.','Maria failed the interview.','Everyone who was interviewed passed the written test.','Maria did not take the written test.','Some applicants who were interviewed did not pass the test.'],'If she had passed, she would have been interviewed. She may still have taken the test and failed.']
].map(([id,level,argument,prompt,options,explanation])=>{
  const [list,keys]=rotated(options,[0]);
  return choice(id,'inference',level,prompt,list,keys,explanation,{passage:argument});
});

const moreSelectAll=[
  manyItem('ms-x1','integers',1,'Which of the following are factors of 126?',['6','7','12','14','21'],[0,1,3,4],'126 = 2 × 3² × 7: 126 ÷ 6 = 21, 126 ÷ 7 = 18, 126 ÷ 14 = 9, 126 ÷ 21 = 6; 126 ÷ 12 = 10.5.'),
  manyItem('ms-x2','absolute',2,'If |x − 2| < 3, which of the following could be x?',['−2','−1','0','4','5','6'],[2,3],'The inequality means −1 < x < 5, so only 0 and 4 work.'),
  manyItem('ms-x3','integers',1,'Which of the following are prime?',['51','53','57','59','91'],[1,3],'51 = 3 × 17, 57 = 3 × 19 and 91 = 7 × 13.'),
  manyItem('ms-x4','probability',2,'A bag holds 3 red and 5 blue marbles. Two are drawn without replacement. Which of the following events have a probability greater than 1/4?',['Both are blue','Both are red','One of each color'],[0,2],'Both blue: 5/8 × 4/7 = 20/56. Both red: 6/56. One of each: 30/56. Only 6/56 is below 14/56.'),
  manyItem('ms-x5','distribution',2,'A list of five integers has a median of 10 and a mean of 12. Which of the following could be the largest number in the list?',['12','15','20','40'],[1,2,3],'The total is 60. With the median at 10, the two largest must sum to at least 30, so the largest is at least 15, and it has no upper limit because the smallest numbers can be negative.'),
  manyItem('ms-x6','powers',1,'Which of the following are equal to 2¹⁰?',['4⁵','8³','1,024','16² × 4','32²'],[0,2,3,4],'8³ = 2⁹; the others are all 2¹⁰.')
];

// The GRE question type of an item, as ETS names the formats.
function questionKind(q){
  if (q.type==='numeric') return 'Numeric Entry';
  if (q.type==='sentence') return 'Reading: select a sentence';
  if (q.type==='blanks') return 'Text Completion, '+q.blanks.length+' blanks';
  if (q.topic==='equivalence') return 'Sentence Equivalence';
  if (q.topic==='comparison') return 'Quantitative Comparison';
  if (topics[q.topic]?.area==='Verbal'){
    if (q.topic==='completion') return 'Text Completion, 1 blank';
    if (q.passage && q.multiple) return 'Reading: select all that apply';
    if (q.topic==='vocabulary') return 'Vocabulary in context';
    if (q.topic==='inference' && !q.source && (!q.passage || q.passage.split(' ').length<90)) return 'Short argument';
    return 'Reading: single answer';
  }
  if (q.topic==='table') return 'Data Interpretation';
  return q.multiple?'Multiple Choice, select all':'Multiple Choice, one answer';
}
// A two-section Verbal drill in the real section sizes: whole public-domain passages plus completions and equivalences.
function proseDrillItems(bank,random=Math.random){
  const shuffle=list=>list.map(item=>[random(),item]).sort((a,b)=>a[0]-b[0]).map(([,item])=>item);
  const passages=shuffle([...new Set(classicReading.map(q=>q.source.url))]).map(url=>classicReading.filter(q=>q.source.url===url));
  const fills=shuffle(bank.filter(q=>['completion','multiblank'].includes(q.topic)));
  const pairs=shuffle(bank.filter(q=>q.topic==='equivalence'));
  return [...fills.slice(0,3),...pairs.slice(0,3),...passages.slice(0,2).flat(),
    ...fills.slice(3,6),...pairs.slice(3,6),...passages.slice(2,5).flat()];
}
const morePractice=[...moreCompletion,...moreEquivalence,...moreMultiBlank,...moreComparison,...moreArguments,...moreSelectAll];
