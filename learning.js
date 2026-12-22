'use strict';

function courseLesson(id,title,practice,concepts,example,steps,check,answer,trap){
  return {id,title,practice,concepts,example,steps,check,answer,trap};
}

const quantCourse=[
  {id:'arithmetic',title:'Arithmetic and number sense',lessons:[
    courseLesson('number-line','Real numbers and order of operations','integers',[
      'Integers include negative whole numbers, zero, and positive whole numbers. Rational numbers can be written as a ratio of integers with a nonzero denominator. Real numbers also include irrational numbers such as √2.',
      'On a number line, greater means farther right. A negative number with a larger absolute value is smaller. Opposite signs give a negative product or quotient. Zero is neither positive nor negative.',
      'Evaluate grouping, powers, multiplication and division left to right, then addition and subtraction left to right. A minus outside parentheses applies to the entire expression.'
    ],'Evaluate −3² + (−3)² − 12 ÷ 3 × 2.',[
      '−3² means −(3²) = −9. The parentheses in (−3)² give +9.',
      'Evaluate division then multiplication: 12 ÷ 3 × 2 = 4 × 2 = 8.',
      'The expression is −9 + 9 − 8 = −8.'
    ],'Which is greater, −0.4 or −1/2?','−0.4. Since −1/2 is −0.5, −0.4 lies to its right.','A negative sign outside a square does not get squared.'),
    courseLesson('fractions','Fractions, decimals, and percentages','percent',[
      'A fraction represents numerator ÷ denominator. Use a common denominator to add or subtract. To divide by a nonzero fraction, multiply by its reciprocal.',
      'To convert a decimal to a percent, multiply by 100 and attach the percent sign. The percent change is (new − original) ÷ original × 100%. Use the original value as the denominator.',
      'A rise of p% multiplies an amount by 1 + p/100. A fall multiplies it by 1 − p/100. For successive percentage changes, multiply the factors.'
    ],'A Rs. 500 item is discounted 20%, then the sale price rises 10%. Find the new price and net percent change.',[
      'The discount gives 500 × 0.80 = Rs. 400.',
      'The rise uses Rs. 400 as its base: 400 × 1.10 = Rs. 440.',
      'The decrease is Rs. 60. Divide by the original 500 to get a 12% decrease.'
    ],'What is 3/8 as a decimal and a percentage?','3 ÷ 8 = 0.375, which is 37.5%.','Adding successive percentages misses the change in the base.'),
    courseLesson('divisibility','Divisibility, factors, and remainders','integers',[
      'A prime has exactly two positive factors, 1 and itself. One is not prime. To find a greatest common divisor, take the smaller exponent of each shared prime. For the least common multiple, take the larger exponent of each prime appearing.',
      'Divisibility tests: by 2 if the last digit is even, by 3 or 9 if the digit sum is divisible by 3 or 9, by 4 if the last two digits form a multiple of 4, and by 5 if the last digit is 0 or 5.',
      'For a positive divisor d, write n = dq + r with 0 ≤ r < d. For parity, odd + odd is even, and a product is even if at least one factor is even.'
    ],'Find the greatest common divisor and least common multiple of 18 and 24.',[
      '18 = 2 × 3² and 24 = 2³ × 3.',
      'The shared minimum powers give 2 × 3 = 6.',
      'The maximum powers give 2³ × 3² = 72.'
    ],'What is the least nonnegative remainder when −4 is divided by 7?','3, because −4 = 7 × (−1) + 3.','The remainder is smaller than the positive divisor.'),
    courseLesson('rates','Ratios, unit conversion, rates, and work','ratio',[
      'A ratio a:b says the amounts have the form ak and bk. If the total is known, divide by a + b to find k. Write units in each rate and convert them before combining rates.',
      'Distance = speed × time. Average speed is total distance ÷ total time. The mean of separate speeds works for equal travel times.',
      'A worker finishing one job in t hours has a rate of 1/t job per hour. If workers operate together at constant rates, add their rates, then take the reciprocal to get the time for one job.'
    ],'Travel 60 km at 30 km/h and return 60 km at 60 km/h. Find the overall average speed.',[
      'The outward leg takes 60 ÷ 30 = 2 hours. The return takes 60 ÷ 60 = 1 hour.',
      'Total distance is 120 km. Total time is 3 hours.',
      'Average speed = 120 ÷ 3 = 40 km/h.'
    ],'Two taps fill the same tank in 4 and 12 hours separately. How long together?','1/4 + 1/12 = 1/3 tank per hour, so 3 hours.','Rates only add directly when their units and meaning match.'),
    courseLesson('powers','Powers, roots, and scientific notation','powers',[
      'For a nonzero base a, a⁰ = 1 and a⁻ⁿ = 1/aⁿ. Multiply powers with a shared base by adding exponents, divide by subtracting exponents, and raise a power by multiplying exponents.',
      'For nonnegative x, √x is its nonnegative square root. For all real x, √(x²) = |x|. Simplify a radical by factoring out perfect squares.',
      'Scientific notation writes a nonzero number as a × 10ⁿ with 1 ≤ |a| < 10. Multiply the coefficients, add the powers of ten, and normalize.'
    ],'Simplify (3 × 10⁻⁴)(8 × 10⁵) in scientific notation.',[
      'Multiply the coefficients: 3 × 8 = 24.',
      'Add exponents: −4 + 5 = 1, so the product is 24 × 10¹.',
      'Normalize to 2.4 × 10².'
    ],'If x = −7, what is √(x²)?','7. The principal square root is nonnegative.','√(a + b) generally differs from √a + √b.'),
    courseLesson('sequences','Sequences and repeating patterns','integers',[
      'In an arithmetic sequence, each term increases by a fixed difference d. Term n is a₁ + (n − 1)d. The sum is n times the average of the first and last terms.',
      'In a geometric sequence, multiply by a fixed ratio r. Term n is a₁rⁿ⁻¹. A ratio between 0 and 1 models repeated fractional decreases.',
      'For repeating cycles, divide the position by the cycle length. A remainder of zero corresponds to the final entry of the cycle.'
    ],'Find the sum of 7, 11, 15, …, 43.',[
      'The common difference is 4. Solve 7 + 4(n − 1) = 43 to get n = 10.',
      'The average of the first and last terms is (7 + 43)/2 = 25.',
      'The sum is 10 × 25 = 250.'
    ],'In A, B, C, D repeating, what is the 28th term?','D. The position has remainder 0 after division by 4.','The first term is position 1, so there are n − 1 steps to term n.')
  ]},
  {id:'algebra',title:'Algebra and graphs',lessons:[
    courseLesson('linear','Expressions and linear equations','algebra',[
      'Distribute a factor across every term in parentheses. Combine terms with the same variable and exponent. An equation stays balanced when you perform the same valid operation on both sides.',
      'Translate word problems before calculating. Define variables with units. “Five less than twice a number” is 2x − 5.',
      'Check the original equation after solving, especially when denominators could be zero or the problem restricts values to whole numbers.'
    ],'A ticket costs Rs. 120 plus Rs. 15 per extra ride. A visitor paid Rs. 195. How many extra rides?',[
      'Let r be the number of extra rides. The total is 120 + 15r = 195.',
      'Subtract 120 to get 15r = 75. Divide by 15 to get r = 5.',
      'Five rides cost 75, and 120 + 75 matches the total.'
    ],'Solve 3(x − 2) = x + 8.','3x − 6 = x + 8, so 2x = 14 and x = 7.','Distribute to each term, including a term carrying a minus sign.'),
    courseLesson('quadratics','Factoring and quadratic equations','algebra',[
      'Start by taking out a common factor. For x² + bx + c, look for two numbers with sum b and product c. The difference of squares a² − b² factors as (a − b)(a + b).',
      'When the product of two factors is zero, at least one factor is zero. Set each factor to zero to find all solutions.',
      'For ax² + bx + c = 0 with a ≠ 0, x = (−b ± √(b² − 4ac))/(2a). The discriminant determines whether there are two, one, or no real roots.'
    ],'Solve x² − 7x + 10 = 0.',[
      'Find factors of 10 whose sum is −7: −5 and −2.',
      'Factor as (x − 5)(x − 2) = 0.',
      'Set each factor to zero. The solutions are 5 and 2.'
    ],'What values solve x² − 16 = 0?','x = −4 and x = 4, from (x − 4)(x + 4) = 0.','Dividing by x can lose x = 0 as a legitimate solution.'),
    courseLesson('systems','Systems and simultaneous equations','algebra',[
      'A solution to a system makes every equation true. Use substitution when one equation isolates a variable. Use elimination when adding scaled equations cancels a variable.',
      'Two distinct nonparallel lines meet at one point. Distinct parallel lines give no solution. Equations for the same line share infinitely many solutions.',
      'For a word problem with totals, first write the count equation, then write the cost, weight, or value equation.'
    ],'Solve 2x + y = 11 and x − y = 1.',[
      'Add the equations to remove y: 3x = 12.',
      'Then x = 4. Substitute in x − y = 1 to get y = 3.',
      'Check: 2(4) + 3 = 11 and 4 − 3 = 1.'
    ],'What happens if one equation is 3x + 2y = 8 and the other is 6x + 4y = 15?','There is no solution. Doubling the first requires the right-hand side to be 16, while the second gives 15.','Elimination requires scaling every term, including the constant.'),
    courseLesson('inequalities','Inequalities and absolute value','absolute',[
      'Adding or subtracting the same expression preserves an inequality. Multiplying or dividing both sides by a negative reverses its direction.',
      'For d > 0, |x − a| < d means a − d < x < a + d. Greater-than absolute-value inequalities describe values outside that interval. Include endpoints when equality is permitted.',
      'Avoid multiplying an inequality by a variable unless you know its sign or handle each sign separately. To solve quadratic inequalities, factor, locate zeros, and test intervals.'
    ],'Solve |2x − 6| ≥ 4.',[
      'Divide by 2 to get |x − 3| ≥ 2.',
      'The endpoints two units from 3 are 1 and 5.',
      'The allowed x are x ≤ 1 or x ≥ 5.'
    ],'Solve −3x < 12.','x > −4. Dividing by −3 reverses the direction.','For a distance greater than a positive threshold, the two outer intervals are joined by “or”.'),
    courseLesson('functions','Functions, slope, and coordinate geometry','coordinate',[
      'f(x) names the output for input x. Substitute the full input in parentheses. The domain excludes values that make denominators zero or real square-root inputs negative.',
      'Slope is Δy/Δx. In y = mx + b, m is slope and b is the y-intercept. A horizontal line has slope 0. A vertical line has undefined slope.',
      'To find the midpoint, average the x-coordinates and y-coordinates separately. Distance follows from the right triangle with legs |Δx| and |Δy|: d = √((Δx)² + (Δy)²).'
    ],'Find the equation of the line through (1, 4) and (3, 10).',[
      'The slope is (10 − 4)/(3 − 1) = 3.',
      'Substitute (1, 4) into y = 3x + b: 4 = 3 + b.',
      'b = 1, so the equation is y = 3x + 1.'
    ],'If f(x) = x² − 2x, what is f(−3)?','9 + 6 = 15. Substitute (−3) everywhere x appears.','Using opposite point order in Δy and Δx changes the sign of the slope.')
  ]},
  {id:'geometry',title:'Geometry and measurement',lessons:[
    courseLesson('lines-triangles','Angles, triangles, and similarity','geometry',[
      'Angles on a straight line sum to 180°. Vertical angles are equal. With parallel lines, corresponding angles are equal and same-side interior angles sum to 180°.',
      'The interior angles of a triangle sum to 180°. In a right triangle, legs a and b and hypotenuse c satisfy a² + b² = c². Common side ratios are 1:1:√2 for 45°–45°–90° and 1:√3:2 for 30°–60°–90°.',
      'Similar figures have proportional corresponding sides. Lengths scale by k, areas by k², and volumes by k³.'
    ],'Two similar triangles have corresponding sides of 6 and 9. The smaller area is 20. Find the larger area.',[
      'The length scale factor is 9/6 = 3/2.',
      'The area scale factor is (3/2)² = 9/4.',
      'The larger area is 20 × 9/4 = 45.'
    ],'A right triangle has legs 9 and 12. What is the hypotenuse?','√(81 + 144) = √225 = 15.','A diagram’s appearance does not establish right angles or equal lengths.'),
    courseLesson('polygons','Polygons, perimeter, and area','geometry',[
      'Perimeter measures a boundary; area measures the interior. A rectangle has area lw, a parallelogram bh, a triangle bh/2, and a trapezoid (b₁ + b₂)h/2. Use perpendicular height.',
      'A polygon with n sides can be split into n − 2 triangles, so its interior angles sum to (n − 2) × 180°. For a regular polygon, divide by n to get one interior angle.',
      'For composite shapes, split into simple pieces or subtract missing areas. For perimeter, count only outside edges.'
    ],'A trapezoid has parallel sides 7 and 13 and height 6. Find the area.',[
      'Average the parallel sides: (7 + 13)/2 = 10.',
      'Multiply by the perpendicular height: 10 × 6 = 60.',
      'Report 60 square units.'
    ],'What is each interior angle of a regular hexagon?','(6 − 2) × 180° ÷ 6 = 120°.','A slanted side is not automatically the height.'),
    courseLesson('circles-solids','Circles, solids, and scale','circles',[
      'A circle has circumference 2πr and area πr². The diameter is 2r. A central angle θ cuts out θ/360 of the circumference and θ/360 of the area.',
      'A right rectangular box has volume lwh. A cylinder has volume πr²h. For a standard right prism, volume is base area × height. Surface area adds the exposed faces.',
      'Area and volume respond differently to a change in scale. Multiplying all lengths by k multiplies areas by k² and volumes by k³.'
    ],'A sector has radius 6 and angle 120°. Find the arc length and sector area.',[
      'The angle represents 120/360 = 1/3 of the circle.',
      'Full circumference is 12π, so the arc length is 4π.',
      'Full area is 36π, so the sector area is 12π.'
    ],'What is the volume of a cylinder of diameter 8 and height 5?','The radius is 4. Volume = π × 4² × 5 = 80π.','Using the diameter as the radius quadruples a circle’s area.')
  ]},
  {id:'data',title:'Data analysis, probability, and counting',lessons:[
    courseLesson('averages','Averages, weighted means, and mixtures','data',[
      'The mean is total ÷ count. If you know a group mean and count, recover its total by multiplying. A combined mean is total across all groups ÷ total size.',
      'In a mixture, multiply each component amount by its concentration to get the amount of the ingredient. Add those amounts and divide by the final mixture amount.',
      'A new value above the old mean raises the mean. A new value below it lowers the mean.'
    ],'Mix 2 L of a 30% solution with 3 L of a 10% solution. Find the final concentration.',[
      'The first supplies 0.30 × 2 = 0.6 L of the ingredient.',
      'The second supplies 0.10 × 3 = 0.3 L.',
      'The concentration is (0.6 + 0.3)/5 = 18%.'
    ],'A group of 8 has mean 70 and a group of 12 has mean 80. Find the combined mean.','(8 × 70 + 12 × 80)/20 = 76.','An unweighted mean of group means assumes equal group sizes.'),
    courseLesson('spread','Median, spread, percentiles, and normal distributions','distribution',[
      'Sort values to find the median. With an even count, average the middle two. The mode is the most frequent value. Range = maximum − minimum. Interquartile range is Q3 − Q1.',
      'A percentile concerns the share of observations below or at a position, depending on the stated convention. The 80th percentile does not automatically mean a score of 80. On a boxplot, read the median line and the quartile boundaries.',
      'Standard deviation describes spread around the mean. Adding a constant leaves it unchanged. Multiplying all values by k multiplies it by |k|. In a normal distribution, the mean, median, and mode coincide and the curve is symmetric.'
    ],'A dataset has mean 12, median 10, and standard deviation 3. Transform each value to 2x + 5.',[
      'The mean becomes 2(12) + 5 = 29.',
      'The median becomes 2(10) + 5 = 25 because a positive scale preserves order.',
      'Standard deviation becomes 2(3) = 6. The added constant does not affect spread.'
    ],'If Q1 = 16 and Q3 = 31, what is the interquartile range?','31 − 16 = 15.','A larger mean does not imply a larger standard deviation.'),
    courseLesson('charts','Tables, graphs, and data interpretation','table',[
      'Read the title, units, axes, scale, and legend first. A table stores exact values. A bar graph compares categories. A line graph shows trends across an ordered axis, often time.',
      'A circle graph shows shares of a total. A histogram counts observations across numeric intervals. A scatterplot shows paired observations; correlation alone does not establish causation.',
      'Compare percentages by identifying each denominator. A change from 20% to 30% is 10 percentage points, or a 50% relative increase.'
    ],'A town’s bus share grew from 20% to 25% as trips fell from 1,000 to 720. Did the number of bus trips rise?',[
      'Before: 20% × 1,000 = 200 trips.',
      'After: 25% × 720 = 180 trips.',
      'The share rose by 5 percentage points, yet the count fell by 20 trips.'
    ],'What fraction of the total does a 72° pie-chart slice represent?','72/360 = 1/5, or 20%.','A truncated vertical axis can make a small difference look large.'),
    courseLesson('probability','Probability and expected value','probability',[
      'For equally likely outcomes, probability is favorable outcomes ÷ all outcomes. Use complements for “at least one”: P(at least one) = 1 − P(none).',
      'For independent events, multiply their probabilities for the joint event. Without replacement, update the second probability after observing the first outcome. For “A or B”, add P(A) and P(B) and subtract the overlap.',
      'A discrete expected value is a probability-weighted mean. Multiply each possible value by its probability, then add.'
    ],'A fair die is rolled twice. Find the probability of getting at least one 6.',[
      'The complement is no 6 on either roll.',
      'The probability of no 6 is (5/6)² = 25/36.',
      'Subtract from 1: 11/36.'
    ],'A bag has 3 red and 2 blue counters. Draw two without replacement. What is the probability both are red?','3/5 × 2/4 = 3/10.','Mutually exclusive events cannot occur together; positive-probability mutually exclusive events are not independent.'),
    courseLesson('counting','Sets, Venn diagrams, and counting','sets',[
      'For two sets, n(A or B) = n(A) + n(B) − n(A and B). The overlap counts in each set but only once in the union.',
      'Multiply the number of choices at each stage when the stages define a single outcome. When choosing distinct people for different roles, order matters and available choices decrease.',
      'A permutation of r distinct choices from n is n!/(n − r)!. A combination ignores order, so divide by r!, giving n!/[r!(n − r)!].'
    ],'From 8 students, how many groups of 3 can be chosen?',[
      'Ordered choices give 8 × 7 × 6 = 336.',
      'Each group appears in 3 × 2 × 1 = 6 orders.',
      'Divide 336 by 6 to get 56 groups.'
    ],'In a class of 40, 18 study Spanish, 15 French, and 7 both. How many study neither?','18 + 15 − 7 = 26 study at least one. The other 14 study neither.','“Exactly one” excludes the overlap, while “at least one” includes it.')
  ]},
  {id:'quant-format',title:'Answer formats and test strategy',lessons:[
    courseLesson('comparison','Quantitative comparison','comparison',[
      'Compare A and B using the information stated above them. If A > B for every allowed value, choose A. If the relationship changes across valid examples, choose “cannot be determined”.',
      'Try simplifying A − B, or divide by a common positive term. When testing values, consider negatives, zero, fractions, endpoints, and large values where allowed.',
      'Two contrasting valid cases establish that no single relationship follows. An example that violates a constraint provides no evidence.'
    ],'If x > 0, compare x² and x.',[
      'At x = 2, x² = 4 > 2.',
      'At x = 1/2, x² = 1/4 < 1/2.',
      'Both are allowed. The relationship cannot be determined.'
    ],'If x is any real number, compare x² and −1.','Quantity A, x², is always greater because every square is at least 0.','A constant relationship includes all permitted inputs, even unusual ones.'),
    courseLesson('numeric-multiple','Numeric entry, multiple-select, and estimation','integers',[
      'In numeric entry, answer in the requested units. If a fraction is allowed, keep it exact unless rounding is explicitly requested.',
      'For multiple-select questions, evaluate each option independently and read whether a specific number of answers is required. Do not treat the options as mutually exclusive by default.',
      'Estimate or bound the result before using the calculator. Read what is requested and use the final check to catch sign, unit, or decimal-place errors.'
    ],'Select every multiple of 6 from 14, 18, 21, 24, and 40.',[
      'Divisibility by 6 requires divisibility by both 2 and 3.',
      '18 and 24 are even and their digit sums are divisible by 3.',
      'The remaining choices fail at least one condition.'
    ],'A question asks for the percent equivalent of 0.0625, without a percent sign. What do you enter?','6.25. Multiply by 100 and use the requested number format.','Retain precision until the final step if the problem asks for a rounded result.')
  ]}
];

const verbalCourse=[
  {id:'reading',title:'Reading comprehension',lessons:[
    courseLesson('read-main','Main idea, purpose, and paragraph roles','reading',[
      'Read for the author’s problem, main claim, and support. After a paragraph, summarize its job in a short phrase such as “introduces a rival theory” or “limits the initial result”.',
      'A topic names what the passage discusses. A main idea states what the author says about it. The best main-idea answer covers the central claim without treating one example as the whole passage.',
      'Pay particular attention to however, although, for example, and therefore. They mark turns, qualifications, evidence, and conclusions.'
    ],'A town installed brighter lamps. Nighttime collisions fell on two roads, but a separate reduction in speed limits occurred at the same time. Researchers recommend a follow-up that varies lighting independently. What is the main purpose?',[
      'The collision result makes the lighting program look promising.',
      'The speed-limit change creates another plausible explanation.',
      'The final sentence proposes distinguishing the causes. The passage reports a result and explains how to investigate it further.'
    ],'A paragraph introduces a theory and lists the observations it fails to explain. Is its purpose to endorse or question the theory?','To question it. The observations expose the theory’s limits.','A true detail can be the wrong answer to a passage-wide question.'),
    courseLesson('read-detail','Detail questions and evidence location','reading',[
      'Find the relevant sentence before choosing. Match the claim’s scope, quantity, and strength. Some does not imply most, and may does not imply must.',
      'For multiple correct choices, judge each independently. For a sentence-location task, pick the exact sentence that performs the function named in the question.',
      'Vocabulary-in-passage questions ask what a word means in that context. Replace it with a paraphrase and check that the surrounding sentence keeps its meaning.'
    ],'Sentence 1: “The notebooks record all spring sales.” Sentence 2: “Autumn totals are absent for two shops.” Sentence 3: “The study therefore compares only spring sales.” Which sentence states the reason for excluding autumn comparisons?',[
      'Locate explicit information about autumn.',
      'Sentence 2 identifies the missing data.',
      'Sentence 3 describes the decision; sentence 2 supplies its reason.'
    ],'The passage states “several participants withdrew”. Is “most participants withdrew” supported?','No. Several does not establish a majority.','A choice may reuse words from the passage while changing what they refer to.'),
    courseLesson('read-inference','Inference, assumptions, and argument evaluation','inference',[
      'An inference is a claim the passage supports, even if it never states the claim directly. Ask what follows with the fewest added assumptions.',
      'Separate the conclusion from the evidence. An assumption connects them. To weaken an argument, find a missing requirement, an alternative cause, or evidence that attacks that connection.',
      'Comparisons may be affected by who chose to participate, differences at baseline, a common cause, or changes that occurred at the same time. A study’s design determines what its results can establish.'
    ],'A tutoring club’s members scored higher than nonmembers. The school concludes membership caused the difference. What finding weakens the conclusion?',[
      'The evidence compares students who did and did not join.',
      'The conclusion attributes the difference to membership.',
      'If members already had higher baseline scores, the difference could predate their participation.'
    ],'A survey of library users found most wanted later hours. Can the result establish that most town residents want later hours?','No. The survey represents the users questioned, and their preferences may differ from the town’s overall preferences.','Plausible background knowledge is insufficient unless the passage or question supports using it.'),
    courseLesson('read-tone','Tone, author stance, and competing views','structure',[
      'Identify whose view each claim represents. Authors may quote an opinion to explain, criticize, or qualify it. Reporting an opinion does not imply agreement.',
      'Infer tone from evaluative words. “Promising, though preliminary” supports guarded optimism. “Inadequate and misleading” signals stronger criticism.',
      'When two accounts appear, identify where they agree and exactly what they dispute. Sometimes the dispute concerns what the evidence establishes rather than the underlying events.'
    ],'“Some reviewers call the survey definitive. Its sample is well chosen, but two questions remain ambiguous.” What is the author’s stance?',[
      '“Some reviewers” introduces another group’s assessment.',
      'The author acknowledges a strength, then identifies a limit.',
      'The stance is qualified approval or cautious assessment, rather than complete endorsement.'
    ],'If an author lists a scientist’s critics, then defends the scientist’s evidence, whose objections are the criticisms?','They are the critics’ objections. The author’s own stance appears in the defense.','Tone choices such as contemptuous or ecstatic require strong evidence.')
  ]},
  {id:'verbal-words',title:'Text completion, sentence equivalence, and vocabulary',lessons:[
    courseLesson('single-blank','Single-blank text completion','completion',[
      'Read the complete sentence before looking at answers. Predict a plain-word meaning and note whether the clue supports or contrasts with the blank.',
      'Match the answer to the subject and context. A word that fits grammatically can still express the wrong meaning, intensity, or attitude.',
      'Reread the finished sentence. Locate the specific phrase that justifies the chosen word.'
    ],'“Although the entrance looked imposing, the room beyond was surprisingly ___, with only a few low shelves.” Predict a meaning.',[
      'Although and surprisingly indicate contrast.',
      'The low shelves and small amount of furniture support a modest interior.',
      '“Unassuming” fits the clue and reverses the impression created by “imposing”.'
    ],'“Because the results repeated across five trials, the finding seemed ___.” Choose reliable or accidental.','Reliable. Repetition under comparable conditions supports dependability.','A vocabulary choice with a positive tone can still be wrong if it does not fit the precise clue.'),
    courseLesson('multi-blank','Two- and three-blank text completion','multiblank',[
      'Look for the blank with the clearest local clue, even if it appears last. Use that prediction to infer the logical role of adjacent blanks.',
      'Keep alternate interpretations open until you test the full passage. A tempting word can distort the logic of two other blanks.',
      'A completed response must satisfy every blank. In test review, identify the first misread signal rather than memorizing the entire answer sequence.'
    ],'“The first report was ___ because it omitted rural data. The revision was more ___ after the team added surveys from remote areas.” Predict both words.',[
      'The omitted data imply incomplete coverage.',
      'The revision adds more locations and respondents.',
      '“Incomplete” and “comprehensive” match both clauses.'
    ],'“She began with a ___ claim but made it more ___ when the new limits became clear.” What pair fits the logic?','A broad claim that becomes more qualified or more specific. New limits narrow the claim.','A good first blank cannot compensate for a second word that reverses the intended logic.'),
    courseLesson('equivalence','Sentence equivalence','equivalence',[
      'Predict the missing idea using context, then find two choices that each make sense in the sentence and create equivalent meanings.',
      'Near-synonyms in the answer list are only candidates. Check that both fit the actual context. Words with different dictionary senses can become equivalent in a particular sentence.',
      'Compare the completed sentences aloud or in your head. They should make the same claim even if the words differ in nuance.'
    ],'“The explanation was ___, leaving readers unsure which conclusion the author favored.” Options include ambiguous, equivocal, irrelevant, and conclusive.',[
      'The readers cannot tell which conclusion the author favors, so the explanation is unclear between alternatives.',
      'Ambiguous and equivocal both express that lack of a clear interpretation or commitment.',
      'Irrelevant addresses relevance, and conclusive contradicts the clue.'
    ],'“The summary was ___, stating the key points in two short sentences.” Which pair fits: concise/brief or abrupt/hasty?','Concise and brief. The clue concerns efficient length, rather than speed or abruptness.','A pair of synonyms that contradict the clue earns no credit.'),
    courseLesson('vocab','Vocabulary in context and a recall routine','vocabulary',[
      'Learn a definition, an original example, a close synonym, and the word’s usual tone. With contingent, remember “dependent on a condition” and the phrase “approval is contingent on results”.',
      'Predict a word from a sentence before checking its definition. Use word roots to suggest possibilities, then confirm using the actual context.',
      'Use active recall: read an example with the word hidden, supply the meaning, and write your own sentence. Revisit difficult words the next day, then after several days.'
    ],'“His prediction was tentative: he planned to revise it after receiving the final data.” What does tentative mean?',[
      'The second clause defines the expectation that the prediction can still change.',
      'Tentative means provisional or not firmly settled.',
      'Record an example: “The itinerary is tentative until the bookings are confirmed.”'
    ],'“The author qualified her claim after reading a counterexample.” Does qualified mean certified as a professional here?','No. She limited the claim or added a condition.','Memorizing only a word’s most familiar meaning can cause errors when the GRE uses a different sense.')
  ]}
];

const writingCourse=[
  {id:'writing-course',title:'Analytical Writing',lessons:[
    courseLesson('writing-task','Read the Analyze an Issue task','writing',[
      'Read both the statement and its instructions. Explain the extent to which you agree or disagree, and address the conditions or perspectives the instructions ask you to consider.',
      'Underline the actor, proposed action, and strong words such as all, always, should, or most. A defensible position often names a condition under which the claim holds.',
      'Set aside a few minutes to plan before writing. Outline two reasons and one meaningful complication with examples.'
    ],'Prompt: Public universities should make all introductory course materials freely available. Plan a position.',[
      'Identify the actor, public universities, and the scope, all introductory materials.',
      'Distinguish lecture notes that can be shared cheaply from materials that need licensing or reveal private information.',
      'Draft a position that supports broad access while allowing specific, justified exclusions.'
    ],'If a prompt asks when a policy would be least useful, should you discuss only its strongest use case?','No. Explain a limiting case and why the policy performs differently under those conditions.','A sweeping thesis creates a burden of proof that may be difficult to meet in 30 minutes.'),
    courseLesson('writing-thesis','Thesis, reasons, and counterargument','writing',[
      'State a specific position and a reason. Give each body paragraph a separate claim that actually supports the thesis.',
      'A counterargument should be a plausible challenge. Explain what it changes, concede where it succeeds, and show how your position survives or narrows.',
      'Let the structure follow the reasoning. A clear introduction, logically ordered paragraphs, and a conclusion can work without a fixed number of paragraphs.'
    ],'Turn “Open materials are good and bad” into a thesis with a useful limit.',[
      'Name the benefit: learners can explore unfamiliar subjects before paying.',
      'Identify the constraint: publishing recordings may expose students or licensed material.',
      'Write: “Universities should normally share reusable introductory materials, while protecting privacy and copyright through reasonable exclusions.”'
    ],'A body paragraph gives two examples but no link to the thesis. What should you add?','Explain how each example supports that paragraph’s claim and why it matters to your overall position.','A token “some disagree” without their reason does little analytical work.'),
    courseLesson('writing-examples','Examples and explanation','writing',[
      'A useful example identifies who acts, what changes, and what outcome follows. Realistic hypothetical examples work when you explain the mechanism clearly.',
      'After giving an example, add the reasoning that connects it to the paragraph’s claim. Contrast two conditions if the prompt asks when a policy succeeds or fails.',
      'Use accurate details. You can build a strong argument without citing statistics or naming studies you cannot verify.'
    ],'Develop the claim that free course materials help learners make informed choices.',[
      'Example: A working applicant reviews introductory statistics exercises before deciding whether to enroll.',
      'Explain the mechanism: actual assignments reveal prerequisites more clearly than a course title.',
      'State the limit: materials can inform enrollment even though they cannot give the learner live instruction or credit.'
    ],'Which is stronger: “this happens everywhere” or a specific, plausible example with a reason it generalizes?','The specific example plus an explanation. It gives the reader something to evaluate.','An example illustrates a claim; one isolated story rarely proves a universal conclusion.'),
    courseLesson('writing-sample','Read an original model response','writing',[
      'Practice prompt: “Cities should prioritize reliable public transportation over expanding roads.” Discuss the extent to which you agree or disagree and consider conditions that affect the trade-off.',
      'Model introduction: “Cities with recurring congestion should generally improve public transportation before widening roads. Reliable service can move more passengers through limited street space and offer alternatives to people who cannot drive. However, a city should still address road bottlenecks that threaten safety or cut off essential services.”',
      'Model development: “A bus that arrives every eight minutes is easier to trust than one with long, unpredictable delays. On a corridor linking housing to a large employment district, increasing frequency and adding a bus lane can make arrival times more consistent. Some passengers then gain a practical alternative to driving, and a single lane can carry more people at peak times. The improvement depends on reaching the places people need to go. Adding frequent service to an isolated route with few destinations would do less to reduce congestion.”',
      'Model counterpoint and conclusion: “Road investment can be justified where a single unreliable crossing carries ambulances or deliveries. Reinforcing that crossing addresses a specific access risk. Routine widening elsewhere may deliver fewer benefits than improving bus frequency and coverage. Cities should compare projects by how reliably they move people and support essential trips.”'
    ],'How does the sample address the prompt’s trade-off?',[
      'The thesis favors transit in a stated condition and leaves room for exceptions.',
      'The body explains a mechanism: more reliable travel can give people a usable substitute for driving.',
      'The final paragraph makes a specific exception for essential access rather than contradicting the main claim.'
    ],'How could the sample become more developed?','Add a second distinct reason, such as access for people who cannot drive, and develop it with a concrete example and limitation.','Use the sample to study the reasoning. A memorized essay will rarely answer a new prompt precisely.'),
    courseLesson('writing-revise','Rubric, revision, and 30-minute timing','writing',[
      'Review five dimensions: answer the exact task, develop a reasoned position, use specific support, organize paragraphs logically, and control language enough to make your meaning clear.',
      'A possible rhythm is 4 minutes planning, 22 drafting, and 4 revising. Adapt it after a timed attempt. Reserve time to check that the analysis and instructions match.',
      'Revise reasoning first. Add a link between evidence and claim, sharpen a counterargument, or qualify overbroad wording. Fix confusing sentences and recurring grammar errors after that.'
    ],'How would you revise “Mass transit always reduces traffic, so cities should never widen roads”?',[
      'Flag the absolute words always and never.',
      'Explain that the result depends on route coverage, frequency, and access.',
      'Replace it with a limited claim and show one plausible exception, such as a safety bottleneck.'
    ],'Which should come first in revision: correcting a harmless typo or explaining how your main example supports your thesis?','Explain the main example first. Reasoning changes usually matter more than minor surface edits.','Word count alone does not show how well the essay answers and develops the task.')
  ]},
  {id:'strategy',title:'Study and exam strategy',lessons:[
    courseLesson('study-loop','Study plans, practice, and review','',[
      'Start with the diagnostic and use the results to choose a few weak skills. Learn the method, solve an original problem without help, and redo the skill later with an unseen item.',
      'Log the cause of each mistake in your own words: misunderstanding, setup, arithmetic, vocabulary, evidence, rushing, or guessing. Pair the cause with a concrete action.',
      'Use untimed practice to build accuracy, timed drills to build decisions and pace, and full mocks to test both together. Keep an official practice form for a later benchmark.'
    ],'You know how to calculate rates in lessons but miss rate problems during tests. What should you do this week?',[
      'Review recent misses and identify whether the time units, setup, or calculation caused the error.',
      'Solve two fresh rate problems untimed, explaining your setup and units.',
      'Then do a short mixed drill and check whether the method still holds under time pressure.'
    ],'You got a problem correct only after seeing a hint. What is the next step?','Try a fresh problem with the same concept without a hint, then revisit it after a delay.','Repeating a remembered question measures recall of that item more than transfer to a new one.'),
    courseLesson('timed-approach','Pacing, marking, and review','',[
      'Use the clock for decisions. On a first pass, collect questions you can solve confidently. Mark a time-consuming question and return if the section allows it.',
      'For Quant, estimate or check the sign and units before entering an answer. For Verbal, locate the strongest evidence and verify the scope of the choice.',
      'Take the full practice test under timed conditions. Afterward, separate unanswered questions from wrong answers and identify the spots where you spent time without improving accuracy.'
    ],'You have three minutes and three unanswered questions left. One is a long data table, one is a short comparison, and one is a familiar equation.',[
      'Start with whichever short question you can solve accurately and quickly.',
      'Attempt the other short question, then return to the table.',
      'Before the timer ends, check that responses are saved and select a reasoned guess where you can.'
    ],'You spend three minutes rereading a paragraph with no new evidence. What should you do?','Mark the question and move on. Revisit with a specific question about evidence if time remains.','Averages can guide pace, but stopping rules work best when applied to how much progress you’re making.')
  ]}
];

const learnTracks=[
  {id:'quant',title:'Quantitative Reasoning',units:quantCourse},
  {id:'verbal',title:'Verbal Reasoning',units:verbalCourse},
  {id:'writing',title:'Writing and test strategy',units:writingCourse},
  {id:'advanced',title:'Advanced methods',units:[{id:'advanced-methods',title:'Multi-step reasoning and difficult distractors',lessons:[
    courseLesson('advanced-congruences','Combine remainder, counting, and divisibility constraints','integers',[
      'Translate each condition into a residue class. If moduli are coprime, a solution repeats with period equal to their product. For noncoprime moduli, require compatible residues modulo the greatest common divisor first.',
      'Solve the earliest intersection, then use its progression to count how many solutions lie in a specified interval. Check whether a bound is inclusive and whether zero is eligible.',
      'When a requirement constrains prime exponents, count the available exponent choices. To count squares excluding cubes, subtract exponents satisfying both conditions.'
    ],'How many positive integers at most 120 leave remainder 1 on division by 6 and remainder 3 on division by 8?',[
      'List numbers of the form 1 + 6k. The first with remainder 3 modulo 8 is 19.',
      'The least common multiple of 6 and 8 is 24, so the solutions repeat every 24.',
      'The allowed values are 19, 43, 67, 91, and 115. There are five.'
    ],'Can an integer leave remainder 2 on division by 6 and remainder 3 on division by 8?','No. The first requires an even integer and the second an odd integer.','Multiplying the moduli overcounts the period when they have a common factor.'),
    courseLesson('advanced-probability','Conditioning, complements, and counting restrictions','probability',[
      'Interpret “given” as a filter. Within a filtered set of equally likely outcomes, divide the size of the correct intersection by the size of that set.',
      'Use one representation consistently. If you count unordered hands in the denominator, count favorable unordered hands in the numerator. If probabilities differ between outcomes, add probabilities instead of counting cases.',
      'For an adjacency restriction, count complementary blocks or choose locations among gaps. Verify the restriction remains true after any labels are permuted.'
    ],'Two fair six-sided dice are rolled. Given that their sum is at least 9, what is the probability that at least one die is a 6?',[
      'Sums 9, 10, 11, and 12 have 4, 3, 2, and 1 ordered outcomes. The denominator is 10.',
      'With first die 6, the second can be 3, 4, 5, or 6. With second die 6, count three additional outcomes to avoid double-counting (6, 6).',
      'Seven of ten eligible outcomes contain a 6, so the answer is 7/10.'
    ],'When counting events conditional on at least one success, do outcomes with no successes stay in the denominator?','No. They lie outside the given event.','Conditional probability is usually different from the unconditional probability of the same event.'),
    courseLesson('advanced-comparison','Comparison by bounds, symmetry, and counterexamples','comparison',[
      'A symmetric sum often hides a square or a product. Compare differences and use bounds implied by expressions such as (a−b)² ≥ 0.',
      'A lower bound is different from a minimum. Check whether equality is attainable and whether equal and strictly greater both occur on the allowed set.',
      'Handle signs before multiplying an inequality. To invalidate a proposed ordering, test a negative value, a fraction, or an endpoint when permitted.'
    ],'Positive x and y satisfy x + y = 12. Compare A: xy and B: 36.',[
      'Since (x−y)² ≥ 0, (x+y)² ≥ 4xy.',
      'Substitute 12 to get xy ≤ 36.',
      'Equality holds at (6,6) and fails at (5,7). A can equal B or be smaller, so no single GRE comparison relationship holds.'
    ],'If x and y must be distinct, how does the comparison change?','B is always greater. Equality requires x = y, which is now excluded.','“Never larger than” does not pick a single GRE comparison option when equality can also occur.'),
    courseLesson('advanced-evidence','Evaluate rival explanations in extended passages','inference',[
      'Map the original observation, the proposed explanation, and at least one rival mechanism. Ask what evidence would differ between the mechanisms.',
      'A stronger comparison leaves the rival factor roughly unchanged while the claimed cause varies. Merely observing another association can leave the same ambiguity.',
      'In a passage with competing interpretations, decide whether a new sentence challenges the fact observed, the measurement, or what the author infers from it.'
    ],'A newspaper’s new headlines are followed by longer reading times. At the same time, its audience shifts toward subscribers who already read longer. Which follow-up distinguishes the effects?',[
      'The outcome is longer reading time. Both headline design and the audience shift could affect it.',
      'Compare similar readers assigned different headlines in the same period.',
      'Assignment separates headline design from audience composition more directly than comparing another month of aggregate data.'
    ],'Would showing that headline length changed at the same time identify the cause?','No. The shift in audience composition would still compete as an explanation.','A detail that corroborates timing can still fail to distinguish causation from selection.'),
    courseLesson('advanced-lexical','Resolve close Verbal distractors by meaning and force','multiblank',[
      'Mark the scope of contrasts and concessions first. Decide which clause presents the prevailing view and which clause states the author’s adjustment.',
      'Distinguish dissent from qualification, ambiguity from vagueness, and apparent certainty from genuine support. Substitute plain phrases before choosing near-synonyms.',
      'After filling the strongest slot, check the remaining choices against the completed argument. A sentence that merely sounds polished can still claim too much.'
    ],'“The evidence was far from dispositive, yet it was sufficiently ___ to make outright dismissal ___.” Predict the blanks.',[
      'Dispositive means settling the issue. The evidence does not reach that standard.',
      'The contrast gives the evidence some weight, so the first slot needs persuasive or substantial.',
      'If the evidence has real weight, outright dismissal becomes premature rather than inevitable.'
    ],'Can evidence be inconclusive and still make an explanation more credible?','Yes. The evidence can shift support without settling the dispute.','Words that describe weak support are not automatically equivalent to words that mean no support.')
  ]}]}
];

const quickReference=[
  ['Percentages','Part = rate × whole. Percent change = (new − old)/old × 100%. Successive changes use multiplied factors.'],
  ['Ratios and rates','For a:b and total T, the first share is aT/(a + b). Speed = distance/time. Add rates only after converting their units.'],
  ['Exponents','aᵐ × aⁿ = aᵐ⁺ⁿ. aᵐ/aⁿ = aᵐ⁻ⁿ for a ≠ 0. (aᵐ)ⁿ = aᵐⁿ. √(x²) = |x|.'],
  ['Linear and quadratic equations','Slope = (y₂ − y₁)/(x₂ − x₁). y = mx + b. For ax² + bx + c = 0, x = (−b ± √(b² − 4ac))/(2a).'],
  ['Coordinate geometry','Average the coordinates for the midpoint. Distance = √((x₂ − x₁)² + (y₂ − y₁)²).'],
  ['Triangles and polygons','Area of a triangle = bh/2. In a right triangle, a² + b² = c². An n-sided polygon’s interior angles total (n − 2) × 180°.'],
  ['Circles and solids','Circumference = 2πr. Circle area = πr². Cylinder volume = πr²h. Multiply by θ/360 for a sector’s share of circumference or area.'],
  ['Statistics','Mean = sum/count. Range = maximum − minimum. IQR = Q3 − Q1. A shift by a constant does not change the spread.'],
  ['Probability','P(A or B) = P(A) + P(B) − P(A and B). For independent events, P(A and B) = P(A)P(B). P(at least one) = 1 − P(none).'],
  ['Counting','Permutations: n!/(n − r)!. Combinations: n!/[r!(n − r)!]. For two sets, subtract the overlap once from the sum of the counts.'],
  ['Reading comprehension','Main idea = the author’s central claim. For detail and inference, point to evidence and match how strong the passage’s claim is.'],
  ['Text completion and sentence equivalence','Predict words from the clues before using the choices. In sentence equivalence, both choices must fit and create equivalent meanings.'],
  ['Analytical Writing','Answer the exact task, state the extent of agreement, develop reasons with examples, and explain a meaningful limit or counterargument.'],
  ['Algebraic identities','a² − b² = (a + b)(a − b). (a + b)² = a² + 2ab + b². (a + b)² − (a − b)² = 4ab. Use them to find x² + y² or xy without solving for x and y.'],
  ['Special right triangles','45-45-90: sides x, x, x√2. 30-60-90: sides x, x√3, 2x, with x opposite 30°. Whole-number sets: 3-4-5, 5-12-13, 8-15-17, 7-24-25 and their multiples.'],
  ['Divisibility tests','By 3 or 9: the digit sum is. By 4: the last two digits are. By 6: even and divisible by 3. By 8: the last three digits are. Number of divisors: add 1 to each prime’s exponent and multiply.'],
  ['Remainders and units digits','If n leaves remainder r when divided by d, then n = dq + r. Add or multiply remainders, then reduce. Units digits of powers repeat: for 2, 3, 7 and 8 the cycle has 4 steps; for 4 and 9 it has 2.'],
  ['Normal distribution','About 34% of values fall within one standard deviation on each side of the mean, 14% in the next, and 2% beyond that. So about 68% lie within one standard deviation and 96% within two.'],
  ['Mixtures and interest','Mixture: track the amount of the pure ingredient before and after. Simple interest = principal × rate × years. Compound: principal × (1 + r/n)ⁿᵗ for n periods a year over t years.'],
  ['Signal words in completions','Contrast: although, yet, far from, despite, once … now. Support: because, indeed, so … that. A colon or semicolon often introduces a restatement, so use the words after it to predict the blank.'],
  ['Short argument questions','Find the conclusion and the evidence, then the gap between them. Weaken: offer another cause. Strengthen: rule one out. Assumption: negate the choice; if the argument collapses, that is the answer. Paradox: find a fact that lets both statements be true.']
];

const vocabDeck=[
  ['abate','become less intense','The wind abated by evening.'],
  ['ambiguous','open to more than one interpretation','The ambiguous note could refer to either appointment.'],
  ['ameliorate','improve a bad condition','Better ventilation may ameliorate the heat.'],
  ['anomalous','different from the usual pattern','One anomalous result stood out from the other trials.'],
  ['arbitrary','decided without a clear reason or consistent rule','The cutoff seemed arbitrary because no criterion supported it.'],
  ['assiduous','persistent and careful in an effort','Her assiduous review caught a subtle error.'],
  ['austere','plain, strict, or without decoration','The austere room contained only a table and a chair.'],
  ['bolster','strengthen or support','The new measurements bolster the explanation.'],
  ['candid','honest and direct','The editor gave candid feedback about the weak conclusion.'],
  ['capricious','changing unpredictably or on impulse','A capricious schedule made planning difficult.'],
  ['cogent','clear, convincing, and well reasoned','His cogent objection addressed the missing comparison group.'],
  ['complacent','too satisfied to notice a problem','Early success made the team complacent about future risks.'],
  ['concise','expressed clearly in few words','Her concise answer named the cause in one sentence.'],
  ['conflate','combine distinct ideas as though they were the same','The article conflates popularity with effectiveness.'],
  ['contingent','dependent on a condition','The opening date is contingent on a safety inspection.'],
  ['corroborate','confirm or support with additional evidence','Independent records corroborate the reported timeline.'],
  ['deference','respectful yielding to another person’s judgment','The committee showed deference to the local experts.'],
  ['delineate','describe or mark the boundaries clearly','The guide delineates which duties belong to each team.'],
  ['disingenuous','not candid, often by pretending to be unaware','His disingenuous reply avoided facts he already knew.'],
  ['disparate','fundamentally different','The team compared results from disparate subfields.'],
  ['dubious','doubtful or questionable','That causal claim is dubious given the small sample.'],
  ['eclectic','drawn from a variety of sources or styles','The eclectic collection ranges from folk songs to jazz.'],
  ['equivocal','ambiguous or open to conflicting conclusions','The equivocal data did not firmly support either model.'],
  ['exacerbate','make a problem worse','The delayed repairs exacerbated the damage.'],
  ['fastidious','very attentive to detail and difficult to satisfy','The fastidious editor checked every reference.'],
  ['frugal','careful about spending','A frugal design reused materials already on hand.'],
  ['haphazard','lacking a plan or consistent order','The haphazard filing system scattered related records.'],
  ['impartial','fair and without preference for either side','An impartial reviewer applied the same criteria to both proposals.'],
  ['inadvertent','unintentional','An inadvertent omission changed the table’s total.'],
  ['incongruous','out of place or inconsistent with its surroundings','A comic slogan felt incongruous at the memorial.'],
  ['intransigent','unwilling to change a position','The intransigent director refused every compromise.'],
  ['judicious','showing sound judgment','Judicious edits made the argument more focused.'],
  ['laconic','using unusually few words','Her laconic reply consisted of a single syllable.'],
  ['lucid','clear and easy to understand','The lecturer offered a lucid account of the experiment.'],
  ['meticulous','extremely careful and precise','Meticulous notes made it easy to repeat the procedure.'],
  ['mitigate','reduce the severity of something','Shade trees can mitigate midday heat.'],
  ['negligible','so small that it can be ignored in the context','The negligible delay did not affect arrival times.'],
  ['onerous','requiring burdensome effort','The onerous reporting rules took hours to follow.'],
  ['ostensible','stated or apparent, especially when the real reason may differ','The ostensible purpose was training, though the agenda centered on sales.'],
  ['parsimonious','using few resources, or sparing in spending','The parsimonious explanation used one assumption rather than five.'],
  ['perfunctory','done routinely with little care','A perfunctory inspection missed the leak.'],
  ['plausible','apparently reasonable or believable','A faulty sensor offered a plausible alternative explanation.'],
  ['pragmatic','guided by what works in practice','They took the pragmatic option of repairing the existing bridge.'],
  ['provisional','temporary or subject to change','The provisional schedule will be updated after registration.'],
  ['qualify','limit or add conditions to a claim','The author qualified her claim by naming one exception.'],
  ['refute','show a claim is false','One verified counterexample refutes the universal claim.'],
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
