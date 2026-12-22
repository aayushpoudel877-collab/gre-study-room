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

// Original Quantitative Comparison items [prompt, key, explanation]: key 0 A, 1 B, 2 equal, 3 cannot be determined.
// Indexed [form][section]: section 0 is the first section, 1 the easier and 2 the harder second section.
const mockComparisons=[[
  [['Quantity A: 3/8 + 1/4. Quantity B: 5/8.',2,'1/4 = 2/8, so Quantity A is 5/8.'],
   ['n is an integer and 3 < n < 7. Quantity A: n. Quantity B: 5.',3,'n can be 4, 5 or 6, so it can be less than, equal to, or greater than 5.'],
   ['Quantity A: the number of minutes in 3 days. Quantity B: 4,000.',0,'3 × 24 × 60 = 4,320.'],
   ['x² = 16. Quantity A: x. Quantity B: 3.',3,'x can be 4 or −4.']],
  [['Quantity A: 0.3 × 0.3. Quantity B: 0.3 ÷ 3.',1,'0.09 is less than 0.1.'],
   ['The average of a, b and c is 10, and a = 6. Quantity A: b + c. Quantity B: 24.',2,'The three numbers total 30, so b + c = 24.'],
   ['Quantity A: 2⁵. Quantity B: 5².',0,'32 is greater than 25.'],
   ['A rectangle has perimeter 20. Quantity A: the area of the rectangle. Quantity B: 25.',3,'A 5 by 5 square gives 25, while a 1 by 9 rectangle gives 9.'],
   ['y > 1. Quantity A: y³. Quantity B: y².',0,'For y > 1, multiplying y² by y makes it larger.']],
  [['x and y are positive and x/y = 3/4. Quantity A: (x + 1)/(y + 1). Quantity B: 3/4.',0,'Adding the same positive amount to the top and bottom of a fraction below 1 moves it closer to 1. Test x = 3, y = 4: 4/5 > 3/4.'],
   ['In triangle PQR, PQ = 7 and QR = 3. Quantity A: PR. Quantity B: 4.',0,'By the triangle inequality PR + 3 > 7, so PR > 4.'],
   ['Quantity A: the number of distinct prime factors of 360. Quantity B: 3.',2,'360 = 2³ × 3² × 5 has the prime factors 2, 3 and 5.'],
   ['0 < x < 1. Quantity A: √x. Quantity B: x².',0,'Between 0 and 1, √x > x > x². Try x = 1/4: 1/2 versus 1/16.'],
   ['A fair coin is tossed 4 times. Quantity A: the probability of exactly 2 heads. Quantity B: 1/2.',1,'There are 6 favorable sequences among 16, and 6/16 = 3/8.']]
],[
  [['Quantity A: 15% of 80. Quantity B: 80% of 15.',2,'Both equal 0.15 × 80 = 0.80 × 15 = 12.'],
   ['a + b = 10 and a − b = 4. Quantity A: a. Quantity B: 2b.',0,'Adding the equations gives a = 7, so b = 3 and 2b = 6.'],
   ['x < 0. Quantity A: x³. Quantity B: x².',1,'A negative number cubed is negative, and its square is positive.'],
   ['Quantity A: the circumference of a circle with radius 3. Quantity B: 18.',0,'6π is about 18.85.']],
  [['Quantity A: (−2)⁴. Quantity B: −2⁴.',0,'(−2)⁴ = 16, while −2⁴ = −(2⁴) = −16.'],
   ['A worker earns $12 per hour. Quantity A: the pay in dollars for 7.5 hours. Quantity B: 90.',2,'12 × 7.5 = 90.'],
   ['x + 2y = 8, x > 0 and y > 0. Quantity A: x. Quantity B: y.',3,'x = 6, y = 1 makes A greater; x = 2, y = 3 makes B greater.'],
   ['Quantity A: 1 ÷ (1/3 + 1/6). Quantity B: 2.',2,'1/3 + 1/6 = 1/2, and 1 ÷ 1/2 = 2.'],
   ['The list is 4, 8, 8, 10, 15. Quantity A: its mean. Quantity B: its median.',0,'The mean is 45/5 = 9 and the median is 8.']],
  [['x ≠ 0. Quantity A: (x² + 1)/x. Quantity B: 2.',3,'x = 1 gives 2, x = 2 gives 2.5, and x = −1 gives −2.'],
   ['A circle has area 16π. Quantity A: the side length of a square inscribed in the circle. Quantity B: 5.5.',0,'The radius is 4, so the square’s diagonal is 8 and its side is 8/√2 = 4√2, about 5.66.'],
   ['m and n are consecutive integers. Quantity A: mn. Quantity B: 0.',3,'0 × 1 = 0, but 1 × 2 = 2. The product is never negative, yet it can equal 0.'],
   ['Quantity A: the number of distinct arrangements of the letters in LEVEL. Quantity B: 30.',2,'5!/(2! × 2!) = 120/4 = 30, dividing out the repeated L and E.'],
   ['List X is 2, 4, 6, 8, 10 and list Y is 12, 14, 16, 18, 20. Quantity A: the standard deviation of X. Quantity B: the standard deviation of Y.',2,'Y is X shifted up by 10. Shifting every value leaves the spread unchanged.']]
]];

// Original five-option multiple-choice items [topic, prompt, options, key, explanation], indexed like the comparisons.
const mockChoices=[[
  [['percent','A jacket is marked down 30% and now sells for $84. What was the original price?',['$108','$112','$114','$120','$126'],3,'84 is 70% of the original price, and 84 ÷ 0.7 = 120.'],
   ['algebra','If 3x − 7 = 2x + 5, what is the value of x?',['−12','−2','2','12','17'],3,'Subtract 2x and add 7 to get x = 12.'],
   ['geometry','Two angles of a triangle measure 48° and 67°. What is the measure of the third angle?',['55°','65°','75°','85°','115°'],1,'180 − 48 − 67 = 65.'],
   ['ratio','A class of 40 students has boys and girls in the ratio 3:5. How many girls are in the class?',['25','15','24','20','30'],0,'There are 8 equal parts of 5 students each; girls take 5 parts, or 25.']],
  [['integers','What is the greatest prime factor of 210?',['3','5','7','15','21'],2,'210 = 2 × 3 × 5 × 7.'],
   ['coordinate','What is the distance between the points (1, 2) and (9, 8)?',['8','10','12','14','16'],1,'The legs are 8 and 6, and √(64 + 36) = 10.'],
   ['probability','A fair six-sided die is rolled once. What is the probability that the result is a prime number?',['1/6','1/3','2/5','1/2','2/3'],3,'2, 3 and 5 are prime: 3 outcomes of 6.'],
   ['ratio','A car travels 150 miles in 2.5 hours. At the same rate, how far does it travel in 4 hours?',['200 miles','220 miles','240 miles','250 miles','260 miles'],2,'The rate is 60 miles per hour, and 60 × 4 = 240.'],
   ['algebra','What is the sum of the solutions of x² − 9x + 20 = 0?',['−9','−1','1','9','20'],3,'The equation factors as (x − 4)(x − 5) = 0, and 4 + 5 = 9.']],
  [['percent','A population grows 10% in one year and 20% the next. By what percent does it grow over the two years?',['30%','31%','32%','33%','34%'],2,'1.1 × 1.2 = 1.32, an increase of 32%.'],
   ['ratio','Pipe A fills a tank in 6 hours and pipe B drains it in 9 hours. With both open, how many hours does it take to fill the empty tank?',['9','12','15','18','36'],3,'The net rate is 1/6 − 1/9 = 1/18 tank per hour.'],
   ['sets','How many three-digit positive integers have only odd digits?',['125','150','243','500','729'],0,'Each of the three digits has 5 odd choices: 5³ = 125.'],
   ['geometry','A right triangle has legs 9 and 12. What is the radius of the circle that passes through all three vertices?',['6','7.5','9','10.5','15'],1,'The hypotenuse, 15, is a diameter of that circle, so the radius is 7.5.'],
   ['integers','n is a positive integer and n² is divisible by 72. What is the least possible value of n?',['4','6','8','12','36'],3,'72 = 2³ × 3². n² needs at least 2⁴ × 3², so n needs 2² × 3 = 12.']]
],[
  [['data','The average of four numbers is 15. Three of them are 10, 14 and 18. What is the fourth?',['12','15','18','21','24'],2,'The total is 60, and 60 − 42 = 18.'],
   ['percent','What is 40% of 25% of 600?',['24','60','90','150','240'],1,'25% of 600 is 150, and 40% of 150 is 60.'],
   ['geometry','A square has a diagonal of length 6√2. What is its area?',['12','18','24','36','72'],3,'The side is 6, so the area is 36.'],
   ['powers','If 2^(x + 1) = 32, what is x?',['4','5','6','8','16'],0,'32 = 2⁵, so x + 1 = 5.']],
  [['ratio','A recipe uses 3 cups of flour for every 2 cups of sugar. How many cups of sugar go with 4.5 cups of flour?',['2','2.5','3','3.5','6.75'],2,'4.5 is 1.5 times 3, so use 1.5 × 2 = 3 cups.'],
   ['integers','What is the sum of the greatest common divisor and the least common multiple of 12 and 18?',['36','42','48','72','222'],1,'The GCD is 6 and the LCM is 36.'],
   ['coordinate','Where does the line y = −2x + 6 cross the x-axis?',['(−3, 0)','(0, 6)','(3, 0)','(6, 0)','(12, 0)'],2,'Set y = 0: 2x = 6, so x = 3.'],
   ['probability','Two fair coins are tossed. What is the probability of at least one head?',['1/4','1/3','1/2','2/3','3/4'],4,'Only TT has no head, so the probability is 1 − 1/4.'],
   ['distribution','What is the range of 14, −3, 9, 22 and 0?',['17','19','22','25','26'],3,'22 − (−3) = 25.']],
  [['ratio','Ana drives to a town at 40 miles per hour and returns on the same road at 60 miles per hour. What is her average speed for the round trip?',['45','48','50','52','55'],1,'For a 120-mile leg, the trip takes 3 + 2 = 5 hours to cover 240 miles.'],
   ['algebra','If x + 1/x = 5, what is x² + 1/x²?',['10','21','23','25','27'],2,'Square both sides: x² + 2 + 1/x² = 25.'],
   ['probability','A committee of 3 is chosen at random from 5 men and 4 women. What is the probability that it has exactly 2 women?',['1/6','5/21','2/7','5/14','10/21'],3,'C(4,2) × C(5,1) = 30 of C(9,3) = 84 committees, and 30/84 = 5/14.'],
   ['geometry','A cube has surface area 150. What is the length of a diagonal joining opposite corners through the interior?',['5','5√2','5√3','10','15'],2,'Each face has area 25, so the edge is 5 and the space diagonal is 5√3.'],
   ['sets','What is the sum of all odd integers from 1 to 49, inclusive?',['600','625','650','1,250','1,275'],1,'There are 25 odd numbers, and the sum of the first n odd numbers is n².']]
]];

function quantSection(section,count,form=0){
  const bank=quantForms[form][section];
  const level=section===2?2:1;
  const tag='mock-'+form+'-'+section+'-';
  const qc=mockComparisons[form][section].map(([prompt,key,explanation],i)=>choice(tag+'qc'+i,'comparison',level,prompt,comparisons,[key],explanation));
  const mc=mockChoices[form][section].map(([topic,prompt,options,key,explanation],i)=>choice(tag+'mc'+i,topic,level,prompt,options,[key],explanation));
  const numericItems=bank.filter(q=>q.type==='numeric').slice(0,count-qc.length-mc.length-2);
  const selectAll=bank.find(q=>q.multiple);
  const table=tableQuestion('mock-q-table-'+form+'-'+section,level,17+section+form*5);
  // Real sections open with comparisons, then mix multiple choice, numeric entry and a data item.
  return [...qc,...mc.slice(0,2),...numericItems.slice(0,1),table,selectAll,...mc.slice(2),...numericItems.slice(1)].slice(0,count);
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
  {id:'q2',title:'Quantitative Reasoning · Section 2',minutes:26},
  {id:'vx',title:'Verbal Reasoning · Unscored section',minutes:18,unscored:true},
  {id:'qx',title:'Quantitative Reasoning · Unscored section',minutes:21,unscored:true}
];

// Standard mock is five sections. Extra experimental practice is opt-in.
// Each measure's first section stays before its second because the second depends on it.
function mockLayout(random=Math.random,extended=false){
  const left={v:['v1','v2'],q:['q1','q2']};
  const scored=[];
  while (left.v.length || left.q.length){
    const measure=!left.v.length?'q':!left.q.length?'v':random()<0.5?'v':'q';
    scored.push(left[measure].shift());
  }
  if (extended) scored.splice(Math.floor(random()*5),0,random()<0.5?'vx':'qx');
  return ['essay',...scored];
}

// Unscored sections draw 12 practice-bank items of one measure, so the mock forms stay unseen.
function unscoredItems(id,itemBank,random){
  const area=id==='qx'?'Quant':'Verbal';
  return itemBank.filter(q=>topics[q.topic]?.area===area)
    .map(q=>[random(),q]).sort((a,b)=>a[0]-b[0]).map(([,q])=>q).slice(0,12);
}

function newAssessment(mode,itemBank,now=Date.now(),form=0,layout=null,random=Math.random){
  const schedule=mode==='mock'?(layout||mockLayout(random)).map(id=>mockPlan.find(spec=>spec.id===id)):mode==='advanced'?[
    {id:'q-advanced',title:'Advanced Quant',minutes:28,bank:advancedQuant},
    {id:'v-advanced',title:'Advanced Verbal',minutes:18,bank:advancedVerbal}
  ]:mode==='prose'?[
    {id:'v-prose-1',title:'Verbal Reasoning · Section 1',minutes:18,bank:itemBank.slice(0,12)},
    {id:'v-prose-2',title:'Verbal Reasoning · Section 2',minutes:23,bank:itemBank.slice(12,27)}
  ]:[{id:'drill',title:'Mixed timed drill',minutes:15,bank:itemBank}];
  return {version:1,mode,form,started:now,sections:schedule.map(({bank,...spec})=>({
    ...spec,items:bank||(spec.unscored?unscoredItems(spec.id,itemBank,random):assessmentForms[form][spec.id])||[],answers:{},marked:{},pace:{},cursor:0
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
    const next=session.sections.find(item=>item.id===section.id[0]+'2');
    next.items=assessmentForms[session.form||0][section.id[0]+'2'+route];
    next.route=route;
  }
  session.current++;
  if (session.current===session.sections.length) session.finished=end;
}

// Estimated 130-170 score from both sections of a measure. The harder second section adds 6 points of credit,
// so the easier route tops out near 163. shortcut: hand-set mapping, not equated to ETS forms; recalibrate against POWERPREP results.
function scaledEstimate(first,second,route){
  const points=first+second+(route==='high'?6:0);
  const score=Math.round(130+40*Math.min(1,points/33));
  return {score,low:Math.max(130,score-4),high:Math.min(170,score+4)};
}

// Rough 0-6 Analytical Writing estimate from length, paragraphing and reasoning markers only.
// It cannot judge the quality of ideas; the AI tutor or a human reader must do that.
function essayEstimate(text){
  const words=(String(text).match(/[A-Za-z’']+/g)||[]).length;
  if (words<50) return words?1:0;
  const paragraphs=String(text).split(/\n/).filter(part=>part.trim().split(/\s+/).length>=25).length;
  const sentences=String(text).split(/[.!?]+/).filter(part=>part.trim()).length;
  const lower=String(text).toLowerCase();
  const markers=['however','although','for example','for instance','because','therefore','consequently','admittedly','critics','on the other hand','nevertheless','in contrast','thus','unless'].filter(word=>lower.includes(word)).length;
  let score=1+Math.min(2,words/250)+Math.min(1.5,paragraphs*0.3)+Math.min(1.5,markers*0.25);
  if (sentences && words/sentences>35) score-=0.5;
  score=Math.min(score,words<150?2.5:words<300?4:6); // short drafts rarely score above these on the real rubric
  return Math.max(1,Math.min(6,Math.round(score*2)/2));
}

// Four-function calculator with parentheses and order of operations, like the on-screen GRE calculator.
function calcEvaluate(expression){
  const text=String(expression).replace(/\s+/g,'').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
  const tokens=text.match(/\d+\.?\d*|\.\d+|[-+*/()]/g)||[];
  if (!text || tokens.join('')!==text) return NaN;
  let i=0;
  const factor=()=>{
    const token=tokens[i++];
    if (token==='-') return -factor();
    if (token==='('){
      const value=sum();
      return tokens[i++]===')'?value:NaN;
    }
    return token!==undefined && /[\d.]/.test(token[0])?Number(token):NaN;
  };
  const product=()=>{
    let value=factor();
    while (tokens[i]==='*' || tokens[i]==='/'){
      const operation=tokens[i++];
      const right=factor();
      value=operation==='*'?value*right:value/right;
    }
    return value;
  };
  const sum=()=>{
    let value=product();
    while (tokens[i]==='+' || tokens[i]==='-'){
      const operation=tokens[i++];
      const right=product();
      value=operation==='+'?value+right:value-right;
    }
    return value;
  };
  const value=sum();
  return i===tokens.length && Number.isFinite(value)?Number(value.toPrecision(12)):NaN;
}
