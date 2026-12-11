'use strict';
// Original practice items for the thinnest topics and formats. Every Quant item carries check(), which
// recomputes the answer from the numbers in the prompt; check.mjs compares it with the stored key.
// check() returns: a number or string (numeric entry or the correct choice), a list (select-all),
// or [A, B] / a list of [A, B] cases (Quantitative Comparison).

const checked=(item,check)=>({...item,check});
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const choose=(n,k)=>k<0||k>n?0:range(1,k).reduce((p,i)=>p*(n-k+i)/i,1);
const mean=list=>list.reduce((a,b)=>a+b,0)/list.length;
const median=list=>{const s=[...list].sort((a,b)=>a-b),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2;};
const sd=list=>Math.sqrt(mean(list.map(x=>(x-mean(list))**2)));
const bikesTable={caption:'Bicycles sold by a shop, by type',columns:['Type','2023','2024'],rows:[['Road',120,150],['Mountain',80,70],['Hybrid',50,80]]};
const studyTable={caption:'Hours of study logged by four students in one week',columns:['Student','Verbal','Quant'],rows:[['Ana',6,9],['Ben',4,10],['Chen',8,5],['Dee',7,8]]};
const column=(table,i)=>table.rows.map(row=>row[i]);
const sum=list=>list.reduce((a,b)=>a+b,0);

const extraQuant=[
  // Ratios, rates and work
  checked(entry('xq-r1','ratio',1,'A recipe uses flour and sugar in the ratio 5 : 2. If a batch uses 21 cups of flour and sugar combined, how many cups of flour does it use?','15','Flour is 5 of every 7 parts: 21 × 5/7 = 15.'),()=>21*5/7),
  checked(mcItem('xq-r2','ratio',2,'Pipe A can fill a tank in 6 hours, and pipe B can empty the full tank in 9 hours. If both pipes are open, how many hours does it take to fill the empty tank?',['12','15','18','24','36'],2,'The net rate is 1/6 − 1/9 = 1/18 of the tank per hour.'),()=>1/(1/6-1/9)),
  checked(mcItem('xq-r3','ratio',2,'A driver travels 150 miles at 50 miles per hour and returns along the same road at 75 miles per hour. What is the average speed for the round trip, in miles per hour?',['55','58','60','62.5','65'],2,'Total distance 300 over total time 3 + 2 = 5 hours. Averaging the two speeds gives the trap answer 62.5.'),()=>300/(150/50+150/75)),
  checked(entry('xq-r4','ratio',2,'In a club, the ratio of boys to girls is 3 : 5. When 4 more boys join, the numbers of boys and girls become equal. How many members did the club have before the boys joined?','16','With 3k boys and 5k girls, 3k + 4 = 5k gives k = 2, so 8k = 16.'),()=>{const k=4/(5-3);return 8*k;}),
  checked(entry('xq-r5','ratio',1,'Four identical machines make 240 parts in 5 hours. At the same rate, how many parts do 6 such machines make in 3 hours?','216','One machine makes 240 ÷ (4 × 5) = 12 parts an hour, so 6 × 3 × 12 = 216.'),()=>240/(4*5)*6*3),
  checked(entry('xq-r6','ratio',1,'On a map, 1 centimeter represents 2.5 kilometers. Two towns are 7.2 centimeters apart on the map. How many kilometers apart are they?','18','7.2 × 2.5 = 18.'),()=>7.2*2.5),
  checked(entry('xq-r7','ratio',2,'How many liters of a 50% salt solution must be added to 10 liters of a 20% salt solution to make a 30% solution?','5','Salt balance: 2 + 0.5x = 0.3(10 + x), so 0.2x = 1 and x = 5.'),()=>(0.3*10-0.2*10)/(0.5-0.3)),
  checked(entry('xq-r8','ratio',1,'A train travels 360 kilometers in 4.5 hours. At the same speed, how many kilometers does it travel in 2 hours?','160','The speed is 360 ÷ 4.5 = 80 km per hour.'),()=>360/4.5*2),
  checked(qcItem('xq-r9',2,'Ali can paint a room in 4 hours and Bea can paint it in 6 hours. Quantity A: the number of hours they take working together. Quantity B: 2.5',1,'Together they paint 1/4 + 1/6 = 5/12 per hour, so 12/5 = 2.4 hours.'),()=>[1/(1/4+1/6),2.5]),

  // Probability
  checked(mcItem('xq-p1','probability',1,'Two fair six-sided dice are rolled. What is the probability that the sum is 7?',['1/12','1/9','1/6','7/36','1/4'],2,'Six of the 36 outcomes sum to 7: (1,6), (2,5), … , (6,1).'),()=>range(1,6).flatMap(a=>range(1,6).map(b=>a+b)).filter(s=>s===7).length/36),
  checked(mcItem('xq-p2','probability',2,'A bag holds 4 red and 6 blue marbles. Two marbles are drawn without replacement. What is the probability that both are red?',['2/15','4/25','1/5','6/25','2/5'],0,'4/10 × 3/9 = 2/15. Drawing with replacement would give the trap 4/25.'),()=>4/10*3/9),
  checked(entry('xq-p3','probability',1,'A fair coin is tossed 3 times. What is the probability of getting at least one head? Give your answer as a fraction.','7/8','The only outcome with no head is TTT, so 1 − 1/8.'),()=>1-(1/2)**3),
  checked(entry('xq-p4','probability',2,'Events A and B are independent, with P(A) = 0.4 and P(B) = 0.5. What is P(A or B)?','0.7','P(A) + P(B) − P(A)P(B) = 0.4 + 0.5 − 0.2.'),()=>0.4+0.5-0.4*0.5),
  checked(mcItem('xq-p5','probability',2,'A committee of 3 is chosen at random from 5 men and 4 women. What is the probability that all 3 are women?',['1/21','1/12','4/27','1/9','1/7'],0,'C(4,3) ÷ C(9,3) = 4/84 = 1/21.'),()=>choose(4,3)/choose(9,3)),
  checked(entry('xq-p6','probability',2,'An integer is chosen at random from 1 to 50 inclusive. What is the probability that it is divisible by 3 or by 5? Give your answer as a fraction.','23/50','16 multiples of 3 plus 10 of 5, minus 3 multiples of 15, gives 23.'),()=>range(1,50).filter(n=>n%3===0||n%5===0).length/50),
  checked(entry('xq-p7','probability',1,'A spinner has 8 equal sections numbered 1 through 8. What is the probability that a spin lands on a prime number? Give your answer as a fraction.','1/2','The primes are 2, 3, 5 and 7: 4 of 8.'),()=>range(1,8).filter(n=>n>1&&range(2,n-1).every(d=>n%d)).length/8),
  checked(qcItem('xq-p8',2,'A fair die is rolled twice. Quantity A: the probability of rolling at least one 6. Quantity B: 1/3',1,'1 − (5/6)² = 11/36, which is less than 12/36.'),()=>[1-(5/6)**2,1/3]),

  // Coordinate geometry
  checked(entry('xq-c1','coordinate',1,'What is the slope of the line through (−1, 4) and (3, −4)?','-2','(−4 − 4)/(3 − (−1)) = −8/4.'),()=>(-4-4)/(3-(-1))),
  checked(mcItem('xq-c2','coordinate',1,'What is the y-intercept of the line 3x − 2y = 12?',['−6','−4','2','4','6'],0,'Set x = 0: −2y = 12, so y = −6.'),()=>12/-2),
  checked(entry('xq-c3','coordinate',1,'What is the distance between the points (1, 2) and (7, 10)?','10','√(6² + 8²) = √100.'),()=>Math.hypot(7-1,10-2)),
  checked(entry('xq-c4','coordinate',1,'What is the sum of the coordinates of the midpoint of the segment joining (−2, 5) and (6, −1)?','4','The midpoint is (2, 2).'),()=>(-2+6)/2+(5-1)/2),
  checked(mcItem('xq-c5','coordinate',2,'What is the slope of a line perpendicular to y = (2/3)x + 1?',['−3/2','−2/3','2/3','3/2','3'],0,'Perpendicular slopes multiply to −1.'),()=>-1/(2/3)),
  checked(entry('xq-c6','coordinate',2,'A line passes through (2, 3) and is parallel to y = 4x − 7. What is its y-intercept?','-5','The slope is 4: 3 = 4(2) + b gives b = −5.'),()=>3-4*2),
  checked(entry('xq-c7','coordinate',1,'A triangle has vertices (0, 0), (6, 0) and (0, 8). What is its area?','24','The legs lie on the axes: ½ × 6 × 8.'),()=>6*8/2),
  checked(entry('xq-c8','coordinate',1,'At what x-value does the line y = −2x + 8 cross the x-axis?','4','Set y = 0: 2x = 8.'),()=>8/2),
  checked(qcItem('xq-c9',1,'The point (4, b) lies on the line y = 2x − 3. Quantity A: b. Quantity B: 5',2,'b = 2(4) − 3 = 5.'),()=>[2*4-3,5]),

  // Exponents and roots
  checked(entry('xq-w1','powers',1,'What is the value of 2¹⁰ ÷ 2⁷?','8','Subtract exponents: 2³.'),()=>2**10/2**7),
  checked(entry('xq-w2','powers',1,'What is the value of (3⁴)(3⁻²)?','9','Add exponents: 3².'),()=>3**4*3**-2),
  checked(entry('xq-w3','powers',1,'If 5ˣ⁺¹ = 125, what is x?','2','125 = 5³, so x + 1 = 3.'),()=>Math.log(125)/Math.log(5)-1),
  checked(mcItem('xq-w4','powers',2,'What is √50 + √18?',['4√2','5√2','8√2','√68','16'],2,'√50 = 5√2 and √18 = 3√2. Adding under the root (√68) is the trap.'),()=>Math.sqrt(50)+Math.sqrt(18)),
  checked(entry('xq-w5','powers',2,'What is the value of (2³)² × 2⁻⁴?','4','2⁶ × 2⁻⁴ = 2².'),()=>(2**3)**2*2**-4),
  checked(mcItem('xq-w6','powers',2,'What is the value of 9^(3/2)?',['6','13.5','18','27','81'],3,'Square root first: √9 = 3, then 3³ = 27.'),()=>9**1.5),
  checked(entry('xq-w7','powers',1,'What is the value of 4³ × 2⁻⁵?','2','4³ = 2⁶, and 2⁶ × 2⁻⁵ = 2.'),()=>4**3*2**-5),
  checked(qcItem('xq-w8',2,'0 < x < 1. Quantity A: x². Quantity B: √x',1,'For a number between 0 and 1, squaring shrinks it and taking the root enlarges it.'),()=>[0.04,0.25,0.5,0.81].map(x=>[x*x,Math.sqrt(x)])),

  // Absolute value and inequalities
  checked(entry('xq-a1','absolute',1,'What is the sum of all solutions of |2x − 5| = 9?','5','2x − 5 = 9 gives 7; 2x − 5 = −9 gives −2.'),()=>(5+9)/2+(5-9)/2),
  checked(entry('xq-a2','absolute',2,'How many integers x satisfy |x + 3| < 4?','7','−7 < x < 1, so x runs from −6 to 0.'),()=>range(-20,20).filter(x=>Math.abs(x+3)<4).length),
  checked(manyItem('xq-a3','absolute',2,'Which of the following values of x satisfy |x − 1| ≥ 3?',['−3','−2','0','3','4','5'],[0,1,4,5],'The inequality means x ≤ −2 or x ≥ 4.'),()=>[-3,-2,0,3,4,5].filter(x=>Math.abs(x-1)>=3)),
  checked(entry('xq-a4','absolute',2,'If −2 ≤ x ≤ 3, what is the greatest possible value of |x − 1|?','3','The distance from 1 is largest at the far endpoint, x = −2.'),()=>Math.max(...range(-20,30).map(t=>t/10).map(x=>Math.abs(x-1)))),
  checked(entry('xq-a5','absolute',1,'What is the greatest integer x for which 3 − 2x > 7?','-3','−2x > 4 gives x < −2.'),()=>Math.max(...range(-20,20).filter(x=>3-2*x>7))),
  checked(entry('xq-a6','absolute',1,'If x = −4 and y = 3, what is |x − y| − |x| + |y|?','6','7 − 4 + 3 = 6.'),()=>{const x=-4,y=3;return Math.abs(x-y)-Math.abs(x)+Math.abs(y);}),
  checked(entry('xq-a7','absolute',1,'How many integers x satisfy |x| ≤ 4?','9','The integers from −4 to 4.'),()=>range(-10,10).filter(x=>Math.abs(x)<=4).length),
  checked(qcItem('xq-a8',2,'|a| = |b| and a ≠ 0. Quantity A: a. Quantity B: b',3,'a = b = 2 gives equality; a = 2, b = −2 makes A greater.'),()=>[[2,2],[2,-2]]),

  // Sets, arrangements and selection
  checked(entry('xq-s1','sets',1,'Of 40 students, 25 take French, 18 take Spanish and 7 take both. How many take neither?','4','French or Spanish: 25 + 18 − 7 = 36.'),()=>40-(25+18-7)),
  checked(entry('xq-s2','sets',2,'How many different arrangements are there of the letters in the word LEVEL?','30','5! ÷ (2! × 2!) for the repeated L and E.'),()=>120/(2*2)),
  checked(mcItem('xq-s3','sets',1,'In how many ways can 3 books be chosen from 8 different books, if order does not matter?',['24','56','112','168','336'],1,'C(8,3) = 56. Counting order gives the trap 336.'),()=>choose(8,3)),
  checked(entry('xq-s4','sets',2,'How many 4-digit codes can be formed from the digits 0 through 9 if no digit repeats? (Codes may begin with 0.)','5040','10 × 9 × 8 × 7.'),()=>10*9*8*7),
  checked(entry('xq-s5','sets',2,'In how many ways can 5 people sit in a row of 5 chairs if two particular people must sit next to each other?','48','Treat the pair as one unit (4! ways) and order the pair (2 ways).'),()=>24*2),
  checked(entry('xq-s6','sets',2,'How many integers from 1 to 100 inclusive are divisible by neither 2 nor 3?','33','100 − 50 − 33 + 16 = 33.'),()=>range(1,100).filter(n=>n%2&&n%3).length),
  checked(mcItem('xq-s7','sets',1,'A menu has 3 starters, 4 mains and 2 desserts. How many meals of one starter, one main and one dessert are possible?',['9','12','24','36','48'],2,'Multiply the choices: 3 × 4 × 2.'),()=>3*4*2),
  checked(entry('xq-s8','sets',2,'How many diagonals does an octagon have?','20','Each of 8 vertices joins 5 non-adjacent vertices, and each diagonal is counted twice.'),()=>8*5/2),
  checked(qcItem('xq-s9',1,'Quantity A: the number of ways to choose 3 of 10 people. Quantity B: the number of ways to choose 7 of 10 people',2,'Choosing 3 to include is the same as choosing 7 to leave out.'),()=>[choose(10,3),choose(10,7)]),

  // Median, spread and distributions
  checked(entry('xq-d1','distribution',1,'The mean of five numbers is 12. Four of them are 8, 10, 14 and 15. What is the fifth?','13','The total is 60, and 60 − 47 = 13.'),()=>5*12-(8+10+14+15)),
  checked(entry('xq-d2','distribution',1,'What is the median of 3, 9, 4, 12, 7, 10?','8','Sorted: 3, 4, 7, 9, 10, 12. The middle two average to 8.'),()=>median([3,9,4,12,7,10])),
  checked(entry('xq-d3','distribution',1,'What is the range of 15, 22, 9, 31, 18?','22','31 − 9.'),()=>31-9),
  checked(entry('xq-d4','distribution',2,'The average of six numbers is 20. When one number is removed, the average of the rest is 18. What number was removed?','30','120 − 5 × 18 = 30.'),()=>6*20-5*18),
  checked(entry('xq-d5','distribution',1,'What is the median of 11, 4, 7, 15, 2, 9, 13?','9','Sorted: 2, 4, 7, 9, 11, 13, 15.'),()=>median([11,4,7,15,2,9,13])),
  checked(entry('xq-d6','distribution',2,'Seven integers have a mean of 10. When the number 18 is added to the list, what is the new mean?','11','(70 + 18) ÷ 8 = 11.'),()=>(7*10+18)/8),
  checked(entry('xq-d7','distribution',1,'What is the range of the data 5, 7, 8, 10, 12, 15, 18, 20?','15','20 − 5.'),()=>20-5),
  checked(qcItem('xq-d8',1,'Each value in the set {2, 4, 6, 8} is increased by 5. Quantity A: the range of the new set. Quantity B: the range of the original set',2,'Adding a constant shifts the data without spreading it.'),()=>[13-7,8-2]),
  checked(qcItem('xq-d9',2,'Data: 1, 2, 2, 3, 3, 3, 4, 4, 4, 4. Quantity A: the mean. Quantity B: the median',2,'The mean is 30/10 = 3, and the median is the average of the 5th and 6th values, 3 and 3.'),()=>{const d=[1,2,2,3,3,3,4,4,4,4];return [mean(d),median(d)];}),
  checked(qcItem('xq-d10',3,'S = {1, 2, 3, 4, 5} and T = {1, 3, 3, 3, 5}. Quantity A: the standard deviation of S. Quantity B: the standard deviation of T',0,'Both have mean 3, but S has more values away from the mean: squared deviations sum to 10 for S and 8 for T.'),()=>[sd([1,2,3,4,5]),sd([1,3,3,3,5])]),

  // Data interpretation from tables
  checked(entry('xq-t1','table',1,'By what percent did the total number of bicycles sold increase from 2023 to 2024? Enter the number without a percent sign.','20','The totals are 250 and 300; 50 is 20% of 250.',{table:bikesTable}),()=>(sum(column(bikesTable,2))-sum(column(bikesTable,1)))/sum(column(bikesTable,1))*100),
  checked(mcItem('xq-t2','table',1,'In 2024, hybrid bicycles made up what fraction of all bicycles sold?',['1/5','4/15','8/25','1/3','2/5'],1,'80 of 300.',{table:bikesTable}),()=>bikesTable.rows[2][2]/sum(column(bikesTable,2))),
  checked(entry('xq-t3','table',2,'By what percent did sales of mountain bicycles fall from 2023 to 2024? Enter the number without a percent sign.','12.5','The drop of 10 is 12.5% of 80.',{table:bikesTable}),()=>(bikesTable.rows[1][1]-bikesTable.rows[1][2])/bikesTable.rows[1][1]*100),
  checked(entry('xq-t4','table',1,'By how many bicycles did the shop’s total sales rise from 2023 to 2024?','50','300 − 250.',{table:bikesTable}),()=>sum(column(bikesTable,2))-sum(column(bikesTable,1))),
  checked({...qcItem('xq-t5',1,'Quantity A: road bicycles sold in 2024 as a percent of all bicycles sold in 2024. Quantity B: 50%',2,'150 of 300 is 50%.'),table:bikesTable},()=>[bikesTable.rows[0][2]/sum(column(bikesTable,2))*100,50]),
  checked(entry('xq-t6','table',1,'What is the mean total number of study hours (Verbal plus Quant) per student?','14.25','The totals are 15, 14, 13 and 15; 57 ÷ 4 = 14.25.',{table:studyTable}),()=>mean(studyTable.rows.map(r=>r[1]+r[2]))),
  checked(mcItem('xq-t7','table',2,'Which student has the greatest ratio of Quant hours to Verbal hours?',['Ana','Ben','Chen','Dee'],1,'Ben’s ratio is 10/4 = 2.5; Ana’s is 1.5, Dee’s about 1.14 and Chen’s below 1.',{table:studyTable}),()=>[...studyTable.rows].sort((a,b)=>b[2]/b[1]-a[2]/a[1])[0][0]),
  checked(manyItem('xq-t8','table',1,'Which students logged more Quant hours than Verbal hours?',['Ana','Ben','Chen','Dee'],[0,1,3],'Only Chen studied Verbal longer.',{table:studyTable}),()=>studyTable.rows.filter(r=>r[2]>r[1]).map(r=>r[0])),
  checked(entry('xq-t9','table',2,'What is the median of all eight hour values in the table?','7.5','Sorted: 4, 5, 6, 7, 8, 8, 9, 10; the middle two average to 7.5.',{table:studyTable}),()=>median(studyTable.rows.flatMap(r=>r.slice(1)))),

  // Circles and solids
  checked(mcItem('xq-g1','circles',1,'A circular garden has a circumference of 14π meters. What is its area, in square meters?',['7π','14π','28π','49π','196π'],3,'The radius is 7, so the area is 49π.'),()=>Math.PI*(14/2)**2),
  checked(mcItem('xq-g2','circles',2,'What is the area of a 60° sector of a circle with radius 6?',['2π','3π','6π','12π','36π'],2,'60/360 of 36π.'),()=>60/360*Math.PI*36),
  checked(mcItem('xq-g3','circles',1,'What is the length of a 90° arc of a circle with radius 8?',['2π','4π','8π','16π','64π'],1,'A quarter of the circumference 16π.'),()=>2*Math.PI*8/4),
  checked(mcItem('xq-g4','circles',1,'A cylinder has radius 3 and height 5. What is its volume?',['15π','30π','45π','75π','90π'],2,'πr²h = 9π × 5.'),()=>Math.PI*9*5),
  checked(entry('xq-g5','circles',1,'A cube has volume 64. What is its surface area?','96','The edge is 4, and 6 × 4² = 96.'),()=>6*Math.cbrt(64)**2),
  checked(entry('xq-g6','circles',2,'A rectangular box measures 3 by 4 by 12. What is the length of its longest diagonal?','13','√(9 + 16 + 144) = √169.'),()=>Math.hypot(3,4,12)),
  checked(mcItem('xq-g7','circles',2,'Two circles share a center. Their radii are 3 and 5. What is the area of the ring between them?',['4π','8π','16π','25π','34π'],2,'25π − 9π.'),()=>Math.PI*(25-9)),
  checked(entry('xq-g8','circles',1,'A circle has area 49π. What is its radius?','7','r² = 49.'),()=>Math.sqrt(49)),
  checked(qcItem('xq-g9',1,'Quantity A: the area of a circle with diameter 10. Quantity B: the area of a square with side 9',1,'25π is about 78.5, less than 81.'),()=>[Math.PI*25,81]),

  // Percent, algebra, data and geometry
  checked(entry('xq-x1','percent',1,'An $80 price is raised by 25% and then lowered by 20%. What is the final price, in dollars?','80','80 × 1.25 × 0.8 = 80.'),()=>80*1.25*0.8),
  checked(entry('xq-x2','percent',1,'30 is what percent of 120? Enter the number without a percent sign.','25','30/120 = 0.25.'),()=>30/120*100),
  checked(entry('xq-x3','percent',2,'A town of 5,000 people grows by 10% each year. What is its population after 2 years?','6050','5,000 × 1.1².'),()=>5000*1.1**2),
  checked(entry('xq-x4','percent',2,'After a 15% raise, a salary is $46,000. What was the salary before the raise, in dollars?','40000','46,000 ÷ 1.15.'),()=>46000/1.15),
  checked(entry('xq-x5','percent',2,'A $60 item is discounted 15%, and then 8% sales tax is added to the discounted price. What is the final price, in dollars?','55.08','60 × 0.85 × 1.08.'),()=>60*0.85*1.08),
  checked(qcItem('xq-x6',1,'Quantity A: 40% of 70. Quantity B: 70% of 40',2,'Both are 0.4 × 70 = 28.'),()=>[0.4*70,0.7*40]),
  checked(entry('xq-x7','algebra',1,'If 3x − 7 = 2x + 5, what is x?','12','Subtract 2x and add 7.'),()=>(5+7)/(3-2)),
  checked(entry('xq-x8','algebra',2,'If x + y = 10 and x − y = 4, what is xy?','21','x = 7 and y = 3.'),()=>((10+4)/2)*((10-4)/2)),
  checked(entry('xq-x9','algebra',1,'What is the greater root of x² − 5x + 6 = 0?','3','(x − 2)(x − 3) = 0.'),()=>(5+Math.sqrt(25-24))/2),
  checked(entry('xq-x10','algebra',2,'If (x + 2)/(x − 1) = 3, what is x?','2.5','x + 2 = 3x − 3, so 2x = 5.'),()=>(2+3)/(3-1)),
  checked(entry('xq-x11','algebra',1,'If 5(x − 2) = 3x + 4, what is x?','7','5x − 10 = 3x + 4, so 2x = 14.'),()=>(4+10)/(5-3)),
  checked(qcItem('xq-x12',2,'x² = 16. Quantity A: x. Quantity B: 4',3,'x can be 4 or −4.'),()=>[[4,4],[-4,4]]),
  checked(entry('xq-x13','data',1,'A student’s average on four tests is 85. What score on a fifth test would raise the average to 87?','95','5 × 87 − 4 × 85 = 435 − 340.'),()=>5*87-4*85),
  checked(entry('xq-x14','data',2,'Class A has 20 students with an average score of 70, and class B has 30 students with an average of 80. What is the average of all 50 students?','76','(1,400 + 2,400) ÷ 50. Averaging the averages gives the trap 75.'),()=>(20*70+30*80)/50),
  checked(entry('xq-x15','data',2,'In a survey, 3 people answered 1, 5 answered 2 and 2 answered 3. What is the mean answer?','1.9','(3 + 10 + 6) ÷ 10.'),()=>(3*1+5*2+2*3)/10),
  checked(entry('xq-x16','data',1,'Of 250 survey respondents, 36% chose option X. How many chose option X?','90','0.36 × 250.'),()=>0.36*250),
  checked(entry('xq-x17','data',2,'A student’s mean on 3 tests is 80 and on the next 2 tests is 90. What is the mean of all 5 tests?','84','(240 + 180) ÷ 5.'),()=>(3*80+2*90)/5),
  checked(qcItem('xq-x18',1,'Data: 2, 3, 3, 8, 9. Quantity A: the median. Quantity B: the mean',1,'The median is 3 and the mean is 25/5 = 5.'),()=>[median([2,3,3,8,9]),mean([2,3,3,8,9])]),
  checked(entry('xq-x19','geometry',1,'The angles of a triangle are in the ratio 2 : 3 : 4. What is the largest angle, in degrees?','80','180 × 4/9.'),()=>180*4/9),
  checked(entry('xq-x20','geometry',2,'An isosceles right triangle has hypotenuse 10√2. What is its area?','50','Each leg is 10, so the area is ½ × 10 × 10.'),()=>{const leg=10*Math.SQRT2/Math.SQRT2;return leg*leg/2;}),
  checked(entry('xq-x21','geometry',1,'A rectangle has perimeter 30 and length 9. What is its area?','54','The width is 15 − 9 = 6.'),()=>9*(30/2-9)),
  checked(entry('xq-x22','geometry',1,'What is the measure, in degrees, of each interior angle of a regular hexagon?','120','(6 − 2) × 180 ÷ 6.'),()=>(6-2)*180/6),
  checked(entry('xq-x23','geometry',1,'A right triangle has legs 9 and 12. What is the length of the hypotenuse?','15','√(81 + 144) = √225.'),()=>Math.hypot(9,12)),
  checked(qcItem('xq-x24',2,'A triangle has sides 7, 24 and 25. Quantity A: its area. Quantity B: 84',2,'7² + 24² = 25², so it is a right triangle with area ½ × 7 × 24 = 84.'),()=>{const s=(7+24+25)/2;return [Math.sqrt(s*(s-7)*(s-24)*(s-25)),84];})
];

const extraVocabulary=[
  ['xv-v1',1,'The committee’s report was cautious in tone, but its conclusion was unequivocal: the bridge must close. “Unequivocal” most nearly means',['unambiguous','tentative','unpopular','premature','lengthy'],0,'The contrast with “cautious” and the firm conclusion point to a meaning with no room for doubt.'],
  ['xv-v2',2,'The historian concedes that her account is partial: two of the five relevant archives remain closed to researchers. “Partial” most nearly means',['prejudiced','affectionate','incomplete','approximate','temporary'],2,'Closed archives leave the account incomplete, not biased.'],
  ['xv-v3',2,'Investors were sanguine about the merger, expecting costs to fall within a year. “Sanguine” most nearly means',['anxious','divided','indifferent','optimistic','bloody'],3,'Expecting costs to fall shows a hopeful outlook.'],
  ['xv-v4',2,'The senator’s remarks were calculated to appeal to rural voters. “Calculated” most nearly means',['computed numerically','deliberately designed','roughly estimated','spontaneous','reckless'],1,'Remarks aimed at a group were planned for that effect.'],
  ['xv-v5',1,'The new scholarship fund is expected to arrest the decline in enrollment that began a decade ago. “Arrest” most nearly means',['accelerate','record','explain','detain','halt'],4,'A fund aimed at a decline is meant to stop it.'],
  ['xv-v6',1,'Her objection was not a mere quibble; it went to the heart of the proposal. “Quibble” most nearly means',['petty objection','formal motion','serious flaw','witty remark','long delay'],0,'“Not a mere” sets it against something that goes to the heart of the matter.'],
  ['xv-v7',2,'The engineer’s solution was elegant: a single valve replaced three pumps. “Elegant” most nearly means',['luxurious','fashionable','neatly simple','graceful in movement','expensive'],2,'Replacing three parts with one is admired for its simplicity.'],
  ['xv-v8',2,'Critics found the film’s sentimentality cloying, as though every scene begged for tears. “Cloying” most nearly means',['refreshing','subtle','bitter','confusing','excessively sweet'],4,'Sentimentality that begs for tears is too sweet.']
].map(([id,level,prompt,options,key,explanation])=>mcItem(id,'vocabulary',level,prompt,options,key,explanation));

const extraBlanks=[
  ['xv-b1',2,'Her praise was (i) ___: she admired the thesis’s ambition but devoted most of her review to (ii) ___ its many factual errors.',[['qualified','effusive','perfunctory'],['cataloguing','excusing','ignoring']],'Praise that gives way to a review mostly about errors is qualified, and the errors are being listed.'],
  ['xv-b2',2,'Because the data were (i) ___, the researchers refused to draw firm conclusions; any pattern they reported might prove (ii) ___.',[['sparse','abundant','consistent'],['illusory','robust','obvious']],'Thin data justify caution, since patterns in them may not be real.'],
  ['xv-b3',2,'Far from (i) ___ the controversy, the minister’s statement (ii) ___ it, prompting three more resignations.',[['defusing','inflaming','ignoring'],['intensified','resolved','ended']],'“Far from” plus more resignations: the statement made things worse.'],
  ['xv-b4',2,'The once (i) ___ author has grown (ii) ___ with age: where her early novels ran to 800 pages, her latest is barely 150.',[['prolix','concise','obscure'],['economical','verbose','popular']],'800-page novels show wordiness; 150 pages shows economy.'],
  ['xv-b5',3,'The committee’s report, though (i) ___ in tone, contained recommendations so (ii) ___ that several members refused to sign it; they argued that such sweeping changes required a more (iii) ___ review.',[['measured','strident','flippant'],['radical','modest','familiar'],['thorough','cursory','partisan']],'“Though” contrasts calm tone with sweeping content, and sweeping changes call for a fuller review.'],
  ['xv-b6',3,'Early critics dismissed the painter as merely (i) ___, a skilled copier of older styles; only later did scholars recognize that her apparent imitation was in fact a (ii) ___ commentary, one that (iii) ___ the conventions it seemed to follow.',[['derivative','innovative','prolific'],['subtle','literal','reverent'],['subverted','preserved','ignored']],'A copier is derivative; “apparent imitation” that is really commentary works quietly against the conventions.'],
  ['xv-b7',3,'The species was long thought (i) ___, but a survey of remote valleys found several (ii) ___ populations, prompting biologists to (iii) ___ its status from extinct to endangered.',[['extinct','abundant','migratory'],['surviving','vanished','introduced'],['revise','confirm','publicize']],'Moving the status from extinct requires finding living populations and changing the listing.'],
  ['xv-b8',3,'Although the negotiator projected (i) ___, privately she was (ii) ___ about the talks, having seen too many agreements (iii) ___ at the last minute.',[['confidence','despair','boredom'],['pessimistic','sanguine','indifferent'],['collapse','succeed','proceed']],'“Although” sets public confidence against private doubt, explained by deals that fell apart.'],
  ['xv-b9',3,'The theory’s appeal lies in its (i) ___: a single principle accounts for phenomena that rival accounts explain only with a (ii) ___ of special assumptions, each (iii) ___ to a particular case.',[['parsimony','complexity','novelty'],['welter','paucity','sequence'],['tailored','irrelevant','opposed']],'One principle against many assumptions is economy of explanation; the rivals need a confusing mass of assumptions, each fitted to one case.'],
  ['xv-b10',3,'Her memoir avoids the (i) ___ common to the genre; instead of settling scores, she treats former rivals with a (ii) ___ that some readers find more damning than open (iii) ___ would have been.',[['vindictiveness','sentimentality','brevity'],['studied courtesy','barely concealed rage','careless indifference'],['hostility','praise','silence']],'Settling scores is vindictive; the alternative is polite restraint, which can sting more than open hostility.'],
  ['xv-b11',3,'The archive’s holdings are (i) ___: letters, ledgers and photographs from three centuries, (ii) ___ catalogued, so that researchers often spend days (iii) ___ a single document.',[['vast','meager','uniform'],['haphazardly','meticulously','recently'],['locating','discarding','copying']],'Three centuries of varied material, poorly catalogued, makes finding one document slow.'],
  ['xv-b12',3,'What seemed a (i) ___ change in the tax code proved (ii) ___: by allowing firms to defer losses, it (iii) ___ revenue for a decade.',[['minor','sweeping','popular'],['consequential','negligible','temporary'],['depressed','boosted','stabilized']],'“Seemed … proved” contrasts small appearance with large effect, and deferring losses lowers tax revenue.']
].map(([id,level,prompt,blanks,explanation])=>multiBlank(id,level,prompt,blanks.map(options=>[options,0]),explanation));

const coyotes=['For decades, ecologists assumed that urban coyotes survived mainly by scavenging human garbage.','Analysis of coyote droppings in several cities, however, found that most of the animals’ diet consisted of rodents, rabbits and fruit.','Garbage made up a significant share only for coyotes living near dense housing.','Those animals were also the ones most often reported for conflicts with people.','The findings suggest that reducing access to garbage may matter less for coyote survival than for coyote behavior.'];
const scribes=['Medieval scribes are often imagined as passive copyists.','Yet manuscripts show that many scribes corrected what they took to be errors in the texts they copied.','Some of these corrections were sound, restoring readings found in older copies.','Others introduced new mistakes, as when a scribe changed an unfamiliar word into a familiar one.','Editors who reconstruct texts must therefore treat every correction as evidence about the scribe as well as about the text.'];
const extraSentences=[
  sentencePick('xv-s1',1,coyotes,'Select the sentence that presents the view the passage goes on to challenge.',0,'The first sentence states the old assumption that the droppings evidence then undercuts.'),
  sentencePick('xv-s2',2,coyotes,'Select the sentence that limits a finding to one group.',2,'The third sentence restricts the garbage finding to coyotes near dense housing.'),
  sentencePick('xv-s3',2,coyotes,'Select the sentence in which the author draws a conclusion from the evidence.',4,'“The findings suggest” introduces the conclusion.'),
  sentencePick('xv-s4',1,scribes,'Select the sentence that gives an example of how a scribe’s change could harm a text.',3,'Turning an unfamiliar word into a familiar one introduced a new mistake.'),
  sentencePick('xv-s5',2,scribes,'Select the sentence that first offers evidence against a common assumption.',1,'“Yet manuscripts show” begins the evidence against the image of passive copying.'),
  sentencePick('xv-s6',2,scribes,'Select the sentence that states a practical consequence for modern scholars.',4,'“Editors … must therefore” draws the consequence for present-day work.')
];

const extraPractice=[...extraQuant,...extraVocabulary,...extraBlanks,...extraSentences];
