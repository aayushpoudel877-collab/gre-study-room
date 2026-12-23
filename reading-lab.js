'use strict';
// Original arguments. Each set pairs a five-choice item with select-all and select-in-passage.
const closeReadings=[
['A quieter river','Ecology','Distinguish the population from what an instrument detects.',[
'After a riverside factory closed, recorders along the bank registered twice as many frog calls per hour as they had the previous spring.',
'Conservationists credited the increase to cleaner water, which they argued had attracted more breeding pairs.',
'Yet a loudspeaker playing identical calls at fixed distances also triggered twice as many detections after the closure.',
'The factory had produced a low hum in precisely the band used by the frogs.',
'An increase in the number of frogs remains possible, but establishing one would require evidence independent of the change in audibility.'],
['Why does the author mention the loudspeaker?',['To isolate a change in detection while holding the signal constant','To estimate the number of pairs needed for breeding','To show that the frogs altered their pitch','To identify pollutants in the river','To prove that the frog population was stable'],'The recording stayed the same. Its increased detection demonstrates a measurement problem. A stable test signal tells us nothing definitive about the number of living frogs.'],
['Which claims does the author support?',['Reduced noise may explain more recorded calls.','Improved water quality was measured directly.','More breeding pairs could have been present.'],[0,2],'The hum offers a mechanism, and the closing qualification leaves population growth open. Cleaner water is a proposal, with no measurements reported.'],
['Select the sentence that supplies a mechanism for the result of the controlled test.',3,'The test reveals a difference. Overlap in frequency explains why the difference would occur.']],
['What the archive keeps','History','Ask whose decisions shaped the surviving sample.',[
'In a collection of nineteenth-century petitions, nearly every writer addresses the governor in deferential terms.',
'One historian reads this uniformity as evidence that even the most aggrieved residents accepted the legitimacy of colonial rule.',
'The archive, however, consists of petitions forwarded to the governor, not all those delivered to district offices.',
'A surviving instruction directs clerks to return documents deemed impertinent to their authors for revision.',
'The very regularity that makes the collection attractive to a historian of popular sentiment thus makes it more useful to a historian of administrative practice.'],
['The author would most likely regard the historian’s interpretation as',['insufficiently attentive to the process by which documents entered the archive','convincing for petitions sent from distant districts','mistaken because every writer opposed the governor','unnecessarily concerned with the wording of petitions','correct even if no petitions survived'],'The crucial distinction is submitted versus forwarded. Selection can explain a uniform style without telling us whether residents accepted the regime.'],
['What could help test the historian’s interpretation?',['Drafts written before submission','A count of shelves in the archive','Copies of petitions returned by clerks'],[0,2],'Drafts and returned petitions provide language before filtering. Shelf counts do not identify what was filtered out.'],
['Select the sentence in which the author proposes a different scholarly use for the evidence.',4,'The last sentence shifts from residents’ attitudes to the practices of administrators.']],
['The library experiment','Economics','Find the denominator and check for substitution.',[
'When a public library extended its Saturday hours, the number of Saturday loans rose by nearly a third.',
'The trustees proclaimed that the extension had encouraged residents to borrow more books.',
'Weekly lending, though, changed little, and the largest declines on weekdays occurred among borrowers who began visiting on Saturdays.',
'It would be premature to conclude that the extension was of little value.',
'A service may benefit its users by making an existing activity less costly in time even when it does nothing to increase the frequency of that activity.'],
['The passage as a whole primarily serves to',['question a stated benefit while allowing for a different one','demonstrate that the extension raised borrowing costs','argue that weekly totals conceal a sharp increase in weekly loans','urge trustees to close the library on weekdays','show that longer hours chiefly benefit new readers'],'The third sentence challenges the trustees’ measure. The last two separate convenience from volume. Neither a policy reversal nor a measured time saving follows.'],
['Which statements are supported?',['Some borrowers shifted their visits.','Borrowing on Saturdays increased.','Each visitor spent less time travelling.'],[0,1],'The weekday declines and Saturday gains indicate a shift. Travel time was never measured and the author makes no claim about every visitor.'],
['Select the sentence that first warns against dismissing the policy altogether.',3,'“Premature” marks the turn from challenging the trustees to defending a possible benefit.']],
['Versions of a poem','Literature','Track a word whose meaning changes with the question asked.',[
'Editors often describe a poet’s last authorized text as definitive.',
'If their concern is to reconstruct the poem the poet wished to leave to posterity, the description may be apt.',
'But a celebrated parody published in 1862 makes little sense beside the text its target approved in 1870.',
'The parody echoes a refrain that appeared in the first edition and was excised from every subsequent one.',
'For a reader investigating how the poem was initially received, it is the discarded version that has the stronger claim to authority.'],
['Which principle best captures the argument?',['The appropriate version depends on the purpose of the inquiry.','An early edition is always more reliable than a late one.','Parody is a more faithful record than publication.','An editor should infer intention from a poem’s popularity.','A poet’s last revision is irrelevant to scholarship.'],'The concession in sentence two rules out universal preference for early texts. Reception and final intention require different evidence.'],
['What does the passage establish?',['The poet personally disliked the parody.','The parody preceded the 1870 text.','The refrain was absent from later editions.'],[1,2],'The dates establish sequence and “excised” establishes removal. No motive is supplied for that removal.'],
['Select the sentence that grants a limited defense of the editorial convention.',1,'The conditional “If” narrows the circumstance in which “definitive” is apt.']],
['The mountain station','Earth science','Separate the reliability of a measurement from its geographical reach.',[
'For decades, a weather station on an exposed ridge supplied the only continuous temperature record for a high valley.',
'Its readings agree closely with those from a recently installed instrument a few metres away.',
'This agreement has been cited in defense of using the long record to estimate historical changes in the length of the growing season on the valley floor.',
'On still nights, however, cold air pools below the ridge, and the frequency of such nights varies substantially from decade to decade.',
'Even a perfectly calibrated record from the ridge could therefore misrepresent changes in the incidence of frost below.'],
['Which finding would most directly address the author’s concern?',['Historical frost dates from farms on the valley floor track the ridge estimates across decades with different frequencies of still nights.','A third ridge instrument agrees with the first two.','The ridge record contains no missing dates.','Farmers recognize frost damage reliably today.','The ridge is usually colder at noon.'],'Only the farm record compares the target location with ridge estimates across the changing weather conditions. Extra instruments at the same site test calibration again.'],
['Which distinctions matter to the conclusion?',['A stable bias versus one that varies over time','Agreement between instruments versus representativeness of a site','Manual versus automated data entry'],[0,1],'The frequency of pooling changes over time. Agreement on the ridge cannot resolve that changing spatial difference. Data entry is never discussed.'],
['Select the sentence explaining why a single fixed correction might fail.',3,'Still nights vary in frequency across decades, so the ridge-to-floor difference need not be constant.']],
['An apparent imitation','Art history','Weigh competing explanations by asking what each predicts.',[
'The recurrence of a peculiar reversed leaf in the borders of two manuscripts long suggested that one illuminator copied the other.',
'Yet pinholes outlining the leaf coincide in the two works even where the painted contours diverge.',
'A reusable perforated pattern could have guided both artists, each of whom then modified the transferred outline.',
'This hypothesis also accounts for a curious omission: a small tear in the pattern would have interrupted the row of pinholes at precisely the point where both painters improvised different solutions.',
'Direct copying cannot be ruled out, but resemblance alone no longer requires it.'],
['The author’s attitude toward direct copying is best characterized as',['willing to entertain it while disputing its necessity','certain that it was technically impossible','convinced by independent documentary evidence','indifferent to the origins of the design','confident that the later manuscript can be identified'],'The final sentence explicitly preserves the possibility. The alternative weakens the inference from resemblance to necessity.'],
['Which details favor the common-pattern hypothesis?',['Identical pinhole locations beneath differing paint','Different solutions at a shared gap','A written agreement between the artists'],[0,1],'The coinciding guides and shared gap are physical clues. A contract would be new information, not evidence in the passage.'],
['Select the sentence that introduces an alternative to one artist copying the other.',2,'Sentence two presents an observation. Sentence three turns it into a hypothesis about a shared tool.']]
].map(([title,field,method,lines,one,many,pick],i)=>{
  const id='close-'+i+'-', passage=lines.join(' ');
  return {title,field,method,items:[
    rc(id+'a','reading',2,passage,one[0],one[1],[0],one[2]),
    rc(id+'b','inference',2,passage,'Select all that apply. '+many[0],many[1],many[2],many[3]),
    sentencePick(id+'c',2,lines,pick[0],pick[1],pick[2])
  ]};
});

const censusSet=(()=>{
  const {rows,url,title}=greEvidence.census;
  const change=([,a,b])=>b-a;
  const delta=rows.map(change),gain=delta.reduce((a,b)=>a+b,0);
  const passage='The US population rose by about 7.4% from 2010 to 2020. An editor concludes that a region growing by less than 7.4% must have lost residents. A demographer objects that the editor has confused a region’s share of the national population with its population count.';
  const items=[
    rc('census-1','inference',2,passage,'Which observation most directly supports the demographer?',['The Northeast grew in head count but at a lower rate than the country.','The South gained more residents than the West.','The Midwest began with more people than the Northeast.','Regional growth rates varied.','The national population was larger in 2020.'],[0],'The Northeast added '+delta[0].toLocaleString('en-US')+' residents. Its growth was about 4.1%, so its share fell as its count rose.'),
    rc('census-2','data',2,passage,'Which regions grew faster than the country? Select all that apply.',['Northeast','Midwest','South','West'],[2,3],'Divide each change by its 2010 population. The four rates in table order are '+rows.map((r,i)=>(100*delta[i]/r[1]).toFixed(1)+'%').join(', ')+'.'),
    rc('census-3','percent',2,passage,'About what percentage of the national increase came from the South?',['52%','38%','10%','74%','24%'],[0],'Use the increase, not the population, as your denominator. '+delta[2].toLocaleString('en-US')+' divided by '+gain.toLocaleString('en-US')+' is about '+(delta[2]*100/gain).toFixed(1)+'%.')
  ];
  return {title:'A shrinking share of a growing population',field:'Public data · Original questions',method:'Compare the claim with the original census counts.',items:items.map(q=>({...q,table:{caption:'Resident population · US Census Bureau',columns:['Region','2010','2020'],rows:rows.map(([name,a,b])=>[name,a.toLocaleString('en-US'),b.toLocaleString('en-US')])}})),url};
})();
function readingSets(){
  const published=Object.values(classicSources).map(source=>({
    title:source.title,field:source.author,method:'Locate the main verb. Separate the writer’s view from any view being quoted.',
    items:classicReading.filter(q=>q.source===source)
  })).filter(set=>set.items.length);
  return [censusSet,...closeReadings,...longReadings,...published];
}
function readingLab(){
  const sets=readingSets();
  const history=new Map(learner.attempts.map(a=>[a.id,a]));
  const missed=sets.flatMap(s=>s.items).filter(q=>history.get(q.id)?.correct===false);
  const intro=element('article');
  intro.append(element('h1','Reading room'),element('p','Read for the argument. Before looking at choices, name the author’s claim, the evidence and one limitation. Then check whether each answer says more than the passage allows.'));
  if (missed.length) intro.append(button('Retry missed questions · '+missed.length,()=>readSet({title:'Second reading',method:'Find a line that rules out your previous answer.',items:missed}),true));
  intro.append(button('Read official GRE passages',()=>go('ETS')),element('p','The questions below are original practice. Published excerpts and public data are credited separately.','muted'));
  main.append(intro);
  sets.forEach((set,i)=>{
    if(i===0 || i===1 || i===closeReadings.length+1) main.append(element('h2',i===0?'Reading with data':i===1?'Original argument sets':'Published prose'));
    const row=element('article'),done=set.items.filter(q=>history.has(q.id));
    row.append(element('p',set.field+' · '+set.items.length+' questions','label'),element('h3',set.title),element('p',set.method));
    if(done.length) row.append(element('p',done.filter(q=>history.get(q.id).correct).length+' correct · '+(set.items.length-done.length)+' remaining','muted'));
    const next=set.items.findIndex(q=>!history.has(q.id));
    row.append(button(next<0?'Read again':next?'Continue':'Start reading',()=>readSet(set,Math.max(0,next)),i===0));
    main.append(row);
  });
}
function readSet(set,index=0){
  go('Reading',()=>{
    const q=set.items[index],card=element('article'),answer=element('section'),started=Date.now();
    let selected;
    card.append(button('All passages',()=>go('Reading')),element('p',set.title+' · '+(index+1)+' of '+set.items.length,'label'));
    if(q.table) card.append(referenceLink(greEvidence.census.title,greEvidence.census.url));
    const fields=questionFields(q,null,value=>{selected=value;answer.replaceChildren();});
    const check=button('Check answer',()=>{
      if(!answered(q,selected)){answer.textContent='Choose an answer first.';return;}
      const result=attempt(q,selected,false,started,'reading');
      save();
      check.disabled=fields.disabled=true;
      fields.querySelectorAll('[role="button"]').forEach(node=>node.inert=true);
      answer.replaceChildren(element('h2',result.correct?'Correct':'Review the evidence'),element('p','Your choice · '+responseLabel(q,selected)),element('p','Answer · '+responseLabel(q,q.key)),element('p',q.explanation),element('p',set.method+' · '+result.seconds+' seconds','muted'));
      answer.append(index+1<set.items.length?button('Next question',()=>readSet(set,index+1),true):button('Finish reading',()=>go('Reading'),true));
      tutorPanel(answer,{mode:'coach',evidenceId:q.table?'census':undefined,topic:topics[q.topic].name,prompt:[q.source?.title,q.passage,q.prompt,'My answer: '+responseLabel(q,selected),'Reasoning: '+q.explanation].join('\n'),options:q.options||q.sentences});
      answer.focus();
    },true);
    answer.tabIndex=-1;
    answer.setAttribute('aria-live','polite');
    card.append(fields,check,answer);
    main.append(card);
  });
}
