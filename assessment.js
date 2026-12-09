'use strict';

const mockVerbalGroups = [
  ['urban-heat','A city planted trees on streets with high summer temperatures. Three years later, shaded sidewalks were cooler at midday, but average overnight temperatures changed little. The researchers caution that the study measured sidewalk temperature, which differs from air temperature.',
    ['Which finding does the passage report?',['Shaded sidewalks were cooler at midday.','Overnight temperatures dropped sharply.','Air temperature was unchanged.','The city planted trees uniformly.'],0,'The second sentence reports cooler sidewalks at midday.'],
    ['Why mention air temperature?',['To clarify the limits of the measurement.','To offer an alternative temperature estimate.','To show that the trees altered humidity.','To explain why nighttime readings fell.'],0,'The study measures sidewalks. The last sentence prevents generalizing to air temperature.'],
    ['Which claim would require new data?',['Trees lowered neighborhood air temperature.','The researchers measured sidewalk temperature.','The city planted trees on hot streets.','Overnight temperatures changed little.'],0,'Air temperature was outside the study’s measurements.']],
  ['repairs','A library lent repair tools to residents. Staff expected it to reduce demand for new appliances. A later survey found frequent repairs among borrowers, but it did not ask whether those repairs would have occurred without the program.',
    ['What did staff expect?',['Residents would purchase fewer new appliances.','Residents would repair fewer appliances.','The collection would lose its tools.','The number of visits would decline.'],0,'The staff predicted a reduction in demand for new appliances.'],
    ['Which question does the survey leave open?',['Would borrowers have repaired the appliances anyway?','Did the library lend tools?','Did borrowers report repairs?','Were the borrowers residents?'],0,'The survey did not measure what borrowers would have done without the program.'],
    ['Which evidence would most directly address that limitation?',['Repair rates among similar residents randomly offered immediate versus delayed access to the tools.','The cost of purchasing all of the borrowed tools.','The number of items in the library’s book collection.','Quotes from staff about the program’s popularity.'],0,'Comparing similar groups that differ in access helps isolate the effect of borrowing tools.']],
  ['stream','After a wet spring, a stream carried more sediment than usual. Investigators observed erosion upstream and runoff from a construction site. They concluded that these were plausible sources, but declined to assign contributions without tracing the particles.',
    ['Why did investigators decline to assign contributions?',['They had not traced the sediment to its sources.','The stream carried less sediment than usual.','They had observed only one possible source.','The wet spring occurred after the study.'],0,'Their observations suggested possibilities without showing each source’s contribution.'],
    ['Which possibility is compatible with the passage?',['Both observed sources contributed sediment.','No upstream erosion occurred.','The investigators ruled out the construction site.','The source of every particle was established.'],0,'Both sources were plausible, and the passage does not exclude either.'],
    ['What is the function of the final sentence?',['It distinguishes plausible explanations from established attribution.','It introduces measurements that resolve the question.','It rejects all environmental explanations.','It shows how sediment affects nearby residents.'],0,'The researchers separate observations from verified source shares.']],
  ['posters','A museum found that visitors remembered more paintings when exhibit labels opened with a question. However, that version of the labels was used mainly on weekends, when visitors generally spent more time in the galleries.',
    ['What makes the finding difficult to interpret?',['Label design and visit timing differed together.','Visitors were asked to read labels on every painting.','The museum displayed too few paintings.','Weekend visitors spent less time in galleries.'],0,'The question labels and longer weekend visits could both account for recall.'],
    ['Which design would improve the comparison?',['Randomly vary the labels within comparable visit times.','Use questions only during holiday weekends.','Remove labels from paintings visitors remember.','Ask weekend visitors whether they like questions.'],0,'Randomizing labels at similar times reduces confounding by the day of visit.'],
    ['Which sentence states the main qualification?',['The second sentence.','The first sentence.','Both report the same claim.','Neither sentence.'],0,'The second sentence introduces the alternative explanation.']],
  ['manuscript','A historian studying a trade route compared toll records and merchant letters. Letters suggested frequent deliveries to villages missing from the toll lists. She notes that village deliveries may have bypassed the stations that produced the official records.',
    ['What prompted the suggested explanation?',['The records and letters imply different patterns of delivery.','The letters were found at toll stations.','All village deliveries were documented twice.','The historian showed that toll fees never changed.'],0,'The deliveries appear in letters but are absent from toll lists.'],
    ['What would make the explanation stronger?',['Evidence that merchants could reach the villages by routes without a toll station.','Evidence that merchants paid for their ink.','A list of toll rates for a different century.','A biography of the historian.'],0,'An alternate route would make bypassing the recordkeeping stations feasible.'],
    ['What is the passage primarily about?',['A proposed explanation for a gap in historical records.','The failure of merchants to correspond.','An argument for constructing more toll stations.','The decline of a trade route over time.'],0,'The passage explains why one kind of record may omit deliveries another mentions.']],
  ['banks','A conservation group restored vegetation along a riverbank. Bird surveys recorded more species after restoration. Yet the increase came mainly from species common throughout the region, while the numbers of specialist species remained about the same.',
    ['Which description best matches the result?',['Recorded richness rose mainly through common species.','Specialists drove a sharp rise in richness.','The region lost several common species.','Specialists increased while total richness stayed flat.'],0,'The increase was mostly among common species.'],
    ['The passage most directly qualifies which claim?',['Restoration benefited specialist birds substantially.','Restoration was followed by more recorded species.','The group surveyed the riverbank.','Some species are common throughout the region.'],0,'Specialist numbers remained roughly unchanged.'],
    ['Which measure would help judge whether specialists benefit in future surveys?',['Occupancy or abundance of the specialist species tracked separately.','Total length of all observers’ field notes.','Total mass of the restored plants.','Average distance from the group’s office.'],0,'Tracking specialists separately answers the question directly.']],
  ['subtitles','In one classroom trial, students with subtitles recalled more technical terms immediately after a lecture. A week later, however, their ability to explain the concepts was similar to that of students who saw the same lecture without subtitles.',
    ['What does the trial show?',['Subtitles coincided with better immediate recall of terms.','Subtitles lowered delayed understanding.','Subtitles produced an advantage on both measures.','Both groups forgot all terminology.'],0,'Immediate recall improved in the subtitle group.'],
    ['What distinction does the passage emphasize?',['Remembering terms and explaining concepts are different outcomes.','Students attended different lectures.','The terms were easier in the subtitle version.','No measurement occurred immediately.'],0,'The assessments address different skills at different times.'],
    ['Which claim is most cautiously supported?',['The trial found a limited advantage on a short-term measure.','Subtitles always improve conceptual learning.','Conceptual understanding was disproved.','The teaching method was equally effective in every respect.'],0,'Only the immediate terminology measure favored the subtitle group.']],
  ['concrete','Engineers tested a porous pavement by pouring water over newly installed samples. Water entered quickly under laboratory conditions. The authors note that street dust could fill the pores over time, so the results describe an initial condition rather than long-term drainage.',
    ['Which conclusion follows from the tests?',['New samples absorbed water quickly in the laboratory.','Street dust improved drainage.','Long-term runoff was reduced in every case.','The pavement remained porous after years of traffic.'],0,'The experiments measured the initial performance of fresh samples.'],
    ['Why mention street dust?',['To identify a possible difference between initial and long-term performance.','To explain the source of laboratory water.','To prove that all pavement must be replaced.','To show that dust accelerates drainage.'],0,'Dust could clog pores during normal use.'],
    ['Which follow-up is best aligned with the authors’ concern?',['Measure drainage from actual streets over several years.','Count the laboratory’s water containers.','Ask engineers which color pavement they prefer.','Measure the samples only before installation.'],0,'Monitoring street installations tests durability under real conditions.']],
  ['archives','A newspaper archive went online with search results ordered by publication date. Researchers started quoting earlier articles more often. The archivist suspects the interface changed what users encountered first, but another plausible factor is that an introductory course began assigning early newspaper coverage at the same time.',
    ['What is the central ambiguity?',['Either interface ordering or course assignments could affect the change in citations.','The researchers did not know what a publication date was.','Only new articles appeared in the archive.','The course started before any newspaper was published.'],0,'The two changes coincide with the same outcome.'],
    ['What evidence would best isolate the interface effect?',['Compare citation behavior of similar users randomly shown different orderings and given the same tasks.','Measure how long the course has existed.','Record the dates printed on three newspapers.','Ask readers to rank their courses in order of difficulty.'],0,'Random assignment with the same task varies interface ordering independently.'],
    ['Which claim would go beyond the evidence?',['The interface caused all of the citation change.','Early articles were quoted more often.','The archive used publication-date ordering.','Course assignments could have influenced demand.'],0,'The alternative explanation means full attribution is premature.']],
  ['gardens','A report argues that shared gardens strengthen neighborhood ties because residents who garden jointly report more conversations with neighbors. It offers this observation as evidence about communication rather than claiming to measure trust or collective decision-making.',
    ['What is the report’s direct evidence?',['Joint gardeners report more conversations with neighbors.','Residents reported making more neighborhood decisions together.','Neighborhood residents voted more often.','Residents answered a validated trust survey.'],0,'The observation concerns self-reported conversations.'],
    ['Which inference would extend beyond the direct evidence?',['Joint gardening increased residents’ trust in each other.','Some residents took part in shared gardening.','The report considers conversations.','The report distinguishes conversations from trust.'],0,'The report specifically says it does not measure trust.'],
    ['Which substitution best preserves the function of “rather than”?',['instead of','because of','in addition to','regardless of'],0,'The phrase distinguishes one scope of evidence from another.']],
  ['cells','A study detected a small average change in a cell marker after treatment, but individual specimens varied widely. The authors argue that the average is useful for comparing groups while warning that it is a poor basis for predicting how one specimen will respond.',
    ['What are the authors distinguishing?',['A group comparison and an individual prediction.','The marker and the chemical treatment as equivalent things.','Two identical estimates.','Specimens of two unnamed species.'],0,'The average is useful at one level of analysis and less informative at another.'],
    ['Which result would be most consistent with the warning?',['Some treated specimens show changes opposite to the average direction.','Every treated specimen shows exactly the mean response.','The specimens all came from the same vial.','The treatment was not actually administered.'],0,'Wide individual variation allows some responses to differ from the average direction.'],
    ['What purpose does “but” serve in the opening sentence?',['It introduces a qualification about variability.','It shows the treatment was random.','It reveals a second cell marker.','It explains the laboratory’s schedule.'],0,'The contrast is between a small average change and wide dispersion.']],
  ['records','A team compared handwritten rainfall diaries to automatic gauge readings. The diaries often missed nighttime rain, yet were the only surviving record for two valleys before 1950. For that period the team used the diaries to identify exceptionally wet months while avoiding claims about exact totals.',
    ['Why did the team use imperfect diaries?',['They were the only surviving record for the earlier period.','They were more precise than gauges.','They recorded all nighttime rain.','The two valleys had no rain before 1950.'],0,'The source remained useful because alternatives were missing.'],
    ['What choice reflects the team’s caution?',['Identifying unusually wet months without claiming precise totals.','Treating all diary readings as fully accurate.','Treating unrecorded rainfall as zero everywhere.','Replacing the diaries with eyewitnesses from the same time.'],0,'The authors limit claims to what the imperfect records can support.'],
    ['Which finding would most directly undermine the chosen approach?',['The diary authors were less likely to record rain during the wettest months than during ordinary months.','The notebooks differed in size.','Gauges require routine maintenance.','Some diaries named neighboring villages.'],0,'Missing rain disproportionately during wet months could invalidate the ranking.']],
  ['litigation','Some legal historians treat surviving trial records as a window into typical disputes. One scholar contends that the records better reveal disputes difficult to settle privately, since the cases easiest to negotiate seldom reached court.',
    ['How does the scholar qualify the prevailing view?',['Trial records may overrepresent disagreements hard to resolve privately.','Trial records never contain any disputes.','Typical disagreements were legally forbidden.','All negotiations occurred only after court decisions.'],0,'The scholar highlights selection into the recorded sample.'],
    ['Which fact would support that qualification?',['Private settlement records show many ordinary disputes missing from trial records.','Trial records are written in the same handwriting.','Courtrooms were usually painted in the same colors.','Judges often worked one day a week.'],0,'An independent record would show disputes excluded by sampling court cases.'],
    ['What methodological concern is raised?',['Selection bias in what becomes part of an archive.','The reliability of the printing press.','The arithmetic used to calculate verdicts.','A change in the legal meaning of negotiation.'],0,'Ease of settlement affects whether a dispute appears in the dataset.']],
  ['translation','Two translators of a poem both preserve its central image but disagree about one ambiguous verb. One prioritizes the verb’s most common historical meaning. The other chooses the modern English verb that best reproduces the sound pattern of the line.',
    ['What distinguishes the two approaches?',['They prioritize historical meaning and sound, respectively.','Only the second translator preserves the central image.','They disagree about the date of publication.','Both translators rely only on modern dictionary definitions.'],0,'The translators optimize different features while preserving the central image.'],
    ['What is implied about the poem’s ambiguous verb?',['The competing translations can reflect different defensible priorities.','It makes any translation impossible.','It appears in every line of the poem.','It has exactly one historical use.'],0,'The passage presents the two criteria without ruling either out.'],
    ['Which characterization best fits the passage?',['An explanation of a trade-off between two translation aims.','A demonstration that sound never matters.','A recommendation to abandon historical dictionaries.','An accusation that one translator falsified the poem.'],0,'The account compares the two priorities without choosing a winner.']]
];

const ordinal='abcdefghijklmnopqrstuvwxyz';
const mockReading=mockVerbalGroups.flatMap(([id,passage,...items],group)=>
  items.map(([prompt,options,key,explanation],i)=>{
    const shift=(group+i)%options.length;
    return choice('mock-v-'+id+'-'+ordinal[i],'reading',group<9?1:2,prompt,[...options.slice(shift),...options.slice(0,shift)],[(key-shift+options.length)%options.length],explanation,{passage});
  }));

const mockFill = [
  choice('mock-fill-1','completion',1,'Although previously ___, the review became ___ once the authors included opposing evidence.',null,[1,0],'Biased contrasts with balanced.',{type:'blanks',blanks:[['systematic','biased','concise'],['balanced','hasty','irrelevant']]}),
  choice('mock-fill-2','completion',1,'The experiment was ___ because its results could be duplicated with basic equipment.',['replicable','elusive','unrelated','contradictory'],[0],'A replicable experiment can be performed again with similar results.'),
  choice('mock-fill-3','equivalence',1,'Select two. The witness offered a ___ account, leaving the sequence of events unclear.',['coherent','fragmentary','conclusive','disjointed','chronological','precise'],[1,3],'Both words describe an account with gaps or weak connections.'),
  choice('mock-fill-4','completion',1,'Because the claim was ___ by several independent records, the editor called the explanation ___.',null,[0,2],'Corroborating records make the claim well supported.',{type:'blanks',blanks:[['corroborated','disputed','ignored'],['unexpected','vague','credible']]}),
  choice('mock-fill-5','equivalence',1,'Select two. The evidence was too ___ to justify drawing firm conclusions.',['conclusive','scarce','comprehensive','ample','sparse','decisive'],[1,4],'Scarce and sparse both suggest too little evidence.'),
  choice('mock-fill-6','completion',1,'The technician introduced a safeguard to ___ accidental damage.',['prevent','document','amplify','demonstrate'],[0],'A safeguard keeps accidental damage from occurring.'),
  choice('mock-fill-7','completion',2,'Far from ___ the debate, the essay ___ disagreement with a ___ distinction between similar ideas.',null,[2,0,1],'The opening signals that the essay failed to settle the debate and instead made disagreement sharper by blurring a distinction.',{type:'blanks',blanks:[['reporting','recording','resolving'],['intensified','moderated','silenced'],['precise','vague','time-tested']]}),
  choice('mock-fill-8','equivalence',2,'Select two. Her ___ criticism named limitations directly, but also recognized where the study was sound.',['candid','evasive','formulaic','frank','deferential','disingenuous'],[0,3],'Candid and frank describe honest, direct criticism.'),
  choice('mock-fill-9','completion',2,'The author’s response was ___; it acknowledged problems without being drawn into a quarrel.',['measured','vitriolic','dismissive','unrelated','perfunctory'],[0],'A measured response is restrained and considered.'),
  choice('mock-fill-10','completion',2,'The report’s first section is ___, yet its recommendations are ___; it explains the evidence in detail but gives few actionable steps.',null,[1,2],'Detail supports “thorough”, while the absence of specific actions supports “vague”.',{type:'blanks',blanks:[['abbreviated','thorough','obscure'],['specific','mandatory','vague']]}),
  choice('mock-fill-11','equivalence',2,'Select two. The agreement was ___, subject to review after the trial period.',['binding','provisional','obsolete','tentative','widespread','fixed'],[1,3],'Provisional and tentative both convey that the agreement can change.'),
  choice('mock-fill-12','completion',2,'The committee rejected the proposal as ___: its solution addressed a different problem from the one stated.',['beside the point','comprehensive','incremental','empirically robust'],[0],'A solution aimed at a different problem is irrelevant to the stated issue.'),
  choice('mock-fill-13','completion',1,'The public schedule was ___: it gave the date, time, and location for every meeting.',['tentative','complete','conflicting','illegible'],[1],'The listed details cover every meeting.'),
  choice('mock-fill-14','equivalence',1,'Select two. The printed line was ___, so none of the staff could read it.',['legible','ornate','illegible','minor','genuine','indecipherable'],[2,5],'Illegible and indecipherable both fit the clue that the line could not be read.'),
  choice('mock-fill-15','completion',1,'Although the queue looked ___, it moved quickly because several counters were ___.',null,[2,1],'The sentence contrasts the appearance of a long queue with rapid movement through open counters.',{type:'blanks',blanks:[['short','disorganized','long'],['closed','open','unmarked']]}),
  choice('mock-fill-16','equivalence',1,'Select two. The official’s apology seemed ___ because it omitted the harm and focused only on avoiding blame.',['heartfelt','prompt','insincere','genuine','questionable','disingenuous'],[2,5],'Both answers suggest a lack of sincerity. “Questionable” is broader and does not necessarily imply insincerity.'),
  choice('mock-fill-17','completion',1,'The survey was intentionally ___, taking most respondents less than one minute.',['abstract','redundant','brief','intrusive'],[2],'The short completion time supports “brief”.'),
  choice('mock-fill-18','completion',1,'The analyst’s first forecast was ___, but she made it ___ after examining new evidence that narrowed the estimate to a two-week window.',null,[1,2],'The shorter window gives a more specific forecast than the initial broad one.',{type:'blanks',blanks:[['dishonest','broad','published'],['popular','controversial','more specific']]})
];

const secondReadingGroups=[
  ['ceramics','Archaeologists found that clay vessels from two sites resemble each other in shape. Chemical analysis showed that their clay had come from different deposits. The archaeologists interpret the shapes as possible evidence of shared designs, while the chemistry suggests local production at each site.',
    ['What distinguishes the two kinds of evidence?',['Shape suggests a shared design while composition suggests different sources.','Chemistry establishes that all vessels came from one deposit.','Shape proves that no potters exchanged ideas.','Both kinds of evidence confirm the same clay source.'],'The physical similarity and chemical difference support different aspects of the interpretation.'],
    ['What finding would most directly support local production?',['Kiln debris at both sites made from the corresponding local clay.','A modern display with vessels of comparable sizes.','A list of popular vessel designs from another continent.','A drawing of a possible trade route with no evidence of kilns.'],'Waste from firing local clay would provide direct evidence of production.'],
    ['Which claim is consistent with the passage?',['The sites could have used similar designs without using the same clay.','Every vessel was imported from the same workshop.','Potters at the two sites could not have known the same designs.','The two sites used only one deposit.'],'The passage offers shared design and distinct material sources as compatible.']],
  ['battery','A battery prototype delivered more power than the existing model during short tests. In repeated charge cycles, however, its capacity declined faster. The team considers it worth developing for devices that require brief bursts of power but plans additional durability tests before recommending it for daily use.',
    ['What does the team see as the main trade-off?',['Higher short-term power and faster capacity loss.','Lower short-term power and longer service life.','Higher capacity and lower initial power.','Faster charging and an unchanged capacity.'],'The prototype provides more power but loses capacity faster over cycles.'],
    ['What is the team’s proposed next step?',['Test durability further before recommending daily use.','End work on all high-power devices.','Deploy the prototype in all devices immediately.','Repeat only the short power test and ignore cycling.'],'The final sentence calls for development and further testing.'],
    ['Which application best fits the result as described?',['A device that values short bursts of power.','A device that must keep its capacity through years of daily cycling.','Any device where the initial power rating is irrelevant.','A device that must draw no power at all.'],'The team identifies brief high-power use as the possible advantage.']],
  ['pollen','A botanist studying ancient pollen found that samples from lake sediments disproportionately represent plants that release pollen into the wind. She therefore compared the pollen counts with preserved seeds, a record with a different bias toward plants whose seeds withstand decay.',
    ['Why compare pollen with seeds?',['The two records can help correct for different biases.','Seeds show which pollen grains travelled farthest.','Pollen and seeds are chemically identical.','Only wind-pollinated plants produce seeds.'],'The sources reflect different processes and can provide complementary evidence.'],
    ['Which result would call for caution about the pollen record alone?',['A plant is rare in the pollen but common among preserved seeds.','The sediment still contains pollen.','Seeds are sometimes found in lakes.','Two samples were measured on different days.'],'The discrepancy suggests pollen counts may underrepresent that plant.'],
    ['What does the biologist assume about preserved seeds?',['They offer useful evidence even though preservation is selective.','They capture every plant equally.','They contain no historical information.','They resolve all difficulties in interpreting wind transport.'],'The method uses a second imperfect record to compare evidence.']],
  ['labor','A report concludes that remote work reduced city-center lunch spending, based on a drop in card transactions. A critic observes that the report also found a rise in delivery orders to downtown offices, which were recorded through a separate payment system.',
    ['What concern does the critic raise?',['The measured transactions may omit a category of downtown lunch spending.','The card transactions were all made by commuters.','Delivery orders never use a payment system.','Office workers purchased less food through every channel.'],'Orders through another payment system may offset the decline in card spending.'],
    ['Which data would best address the concern?',['Combined spending from restaurant terminals and office delivery orders over the same period.','Only surveys of employees about commuting distance.','A list of offices with kitchens.','Transactions from suburban grocery stores.'],'Combining the relevant channels tests whether total downtown spending fell.'],
    ['What conclusion is safest given the evidence?',['Spending fell on the measured channel, while the change in total spending remains uncertain.','Remote work increased all downtown spending.','Payment data cannot be used for economic research.','Every customer shifted to delivery.'],'The original observation stands, but it covers an incomplete set of payments.']],
  ['floodplains','Floodplain restoration rebuilt channels and allowed water to spread over surrounding fields. The project reduced peak flow downstream during moderate storms. During two exceptionally large storms no reduction was detected, possibly because the fields had reached their storage capacity before the peak arrived.',
    ['What qualifies the restoration result?',['Benefits were observed during moderate storms, with no observed reduction in two very large ones.','Every storm produced a lower downstream peak.','The project was monitored only during exceptionally large storms.','Water never spread outside the channels.'],'The effect differs across the observed storm sizes.'],
    ['What evidence would support the possible explanation?',['Measurements showing that the fields were already inundated before the large-storm peaks.','A record showing that moderate storms fell outside the watershed.','A survey of the best crops for dry fields.','Photos of the channels taken before restoration.'],'Saturation before the peak would limit the fields’ capacity to store additional water.'],
    ['Which description best matches the authors’ explanation?',['A plausible capacity constraint that further measurements could test.','A demonstrated cause of all downstream floods.','A claim that water storage is unrelated to flow.','A proof that storm size cannot affect restoration.'],'The authors use “possibly” and identify a concrete mechanism to test.']],
  ['paintings','Several unsigned paintings were attributed to a well-known studio because their pigments matched those of signed works. An art historian notes that the same suppliers served much of the city. She proposes comparing underdrawings, which may preserve workshop-specific habits even when materials are widely shared.',
    ['Why might pigment matching give weak evidence?',['Artists outside the studio could buy the same materials.','Studio artists used no pigments.','Historical suppliers seldom served more than one customer.','Chemical analysis shows who painted a picture directly.'],'A material common to several workshops cannot uniquely identify one.'],
    ['Why does the historian prefer underdrawings?',['Execution habits may distinguish workshops that use similar materials.','Underdrawings are always visible from across a gallery.','Underdrawings can be dated without examining any material.','Other paintings in the city lacked underdrawings.'],'The passage suggests technique can retain workshop-specific patterns.'],
    ['Which analogy has the closest logical structure?',['Identify a baker by a distinctive shaping technique when several bakeries buy the same flour.','Judge a painting by its market price when its style is unknown.','Assign all handwritten notes to a single writer because they use a shared alphabet.','Determine a publisher by measuring the weight of a book.'],'A shared input is less diagnostic than a distinctive process.']]
];

const alternateReading=secondReadingGroups.flatMap(([id,passage,...items],group)=>
  items.map(([prompt,options,explanation],i)=>{
    const shift=(group+i+1)%options.length;
    return choice('mock-b-v-'+id+'-'+ordinal[i],group<3?'reading':'inference',group<3?1:2,prompt,
      [...options.slice(shift),...options.slice(0,shift)],[(options.length-shift)%options.length],explanation,{passage});
  }));

const alternateFill=[
  choice('mock-b-fill-1','completion',1,'The spokesperson was ___ about the delay, giving the cause and a clear new date.',['evasive','forthcoming','equivocal','resigned'],[1],'A forthcoming speaker is open and willing to supply information.'),
  choice('mock-b-fill-2','equivalence',1,'Select two. The scattered receipts produced a ___ account of costs, leaving several purchases undocumented.',['comprehensive','partial','fragmentary','coherent','deliberate','precise'],[1,2],'Both partial and fragmentary fit the missing purchases.'),
  choice('mock-b-fill-3','completion',1,'The rules seemed ___ at first, but one example made them ___.',null,[1,2],'The example moves the rules from hard to understand to clear.',{type:'blanks',blanks:[['simple','obscure','irrelevant'],['outdated','arbitrary','clear']]}),
  choice('mock-b-fill-4','completion',2,'The policy’s ___ was easy to explain, but its implementation proved ___ when local agencies interpreted the instructions in ___ ways.',null,[0,1,2],'A common objective can be simple while divergent local interpretations make implementation difficult.',{type:'blanks',blanks:[['objective','failure','footnote'],['automatic','difficult','harmless'],['identical','consistent','divergent']]}),
  choice('mock-b-fill-5','equivalence',2,'Select two. With every alternative ruled out, the committee considered the result ___ under the stated rules.',['inevitable','unlikely','mercurial','unavoidable','inconclusive','fortuitous'],[0,3],'Both describe an outcome that cannot be avoided under the rules.'),
  choice('mock-b-fill-6','completion',2,'The scholar found the theory initially ___ but ultimately ___ because it failed on the most clearly documented case.',null,[2,1],'An account can initially seem plausible while failing a decisive test.',{type:'blanks',blanks:[['irrelevant','unintelligible','plausible'],['complete','unconvincing','unassailable']]}),
  choice('mock-b-fill-7','completion',1,'The speaker repeated the directions to ___ their importance.',['diminish','emphasize','conceal','doubt'],[1],'Repeating the directions calls attention to their importance.'),
  choice('mock-b-fill-8','equivalence',1,'Select two. The signs gave ___ warnings, specifying both the danger and the exact area to avoid.',['explicit','cryptic','indirect','unmistakable','inconsistent','redundant'],[0,3],'Explicit and unmistakable both fit a clear warning.'),
  choice('mock-b-fill-9','completion',1,'The restaurant was ___ at noon, with only two occupied tables, and ___ an hour later, when nearly every table had filled.',null,[0,1],'The change from few customers to a nearly full room supports quiet and crowded.',{type:'blanks',blanks:[['quiet','popular','crowded'],['empty','crowded','unknown']]}),
  choice('mock-b-fill-10','completion',1,'The mentor asked for a more ___ account, including the exact dates and amounts.',['vague','specific','ornate','emotional'],[1],'The request for exact details indicates specificity.'),
  choice('mock-b-fill-11','equivalence',1,'Select two. Despite years of use, the guide remained ___; none of its pages were stained, torn, or marked.',['pristine','annotated','obsolete','spotless','abridged','fragile'],[0,3],'Both describe a book in clean condition.'),
  choice('mock-b-fill-12','completion',1,'The manager wanted to ___ errors, so every invoice was checked twice.',['publicize','prevent','multiply','conceal'],[1],'A second check is intended to catch or prevent errors.')
];

const quantForms=[
[
  [[8,14,2,6],[9,13,3,8]],
  [[10,15,4,7],[11,16,5,9]],
  [[12,17,2,11],[13,19,4,12]]
],[
  [[14,21,3,13],[15,22,4,14]],
  [[16,25,5,17],[17,27,6,18]],
  [[18,29,2,19],[19,31,4,20]]
]].map((sections,form)=>sections.map((groups,section)=>groups.flatMap((group,index)=>
  quantItems(group,section===2).map(q=>({...q,id:'mock-q-'+form+'-'+section+'-'+index+'-'+q.id})))));

function quantSection(section,count,form=0){
  const bank=quantForms[form][section];
  const selected=section===0
    ? [...bank.slice(0,10),...bank.slice(12,14)]
    : [...bank.slice(0,10),bank[12],bank[14],bank[16],bank[18],bank[19]];
  selected[10]=tableQuestion('mock-q-table-'+form+'-'+section,section===2?2:1,17+section+form*5);
  return selected.slice(0,count);
}
const mockBanks={
  q1:quantSection(0,12),
  q2low:quantSection(1,15),
  q2high:quantSection(2,15),
  v1:[...mockReading.slice(0,6),...mockFill.slice(0,6)],
  v2low:[...mockReading.slice(6,15),...mockFill.slice(12,18)],
  v2high:[...mockReading.slice(27,36),...mockFill.slice(6,12)]
};
const alternateMockBanks={
  q1:quantSection(0,12,1),
  q2low:quantSection(1,15,1),
  q2high:quantSection(2,15,1),
  v1:[...mockReading.slice(15,21),...alternateFill.slice(0,3),...alternateFill.slice(6,9)],
  v2low:[...mockReading.slice(21,27),...alternateReading.slice(0,6),...alternateFill.slice(9,12)],
  v2high:[...mockReading.slice(39,42),...alternateReading.slice(9,18),...alternateFill.slice(3,6)]
};
const assessmentForms=[mockBanks,alternateMockBanks];

const mockPlan=[
  {id:'essay',title:'Analytical Writing',minutes:30},
  {id:'v1',title:'Verbal Reasoning · Section 1',minutes:18},
  {id:'v2',title:'Verbal Reasoning · Section 2',minutes:23},
  {id:'q1',title:'Quantitative Reasoning · Section 1',minutes:21},
  {id:'q2',title:'Quantitative Reasoning · Section 2',minutes:26}
];

function newAssessment(mode,itemBank,now=Date.now(),form=0){
  const schedule=mode==='mock'?mockPlan:mode==='advanced'?[
    {id:'q-advanced',title:'Advanced Quant',minutes:28,bank:advancedQuant},
    {id:'v-advanced',title:'Advanced Verbal',minutes:18,bank:advancedVerbal}
  ]:[{id:'drill',title:'Mixed timed drill',minutes:15,bank:itemBank}];
  return {version:1,mode,form,started:now,sections:schedule.map(({bank,...spec})=>({
    ...spec,items:bank||assessmentForms[form][spec.id]||[],answers:{},marked:{},pace:{},cursor:0
  })),current:0};
}

function startSection(session,now){
  const section=session.sections[session.current];
  if (!section || section.finished || section.deadline) return;
  section.started=now;
  section.deadline=now+section.minutes*60000;
}

function finishSection(session,now){
  const index=session.current;
  const section=session.sections[index];
  if (!section?.deadline || section.finished) return;
  const end=Math.min(now,section.deadline);
  section.finished=end;
  if (section.id==='v1' || section.id==='q1'){
    const correct=section.items.filter(q=>gradeQuestion(q,section.answers[q.id])).length;
    const route=correct>=8?'high':'low';
    session.sections[index+1].items=assessmentForms[session.form||0][section.id[0]+'2'+route];
    session.sections[index+1].route=route;
  }
  session.current++;
  if (session.current===session.sections.length) session.finished=end;
}
