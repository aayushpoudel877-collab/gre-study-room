'use strict';

// Original problems. Keep this bank distinct from the two existing mock forms.
const advancedQuant = [
  numeric('adv-q01','integers',3,'What is the least positive integer n such that 2n leaves remainder 3 when divided by 7, and n leaves remainder 4 when divided by 9?','40','The first condition gives n ≡ 5 (mod 7). List values n ≡ 4 (mod 9): 4, 13, 22, 31, 40. Their remainders modulo 7 are 4, 6, 1, 3, 5. The first match is 40.'),
  numeric('adv-q02','probability',3,'A fair coin is flipped five times. Given that the result contains at least three heads, what is the probability that no two tails are adjacent?','3/4','There are C(5,3) + C(5,4) + C(5,5) = 16 qualifying sequences. Of these, four have two adjacent tails, one for each possible start of the tail pair. The other 12 work, so 12/16 = 3/4.'),
  choice('adv-q03','comparison',3,'Positive real numbers a and b satisfy a + b = 10 and ab > 21. Compare Quantity A: |a − b|; Quantity B: 4.',comparisons,[1],'Square Quantity A: (a − b)² = (a + b)² − 4ab < 100 − 84 = 16. Both quantities are nonnegative, so A < 4.'),
  numeric('adv-q04','ratio',3,'One pipe alone fills a tank in 6 hours. A second alone fills it in 9 hours. Both run for 2 hours, then the faster pipe is closed and a leak begins draining 1/18 of a tank per hour. How many additional hours are needed?','8','Together the pipes deliver 2(1/6 + 1/9) = 5/9 of the tank. The remaining 4/9 fills at net rate 1/9 − 1/18 = 1/18 tank per hour. Divide 4/9 by 1/18 to get 8.'),
  choice('adv-q05','absolute',3,'Which integers satisfy both |2x − 3| < 9 and |x + 1| ≥ 4? Select all that apply.',['−3','−2','2','3','4','5','6'],[3,4,5],'The first constraint gives −3 < x < 6. The second gives x ≤ −5 or x ≥ 3. The overlap is 3 ≤ x < 6, so 3, 4, and 5 work.',{multiple:true}),
  numeric('adv-q06','geometry',3,'A square of side 12 is cut by the line through (0, 4) and (8, 0), where the square has corners (0, 0), (12, 0), (12, 12), and (0, 12). A second cut along x + y = 14 removes the upper-right corner. What fraction remains after removing both corner pieces?','13/24','The first triangle has legs 4 and 8 and area 16. The upper-right triangle spans 10 along each side and has area 50. The cuts remove disjoint regions. Of the original 144, 78 remain, so 78/144 = 13/24.'),
  numeric('adv-q07','distribution',3,'Seven distinct integers have median 10, mean 12, minimum 2, and maximum 25. What is the greatest possible second-smallest value?','8','The second-smallest is at most 8 because a third value must lie strictly between it and the median 10. The bound is attainable: 2, 8, 9, 10, 13, 17, 25 sum to 84.'),
  numeric('adv-q08','sets',3,'Six people, including A and B, line up. How many orders have A before B with at least two people between them?','144','B’s position must exceed A’s by 3, 4, or 5. These differences allow 3, 2, or 1 starting positions for A, respectively. Arrange the other four people in 4! ways. Multiply (3 + 2 + 1) × 24 = 144.'),
  choice('adv-q09','powers',3,'For real x, compare Quantity A: (2ˣ + 2⁻ˣ)²; Quantity B: 4.',comparisons,[3],'Their difference equals (2ˣ − 2⁻ˣ)². At x = 0 the quantities are equal, and at any nonzero x, A is greater. There is no single comparison relationship.'),
  numeric('adv-q10','coordinate',3,'The line y = mx + 6 intersects y = −x + 9 on the vertical line x = 2. What is the area of the triangle enclosed by y = mx + 6, the x-axis, and the y-axis?','36','The intersection is (2, 7), so m = 1/2. The first line intercepts the x-axis at −12 and the y-axis at 6. The perpendicular legs have lengths 12 and 6, so the area is 36.'),
  numeric('adv-q11','percent',3,'A store raises an item’s price by p%, then discounts the new price by (p + 10)%. The final price is 88% of the original. Find the positive value of p.','10','Write x = p/100. Then (1 + x)(0.9 − x) = 0.88, or x² + 0.1x − 0.02 = 0. Its roots are 0.1 and −0.2. Keep the positive root.'),
  choice('adv-q12','data',3,'Group A has 12 members with a mean of 54. Group B has 18 with a mean of 64. One person moves from B to A. If both means increase, which scores could that person have? Select all that apply.',['49','54','55','60','63','64','70'],[2,3,4],'Adding to A increases its mean when the score exceeds 54. Removing from B increases its mean when the score is below 64. The range is strictly between 54 and 64.',{multiple:true}),
  numeric('adv-q13','circles',3,'A right circular cylinder with radius 4 and height 9 is filled to two-thirds of its height. A solid sphere of radius 3 is fully submerged without spilling. What is the final water height?','33/4','The initial height is 6. The sphere displaces (4/3)π(3³) = 36π, so the rise is 36π/(16π) = 9/4. The final height is 6 + 9/4 = 33/4, below the rim.'),
  numeric('adv-q14','algebra',3,'For nonzero reals x and y, x + y = 7 and 1/x + 1/y = 7/10. Find x² + y².','29','Since (x + y)/xy = 7/10, xy = 10. Then x² + y² = (x + y)² − 2xy = 49 − 20 = 29.'),
  numeric('adv-q15','probability',3,'Three tickets are drawn without replacement from 4 red and 5 blue tickets. Given that at least one ticket is red, what is the probability exactly two are red?','15/37','There are C(9,3) − C(5,3) = 74 equally likely qualifying subsets. Exactly two red gives C(4,2)C(5,1) = 30. Simplify 30/74 to 15/37.'),
  numeric('adv-q16','integers',3,'How many positive divisors of 2⁵ × 3⁴ × 5² are perfect squares but not perfect cubes?','17','For squares take even exponents: 3 choices each for the exponents on 2 and 3, and 2 choices on 5, giving 18. A square that is also a cube has all exponents divisible by 6. Under these bounds only the all-zero tuple qualifies, so 17 remain.'),
];

const advancedPassage = 'Some economic historians explain the spread of standard weights as a response to trade across regions: merchants needed units that strangers could verify. Yet in several inland towns, standard weights appeared before the earliest records of substantial long-distance trade. This chronology has encouraged an alternative explanation: local governments standardized measures to assess taxes consistently. It does not, however, settle the causal dispute. Early trade may have gone unrecorded, and tax offices might have formalized practices already shared by merchants. A stronger test would compare the timing of standardization in places that differed in fiscal centralization but whose access to interregional markets was similar. Even then, adoption dates based on surviving ordinances would have to be treated cautiously, since a written requirement may lag behind widespread informal use.';
const advancedPassageTwo = 'Conservation agencies increasingly report that newly protected marine areas are associated with higher fish biomass. Critics argue that those areas are often selected precisely because their fish populations had already recovered, making a comparison with unprotected areas misleading. A recent study responded by examining biomass trends both before and after designation. Its strongest results came from well-enforced reserves that had previously shown flat trends. But the authors warn that enforcement is rarely allocated at random: communities able to monitor reserves may also coordinate fishing outside their boundaries. Consequently, evidence that effective reserves improve biomass in certain settings does not specify how much of the gain is attributable to a legal designation alone.';

const advancedVerbal=[
  choice('adv-v01','inference',3,'Which observation would most strengthen the taxation explanation relative to the trade explanation?',[
    'Standardization followed a tax reform in towns with similar market access, but occurred later in towns that retained decentralized taxation.',
    'Several standardized weights were found far from the places where they were manufactured.',
    'Merchants often preferred to trade with partners using the same units.',
    'The earliest surviving enactments imposed penalties for use of unauthorized weights.',
    'One town used uniform weights before its first surviving market records.'],[0],
  'A isolates a difference in fiscal organization while holding market access roughly constant. E merely reproduces the archival gap. The remaining options do not distinguish the proposed causes.',{passage:advancedPassage}),
  choice('adv-v02','structure',3,'The final sentence primarily serves to',[
    'rule out comparative analysis as fundamentally impossible',
    'show that merchants consistently complied before laws were passed',
    'identify a measurement problem that could affect even the proposed comparison',
    'argue that informal records are more complete than ordinances',
    'assert that tax reform followed trade expansion'],[2],
  'The proposed comparison depends on timing. An ordinance may appear after informal use becomes common, so ordinance dates can mismeasure adoption.',{passage:advancedPassage}),
  choice('adv-v03','reading',3,'Select all statements supported by the passage.',[
    'At least some towns had standard weights before the earliest surviving evidence of substantial interregional trade.',
    'The chronology establishes that merchants could not have influenced tax officials.',
    'Similar access to markets helps distinguish the effect of fiscal organization.',
    'Surviving enactments always postdate informal adoption.',
    'The author has already conducted the proposed cross-town comparison.'],[0,2],
  'The passage explicitly reports the archival ordering and proposes similar market access as a comparison condition. The stronger claims go beyond the evidence.',{multiple:true,passage:advancedPassage}),
  choice('adv-v04','inference',3,'What is the strongest remaining threat to attributing the recent study’s results specifically to designation?',[
    'Fish biomass was reported only after designation.',
    'Communities in the monitored reserves may also have changed fishing practices outside the reserves.',
    'The authors studied enforcement in several settings.',
    'The critics showed that every reserve previously had rising biomass.',
    'Legal designation and enforcement have identical meanings.'],[1],
  'The intended cause is designation alone. Community coordination both inside and outside a reserve could contribute to recovery, independently of the legal designation.',{passage:advancedPassageTwo}),
  choice('adv-v05','structure',3,'The contrast introduced by “But the authors warn” does which of the following?',[
    'withdraws the claim that the study examined earlier trends',
    'contrasts one policy recommendation with a rival recommendation',
    'attributes the observed pattern exclusively to selection before designation',
    'qualifies the inference that a change after designation isolates its causal contribution',
    'shows that no conservation intervention can raise biomass'],[3],
  'The earlier comparison tackles pre-existing recovery. The warning identifies a different way results can reflect concurrent community behavior rather than designation by itself.',{passage:advancedPassageTwo}),
  choice('adv-v06','reading',3,'Select all statements supported by the passage.',[
    'The recent study examined trends on both sides of the designation date.',
    'The largest reported effects came from reserves with rapid pre-designation growth.',
    'The authors distinguish the effect of an effective reserve in context from the effect of legal designation alone.',
    'The study randomized enforcement levels to identify their causal effect.'],[0,2],
  'Pre/post trends are explicit. The conclusion separates reserve effectiveness from designation alone. The strongest cases had flat prior trends, and enforcement was not described as randomized.',{multiple:true,passage:advancedPassageTwo}),
  choice('adv-v07','multiblank',3,'The commission’s apparent ___ was strategic: by refusing to endorse either forecast, it could postpone commitments without appearing ___ to new evidence.',null,[1,2],
  'Refusing to choose a forecast signals equivocation. The commission can delay while maintaining the appearance of openness, so it wants to avoid seeming impervious.',{type:'blanks',blanks:[['solicitude','equivocation','credulity'],['receptive','attentive','impervious']]}),
  choice('adv-v08','multiblank',3,'Far from ___ her predecessor’s thesis, the historian offered a narrowly ___ account: she retained its central claim while identifying one previously ___ exception.',null,[2,0,1],
  'Retaining the central claim contrasts with overturning it. A narrow change is a qualification, and the newly identified exception had been overlooked.',{type:'blanks',blanks:[['rehearsing','circulating','overturning'],['qualified','polemical','exhaustive'],['celebrated','overlooked','stipulated']]}),
  choice('adv-v09','equivalence',3,'Select two. Her argument was ___ rather than categorical, making its conclusion explicitly dependent on the reliability of two unverified records.',['unconditional','provisional','perfunctory','recondite','tentative','dogmatic'],[1,4],
  'Provisional and tentative both express a conclusion held with reservations. Recondite describes difficulty of understanding rather than strength of commitment.'),
  choice('adv-v10','equivalence',3,'Select two. The reviewer found the explanation ___ because it introduced several independent assumptions to account for a pattern that a single mechanism could explain.',['profligate','parsimonious','ingenious','unduly elaborate','elliptical','laconic'],[0,3],
  'In context, profligate means wasteful in assumptions. Unduly elaborate describes the same problem. Parsimonious would describe the simpler account.'),
  choice('adv-v11','completion',3,'Although the discrepancy is sometimes described as a fatal challenge to the hypothesis, it is more accurately a ___ objection: it disappears under a different but equally defensible measurement convention.',['decisive','pedagogical','contingent','perfunctory','comprehensive'],[2],
  'The objection depends on a convention, so it is contingent. Its disappearance under an alternative makes decisive too strong.'),
  choice('adv-v12','vocabulary',3,'“The authors’ judgment was economical: they attributed only the discrepancy actually observed to the proposed mechanism.” Economical most nearly means',['financially profitable','restrained in the claims made','hostile to alternative explanations','unexpected in its conclusions','hard to interpret'],[1],
  'Attributing only what was observed describes restraint or parsimony in inference. No claim about money appears.')
];

const advancedQuestions=[...advancedQuant,...advancedVerbal];
