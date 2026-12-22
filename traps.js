'use strict';
// Each wrong choice is the exact result of one named mistake, so the choice itself shows what went wrong.
const mistakes={
  base:{name:'Percent of the wrong amount',fix:'Ask “percent of what?” The word after “of”, or the amount before the change, is the base.',nepali:'प्रतिशत कुन रकमको हो भनेर पहिले सोध्नुहोस्। परिवर्तन हुनुअघिको रकम नै आधार हो।'},
  addpct:{name:'Adding percents that do not add',fix:'Percents of different amounts cannot be added. Turn each one into a multiplier or an actual amount first.',nepali:'फरक-फरक रकमका प्रतिशत सिधै जोड्न मिल्दैन। पहिले गुणक वा वास्तविक रकममा बदल्नुहोस्।'},
  avgavg:{name:'Averaging without weights',fix:'Go back to totals: total amount divided by total count or total time.',nepali:'औसतहरूको सिधै औसत ननिकाल्नुहोस्। जम्मा रकमलाई जम्मा सङ्ख्या वा समयले भाग गर्नुहोस्।'},
  part:{name:'Mixing up part and whole',fix:'Write the whole first. In a ratio a : b, the whole is a + b.',nepali:'पहिले पूरा भाग लेख्नुहोस्। अनुपात a : b मा पूरा भाग a + b हुन्छ।'},
  stop:{name:'Answering a different question',fix:'Before choosing, reread the last line and name the quantity it asks for.',nepali:'उत्तर छान्नुअघि प्रश्नको अन्तिम वाक्य फेरि पढ्नुहोस् र के सोधिएको हो पक्का गर्नुहोस्।'},
  rate:{name:'Combining speeds or times directly',fix:'Convert to work or distance per unit of time, combine those, then convert back.',nepali:'समय वा गति सिधै नजोड्नुहोस्। पहिले एक एकाइ समयमा कति हुन्छ निकाल्नुहोस्।'},
  sign:{name:'Losing a negative',fix:'A square has two roots, and a negative number squared is positive. Check the negative case every time.',nepali:'वर्गका दुई मूल हुन्छन्, र ऋणात्मक सङ्ख्याको वर्ग धनात्मक हुन्छ। ऋणात्मक अवस्था सधैँ जाँच्नुहोस्।'},
  flip:{name:'Not flipping the inequality',fix:'When you multiply or divide by a negative number, reverse the inequality sign.',nepali:'ऋणात्मक सङ्ख्याले गुणा वा भाग गर्दा असमानताको चिन्ह उल्टाउनुहोस्।'},
  square:{name:'Squaring each piece separately',fix:'(a + b)² = a² + 2ab + b². The middle term is always there.',nepali:'(a + b)² = a² + 2ab + b² हुन्छ। बीचको 2ab नछुटाउनुहोस्।'},
  exp:{name:'Mixing up exponent rules',fix:'Multiplying powers of one base adds the exponents. A power of a power multiplies them. Adding powers does neither.',nepali:'एउटै आधारका घात गुणा गर्दा घाताङ्क जोडिन्छन्। घातको घातमा घाताङ्क गुणा हुन्छन्।'},
  order:{name:'Miscounting order',fix:'Ask whether swapping two picks makes a new result. If not, divide the repeats out. If a result can happen in several orders, count each one.',nepali:'क्रम बदल्दा नयाँ नतिजा आउँछ कि आउँदैन सोध्नुहोस्। आउँदैन भने दोहोरिएका गन्ती हटाउनुहोस्।'},
  overlap:{name:'Counting the overlap wrongly',fix:'People in both groups appear in both totals. Subtract them once for “at least one” and twice for “exactly one”.',nepali:'दुवै समूहमा पर्नेहरू दुई पटक गनिन्छन्। “कम्तीमा एक” का लागि एक पटक र “ठीक एक” का लागि दुई पटक घटाउनुहोस्।'},
  replace:{name:'Forgetting that one was taken',fix:'After the first pick, one fewer item is left. Lower the count for the second pick.',nepali:'पहिलो पटक निकालेपछि एउटा कम हुन्छ। दोस्रो पटकको गन्ती घटाउनुहोस्।'},
  scale:{name:'Scaling area like length',fix:'If lengths are multiplied by k, area is multiplied by k² and volume by k³.',nepali:'लम्बाइ k गुणा हुँदा क्षेत्रफल k² गुणा र आयतन k³ गुणा हुन्छ।'},
  half:{name:'Missing a half',fix:'Halve the diameter before using πr². Halve base × height for a triangle.',nepali:'πr² प्रयोग गर्नुअघि व्यासलाई आधा गर्नुहोस्। त्रिभुजको क्षेत्रफलमा आधार × उचाइको आधा लिनुहोस्।'},
  fence:{name:'Off by one',fix:'When both ends count, the total is (last − first) ÷ step + 1.',nepali:'दुवै छेउ गनिँदा जम्मा (अन्तिम − पहिलो) ÷ अन्तर + १ हुन्छ।'},
  assume:{name:'Assuming what kind of number it is',fix:'Unless the question limits it, test a negative, zero, a fraction between 0 and 1, and a large number.',nepali:'प्रश्नले नरोकेसम्म ऋणात्मक, शून्य, ० र १ बीचको भिन्न र ठूलो सङ्ख्या सबै राखेर जाँच्नुहोस्।'}
};
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const from=list=>list[R(0,list.length-1)];
const minus=n=>String(n).replace('-','−');
const gcd=(a,b)=>b?gcd(b,a%b):a;
const frac=(n,d)=>n/gcd(n,d)+'/'+d/gcd(n,d);
const comparison=['Quantity A is greater','Quantity B is greater','The two quantities are equal','The relationship cannot be determined'];
// A generator returns the numbers used (v), the prompt, the answer, its working, and [value, mistake, how it happens] for each wrong choice.
const trapTypes={
  twoRises(){
    const a=10*R(1,6),b=10*R(1,6),t=a+b+a*b/100;
    return {v:{a,b},prompt:`A price rises by ${a}% and then the new price rises by ${b}%. What is the total percent increase?`,answer:t+'%',
      work:`Start at 100. It becomes ${100+a}, then ${100+a} × ${1+b/100} = ${100+t}. That is ${t}% more than 100.`,
      wrong:[[a+b+'%','addpct',`${a} + ${b} = ${a+b}. The second rise is ${b}% of a bigger price, so it adds more than ${b} points.`],
        [(a+b)/2+'%','avgavg',`(${a} + ${b}) ÷ 2. Averaging hides that both rises happened.`],
        [100+t+'%','stop',`${100+t}% is the new price as a percent of the old one. The question asks for the increase.`]]};
  },
  reversePercent(){
    const p=from([10,20,25,40]),o=20*R(3,15),s=o*(100-p)/100;
    return {v:{p,s},prompt:`After a ${p}% discount, a jacket costs $${s}. What was its price before the discount?`,answer:'$'+o,
      work:`$${s} is ${100-p}% of the original price. $${s} ÷ ${(100-p)/100} = $${o}.`,
      wrong:[['$'+Number((s*(100+p)/100).toFixed(2)),'base',`This adds ${p}% of $${s}. The discount was ${p}% of the original price.`],
        ['$'+Number((s*(100-p)/100).toFixed(2)),'base',`This takes ${p}% off the sale price again.`],
        ['$'+(o-s),'stop',`$${o-s} is the amount saved. The question asks for the original price.`]]};
  },
  percentDrop(){
    const [o,s]=from([[50,40],[80,64],[200,160],[150,120],[80,50],[200,125],[40,25],[125,100],[160,100],[250,200]]),d=o-s;
    return {v:{o,s},prompt:`A phone’s price falls from $${o} to $${s}. What is the percent decrease?`,answer:d/o*100+'%',
      work:`The price fell $${d}. Divide by the starting price: ${d} ÷ ${o} = ${d/o*100}%.`,
      wrong:[[d/s*100+'%','base',`${d} ÷ ${s} uses the new price as the base. A change is measured from the starting price.`],
        [s/o*100+'%','stop',`${s} ÷ ${o} tells you what percent is left. The question asks how much was lost.`],
        [d+'%','base',`${d} is the drop in dollars. It equals the percent only when the starting price is $100.`]]};
  },
  mixedGroups(){
    const a=from([20,30,40,60,70,80]),b=10*R(1,8),c=10*R(1,8),t=(a*b+(100-a)*c)/100;
    if(b===c||b+c>100)return null;
    return {v:{a,b,c},prompt:`In a school, ${a}% of the students are girls. If ${b}% of the girls and ${c}% of the boys play chess, what percent of all students play chess?`,answer:t+'%',
      work:`Take 100 students. ${a} girls × ${b}% = ${a*b/100} and ${100-a} boys × ${c}% = ${(100-a)*c/100}. Together that is ${t} of 100.`,
      wrong:[[(b+c)/2+'%','avgavg',`(${b} + ${c}) ÷ 2 works only when there are as many girls as boys.`],
        [b+c+'%','addpct',`${b}% and ${c}% are percents of two different groups, so they cannot be added.`],
        [a*b/100+'%','stop',`${a*b/100}% counts only the girls who play chess.`]]};
  },
  roundTrip(){
    const [a,b]=from([[30,60],[40,60],[20,30],[60,90],[10,15],[20,80],[30,70],[45,90]]),t=2*a*b/(a+b);
    return {v:{a,b},prompt:`A bus travels to a town at ${a} km/h and returns by the same road at ${b} km/h. What is its average speed for the whole trip, in km/h?`,answer:String(t),
      work:`Suppose the road is ${a*b} km. The trip takes ${b} + ${a} = ${a+b} hours for ${2*a*b} km, so the average is ${2*a*b} ÷ ${a+b} = ${t}.`,
      wrong:[[String((a+b)/2),'avgavg',`(${a} + ${b}) ÷ 2 ignores that the bus spends more time at the slower speed.`],
        [String(a+b),'rate',`${a} + ${b} adds the two speeds. The bus never travels at both at once.`],
        [String(t/2),'stop',`${t/2} divides the one-way distance by the total time. The whole trip is twice that distance.`]]};
  },
  missingAverage(){
    const n=from([10,20,30]),m=from([5,10,15,20]),a=R(60,80),x=R(70,95),total=n*a+m*x,c=total/(n+m),group=m*x;
    if(n===m||a===x||c%1||group%(n+m)%1)return null;
    return {v:{n,m,a,c},prompt:`${n} students have an average score of ${a}. When ${m} more students join, the average for everyone is ${c}. What is the average score of the ${m} new students?`,answer:String(x),
      work:`Everyone’s total is ${n+m} × ${c} = ${total}. The first group’s total is ${n} × ${a} = ${n*a}. The new students total ${group}, and ${group} ÷ ${m} = ${x}.`,
      wrong:[[String(2*c-a),'avgavg',`This treats ${c} as the midpoint of the two averages, which needs groups of equal size.`],
        [String(group),'stop',`${group} is the new students’ total score. Divide by ${m} to get their average.`],
        [String(Number((group/(n+m)).toFixed(1))),'part',`This divides the new students’ total by all ${n+m} students instead of the ${m} who earned it.`]]};
  },
  shareRatio(){
    const [a,b]=from([[2,3],[3,4],[3,5],[2,5],[4,5],[3,2],[5,3],[5,2]]),k=R(2,9),t=(a+b)*b*k,s=t/(a+b);
    return {v:{a,b,t},prompt:`The ratio of teachers to parents at a meeting is ${a} : ${b}. If ${t} teachers and parents attend in total, how many are teachers?`,answer:String(s*a),
      work:`There are ${a} + ${b} = ${a+b} equal shares. ${t} ÷ ${a+b} = ${s} each, and teachers have ${a} shares: ${s*a}.`,
      wrong:[[String(t*a/b),'part',`This takes ${a}/${b} of the total. ${a}/${b} compares teachers with parents. Teachers are ${a}/${a+b} of everyone.`],
        [String(s*b),'stop',`${s*b} is the number of parents.`],[String(s),'stop',`${s} is one share. Teachers have ${a} shares.`]]};
  },
  bothRed(){
    const r=R(3,7),b=R(3,8),n=r+b;
    return {v:{r,b},prompt:`A bag holds ${r} red and ${b} blue marbles. Two marbles are taken at random, one after the other, without putting the first one back. What is the probability that both are red?`,answer:frac(r*(r-1),n*(n-1)),
      work:`The first is red with probability ${r}/${n}. Then ${r-1} of the ${n-1} left are red. ${r}/${n} × ${r-1}/${n-1} = ${frac(r*(r-1),n*(n-1))}.`,
      wrong:[[frac(r*r,n*n),'replace',`${r}/${n} × ${r}/${n} puts the first marble back in the bag.`],
        [frac(r,n),'stop',`${r}/${n} covers only the first marble.`],[frac(r-1,n-1),'stop',`${r-1}/${n-1} covers only the second marble, once the first is already red.`]]};
  },
  oneEach(){
    const r=R(2,7),b=R(2,8),n=r+b;
    return {v:{r,b},prompt:`A box holds ${r} red and ${b} blue pens. Two pens are taken at random without replacement. What is the probability of getting one of each color?`,answer:frac(2*r*b,n*(n-1)),
      work:`Red then blue: ${r}/${n} × ${b}/${n-1}. Blue then red has the same value. Together: ${frac(2*r*b,n*(n-1))}.`,
      wrong:[[frac(r*b,n*(n-1)),'order',`This counts red then blue only. Blue then red also gives one of each.`],
        [frac(2*r*b,n*n),'replace',`This keeps ${n} pens in the box for the second pick. Only ${n-1} are left.`],
        [frac(r*b,n*n),'replace',`This puts the first pen back, and it also counts only one of the two orders.`]]};
  },
  committee(){
    const n=R(5,10),p=n*(n-1)*(n-2);
    return {v:{n},prompt:`How many different 3-person committees can be chosen from ${n} people?`,answer:String(p/6),
      work:`There are ${n} × ${n-1} × ${n-2} = ${p} ordered picks. Each committee appears in 3 × 2 × 1 = 6 orders, so ${p} ÷ 6 = ${p/6}.`,
      wrong:[[String(p),'order',`${p} counts the same three people again for every order they could be picked in.`],
        [String(p/3),'order',`This divides by 3. Three people can be arranged in 3 × 2 × 1 = 6 orders.`],
        [String(n**3),'replace',`${n} × ${n} × ${n} lets the same person fill more than one place.`]]};
  },
  neither(){
    const x=R(3,12),a=x+R(8,25),b=x+R(8,25),n=a+b+R(5,25);
    if(n-a-b-x<0)return null;
    return {v:{n,a,b,x},prompt:`Of ${n} people surveyed, ${a} drink tea, ${b} drink coffee and ${x} drink both. How many drink neither?`,answer:String(n-a-b+x),
      work:`At least one drink: ${a} + ${b} − ${x} = ${a+b-x}. Neither: ${n} − ${a+b-x} = ${n-a-b+x}.`,
      wrong:[[String(n-a-b),'overlap',`${n} − ${a} − ${b} removes the ${x} people who drink both twice.`],
        [String(n-a-b-x),'overlap',`This subtracts the ${x} people again. They were already removed twice and need adding back once.`],
        [String(a+b-x),'stop',`${a+b-x} is the number who drink at least one.`]]};
  },
  exactlyOne(){
    const x=R(3,12),a=x+R(4,25),b=x+R(4,25);
    return {v:{a,b,x},prompt:`In a class, ${a} students study physics, ${b} study biology and ${x} study both. How many study exactly one of the two?`,answer:String(a+b-2*x),
      work:`Physics only: ${a} − ${x} = ${a-x}. Biology only: ${b} − ${x} = ${b-x}. Together: ${a+b-2*x}.`,
      wrong:[[String(a+b-x),'overlap',`${a+b-x} still includes the ${x} students who take both. That is “at least one”.`],
        [String(a+b),'overlap',`${a} + ${b} counts the ${x} students in both subjects twice.`],
        [String(a-x),'stop',`${a-x} study physics only. Biology only is missing.`]]};
  },
  multiples(){
    const k=R(3,9),i=R(3,9),j=i+R(6,20);
    return {v:{k,lo:k*i,hi:k*j},prompt:`How many multiples of ${k} are there from ${k*i} to ${k*j}, inclusive?`,answer:String(j-i+1),
      work:`${k*i} = ${k} × ${i} and ${k*j} = ${k} × ${j}. From ${i} to ${j} there are ${j} − ${i} + 1 = ${j-i+1} numbers.`,
      wrong:[[String(j-i),'fence',`(${k*j} − ${k*i}) ÷ ${k} counts the gaps. There is one more number than there are gaps.`],
        [String(j-i-1),'fence',`This leaves out both ends. “Inclusive” means both count.`],
        [String(j),'stop',`${j} counts the multiples starting from ${k}. The range starts at ${k*i}.`]]};
  },
  posts(){
    const d=R(2,8),n=R(6,20),c=R(3,12);
    return {v:{d,l:d*n,c},prompt:`Lamps are placed every ${d} meters along one side of a straight ${d*n}-meter road, including both ends. If each lamp costs $${c}, what is the total cost?`,answer:'$'+(n+1)*c,
      work:`${d*n} ÷ ${d} = ${n} gaps, so there are ${n+1} lamps. ${n+1} × $${c} = $${(n+1)*c}.`,
      wrong:[['$'+n*c,'fence',`This buys ${n} lamps, one per gap. The road needs one more for the far end.`],
        ['$'+(n-1)*c,'fence',`This leaves out the lamps at both ends.`],['$'+(n+1),'stop',`${n+1} is the number of lamps. Multiply by $${c} for the cost.`]]};
  },
  enlarge(){
    const k=R(3,5),a=R(4,15);
    return {v:{k,a},prompt:`Every side of a shape is made ${k} times as long. If the original area was ${a} cm², what is the new area?`,answer:a*k*k+' cm²',
      work:`Length and width are both multiplied by ${k}, so area is multiplied by ${k}² = ${k*k}. ${a} × ${k*k} = ${a*k*k}.`,
      wrong:[[a*k+' cm²','scale',`${a} × ${k} stretches the shape in one direction only.`],
        [a*k**3+' cm²','scale',`${a} × ${k}³ is how a volume would grow.`],[a*(k*k-1)+' cm²','stop',`${a*(k*k-1)} is how much area was added. The question asks for the new area.`]]};
  },
  circleGrowth(){
    const p=10*R(1,9),t=2*p+p*p/100;
    return {v:{p},prompt:`The radius of a circle increases by ${p}%. By what percent does its area increase?`,answer:t+'%',
      work:`The radius becomes ${1+p/100} times as long, so the area becomes ${1+p/100}² = ${Number(((1+p/100)**2).toFixed(4))} times as large. That is ${t}% more.`,
      wrong:[[p+'%','scale',`Area does not grow at the same rate as length.`],
        [2*p+'%','addpct',`${p}% + ${p}% leaves out the growth on top of the growth: another ${p*p/100}%.`],
        [100+t+'%','stop',`${100+t}% is the new area as a percent of the old one. The question asks for the increase.`]]};
  },
  circleArea(){
    const r=R(3,12);
    return {v:{d:2*r},prompt:`A circle has a diameter of ${2*r}. What is its area?`,answer:r*r+'π',
      work:`The radius is ${2*r} ÷ 2 = ${r}. Area = π × ${r}² = ${r*r}π.`,
      wrong:[[4*r*r+'π','half',`π × ${2*r}² uses the diameter as the radius.`],
        [2*r*r+'π','half',`This squares the diameter and then halves. Halve the diameter first, then square.`],
        [2*r+'π','stop',`${2*r}π is the circumference.`]]};
  },
  rightTriangle(){
    const [a,b,c]=from([[3,4,5],[5,12,13],[8,15,17]]),k=R(2,5);
    return {v:{leg:a*k,hyp:c*k},prompt:`A right triangle has a hypotenuse of ${c*k} and one leg of ${a*k}. What is its area?`,answer:String(a*b*k*k/2),
      work:`The other leg is √(${c*k}² − ${a*k}²) = ${b*k}. Area = ½ × ${a*k} × ${b*k} = ${a*b*k*k/2}.`,
      wrong:[[String(a*b*k*k),'half',`${a*k} × ${b*k} is the area of a rectangle. The triangle is half of it.`],
        [String(b*k),'stop',`${b*k} is the other leg.`],[String((a+b+c)*k),'stop',`${(a+b+c)*k} is the perimeter.`]]};
  },
  twoRoots(){
    const a=R(2,9),b=R(2,9);
    if(a===b)return null;
    return {v:{a,b},prompt:`If (x − ${a})² = ${b*b}, what is the product of all possible values of x?`,answer:minus(a*a-b*b),
      work:`x − ${a} is ${b} or −${b}, so x is ${a+b} or ${minus(a-b)}. Their product is ${minus(a*a-b*b)}.`,
      wrong:[[String(a+b),'sign',`${a+b} is the only solution if you take just the positive root.`],
        [minus(b*b-a*a),'sign',`This is the right size with the wrong sign: (${a+b}) × (${minus(a-b)}) = ${minus(a*a-b*b)}.`],
        [String(2*a),'stop',`${2*a} is the sum of the two solutions. The question asks for the product.`]]};
  },
  flipOne(){
    const a=R(2,9),m=from([-6,-5,-4,-3,-2,2,3,4,5,6]),b=R(1,15),c=b-a*m;
    return {v:{a,b,c},prompt:`If ${b} − ${a}x < ${minus(c)}, which of these must be true?`,answer:'x > '+minus(m),
      work:`Subtract ${b}: −${a}x < ${minus(c-b)}. Divide by −${a} and flip the sign: x > ${minus(m)}.`,
      wrong:[['x < '+minus(m),'flip',`Dividing by −${a} without reversing the sign gives this.`],
        ['x > '+minus(-m),'sign',`${minus(c-b)} ÷ −${a} is ${minus(m)}. The negative was dropped.`],
        ['x < '+minus(-m),'flip',`The sign was not reversed, and a negative was dropped while dividing.`]]};
  },
  flipRange(){
    const a=R(1,6),b=a+R(2,7);
    return {v:{a,b},prompt:`If ${a} < −x < ${b}, which of these describes x?`,answer:`−${b} < x < −${a}`,
      work:`Multiply every part by −1 and flip both signs: −${a} > x > −${b}. Written from small to large: −${b} < x < −${a}.`,
      wrong:[[`−${a} < x < −${b}`,'flip',`The numbers changed sign but the inequality signs did not flip. No number is above −${a} and below −${b}.`],
        [`${a} < x < ${b}`,'sign',`This is the range of −x. The question asks for x.`],
        [`−${a} < x < ${b}`,'sign',`Only one end changed sign. Every part must be multiplied by −1.`]]};
  },
  greatestSquare(){
    const b=R(2,7),a=b+R(1,5);
    return {v:{a,b},prompt:`If −${a} ≤ x ≤ ${b}, what is the greatest possible value of x²?`,answer:String(a*a),
      work:`Squaring removes the sign, so the number farthest from zero wins. (−${a})² = ${a*a} beats ${b}² = ${b*b}.`,
      wrong:[[String(b*b),'sign',`${b*b} squares the greatest x. The negative end is farther from zero.`],
        ['−'+a*a,'sign',`(−${a})² is positive ${a*a}. A square is never negative.`],
        [String(b),'stop',`${b} is the greatest value of x. The question asks about x².`]]};
  },
  sumSquares(){
    const x=R(2,9),y=R(2,9),s=x+y,p=x*y;
    if(x===y)return null;
    return {v:{s,p},prompt:`If x + y = ${s} and xy = ${p}, what is x² + y²?`,answer:String(s*s-2*p),
      work:`(x + y)² = x² + 2xy + y², so x² + y² = ${s}² − 2 × ${p} = ${s*s-2*p}.`,
      wrong:[[String(s*s),'square',`${s}² is (x + y)². It includes an extra 2xy.`],
        [String(s*s-p),'square',`The middle term is 2xy. This takes away only one xy.`],
        [String(s*s+2*p),'sign',`2xy has to be subtracted here. This adds it.`]]};
  },
  addPowers(){
    const k=R(3,5),a=R(2,9),list=Array(k).fill(`${k}^${a}`).join(' + ');
    return {v:{k,a},prompt:`Which is equal to ${list}?`,answer:`${k}^${a+1}`,
      work:`There are ${k} copies of ${k}^${a}. That is ${k} × ${k}^${a} = ${k}^${a+1}.`,
      wrong:[[`${k}^${k*a}`,'exp',`Exponents are added when powers are multiplied. These powers are being added.`],
        [`${k*k}^${a}`,'square',`The bases cannot be combined across a sum. ${k*k}^${a} means ${k}^${a} × ${k}^${a}.`],
        [`${k*k}^${k*a}`,'exp',`This changes both the base and the exponent. Adding equal powers only multiplies by how many there are.`]]};
  },
  powerOfPower(){
    const k=from([2,3,5,7]),a=R(2,6),b=R(2,6),c=R(2,9);
    return {v:{a,b,c},prompt:`If (${k}^${a})^${b} × ${k}^${c} = ${k}^n, what is n?`,answer:String(a*b+c),
      work:`A power of a power multiplies: ${a} × ${b} = ${a*b}. Multiplying powers adds: ${a*b} + ${c} = ${a*b+c}.`,
      wrong:[[String(a+b+c),'exp',`${a} + ${b} + ${c} adds where the brackets call for multiplying.`],
        [String(a*b*c),'exp',`${a} × ${b} × ${c} multiplies the last exponent. Multiplying two powers adds their exponents.`],
        [String(a*b),'stop',`${a*b} is the exponent of the first part only.`]]};
  },
  workTogether(){
    const [a,b]=from([[3,6],[4,12],[6,12],[10,15],[20,30],[6,30],[12,24],[15,30],[12,36],[20,60]]),t=a*b/(a+b);
    return {v:{a,b},prompt:`One pump fills a tank in ${a} hours. Another fills it in ${b} hours. Working together, how many hours do they take?`,answer:String(t),
      work:`In one hour they fill 1/${a} + 1/${b} = 1/${t} of the tank, so the job takes ${t} hours.`,
      wrong:[[String(a+b),'rate',`${a} + ${b} would be slower than either pump alone.`],
        [String((a+b)/2),'avgavg',`The average time is longer than the faster pump needs by itself.`],
        [String((a+b)/4),'rate',`Halving the average time works only if both pumps are equally fast.`]]};
  },
  compareKind(){
    const n=R(2,9),x='x';
    const [given,A,B,key,why,work]=from([
      ['x > 0',`x² + ${n}`,`x + ${n}`,3,{0:'True for 2, 3, 4… but x could be ½, and (½)² is smaller than ½.',1:'True for fractions between 0 and 1. For x = 2, Quantity A is greater.',2:'Equal when x = 1. Other values break it.'},'x = 2 makes A greater. x = ½ makes B greater.'],
      ['x is a real number',`${n+1}x`,`${n}x`,3,{0:'True for positive x. If x is negative, the bigger multiple is the smaller number.',1:'True for negative x. For x = 1, Quantity A is greater.',2:'Equal only when x = 0.'},'x = 1 makes A greater. x = −1 makes B greater.'],
      ['x is an integer greater than 1',`x² + ${n}`,`x + ${n}`,0,{1:'That needs a fraction between 0 and 1. The question allows only integers above 1.',2:'That needs x = 0 or x = 1. Both are ruled out.',3:'Fractions and negatives would change the answer, but the question rules them out.'},'For any integer above 1, x² is greater than x, and adding the same number keeps the order.'],
      ['0 < x < 1',`${n}x²`,`${n}x`,1,{0:'Squaring makes numbers above 1 bigger. A number between 0 and 1 gets smaller.',2:'That needs x = 0 or x = 1. Both are ruled out.',3:'Every x allowed here is a fraction between 0 and 1, so the answer never changes.'},'Try x = ½: x² = ¼, which is smaller. The same holds for every number between 0 and 1.']
    ]);
    return {v:{given,A,B,x},prompt:`Given: ${given}.\nQuantity A: ${A}\nQuantity B: ${B}`,answer:comparison[key],work,wrong:Object.entries(why).map(([i,text])=>[comparison[i],'assume',text]),fixed:true};
  }
};
const raised=text=>text.replace(/\^(\d+|n)/g,(_,e)=>[...e].map(c=>c==='n'?'ⁿ':'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join(''));
function makeTrap(type){
  for(;;){
    const q=trapTypes[type]();
    if(!q)continue;
    const values=[q.answer,...q.wrong.map(w=>w[0])];
    if(new Set(values).size!==4)continue; // two mistakes gave the same number, so the choice would not identify one
    q.type=type;q.prompt=raised(q.prompt);q.work=raised(q.work);
    q.options=[{value:raised(q.answer)},...q.wrong.map(([value,mistake,why])=>({value:raised(value),mistake,why:raised(why)}))];
    if(q.fixed)q.options.sort((a,b)=>comparison.indexOf(a.value)-comparison.indexOf(b.value));
    else for(let i=3;i>0;i--){const j=R(0,i);[q.options[i],q.options[j]]=[q.options[j],q.options[i]];}
    return q;
  }
}
// Which mistakes each type can catch. Sampling covers types whose choices vary.
const trapReach=Object.fromEntries(Object.keys(trapTypes).map(type=>[type,[...new Set(makeTrap(type).wrong.map(w=>w[1]))]]));
const trapGaps=[3,7,21];
const beaten=s=>s.streak>=2;
function recordTrap(state,q,choice,now=Date.now()){
  if(choice.mistake){
    const s=state[choice.mistake] ||= {caught:0,streak:0,round:0};
    s.caught++;s.streak=0;s.round=0;s.due=now;
    return;
  }
  for(const id of new Set(q.wrong.map(w=>w[1]))){
    const s=state[id];
    if(!s||s.due>now)continue;
    s.streak++;
    if(beaten(s)){s.due=now+trapGaps[Math.min(s.round,2)]*86400000;s.round++;}
  }
}
function dueTraps(now=Date.now()){
  const state=learner.traps||{};
  return Object.keys(mistakes).filter(id=>state[id]?.due<=now).sort((a,b)=>state[b].caught-state[a].caught);
}
// A short route that offers every mistake at least once.
function trapCheckTypes(){
  const left=new Set(Object.keys(mistakes)),order=Object.keys(trapTypes).sort(()=>Math.random()-.5),chosen=[];
  while(chosen.length<12){
    const gain=type=>trapReach[type].filter(id=>left.has(id)).length;
    const next=order.filter(type=>!chosen.includes(type)).sort((a,b)=>gain(b)-gain(a))[0];
    chosen.push(next);
    trapReach[next].forEach(id=>left.delete(id));
  }
  return left.size?trapCheckTypes():chosen.sort(()=>Math.random()-.5);
}
function trapNepali(id){
  const note=element('details','','trap-nepali');
  note.open=learner.language==='English + Nepali';
  const summary=element('summary','नेपालीमा पढ्नुहोस्'),text=element('p',mistakes[id].nepali);
  summary.lang=text.lang='ne';
  note.append(summary,text);
  return note;
}
function askTrap(q,heading,next){
  go('Traps',()=>{
    const card=element('article','','trap-question'),form=element('form'),fields=element('fieldset');
    card.append(button('Back to my traps',()=>go('Traps')),element('p',heading,'label'));
    fields.append(element('legend',q.prompt));
    let pickedIndex=-1;
    q.options.forEach((option,i)=>{
      const label=element('label','','choice'),input=element('input');
      input.type='radio';input.name='trap';
      input.addEventListener('change',()=>{pickedIndex=i;});
      label.append(input,element('span',option.value));fields.append(label);
    });
    const actions=element('div','','actions'),submit=element('button','Check answer','primary'),feedback=element('div','','trap-result');
    feedback.setAttribute('aria-live','polite');
    actions.append(submit);form.append(fields,actions,feedback);card.append(form);main.append(card);
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(fields.disabled)return;
      const choice=q.options[pickedIndex];
      if(!choice){feedback.textContent='Choose an answer first.';return;}
      fields.disabled=true;
      recordTrap(learner.traps ||= {},q,choice);
      save();
      const verdict=element('section','','trap-verdict '+(choice.mistake?'caught':'clear'));
      if(choice.mistake){
        const m=mistakes[choice.mistake];
        verdict.append(element('h2',m.name),element('p',choice.why),element('p',m.fix),trapNepali(choice.mistake));
      }else verdict.append(element('h2','Correct. You avoided every trap.'));
      const map=element('dl','','trap-map');
      q.options.forEach((option,i)=>{
        const row=element('div','',option.mistake?'':'right');
        const value=element('dt',option.value);
        if(i===pickedIndex)value.append(element('small','Your answer'));
        const detail=element('dd');
        detail.append(element('b',option.mistake?mistakes[option.mistake].name:'Correct answer'),element('span',option.mistake?option.why:q.work));
        row.append(value,detail);map.append(row);
      });
      feedback.replaceChildren(verdict,element('h3','Where each answer comes from'),map);
      actions.replaceChildren(...next(choice));
      feedback.after(actions);
      actions.querySelector('.primary').focus({preventScroll:true});
      feedback.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
    });
  });
}
function trapCheck(types=trapCheckTypes(),index=0,caught=[]){
  askTrap(makeTrap(types[index]),`Question ${index+1} of ${types.length}`,choice=>{
    if(choice.mistake)caught.push(choice.mistake);
    return [button(index+1<types.length?'Next question':'See my traps',()=>index+1<types.length?trapCheck(types,index+1,caught):go('Traps',()=>trapsView(caught)),true)];
  });
}
function drillTrap(id,last=''){
  const types=Object.keys(trapReach).filter(type=>trapReach[type].includes(id));
  const type=from(types.length>1?types.filter(t=>t!==last):types);
  askTrap(makeTrap(type),'Beat this trap: '+mistakes[id].name,()=>{
    const s=learner.traps?.[id],done=s&&beaten(s)&&s.due>Date.now();
    const again=button(done?'Practice it again':'Same trap, new numbers',()=>drillTrap(id,type),!done);
    return done?[button('Trap beaten. See my traps',()=>go('Traps'),true),again]:[again,button('See my traps',()=>go('Traps'))];
  });
}
function trapStatus(s,now=Date.now()){
  if(!s)return 'Has not caught you yet';
  const times=s.caught===1?'Caught you once':`Caught you ${s.caught} times`;
  if(s.due>now)return times+'. Beaten for now, back in '+Math.ceil((s.due-now)/86400000)+' days';
  if(beaten(s))return times+'. Ready for a repeat check';
  return times+(s.streak?'. One more correct answer beats it':'. Two correct answers in a row beat it');
}
function trapsView(result){
  const state=learner.traps||{},due=dueTraps();
  const intro=element('section','','trap-intro');
  intro.append(element('h1',result?(new Set(result).size?`${new Set(result).size} ${new Set(result).size===1?'trap':'traps'} caught you`:'No trap caught you this time'):'Find the mistake behind your wrong answers'),
    element('p',result?`You avoided them on ${12-result.length} of 12 questions. Start with the first trap in the list and beat it with new numbers.`:'Every wrong choice here comes from one specific mistake. Your answer shows which mistake you made, and you practice that one with new numbers until it stops working on you.'));
  const actions=element('div','','actions');
  const check=button(Object.keys(state).length?'Take a new 12-question check':'Find my traps: 12 questions',()=>trapCheck(),!due.length);
  if(due.length)actions.append(button('Beat my next trap',()=>drillTrap(due[0]),true));
  actions.append(check);intro.append(actions);main.append(intro);
  const order=[...due,...Object.keys(mistakes).filter(id=>!due.includes(id)).sort((a,b)=>(state[b]?.caught||0)-(state[a]?.caught||0))];
  const list=element('ul','','trap-list');
  for(const id of order){
    const row=element('li','',due.includes(id)?'due':state[id]?'beaten':''),text=element('div'),drill=button('Practice',()=>drillTrap(id));
    text.append(element('b',mistakes[id].name),element('small',trapStatus(state[id])));
    drill.setAttribute('aria-label','Practice '+mistakes[id].name);
    row.append(text,drill);list.append(row);
  }
  main.append(element('h2','The 17 traps'),list);
}
function trapCard(){
  const due=dueTraps(),card=element('section','','card trap-card'),actions=element('div','','actions');
  actions.append(due.length?button('Beat my next trap',()=>drillTrap(due[0]),true):button('Find my traps',()=>trapCheck(),true),button('See all traps',()=>go('Traps')));
  card.append(element('h2',due.length?`${due.length} ${due.length===1?'trap':'traps'} to beat`:'Which mistake is costing you points?'),
    element('p',due.length?'Next: '+mistakes[due[0]].name.toLowerCase()+'.':'Answer 12 Quant questions. Each wrong choice shows exactly which mistake you made.'),actions);
  return card;
}
