'use strict';
// The course book. Text, examples and exercises are original to this project.
// Exercise: [prompt, answer, solution] for a typed number, or [prompt, key, solution, options] for a choice.
const chapter=(id,title,topic,goal,nepali,sections,examples,exercises)=>({id,title,topic,goal,nepali,sections,examples,exercises});
const compareFour=['Quantity A is greater','Quantity B is greater','The two quantities are equal','The relationship cannot be determined'];
const bookQuant=[
chapter('b-integers','Integers, factors and remainders','integers','Break any integer into primes and use that to answer questions about divisors, multiples and remainders.','हरेक पूर्णाङ्कलाई रूढ गुणनखण्डमा टुक्र्याउनुहोस्। भाजक, गुणज र शेषका धेरैजसो प्रश्न त्यहीँबाट हल हुन्छन्।',[
 ['Prime factorization does most of the work',[
  'Every integer above 1 is a product of primes in exactly one way. Write that product first. For 360, keep splitting: 360 = 36 × 10 = 2³ × 3² × 5. The number 1 is not prime, and 2 is the only even prime. That last fact settles many questions about sums of primes, because an odd total of two primes must include 2.',
  'A divisor of 360 can use the prime 2 zero, one, two or three times, the prime 3 zero to two times, and the prime 5 zero or one time. So the number of divisors is (3 + 1)(2 + 1)(1 + 1) = 24. Add one to each exponent and multiply.',
  'A number is a perfect square when every exponent is even, and a perfect cube when every exponent is a multiple of 3. If a question asks what to multiply by to reach a square, supply the missing primes and nothing else.']],
 ['GCD and LCM',[
  'Line up the prime factorizations. The greatest common divisor takes the lower exponent of each prime, and the least common multiple takes the higher one. For 72 = 2³ × 3² and 60 = 2² × 3 × 5, the GCD is 2² × 3 = 12 and the LCM is 2³ × 3² × 5 = 360.',
  'For two positive integers, GCD × LCM equals the product of the numbers. Use it when a question gives you one number, the GCD and the LCM.',
  'Read the story to decide which one you need. Events that repeat and must coincide need the LCM. Cutting or sharing into the largest equal pieces needs the GCD.']],
 ['Remainders',[
  'If n leaves remainder r when divided by d, then n = dq + r for some integer q, with r from 0 to d − 1. Numbers with the same remainder are d apart, so you can list them: remainder 3 when divided by 7 gives 3, 10, 17, 24 and so on.',
  'Remainders can be added and multiplied before you divide. If n leaves remainder 5 on division by 12, then 3n + 2 leaves the same remainder as 3 × 5 + 2 = 17, which is 5.',
  'Large powers repeat. The units digits of 7¹, 7², 7³, 7⁴ are 7, 9, 3, 1, and then the cycle restarts. Divide the exponent by the cycle length and use the remainder. A remainder of 0 means the last entry in the cycle.']],
 ['Counting multiples',[
  'The number of multiples of k from 1 to n is n ÷ k, rounded down. To count multiples of 3 or 5, add the two counts and subtract the multiples of 15, which were counted twice.',
  'To find how many times a prime divides a factorial, add n ÷ p, n ÷ p², n ÷ p³ and so on, each rounded down. Trailing zeros in n! come from pairs of 2 and 5, and there are always spare 2s, so counting the 5s is enough.']]],
[
 ['What is the smallest positive integer that must be multiplied by 540 to give a perfect square?',['Factor: 540 = 54 × 10 = 2² × 3³ × 5.','The exponents of 3 and 5 are odd. Each needs one more factor.','Multiply by 3 × 5 = 15. Check: 540 × 15 = 8,100 = 90².'],'15'],
 ['Two bells ring together at noon. One rings every 18 minutes and the other every 24 minutes. How many times will they ring together after noon, up to and including 6 p.m.?',['18 = 2 × 3² and 24 = 2³ × 3, so the LCM is 2³ × 3² = 72 minutes.','From noon to 6 p.m. is 360 minutes.','360 ÷ 72 = 5, and the question leaves out the ring at noon.'],'5 times'],
 ['When a positive integer n is divided by 9 the remainder is 7. What is the remainder when n² + n is divided by 9?',['Replace n with 7, since only the remainder matters.','7² + 7 = 56.','56 = 9 × 6 + 2.'],'2'],
 ['If x and y are integers and xy + x is odd, which of x and y are even?',['Factor: xy + x = x(y + 1).','A product is odd only when both factors are odd.','So x is odd, and y + 1 is odd, which makes y even.'],'Only y is even']
],[
 ['How many positive divisors does 720 have?',30,'720 = 2⁴ × 3² × 5, so (4 + 1)(2 + 1)(1 + 1) = 30.'],
 ['What is the units digit of 7⁵⁰?',9,'The cycle is 7, 9, 3, 1. Since 50 leaves remainder 2 when divided by 4, take the second entry, 9.'],
 ['When n is divided by 12 the remainder is 5. What is the remainder when 3n + 2 is divided by 12?',5,'3 × 5 + 2 = 17, and 17 = 12 + 5.'],
 ['Two positive integers have GCD 6 and LCM 180. One of them is 30. What is the other?',36,'GCD × LCM = 1,080. Divide by 30 to get 36.'],
 ['How many zeros are at the end of 45!?',10,'Count factors of 5: 45 ÷ 5 = 9 and 45 ÷ 25 rounds down to 1. The total is 10.'],
 ['How many integers from 1 to 200 are divisible by 3 or 5?',93,'66 multiples of 3 and 40 of 5, minus the 13 multiples of 15: 66 + 40 − 13 = 93.'],
 ['What is the smallest positive integer k for which 72k is a perfect cube?',3,'72 = 2³ × 3². The exponent of 3 needs one more, so k = 3 and 72k = 216 = 6³.'],
 ['Five consecutive even integers add up to 130. What is the largest?',30,'The middle one is the mean, 130 ÷ 5 = 26. The largest is 26 + 4 = 30.'],
 ['What is the greatest integer n for which 3ⁿ divides 30!?',14,'30 ÷ 3 = 10, 30 ÷ 9 rounds down to 3, 30 ÷ 27 rounds down to 1. 10 + 3 + 1 = 14.'],
 ['What is the least positive integer that leaves remainder 2 when divided by 5 and remainder 3 when divided by 7?',17,'List 3, 10, 17. Of these, 17 is the first that leaves remainder 2 on division by 5.'],
 ['Three different primes add up to 40. What is their product?',434,'Three odd primes have an odd sum, so one of them is 2. The other two add up to 38: 7 and 31. (19 + 19 repeats a prime.) 2 × 7 × 31 = 434.'],
 ['How many integers from 100 to 300, inclusive, are multiples of 7?',28,'300 ÷ 7 rounds down to 42 and 99 ÷ 7 rounds down to 14. 42 − 14 = 28.']]),

chapter('b-percent','Percent change, interest and growth','percent','Turn every percent statement into a multiplier and keep track of what it is a percent of.','हरेक प्रतिशतलाई गुणकमा बदल्नुहोस्, र त्यो प्रतिशत कुन रकमको हो सधैँ याद राख्नुहोस्।',[
 ['One multiplier for each change',[
  'A rise of 15% multiplies an amount by 1.15. A fall of 15% multiplies it by 0.85. Chain the multipliers for changes that follow one another. A 20% rise followed by a 25% fall is 1.20 × 0.75 = 0.90, a net fall of 10%. The order of the changes does not matter, because multiplication can be done in any order.',
  'Undo a change by dividing. If a price after a 15% fall is $68, the starting price was 68 ÷ 0.85 = $80. Adding 15% to $68 gives the wrong answer, because that 15% would be measured from the smaller amount.']],
 ['Percent of, percent more, percent change',[
  '“A is 30% of B” means A = 0.30B. “A is 30% more than B” means A = 1.30B. “A is 30% less than B” means A = 0.70B. The amount after “of” or “than” is the base.',
  'Percent change = (new − old) ÷ old × 100%. When a percent itself changes, separate points from percent. A rate that moves from 4% to 5% rises by one percentage point, and by 25% of its old value.',
  'When a question gives no actual amount, choose 100. If several groups are involved, choose a number that keeps every group whole.']],
 ['Interest and repeated growth',[
  'Simple interest pays on the starting amount only: interest = P × r × t. Compound interest pays on the balance, so after t periods the balance is P(1 + r)ᵗ. With an 8% annual rate compounded quarterly, each quarter pays 2% and one year has four periods.',
  'Doubling, halving and population growth follow the same pattern. Something that doubles every 3 hours has doubled four times after 12 hours, so it is 2⁴ = 16 times as large.']],
 ['Mixtures by the part that stays constant',[
  'When water is added or evaporates, the other ingredient does not change. Find the amount of that ingredient, then ask what total makes it the required percent.',
  'When two mixtures are combined, add the amounts of the ingredient and add the totals. Divide only at the end.']]],
[
 ['A town’s population rose 25% in one year and fell 12% in the next. What was the net percent change?',['Multipliers: 1.25 × 0.88 = 1.10.','A multiplier of 1.10 is a 10% rise.'],'A 10% increase'],
 ['How many liters of pure acid must be added to 30 liters of a 20% acid solution to make a 40% solution?',['Water stays constant: 80% of 30 = 24 liters.','In the final mixture, water is 60% of the total, so the total is 24 ÷ 0.60 = 40 liters.','40 − 30 = 10 liters were added.'],'10 liters'],
 ['$2,000 is invested at 10% a year, compounded every six months. What is it worth after one year?',['Each half-year pays 5%.','2,000 × 1.05 × 1.05 = 2,205.'],'$2,205'],
 ['In a company, 40% of employees are engineers and 30% of the engineers work remotely. If 25% of all employees work remotely, what percent of the non-engineers work remotely?',['Take 100 employees: 40 engineers and 60 others.','Remote engineers: 12. Remote employees in total: 25. Remote others: 13.','13 ÷ 60 is about 21.7%.'],'About 21.7%']
],[
 ['A price rises 30% and then falls 30%. By what percent is it lower than the original price?',9,'1.30 × 0.70 = 0.91, a 9% fall.'],
 ['What is the simple interest, in dollars, on $4,000 at 6% a year for 2.5 years?',600,'4,000 × 0.06 × 2.5 = 600.'],
 ['$5,000 earns 10% a year, compounded annually. What is the balance, in dollars, after 3 years?',6655,'5,000 × 1.1³ = 5,000 × 1.331 = 6,655.'],
 ['How many liters of water must be added to 40 liters of a 15% salt solution to make a 10% solution?',20,'Salt: 6 liters. 6 ÷ 0.10 = 60 liters in total, so add 20.'],
 ['After a 20% discount and then a 10% sales tax, a customer pays $132. What was the list price, in dollars?',150,'132 ÷ (0.80 × 1.10) = 132 ÷ 0.88 = 150.'],
 ['x is 25% more than y. y is what percent of x?',80,'y ÷ x = 1 ÷ 1.25 = 0.80.'],
 ['A town of 8,000 people grows 5% a year. What is its population after 2 years?',8820,'8,000 × 1.05² = 8,000 × 1.1025 = 8,820.'],
 ['A shop buys an item for $80, marks it up 50%, and then sells it at 20% off the marked price. What is the profit as a percent of cost?',20,'Marked price $120, sale price $96. Profit 16 ÷ 80 = 20%.'],
 ['60% of registered voters voted, and 45% of those who voted chose candidate A. If A received 8,100 votes, how many voters are registered?',30000,'A received 0.60 × 0.45 = 27% of registered voters. 8,100 ÷ 0.27 = 30,000.'],
 ['Ana earns 10% less than Bo, and Bo earns 40% more than Cy. Ana earns what percent more than Cy?',26,'Let Cy earn 100. Bo earns 140 and Ana earns 126.'],
 ['100 kg of fruit is 80% water. It is dried until it is 50% water. What does it weigh now, in kg?',40,'The 20 kg of solids stay. They are now half the weight, so the total is 40 kg.'],
 ['A colony of 200 bacteria doubles every 3 hours. How many are there after 12 hours?',3200,'Four doublings: 200 × 16 = 3,200.']]),

chapter('b-ratio','Ratios, rates, work and mixtures','ratio','Keep units attached, convert everything to a rate, and combine rates instead of times.','एकाइ सधैँ सँगै राख्नुहोस्। समय होइन, दर जोड्नुहोस्।',[
 ['Ratios as shares',[
  'A ratio of 3 : 5 means 3 shares to 5 shares, so 8 shares in total. Write the amounts as 3k and 5k. One extra fact, such as a total or a difference, gives k and then everything else.',
  'To join a : b = 2 : 3 with b : c = 4 : 5, make b match. Multiply the first by 4 and the second by 3: a : b : c = 8 : 12 : 15.',
  'A ratio alone never fixes the amounts. If a question gives only ratios and asks for a number, look for the missing total before you calculate.']],
 ['Distance, speed and time',[
  'Distance = speed × time. For two objects moving toward each other, add the speeds. For one chasing another, subtract them, and divide the head start by that difference.',
  'Average speed is total distance ÷ total time. It is the plain average of the speeds only when equal times are spent at each. For equal distances the slower speed counts for more.',
  'With a current, downstream speed is boat + current and upstream speed is boat − current. The current is half the difference between the two.']],
 ['Work',[
  'A machine that finishes a job in 6 hours does 1/6 of it per hour. Add rates when machines work together, and subtract the rate of anything working against them, such as a leak.',
  'For identical workers, count worker-days. If 8 workers need 15 days, the job is 120 worker-days, so 12 workers need 10 days. This assumes everyone works at the same rate.']],
 ['Weighted mixtures',[
  'When items at two prices are mixed, the average sits closer to the price of the larger amount. The amounts are in the inverse ratio of the distances. For a $7 mix of $6 and $10 nuts, the distances are 1 and 3, so the amounts are 3 parts of the $6 nuts to 1 part of the $10 nuts.']]],
[
 ['A and B can paint a wall in 4 hours together. A alone needs 6 hours. How long does B need alone?',['Rates: 1/4 together and 1/6 for A.','B’s rate is 1/4 − 1/6 = 1/12.','B needs 12 hours.'],'12 hours'],
 ['A cyclist leaves at 9:00 at 15 km/h. A second leaves the same place at 10:00 at 20 km/h. When does the second catch the first?',['The head start is 15 km.','The gap closes at 20 − 15 = 5 km/h.','15 ÷ 5 = 3 hours after 10:00.'],'1:00 p.m.'],
 ['The ratio of red to blue marbles is 3 : 4. After 10 red marbles are added, the ratio is 1 : 1. How many blue marbles are there?',['Red = 3k and blue = 4k.','3k + 10 = 4k gives k = 10.','Blue = 40.'],'40'],
 ['Five printers print 600 pages in 4 minutes. How many minutes do 3 printers need for 900 pages?',['One printer prints 600 ÷ (5 × 4) = 30 pages a minute.','Three print 90 pages a minute.','900 ÷ 90 = 10.'],'10 minutes']
],[
 ['a : b = 2 : 3 and b : c = 4 : 5. If a + b + c = 105, what is c?',45,'a : b : c = 8 : 12 : 15, which is 35 shares of 3. c = 45.'],
 ['A can do a job in 10 hours and B in 15 hours. A works alone for 5 hours, and then B joins. How many hours does the whole job take?',8,'A finishes half in 5 hours. Together they do 1/10 + 1/15 = 1/6 per hour, so the other half takes 3 hours.'],
 ['Two trains 300 km apart travel toward each other at 70 km/h and 80 km/h. After how many hours do they meet?',2,'They close 150 km each hour. 300 ÷ 150 = 2.'],
 ['A truck leaves at 60 km/h. A car leaves the same place one hour later at 90 km/h. For how many hours does the car drive before catching the truck?',2,'The head start is 60 km and the gap closes at 30 km/h.'],
 ['Nuts at $6 per kg are mixed with nuts at $10 per kg to make 12 kg worth $7 per kg. How many kg of the $6 nuts are used?',9,'The distances from $7 are 1 and 3, so the amounts are 3 : 1. Three quarters of 12 is 9.'],
 ['Eight workers finish a job in 15 days. How many days would 12 workers need at the same rate?',10,'8 × 15 = 120 worker-days. 120 ÷ 12 = 10.'],
 ['Six machines make 180 parts in 5 hours. How many parts do 10 machines make in 4 hours?',240,'Each makes 180 ÷ 30 = 6 parts an hour. 10 × 4 × 6 = 240.'],
 ['A boat goes 24 km downstream in 2 hours and returns in 3 hours. What is the speed of the current, in km/h?',2,'Downstream 12 and upstream 8. Half the difference is 2.'],
 ['A pipe fills a tank in 4 hours. A leak empties the full tank in 12 hours. With both open, how many hours does the empty tank take to fill?',6,'1/4 − 1/12 = 1/6 per hour.'],
 ['The ratio of boys to girls in a room is 5 : 4. After 6 boys leave, there are equal numbers. How many girls are there?',24,'5k − 6 = 4k gives k = 6, so there are 24 girls.'],
 ['A driver covers the first 120 km of a 240 km trip at 40 km/h. What speed, in km/h, for the rest gives an average of 60 km/h overall?',120,'The whole trip must take 4 hours. The first part took 3, so 120 km remain for 1 hour.'],
 ['On a map with scale 1 : 50,000, two villages are 6 cm apart. How many kilometers apart are they?',3,'6 × 50,000 = 300,000 cm = 3 km.']]),

chapter('b-powers','Exponents, roots and scientific notation','powers','Rewrite everything over a common base, factor sums of powers, and check roots for false solutions.','सबैलाई एउटै आधारमा लेख्नुहोस्। घातको योग आएमा साझा गुणनखण्ड निकाल्नुहोस्।',[
 ['The rules, and why they hold',[
  'aᵐ × aⁿ = aᵐ⁺ⁿ, because you are counting factors of a. aᵐ ÷ aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ and (ab)ⁿ = aⁿbⁿ. A zero exponent gives 1 for any nonzero base, and a negative exponent gives the reciprocal: 2⁻³ = 1/8.',
  'There is no rule for aᵐ + aⁿ. Take out the smaller power as a common factor. For example, 3⁶ − 3⁴ = 3⁴(3² − 1) = 3⁴ × 8.',
  'To solve an exponential equation, write both sides with the same base. 9ˣ = 27 becomes 3²ˣ = 3³, so x = 3/2. This works for any positive base other than 1.']],
 ['Roots',[
  'The symbol √ means the nonnegative root, so √49 = 7. The equation x² = 49 has two solutions, 7 and −7. In general √(x²) = |x|.',
  'Simplify by pulling out square factors: √72 = √36 × √2 = 6√2. Like roots can then be added. √(a + b) is not √a + √b, as √(9 + 16) = 5 shows.',
  'A fractional exponent is a root: 16^(3/4) means the fourth root of 16, cubed, which is 8. Take the root first to keep the numbers small.',
  'To clear a root from a denominator such as √5 − 2, multiply top and bottom by √5 + 2. The product is 5 − 4 = 1.']],
 ['Equations with roots',[
  'Isolate the root, square both sides, solve, and then put every solution back into the original equation. Squaring can create solutions that do not work, because it hides a negative sign.']],
 ['Size and scientific notation',[
  'Write large numbers as a × 10ⁿ with 1 ≤ a < 10. Combine the front numbers and the powers separately. To count digits in a product such as 2¹⁰ × 5¹², pair each 2 with a 5 to make tens: 5² × 10¹⁰ = 25 followed by 10 zeros, which has 12 digits.',
  'To compare powers such as 2³⁰ and 3²⁰, give them the same exponent: (2³)¹⁰ = 8¹⁰ and (3²)¹⁰ = 9¹⁰. So 3²⁰ is greater.']]],
[
 ['If 2ˣ⁺³ − 2ˣ = 112, what is x?',['Factor out 2ˣ: 2ˣ(8 − 1) = 112.','2ˣ = 16.','x = 4.'],'4'],
 ['Simplify √75 − √12.',['√75 = 5√3 and √12 = 2√3.','5√3 − 2√3 = 3√3.'],'3√3'],
 ['Solve √(2x + 3) = x.',['Square: 2x + 3 = x², so x² − 2x − 3 = 0.','(x − 3)(x + 1) = 0 gives 3 or −1.','Check −1: √1 = 1, which is not −1. Reject it.'],'x = 3'],
 ['Which is greatest: 2⁴⁰, 3³⁰ or 5²⁰?',['Rewrite each with exponent 10.','(2⁴)¹⁰ = 16¹⁰, (3³)¹⁰ = 27¹⁰, (5²)¹⁰ = 25¹⁰.','27 is the largest base.'],'3³⁰']
],[
 ['If 2ˣ × 8 = 4⁵, what is x?',7,'2ˣ⁺³ = 2¹⁰, so x = 7.'],
 ['√72 + √32 = k√2. What is k?',10,'6√2 + 4√2 = 10√2.'],
 ['What is (3⁶ − 3⁴) ÷ 3⁴?',8,'3² − 1 = 8.'],
 ['What is the units digit of 3²⁷ + 2¹³?',9,'3²⁷ ends in 7 (cycle 3, 9, 7, 1) and 2¹³ ends in 2 (cycle 2, 4, 8, 6).'],
 ['If 9ˣ⁻¹ = 27², what is x?',4,'3²ˣ⁻² = 3⁶, so 2x − 2 = 6.'],
 ['What is the greatest integer k for which 5ᵏ divides 10⁶ × 15³?',9,'10⁶ supplies six 5s and 15³ supplies three.'],
 ['What is the solution of √(x + 7) = x − 5?',9,'x² − 11x + 18 = 0 gives 9 and 2. At x = 2 the right side is −3, so only 9 works.'],
 ['(4.8 × 10⁷) ÷ (1.6 × 10³) = 3 × 10ⁿ. What is n?',4,'4.8 ÷ 1.6 = 3 and 10⁷ ÷ 10³ = 10⁴.'],
 ['How many digits does 2¹⁰ × 5¹² have?',12,'25 × 10¹⁰ is 25 followed by ten zeros.'],
 ['What is 16^(3/4) + 27^(2/3)?',17,'2³ + 3² = 8 + 9.'],
 ['1 ÷ (√5 − 2) = √5 + k. What is k?',2,'Multiply top and bottom by √5 + 2. The denominator becomes 1.'],
 ['If 2ⁿ⁺² + 2ⁿ = 160, what is n?',5,'2ⁿ(4 + 1) = 160, so 2ⁿ = 32.']]),

chapter('b-algebra','Linear and quadratic equations','algebra','Translate words into equations, solve systems, and use identities to avoid solving when you can.','शब्दलाई समीकरणमा बदल्नुहोस्। सोधिएको मान सिधै निकाल्न मिल्छ कि हेर्नुहोस्।',[
 ['Translate first',[
  'Name the unknown in words before you write x: “x = number of adult tickets”. Then turn each sentence into one equation. “Four times as old as” becomes R = 4S. “In 6 years” adds 6 to every person.',
  'You need as many independent equations as unknowns to find every value. Two equations that are multiples of each other count as one. A GRE question may ask for a combination such as x + y, and one equation can be enough for that.']],
 ['Systems',[
  'Substitution works well when one variable already stands alone. Elimination works well when coefficients match or nearly match. Before starting, compare what is asked with what is given: if you know 3x − 2y, then 9x − 6y is three times as much.']],
 ['Quadratics',[
  'Move everything to one side, factor, and set each factor to zero. For x² + bx + c, look for two numbers with sum b and product c. If factoring fails, x = (−b ± √(b² − 4ac)) ÷ 2a.',
  'The expression b² − 4ac tells you how many real solutions there are: two if positive, one if zero, none if negative.',
  'For x² + bx + c = 0, the solutions add up to −b and multiply to c. Many questions ask only for that sum or product.',
  'Never divide both sides by an expression that could be zero. From x² = 5x, dividing by x loses the solution x = 0.']],
 ['Three identities to know on sight',[
  '(a + b)² = a² + 2ab + b². (a − b)² = a² − 2ab + b². a² − b² = (a + b)(a − b).',
  'They connect sums, products and squares. If x + y = 9 and xy = 14, then (x − y)² = (x + y)² − 4xy = 81 − 56 = 25, with no need to find x and y. For arithmetic, 103 × 97 = 100² − 3² = 9,991.']]],
[
 ['A father is 30 years older than his son. In 5 years he will be three times as old as his son. How old is the son now?',['Let the son be s, so the father is s + 30.','s + 35 = 3(s + 5) = 3s + 15.','2s = 20, so s = 10.'],'10'],
 ['The solutions of x² + 6x + 4 = 0 are p and q. What is p² + q²?',['p + q = −6 and pq = 4.','p² + q² = (p + q)² − 2pq.','36 − 8 = 28.'],'28'],
 ['For which values of k does x² + kx + 25 = 0 have exactly one solution?',['Set b² − 4ac = 0: k² − 100 = 0.','k = 10 or k = −10.'],'10 and −10'],
 ['If 4x + 7y = 41 and 3x + 2y = 21, what is x + 5y?',['Subtract the second equation from the first.','(4x − 3x) + (7y − 2y) = 41 − 21.','x + 5y = 20.'],'20']
],[
 ['Solve 3(x − 4) = 2x + 5.',17,'3x − 12 = 2x + 5, so x = 17.'],
 ['If 2x + 3y = 19 and 4x − y = 17, what is x + y?',8,'Multiply the second by 3 and add: 14x = 70, so x = 5 and y = 3.'],
 ['What is the positive solution of x² − 7x − 30 = 0?',10,'(x − 10)(x + 3) = 0.'],
 ['One solution of x² + bx + 24 = 0 is 3. What is b?',-11,'The product is 24, so the other solution is 8. The sum is 11, so b = −11.'],
 ['If x + 1/x = 5, what is x² + 1/x²?',23,'Square both sides: x² + 2 + 1/x² = 25.'],
 ['If a² − b² = 63 and a − b = 7, what is a?',8,'a + b = 9. Add: 2a = 16.'],
 ['For what value of k does x² − 12x + k = 0 have exactly one real solution?',36,'144 − 4k = 0.'],
 ['Rita is four times as old as Sam. In 6 years she will be twice as old as Sam. How old is Rita now?',12,'4s + 6 = 2(s + 6) gives s = 3, so Rita is 12.'],
 ['120 tickets are sold for $1,345. Adult tickets cost $15 and child tickets cost $8. How many adult tickets are sold?',55,'15a + 8(120 − a) = 1,345, so 7a = 385.'],
 ['If 3x − 2y = 12, what is 6y − 9x?',-36,'6y − 9x = −3(3x − 2y).'],
 ['If x + y = 9 and xy = 14, what is (x − y)²?',25,'81 − 56 = 25.'],
 ['If (x² − 9) ÷ (x − 3) = 11, what is x?',8,'For x ≠ 3 the left side is x + 3.']]),

chapter('b-inequalities','Inequalities and absolute value','absolute','Treat absolute value as distance, flip signs when multiplying by negatives, and test the ends of a range.','निरपेक्ष मान भनेको दूरी हो। ऋणात्मक सङ्ख्याले गुणा वा भाग गर्दा चिन्ह उल्टाउनुहोस्।',[
 ['Solving inequalities',[
  'Work as you would with an equation, with one difference: multiplying or dividing by a negative number reverses the sign. For a three-part inequality such as −3 < 2x + 1 ≤ 9, do the same step to all three parts.',
  'Do not multiply both sides by a variable unless you know its sign. From 1/x > 1/5 you cannot jump to x < 5, because negative values of x fail. The solution is 0 < x < 5.']],
 ['Absolute value as distance',[
  '|x − 5| is the distance from x to 5. So |x − 5| = 8 means x is 8 away from 5: 13 or −3. |x − 5| < 8 means closer than 8, which is −3 < x < 13. |x − 5| > 8 means farther than 8: x < −3 or x > 13.',
  'You can also go from a range to an absolute value. The numbers from 485 to 515 are within 15 of the midpoint 500, so |x − 500| ≤ 15.']],
 ['Quadratic inequalities',[
  'Factor and find the zeros. For x² − 5x − 14 ≤ 0, the zeros of (x − 7)(x + 2) are 7 and −2. The parabola opens upward, so it is at or below zero between them: −2 ≤ x ≤ 7. Outside the zeros it is positive.',
  'For x² < 30, the solution is −√30 < x < √30. People often forget the negative side.']],
 ['Greatest and least values of an expression',[
  'If x and y each lie in a range, the extreme values of xy happen at the ends of the ranges. Test all four corner products. For x − y, take the greatest x with the least y.']]],
[
 ['How many integers satisfy |3x + 2| < 11?',['−11 < 3x + 2 < 11.','−13 < 3x < 9, so −4⅓ < x < 3.','The integers −4 to 2: seven of them.'],'7'],
 ['For which x is x² > 4x?',['Write x² − 4x > 0, or x(x − 4) > 0.','The zeros are 0 and 4. The product is positive outside them.'],'x < 0 or x > 4'],
 ['If −5 ≤ a ≤ 2 and −3 ≤ b ≤ 4, what is the greatest possible value of ab?',['Corners: (−5)(−3) = 15, (−5)(4) = −20, (2)(−3) = −6, (2)(4) = 8.','The greatest is 15.'],'15'],
 ['Write “x is between −2 and 10, inclusive” with an absolute value.',['The midpoint is 4 and the distance to each end is 6.','|x − 4| ≤ 6.'],'|x − 4| ≤ 6']
],[
 ['How many integers satisfy −3 < 2x + 1 ≤ 9?',6,'−2 < x ≤ 4, so −1, 0, 1, 2, 3, 4.'],
 ['What is the product of the solutions of |x − 5| = 8?',-39,'13 × (−3) = −39.'],
 ['What is the greatest integer x for which 7 − 3x > −11?',5,'−3x > −18, so x < 6.'],
 ['How many integers satisfy |2x − 3| ≤ 7?',8,'−4 ≤ 2x ≤ 10, so x runs from −2 to 5.'],
 ['If −4 ≤ x ≤ 3 and −2 ≤ y ≤ 5, what is the least possible value of xy?',-20,'The corner products are 8, −20, −6 and 15.'],
 ['If −4 ≤ x ≤ 3 and −2 ≤ y ≤ 5, what is the greatest possible value of x − y?',5,'3 − (−2) = 5.'],
 ['How many integers x satisfy x² < 30?',11,'−5 to 5.'],
 ['How many integers satisfy x² − 5x − 14 ≤ 0?',10,'−2 to 7.'],
 ['How many pairs of integers (x, y) satisfy |x| + |y| = 4?',16,'Four pairs on the axes, and x = ±1, ±2, ±3 with two choices of y each: 4 + 12 = 16.'],
 ['For how many positive integers x is 1/x > 1/5?',4,'x = 1, 2, 3, 4.'],
 ['A bike rental costs $12 plus $3.50 per ride. What is the greatest number of rides possible with $50?',10,'38 ÷ 3.5 is about 10.9. Round down.'],
 ['What is the least positive integer n for which (n − 3)(n + 2) > 50?',9,'n = 8 gives exactly 50. n = 9 gives 66.']]),

chapter('b-coordinate','Functions and coordinate geometry','coordinate','Read slope, intercepts, distance and function notation quickly and connect them to equations.','ढलान भनेको y को परिवर्तनलाई x को परिवर्तनले भाग गर्नु हो। f(…) भित्र जे छ, त्यसलाई x को ठाउँमा राख्नुहोस्।',[
 ['Lines',[
  'Slope = (y₂ − y₁) ÷ (x₂ − x₁). In y = mx + b, m is the slope and b is where the line crosses the y-axis. A line with positive slope rises to the right. A horizontal line has slope 0, and a vertical line has no slope.',
  'Parallel lines have equal slopes. Perpendicular lines have slopes whose product is −1, so flip the fraction and change the sign: 2/3 becomes −3/2.',
  'Find intercepts by setting the other variable to 0. For 3x + 4y = 24, the line crosses the axes at (8, 0) and (0, 6).']],
 ['Distance and midpoint',[
  'The distance between two points is the hypotenuse of a right triangle: √((x₂ − x₁)² + (y₂ − y₁)²). Look for familiar triangles, such as 6-8-10, before calculating.',
  'The midpoint averages the coordinates. To find a missing end, go the same distance again: from (−2, 4) to the midpoint (3, −1) is 5 right and 5 down, so the other end is (8, −6).']],
 ['Functions',[
  'f(x) = 2x² − 3x is an instruction. Replace every x with whatever is in the brackets, and use parentheses: f(−2) = 2(−2)² − 3(−2) = 8 + 6 = 14.',
  'For f(g(2)), work from the inside out. Find g(2) first. The order usually matters.',
  'A made-up symbol, such as a # b = a² − 2b, is a function with two inputs. Substitute carefully and deal with brackets first.']],
 ['Parabolas',[
  'The graph of y = ax² + bx + c opens upward if a > 0. Its turning point is at x = −b ÷ 2a, which is halfway between the x-intercepts. For y = x² − 8x + 21, the turning point is at x = 4, where y = 5.',
  'Replacing x with x − 3 moves a graph 3 units right. Adding 3 to the whole function moves it 3 units up.']]],
[
 ['What is the equation of the line through (2, 5) perpendicular to y = −½x + 3?',['The given slope is −1/2, so the new slope is 2.','5 = 2 × 2 + b gives b = 1.'],'y = 2x + 1'],
 ['If f(x) = x² − 1 and f(a + 1) = f(a) + 9, what is a?',['f(a + 1) = a² + 2a.','a² + 2a = a² − 1 + 9, so 2a = 8.','a = 4.'],'4'],
 ['The points (1, 2), (4, 8) and (6, k) lie on one line. What is k?',['Slope = (8 − 2) ÷ (4 − 1) = 2.','From x = 4 to 6, y rises 4.'],'12'],
 ['At how many points does y = x² − 4x + 7 cross the x-axis?',['b² − 4ac = 16 − 28 = −12.','It is negative, so there are no real zeros.'],'None']
],[
 ['What is the slope of the line through (2, −1) and (6, 11)?',3,'12 ÷ 4 = 3.'],
 ['A line with slope −2 passes through (3, 7). What is its y-intercept?',13,'7 = −2 × 3 + b.'],
 ['What is the distance between (−2, 1) and (4, 9)?',10,'The legs are 6 and 8.'],
 ['What is the slope of a line perpendicular to y = (2/3)x + 1?','-3/2','Flip 2/3 and change the sign.'],
 ['If f(x) = 2x² − 3x, what is f(−2)?',14,'8 + 6 = 14.'],
 ['If f(x) = 3x + 1 and g(x) = x², what is g(f(2)) − f(g(2))?',36,'g(7) = 49 and f(4) = 13.'],
 ['What is the area of the triangle formed by the axes and the line 3x + 4y = 24?',24,'½ × 8 × 6.'],
 ['What is the least value of x² − 8x + 21?',5,'At x = 4: 16 − 32 + 21 = 5.'],
 ['For all numbers, a # b = a² − 2b. What is (3 # 4) # (−5)?',11,'3 # 4 = 1, and 1 # (−5) = 1 + 10.'],
 ['The line through (k, 2) and (5, 8) has slope 2. What is k?',2,'6 ÷ (5 − k) = 2, so 5 − k = 3.'],
 ['The midpoint of a segment is (3, −1) and one end is (−2, 4). What is the sum of the coordinates of the other end?',2,'The other end is (8, −6).'],
 ['How far apart are the x-intercepts of y = x² − 2x − 15?',8,'(x − 5)(x + 3) gives 5 and −3.']]),

chapter('b-triangles','Angles, triangles and polygons','geometry','Mark every known angle and length, look for right or similar triangles, and add the line that creates one.','थाहा भएका सबै कोण र लम्बाइ चित्रमा लेख्नुहोस्। समकोण वा समरूप त्रिभुज खोज्नुहोस्।',[
 ['Angles',[
  'Angles on a straight line add up to 180°, and vertical angles are equal. When a line crosses two parallel lines, it makes only two sizes of angle, which add up to 180°.',
  'The angles of a triangle add up to 180°. An exterior angle equals the sum of the two interior angles farthest from it, which saves a step.',
  'An n-sided polygon splits into n − 2 triangles, so its interior angles add up to (n − 2) × 180°. The exterior angles always add up to 360°.']],
 ['What makes a triangle possible',[
  'Any side is shorter than the sum of the other two and longer than their difference. With sides 7 and 12, the third is between 5 and 19, not including the ends.',
  'The longest side lies opposite the largest angle. Equal sides lie opposite equal angles.']],
 ['Right triangles',[
  'a² + b² = c². Know the sets 3-4-5, 5-12-13, 8-15-17, 7-24-25 and 9-40-41, and their multiples.',
  'A 45-45-90 triangle has sides in the ratio 1 : 1 : √2. A 30-60-90 triangle has sides 1 : √3 : 2, with the shortest side opposite 30°. Half of an equilateral triangle is a 30-60-90 triangle, so its area is (√3 ÷ 4) × side².',
  'GRE figures are not always drawn to scale. Trust the numbers and labels, not the appearance.']],
 ['Similar figures and area',[
  'Triangles with two equal angles are similar, and their sides are in a constant ratio. If lengths are in the ratio 3 : 5, areas are in the ratio 9 : 25.',
  'A triangle’s area is ½ × base × height, where the height is perpendicular to the base. In an isosceles triangle the height from the top cuts the base in half. A trapezoid’s area is the average of the parallel sides times the height.']]],
[
 ['A ladder 13 m long leans against a wall with its foot 5 m from the wall. The foot slides 7 m farther out. How far does the top slide down?',['At first the height is 12 (5-12-13).','The foot is now 12 m out, so the height is 5.','12 − 5 = 7.'],'7 m'],
 ['In triangle ABC, a line parallel to BC cuts AB one third of the way from A. The small triangle has area 6. What is the area of the whole triangle?',['The triangles are similar with lengths in the ratio 1 : 3.','Areas are in the ratio 1 : 9.','6 × 9 = 54.'],'54'],
 ['Each interior angle of a regular polygon is 156°. How many sides does it have?',['Each exterior angle is 24°.','360 ÷ 24 = 15.'],'15'],
 ['A rhombus has diagonals 10 and 24. What is its perimeter?',['The diagonals cross at right angles and halve each other.','Each side is the hypotenuse of a 5-12-13 triangle.','4 × 13 = 52.'],'52']
],[
 ['What is the measure, in degrees, of each interior angle of a regular octagon?',135,'6 × 180 ÷ 8 = 135.'],
 ['Two sides of a triangle are 7 and 12. How many integer lengths are possible for the third side?',13,'6 to 18.'],
 ['The area of an equilateral triangle with side 8 is k√3. What is k?',16,'64 ÷ 4 = 16.'],
 ['Two similar triangles have sides in the ratio 3 : 5. The smaller has area 27. What is the area of the larger?',75,'27 × 25 ÷ 9 = 75.'],
 ['A right triangle has legs 9 and 40. What is its hypotenuse?',41,'81 + 1,600 = 1,681 = 41².'],
 ['What is the area of a triangle with sides 13, 13 and 10?',60,'The height is 12, from a 5-12-13 triangle. ½ × 10 × 12 = 60.'],
 ['The angles of a triangle are in the ratio 2 : 3 : 4. What is the largest, in degrees?',80,'180 ÷ 9 = 20 per share.'],
 ['A trapezoid has parallel sides 8 and 14 and height 5. What is its area?',55,'11 × 5 = 55.'],
 ['A rectangle has perimeter 46 and diagonal 17. What is its area?',120,'l + w = 23 and l² + w² = 289. 2lw = 529 − 289 = 240.'],
 ['The interior angles of a polygon add up to 1,620°. How many sides does it have?',11,'1,620 ÷ 180 = 9, and 9 + 2 = 11.'],
 ['What is the area of a square whose diagonal is 12?',72,'Half the diagonal squared: 144 ÷ 2.'],
 ['An exterior angle of a triangle is 110°. One of the two interior angles farthest from it is 45°. What is the other, in degrees?',65,'110 − 45 = 65.']]),

chapter('b-circles','Circles and solids','circles','Find the radius first. Treat arcs and sectors as fractions of a circle, and solids as an area times a height.','पहिले अर्धव्यास निकाल्नुहोस्। चाप र सेक्टर पूरा वृत्तको एक भाग हुन्।',[
 ['The radius comes first',[
  'Circumference is 2πr and area is πr². Almost every circle question becomes easy once you have r, so get it from whatever is given: a diameter, a circumference, an area or a chord.',
  'Keep π as a symbol until the last step. Answers are often written as a multiple of π.']],
 ['Arcs, sectors and angles',[
  'A central angle of 60° takes 60/360 = 1/6 of the circle, so its arc is 1/6 of the circumference and its sector is 1/6 of the area.',
  'An angle with its vertex on the circle is half the central angle that cuts off the same arc. An angle that cuts off a semicircle is therefore 90°, so a triangle with a diameter as one side and its third corner on the circle is a right triangle.',
  'A tangent meets the radius at a right angle. Draw that radius.']],
 ['Shapes inside shapes',[
  'For a square inside a circle, the diagonal of the square is the diameter. For a circle inside a square, the side of the square is the diameter. A shaded region is usually a large area minus a small one.']],
 ['Solids',[
  'A box has volume length × width × height and surface area 2(lw + lh + wh). A cylinder has volume πr²h, and its curved surface unrolls into a rectangle 2πr by h.',
  'The longest straight line in a box runs between opposite corners: √(l² + w² + h²).',
  'If every length is multiplied by k, surface area is multiplied by k² and volume by k³.']]],
[
 ['A chord 16 long is 6 from the center of a circle. What is the area of the circle?',['The perpendicular from the center halves the chord, giving a leg of 8.','The radius is the hypotenuse of a 6-8-10 triangle.','Area = 100π.'],'100π'],
 ['A sector has radius 6 and area 12π. What is its central angle?',['The whole circle has area 36π.','12π ÷ 36π = 1/3 of 360°.'],'120°'],
 ['A cylindrical tank of radius 3 m is filled at 6π cubic meters a minute. How fast does the water level rise?',['Each meter of height holds 9π cubic meters.','6π ÷ 9π = 2/3 meter a minute.'],'2/3 m per minute'],
 ['A cube fits exactly inside a sphere of radius 3√3. What is the edge of the cube?',['The space diagonal of the cube is the diameter, 6√3.','A cube with edge e has diagonal e√3.','e = 6.'],'6']
],[
 ['A circle has circumference 18π. Its area is kπ. What is k?',81,'r = 9.'],
 ['In a circle of radius 12, a 60° central angle cuts an arc of length kπ. What is k?',4,'24π ÷ 6 = 4π.'],
 ['A sector has a central angle of 90° and radius 8. Its area is kπ. What is k?',16,'64π ÷ 4.'],
 ['A cylinder has radius 3 and height 10. Its volume is kπ. What is k?',90,'9 × 10.'],
 ['What is the length of the longest straight line inside a 3 by 4 by 12 box?',13,'9 + 16 + 144 = 169.'],
 ['The surface area of a cube is 150. What is its volume?',125,'Each face is 25, so the edge is 5.'],
 ['A square is inscribed in a circle of radius 6. What is the area of the square?',72,'The diagonal is 12, and 144 ÷ 2 = 72.'],
 ['Two circles share a center and have radii 10 and 6. The area between them is kπ. What is k?',64,'100 − 36.'],
 ['An angle with its vertex on a circle cuts off an arc of 100°. What is the angle, in degrees?',50,'It is half the arc.'],
 ['Every edge of a cube is made 20% longer. By what percent does the volume increase?',72.8,'1.2³ = 1.728.'],
 ['A wheel has diameter 70 cm. Using π = 22/7, how many full turns does it make in 1.1 km?',500,'The circumference is 220 cm. 110,000 ÷ 220 = 500.'],
 ['A circle fits exactly inside a square of side 10. The area inside the square but outside the circle is 100 − kπ. What is k?',25,'The radius is 5.']]),

chapter('b-statistics','Statistics and data','data','Work with totals, know what moves the median and the standard deviation, and read normal distributions.','औसतका प्रश्नमा पहिले जम्मा निकाल्नुहोस्। माध्यिका बीचको मान हो, त्यसैले क्रममा राख्नुहोस्।',[
 ['Mean',[
  'Mean × count = total. Most mean questions are two totals and a subtraction. If five numbers average 14 their total is 70, and if four of them average 12 those total 48, so the fifth is 22.',
  'To combine groups, add totals and divide by the combined count. The result lies closer to the mean of the larger group.']],
 ['Median, quartiles and range',[
  'Sort the list first. With an odd count the median is the middle value, and with an even count it is the mean of the middle two. The median ignores how far away the extremes are, but the mean does not.',
  'The first quartile is the median of the lower half and the third quartile is the median of the upper half. The interquartile range is the distance between them. The range is greatest minus least.',
  'For questions that ask for the greatest possible value, make every other value as small as the conditions allow.']],
 ['Standard deviation',[
  'Standard deviation measures typical distance from the mean. Compute it as the square root of the average squared distance. The GRE more often asks you to compare spreads than to calculate one.',
  'Adding the same number to every value moves the mean and leaves the standard deviation alone. Multiplying every value by k multiplies the standard deviation by |k|. It is zero only when all values are equal.']],
 ['The normal distribution',[
  'In a normal distribution the mean is the center. About 68% of values lie within one standard deviation of it, about 95% within two and about 99.7% within three. By symmetry, about 34% lie between the mean and one standard deviation above it.',
  'A z-score counts standard deviations from the mean: (value − mean) ÷ SD. Use it to compare results on different scales. A percentile tells you what percent of values fall at or below a value.']]],
[
 ['The mean of 8 numbers is 15. When one number is removed, the mean of the rest is 14. What was removed?',['The total was 120.','The remaining seven total 98.','120 − 98 = 22.'],'22'],
 ['Seven different positive integers have median 10. What is the least possible value of their mean?',['Three are below 10: use 1, 2, 3.','Three are above 10: use 11, 12, 13.','The total is 6 + 10 + 36 = 52. The mean is 52 ÷ 7.'],'52/7, about 7.4'],
 ['Scores are normally distributed with mean 70 and standard deviation 8. About what percent are above 86?',['86 is two standard deviations above the mean.','About 5% lie outside two standard deviations, split between both sides.'],'About 2.5%'],
 ['List P is 1, 5, 9. List Q is 101, 105, 109. Which has the greater standard deviation?',['Q is P with 100 added to each value.','Adding a constant does not change distances from the mean.'],'They are equal']
],[
 ['Five numbers have mean 14. After one is removed, the mean of the rest is 12. What number was removed?',22,'70 − 48 = 22.'],
 ['What is the median of 3, 9, 4, 12, 7, 9?',8,'Sorted: 3, 4, 7, 9, 9, 12. The mean of 7 and 9 is 8.'],
 ['18 students average 70 and 12 students average 80. What is the average of all 30?',74,'(1,260 + 960) ÷ 30 = 74.'],
 ['A list has standard deviation 4. Every value is multiplied by 3, and then 5 is added. What is the new standard deviation?',12,'Multiplying scales it by 3. Adding does nothing.'],
 ['Scores are normally distributed with mean 500 and standard deviation 100. Using 68% and 95%, what percent lie between 400 and 700?',81.5,'34% below the mean and 47.5% above it.'],
 ['What is the standard deviation of 2, 4, 4, 4, 5, 5, 7, 9? (Divide by the number of values.)',2,'The mean is 5. The squared distances add up to 32, and 32 ÷ 8 = 4.'],
 ['A test has mean 500 and standard deviation 80. How many standard deviations above the mean is 640?',1.75,'140 ÷ 80.'],
 ['What is the interquartile range of 2, 4, 5, 7, 8, 10, 12, 15?',6.5,'The halves have medians 4.5 and 11.'],
 ['Seven consecutive integers have mean 20. What is the greatest?',23,'The mean is the middle one. Go three up.'],
 ['Five different positive integers have mean 10 and median 12. What is the greatest possible value of the largest?',22,'Use 1, 2, 12 and 13. The total is 50, so the last is 22.'],
 ['A student averages 82 on four quizzes. What score on the fifth makes the average 85?',97,'425 − 328 = 97.'],
 ['On a quiz, 2 students scored 1, 5 scored 2, 8 scored 3 and 5 scored 4. What was the mean score?',2.8,'56 ÷ 20.']]),

chapter('b-counting','Counting and probability','probability','Decide whether order matters, count cases without overlap, and use the complement for “at least one”.','क्रमले फरक पार्छ कि पार्दैन पहिले सोध्नुहोस्। “कम्तीमा एक” का लागि १ बाट “एउटा पनि होइन” घटाउनुहोस्।',[
 ['Counting choices',[
  'If one step can be done in m ways and the next in n ways, together they can be done in mn ways. Fill the most restricted place first. For an even three-digit number, choose the last digit before the others.',
  'Arrangements of n different items number n!. When letters repeat, divide by the factorial of each repeat: LEVEL has 5! ÷ (2! × 2!) = 30 arrangements.',
  'Choosing r from n without order gives n! ÷ (r!(n − r)!). Choosing 3 from 8 gives 8 × 7 × 6 ÷ 6 = 56.']],
 ['Restrictions',[
  'If two people must sit together, treat them as one block and multiply by 2 for their order inside it. If they must sit apart, subtract that count from the total.',
  'For teams drawn from separate groups, count each group and multiply. For alternatives that cannot happen together, add.']],
 ['Probability',[
  'For equally likely outcomes, probability = favorable ÷ total. For “A and B”, multiply, updating the second probability if the first event changes the situation. For “A or B”, add and subtract the overlap.',
  '“At least one” is 1 minus the probability of none. The chance of at least one head in four flips is 1 − (1/2)⁴ = 15/16.',
  'Two events are independent if one does not change the chance of the other. Events that cannot both happen are not independent, unless one of them is impossible.']],
 ['Conditional probability and expected value',[
  '“Given that” shrinks the list of outcomes. Keep only those that fit the condition, then count favorable ones among them.',
  'Expected value is each result times its probability, added together. A game that pays $10 with probability 1/5 and costs $2 otherwise is worth 10 × 1/5 − 2 × 4/5 = $0.40 a play on average.']]],
[
 ['How many ways can 6 people sit in a row if two of them must sit together?',['Treat the pair as one block: 5 items, 5! = 120 orders.','The pair can sit in 2 orders.','120 × 2 = 240.'],'240'],
 ['A bag has 5 red and 3 green balls. Three are drawn without replacement. What is the probability that at least one is green?',['None green: 5/8 × 4/7 × 3/6 = 60/336 = 5/28.','1 − 5/28 = 23/28.'],'23/28'],
 ['How many four-digit numbers have no repeated digit and do not start with 0?',['First digit: 9 choices.','Second digit: 9 choices, since 0 is now allowed.','Then 8 and 7: 9 × 9 × 8 × 7 = 4,536.'],'4,536'],
 ['P(A) = 0.5, P(B) = 0.4 and P(A or B) = 0.7. Are A and B independent?',['P(A and B) = 0.5 + 0.4 − 0.7 = 0.2.','0.5 × 0.4 = 0.2, which matches.'],'Yes']
],[
 ['How many different arrangements are there of the letters in LEVEL?',30,'120 ÷ 4 = 30.'],
 ['A team of 2 men and 2 women is chosen from 5 men and 6 women. How many teams are possible?',150,'10 × 15 = 150.'],
 ['How many three-digit even numbers can be made from 1, 2, 3, 4, 5 with no digit repeated?',24,'2 choices for the last digit, then 4 and 3.'],
 ['Two fair dice are rolled. What is the probability that the sum is 8?','5/36','(2,6), (3,5), (4,4), (5,3), (6,2).'],
 ['A fair coin is flipped 4 times. What is the probability of at least one head?','15/16','1 − 1/16.'],
 ['Two balls are drawn without replacement from 4 red and 6 blue. What is the probability that they have different colors?','8/15','2 × (4/10) × (6/9) = 48/90.'],
 ['Five people stand in a row. Two of them refuse to stand next to each other. How many orders are possible?',72,'120 − 2 × 24 = 72.'],
 ['Of 60 students, 35 study math, 30 study physics and 10 study neither. How many study both?',15,'50 study at least one. 35 + 30 − 50 = 15.'],
 ['Independent events A and B have probabilities 0.6 and 0.5. What is the probability that at least one happens?',0.8,'1 − 0.4 × 0.5 = 0.8.'],
 ['Twelve people each shake hands once with everyone else. How many handshakes are there?',66,'12 × 11 ÷ 2.'],
 ['A game pays $10 with probability 1/5 and otherwise costs you $2. What is the expected value of one play, in dollars?',0.4,'2 − 1.6 = 0.4.'],
 ['Two fair dice are rolled and the sum is at least 10. What is the probability that the sum is 12?','1/6','Six outcomes have a sum of 10, 11 or 12. One of them is 12.']]),

chapter('b-comparison','Quantitative comparison and data sets','comparison','Compare without finishing the arithmetic, search for a counterexample, and read tables before calculating.','पूरा हिसाब नगरी तुलना गर्नुहोस्। नतिजा बदल्ने एउटा उदाहरण भेटियो भने उत्तर “थाहा हुन सक्दैन” हो।',[
 ['Simplify both sides together',[
  'You may add or subtract the same amount from both quantities, or multiply or divide both by the same positive number, without changing which is greater. Do not multiply or divide by something that could be negative or zero.',
  'Aim to compare. If Quantity A is 2³⁰ and Quantity B is 10⁹, note that 2¹⁰ = 1,024 is more than 10³, so 2³⁰ is more than 10⁹.']],
 ['Try to break it',[
  'If there are variables, pick numbers that fit the conditions and see which side wins. Then try to make a different side win. Useful tests are 0, 1, a negative number, a fraction between 0 and 1, and a large number.',
  'Two different outcomes prove that the relationship cannot be determined. Any number of matching outcomes proves nothing, so look for a reason before choosing A, B or C.',
  'If both quantities are plain numbers, the relationship can always be determined.']],
 ['Geometry comparisons',[
  'Redraw the figure in extreme ways that still fit the facts. A rectangle with area 36 might be a 6 by 6 square with perimeter 24 or a 1 by 36 strip with perimeter 74. If the answer changes, choose D.']],
 ['Data interpretation',[
  'Read the title, the units, the axis labels and the notes before any question. Check whether numbers are counts or percents, and percents of what.',
  'Estimate when the choices are far apart. A question about percent growth needs the starting value as its base, even if the chart shows only later values clearly.',
  'Do not use facts from outside the table, and do not assume a trend continues unless the question says so.']]],
[
 ['x > 0. Quantity A: (x + 1)². Quantity B: x² + 1.',['Expand A: x² + 2x + 1.','Subtract x² + 1 from both: compare 2x with 0.','Since x > 0, A is greater.'],'Quantity A is greater'],
 ['Quantity A: the number of primes less than 30. Quantity B: 10.',['2, 3, 5, 7, 11, 13, 17, 19, 23, 29.','There are 10.'],'The two quantities are equal'],
 ['a and b are integers and ab = 12. Quantity A: a + b. Quantity B: 0.',['Try 3 and 4: the sum is 7, so A is greater.','Try −3 and −4: the sum is −7, so B is greater.'],'The relationship cannot be determined'],
 ['Sales were 40, 50 and 45 units in three years. In which year-to-year step was the percent change larger?',['40 to 50 is 10 ÷ 40 = 25%.','50 to 45 is 5 ÷ 50 = 10%.'],'The first step']
],[
 ['x > y > 0.\nQuantity A: x ÷ y\nQuantity B: (x + 1) ÷ (y + 1)',0,'Adding 1 to both parts pulls a fraction above 1 closer to 1. With x = 4 and y = 2: 2 against 5/3.',compareFour],
 ['Quantity A: 2³⁰\nQuantity B: 10⁹',0,'2¹⁰ = 1,024 > 10³. Cube both sides.',compareFour],
 ['x² = 25.\nQuantity A: x\nQuantity B: 5',3,'x may be 5 or −5.',compareFour],
 ['Quantity A: the mean of the integers from 1 to 99\nQuantity B: 50',2,'The mean of evenly spaced numbers is the middle, 50.',compareFour],
 ['0 < a < 1.\nQuantity A: √a\nQuantity B: a',0,'The square root of a number between 0 and 1 is larger than the number. √0.25 = 0.5.',compareFour],
 ['A triangle has sides 5, 8 and x.\nQuantity A: x\nQuantity B: 13',1,'x must be less than 5 + 8 = 13.',compareFour],
 ['A price of $100 rises 10% and then falls 10%.\nQuantity A: the final price, in dollars\nQuantity B: 100',1,'1.1 × 0.9 = 0.99, so the final price is $99.',compareFour],
 ['xy > 0.\nQuantity A: |x + y|\nQuantity B: |x| + |y|',2,'x and y have the same sign, so nothing cancels.',compareFour],
 ['x < 0.\nQuantity A: x³\nQuantity B: x²',1,'x³ is negative and x² is positive.',compareFour],
 ['A rectangle has area 36.\nQuantity A: its perimeter\nQuantity B: 24',3,'A 6 by 6 square has perimeter exactly 24. Every other shape has more.',compareFour],
 ['A shop’s sales, in thousands of rupees, were 80 in 2022, 100 in 2023 and 130 in 2024. By what percent did sales grow from 2022 to 2024?',62.5,'50 ÷ 80 = 62.5%.'],
 ['A shop’s sales, in thousands of rupees, were 80 in 2022, 100 in 2023 and 130 in 2024. If the percent growth from 2023 to 2024 repeats in the next year, what are sales in 2025, in thousands of rupees?',169,'130 × 1.3 = 169.']])
];
