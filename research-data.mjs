import { readFileSync } from 'node:fs';
import vm from 'node:vm';

export const resources=[
  {title:'ETS POWERPREP and POWERPREP PLUS',url:'https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html',owner:'ETS',use:'Official practice and score benchmarking. Keep unseen for readiness checks.',policy:'Link only, no training ingestion.'},
  {title:'ETS Quantitative Reasoning overview and Math Review',url:'https://www.ets.org/gre/test-takers/general-test/prepare/content/quantitative-reasoning.html',owner:'ETS',use:'Exam scope, question formats, math conventions, and official review.',policy:'Link only, no training ingestion.'},
  {title:'ETS Analytical Writing scoring guide',url:'https://www.ets.org/gre/test-takers/general-test/prepare/content/analytical-writing/scoring.html',owner:'ETS',use:'Rubric calibration for position, development, organization, and language.',policy:'Link only, no training ingestion.'},
  {title:'Manhattan Prep GRE study books',url:'https://www.kaptest.com/gre/mgre-books',owner:'Kaplan / Manhattan Prep',use:'Additional quantitative drill depth, including the 5 lb. Book and All the Quant.',policy:'Link only, commercial material.'},
  {title:'GregMAT full practice tests',url:'https://help.gregmat.com/en/article/the-gregmat-full-practice-tests-7cbutm/',owner:'GregMAT',use:'Additional GRE-format practice and pacing.',policy:'Link only, provider terms apply.'},
  {title:'OpenStax College Algebra 2e',url:'https://openstax.org/books/college-algebra-2e/pages/2-introduction-to-equations-and-inequalities',owner:'OpenStax',use:'Extra treatment of modeling, equations, inequalities and functions.',policy:'Link only in this repository. Review the exact edition’s license before any ingestion.'}
];

// Original teaching notes. Keep protected test items, private learner work and evaluation cases out.
export const corpus=[
  ['num-residue','number','Congruences, remainders and period reduction','When remainder conditions are joined, turn each into a residue class. List the smaller arithmetic progression and check its residues modulo the other divisor. Searching one full combined period suffices. If moduli share a factor, residues that disagree modulo that factor have no common solution. To count valid values up to a bound, count the terms of the resulting progression.'],
  ['num-factors','number','Prime exponents, divisors and parity','Factor the integer, then select allowed exponents independently. A divisor is a square when every exponent is even and a cube when all exponents are divisible by three. For the intersection, require multiples of six. The all-zero exponent vector represents 1. If the task excludes 1 or the number itself, handle that after counting.'],
  ['alg-bounds','algebra','Absolute value, bounds and quantitative comparison','For a nonnegative distance, squaring preserves order. Simplify a difference before testing values. A bound can be approached without being attained. To disprove a fixed comparison, find two allowed inputs that give different relationships, including equality versus strict inequality. Track excluded endpoints and reverse an inequality after division by a negative factor.'],
  ['alg-roots','algebra','Symmetry, equations and reciprocal shortcuts','When a problem gives a sum and product, use x² + y² = (x + y)² − 2xy instead of finding both variables. A reciprocal sum is (x+y)/xy and requires both denominators to be nonzero. For quadratic conditions, use roots and sign intervals, and check candidate solutions against the original expression.'],
  ['data-pct','rates','Changing percentage bases and weighted means','Multiply factors for successive changes. An increase of r followed by a decrease of r gives the multiplier 1 − r². For a combined mean, conserve total rather than average the averages. If a value transfers between groups, compare it separately with the original mean of the receiving group and the original mean of the losing group.'],
  ['data-work','rates','Work rates and piecewise motion','Express rates in work per unit time. Add inflow and subtract outflow only within a stage in which the active sources remain unchanged. Convert time first. After each change, compute how much work remains before dividing by the next net rate. Average speed uses total distance divided by total time.'],
  ['prob-condition','probability','Conditional probability and complements','Conditioning restricts the denominator to eligible outcomes. Choose an outcome representation with equally likely cases. When drawing unordered samples without replacement, combinations give equal-weight subsets. For at least one success, consider subtracting the none case. After restriction, count only favorable outcomes inside that restricted set.'],
  ['prob-order','probability','Counting arrangements with gaps and restrictions','Choose constrained positions before arranging unrestricted objects. For two specified positions separated by a gap g in a row of n positions, there are n − g possible starting locations. For no adjacent special objects, arrange the other objects first and choose distinct slots between or around them. Account for labels and whether order matters.'],
  ['geo-scale','geometry','Similarity, cutting, and solids','The linear scale factor k becomes k² for area and k³ for volume. For a cutout, mark each corner and compute disjoint removed areas before subtracting. For displaced volume, divide by the cross-sectional area to obtain a height rise, but first verify the object is submerged and the container does not overflow.'],
  ['geo-lines','geometry','Coordinate intersections and intercept triangles','Determine an unknown slope from a given point or from the intersection with a second line. An intercept triangle has perpendicular legs along the axes; use absolute intercept values as their lengths. Parallel lines share a slope. For areas involving several regions, sketch coordinates, find intercepts, and verify which pieces overlap.'],
  ['read-causal','reading','Causal inference, controls and alternatives','A before-and-after association can reflect concurrent changes, selection, or baseline differences. A stronger comparison holds plausible alternative causes stable or varies the proposed cause independently. Separate what was observed, what is inferred, and why a proposed comparison improves the inference.'],
  ['read-scope','reading','Passage structure, author stance and scope','A qualifying sentence narrows a claim or the confidence with which it can be made. Distinguish reported views from the author’s position. Strong distractors often replace some with most, plausible with established, or a limited finding with a universal rule. Mark exact evidence for every choice in a multiple-select question.'],
  ['verbal-blanks','completion','Three-blank dependency and sentence equivalence','Find the blank with the strongest clue first. Treat although, yet, and far from as constraints on the relation between clauses, then test complete combinations. For sentence equivalence, check local fit and whole-sentence meaning independently. Two near-synonyms outside the context do not establish a correct pair.'],
  ['verbal-tone','completion','Lexical precision and changes in stance','Distinguish equivocal evidence (permits competing readings), tentative judgment (held provisionally), and evasive speech (avoids addressing a point). A word can fit a sentence’s emotional tone while missing its logical meaning. Paraphrase the intended claim in plain words first.'],
  ['write-task','writing','Issue essays, qualifications and argument scope','Extract the claim and every instruction before planning. Scope a thesis with a reason and a boundary. Each developed example needs a mechanism explaining why it supports the claim, and the qualification must address a genuine competing condition. State what the counterexample changes in your position.'],
  ['write-review','writing','Rubric-based essay revision','Use the draft as evidence. Quote a short relevant phrase, diagnose what the reasoning lacks, and give a concrete revision task. Check thesis coverage, development and examples, organization, and clarity. Address unsupported inferences before fixing cosmetic errors. Score estimates require calibrated human review.']
].map(([id,topic,title,body])=>({id,topic,title,body,provenance:'GRE Study Room original teaching note'}));
// The same strategy notes the app shows on each topic page.
const strategyNotes=vm.runInNewContext(readFileSync(new URL('./strategy-notes.js',import.meta.url),'utf8')+';strategyNotes');
corpus.push(...strategyNotes.map(note=>({id:note.id,topic:note.label,title:note.title,body:[note.method,'Common trap: '+note.trap,'Example: '+note.example].join(' '),provenance:'GRE Study Room original strategy note'})));

export const labeledQueries={
  number:['divisor prime exponent perfect square cube','find remainder simultaneous residue conditions','multiples factors or divisibility count','list arithmetic progression and solve modulus','is a positive factor also sixth power','why use prime factorization gcd and lcm'],
  algebra:['quadratic roots symmetric sum product','absolute value inequality and sign','reciprocal equation with two variables','compare quantities using square and boundary','interval excludes endpoint for polynomial','system equation negative division sign'],
  rates:['average speed over two legs','work rates with filling pipe and leak','successive discount and increase with changing base','weighted mean when student transfers between classes','calculate concentration of a mixture','net rate after machine is turned off'],
  probability:['conditional probability given at least one','roll dice complement no success','draw colored cards without replacement','seating arrangements positions separated','permutation or combination choose a committee','fair coin heads tails adjacent sequences'],
  geometry:['compute volume displaced in cylinder','slope from intersection and intercept triangle','similar triangles scale area ratio','circle sector and arc length','area of disjoint corner cutouts from polygon','water level after sphere submerged'],
  reading:['identify author stance qualifying sentence','inference about what the passage supports','alternative cause creates confounding','research design comparison control groups','does paragraph endorse competing explanation','scope of evidence some versus all'],
  completion:['choose two synonyms that make equivalent sentences','solve three blanks finding strongest clue','meaning of equivocal versus tentative','logical contrast although and far from','vocabulary choice in sentence context','paired answers fit same meaning'],
  writing:['write issue essay thesis and counterargument','improve argumentative paragraph with support','analytical writing rubric review my draft','create outline for evaluate claim conditions','essay sample development paragraph organization','qualify a universal thesis and give example']
};

// Fixed paraphrase holdout. Never feed these or practice/mock items into training.
export const holdout=[
  ['What makes the remainder repeat after a combined period?','num-residue'],
  ['How do I count factors that are simultaneously square and cube?','num-factors'],
  ['Can equality on the boundary decide a quantity comparison?','alg-bounds'],
  ['How can I recover a product from the sum of inverses?','alg-roots'],
  ['Why do identical percent changes in opposite directions fail to cancel?','data-pct'],
  ['What is the unfinished amount after the faster pump is shut down?','data-work'],
  ['When an outcome is given, what outcomes stay in the denominator?','prob-condition'],
  ['How should I count named people when two cannot sit next to one another?','prob-order'],
  ['What height does a fully immersed object add to the water?','geo-scale'],
  ['How do I use the crossing point of two lines to find an axis intercept?','geo-lines'],
  ['Could a concurrent change explain the reported effect without the intervention?','read-causal'],
  ['Which claim is limited by the author’s qualifying remark?','read-scope'],
  ['How do I test two choices for the same whole sentence meaning?','verbal-blanks'],
  ['What is the difference between an evasive answer and a provisional opinion?','verbal-tone'],
  ['How should my thesis handle a genuine exception to the prompt?','write-task'],
  ['What concrete revision improves this draft before grammar edits?','write-review']
];
