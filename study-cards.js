'use strict';
// Turns the learner's own book into cards, in the browser. Every card quotes the book or the vocabulary deck.
const studyStop=new Set('about above after again against also although among another because been before being below between both cannot could does doing down during each either else even ever every first from further have having here however into itself just like made make many might more most much must neither never often only other others ought over perhaps quite rather same shall should since some still such than that their them themselves then there therefore these they this those though through thus together under until upon used using very want well were what when where whether which while whom whose will with within without would your yours page chapter figure table example examples question questions answer answers'.split(' '));
const studyWords=text=>text.toLowerCase().match(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu)||[];
const keyWords=text=>studyWords(text).filter(w=>w.length>3&&!studyStop.has(w));
const looksLikeCode=text=>/^\[\d|https?:|www\.|doi\.org|[{}$<>\\|]|[!=]=|\w\(\w*\)|\w=\w/.test(text);
const middle=list=>[...list].sort((a,b)=>a-b)[list.length>>1]||0;
function studySentences(text){
  const out=[];
  for(const part of text.split(/(?<=[.!?।]["”’)]*)\s+(?=["“‘(]*[\p{Lu}\p{N}\p{Script=Devanagari}])/u)){
    const last=out.at(-1);
    if(last&&/(?:\b(?:Mr|Mrs|Ms|Dr|Er|Prof|St|vs|Fig|No|pp?|e\.g|i\.e|etc|cf)|\b\p{Lu})\.$/u.test(last))out[out.length-1]=last+' '+part;
    else out.push(part);
  }
  return out;
}
// "Tycoon (n): A wealthy person" or "candor - honesty". Used only on pages that hold several such lines.
function wordEntry(line){
  const m=/^[^\p{L}]*([\p{L}][\p{L}\p{M}'’-]*(?: [\p{L}\p{M}'’-]+){0,2})\s*(?:[([][^)\]]{1,14}[)\]])?\s*(?::|\s=\s|–|—|\s-\s)\s*(\S.{2,220})$/u.exec(line);
  return m&&!looksLikeCode(line)&&!/^(note|example|answer|question|tip|figure|table|source|part|chapter|section|step|quantity [ab])\b/i.test(m[1])?[m[1].trim(),m[2].trim()]:null;
}
// pages: one array of lines per page, each {text,h: letter height,gap: distance from the line above}.
function studyBlocks(pages){
  const lines=pages.flat(),body=middle(lines.flatMap(l=>Array(Math.ceil(l.text.length/20)).fill(l.h)))||1,gap=middle(lines.filter(l=>l.gap>0).map(l=>l.gap))||1;
  const plain=text=>text.replace(/[\d\W_]+/gu,' ').trim().toLowerCase(),edges=new Map();
  const isEdge=(page,i)=>i<2||i>=page.length-2;
  for(const page of pages)for(const text of new Set(page.filter((_,i)=>isEdge(page,i)).map(l=>plain(l.text))))edges.set(text,(edges.get(text)||0)+1);
  const often=Math.max(3,pages.length*.2),blocks=[],entries=[];
  pages.forEach((page,p)=>{
    const kept=page.filter((l,i)=>!/(?:\.\s?){5,}/.test(l.text)&&!(isEdge(page,i)&&(/^\W*(?:page\s*)?[\divxlc]+\W*(?:of\s*\d+)?\W*$/i.test(l.text)||(plain(l.text)&&edges.get(plain(l.text))>=often))));
    const list=kept.filter(l=>wordEntry(l.text)).length>=Math.max(4,kept.length*.25);
    kept.forEach((l,i)=>{
      const apart=l.gap>gap*1.3||(i===0&&!/[.,;]$/.test(l.text)),caps=l.text===l.text.toUpperCase();
      const heading=/\p{L}{3}/u.test(l.text)&&!/[=√∑]/.test(l.text)&&l.text.length<=90&&(l.h>body*1.18||(caps&&/^(CHAPTER|UNIT|LESSON|SECTION|PART) (\d+|[IVXL]+)\b/.test(l.text))||(l.gap>gap*1.3&&/^(Chapter|Unit|Lesson|Section|Part)\s+(\d+|[IVXL]+)\s*(?:$|[:.–—-]|\p{Lu})/u.test(l.text))||(apart&&/^\d+(\.\d+)+\.?\s+\p{Lu}/u.test(l.text)&&!/[.]$/.test(l.text)));
      const entry=!heading&&list&&wordEntry(l.text),last=blocks.at(-1);
      if(entry){entries.push([...entry,p+1]);blocks.push({page:p+1,entry:true,text:l.text});return;}
      if(last?.entry&&i&&!heading&&/^[\p{Ll}(]/u.test(l.text)&&l.gap<=gap*1.5){last.text+=' '+l.text;entries.at(-1)[1]+=' '+l.text;return;}
      const carry=last&&!last.entry&&!/^[•▪●○*]/.test(l.text)&&!!last.heading===heading&&(i===0?!heading&&!/[.!?:।]["”’)]*$/u.test(last.text):l.gap<=gap*1.5);
      if(carry)last.text=/\p{Ll}-$/u.test(last.text)&&/^\p{Ll}/u.test(l.text)?last.text.slice(0,-1)+l.text:last.text+' '+l.text;
      else blocks.push({page:p+1,...(heading?{heading:true}:{}),text:l.text});
    });
  });
  return {blocks,entries};
}
function studySections(blocks){
  const out=[];let now=null;
  const size=s=>s.blocks.reduce((n,b)=>n+studyWords(b.text).length,0);
  for(const b of blocks){
    if(!now||(b.heading&&size(now)>=60)||(!b.heading&&size(now)>=700)){
      now={title:b.heading?b.text:'',from:b.page,blocks:[]};out.push(now);
      if(b.heading)continue;
    }else if(b.heading&&!now.title&&!now.blocks.length){now.title=b.text;continue;}
    now.blocks.push(b);now.to=b.page;
  }
  return out.filter(s=>s.blocks.length).map(s=>({...s,title:s.title||(s.from===s.to?'Page '+s.from:'Pages '+s.from+' to '+s.to)}));
}
const deckByTerm=new Map(targetCards.filter(c=>c.term.length>3).map(c=>[c.term,c]));
function deckWord(word){
  const forms=[word];
  for(const [end,...swaps] of [['ies','y'],['es',''],['s',''],['ied','y'],['ed','','e'],['ing','','e'],['ly','']])if(word.endsWith(end)&&word.length>end.length+3)forms.push(...swaps.map(x=>word.slice(0,-end.length)+x));
  return deckByTerm.get(forms.find(f=>deckByTerm.has(f)));
}
const cardKey=text=>{let h=5381;for(const c of text)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36);};
function makeStudy(pages){
  const {blocks,entries}=studyBlocks(pages),sections=studySections(blocks),spread=new Map(),total=new Map(),cards=[],words=new Map(),blanks=new Map();
  for(const s of sections){
    s.sentences=s.blocks.filter(b=>!b.heading&&!b.entry).flatMap(b=>studySentences(b.text).map(text=>({text,page:b.page})));
    const seen=keyWords(s.sentences.map(x=>x.text).join(' '));
    s.count=new Map();for(const w of seen){s.count.set(w,(s.count.get(w)||0)+1);total.set(w,(total.get(w)||0)+1);}
    for(const w of s.count.keys())spread.set(w,(spread.get(w)||0)+1);
  }
  for(const [term,meaning,page] of entries)if(!words.has(term.toLowerCase()))words.set(term.toLowerCase(),{term,meaning,page,own:true});
  for(const s of sections){
    const weight=w=>(s.count.get(w)||0)*Math.log(1+sections.length/spread.get(w));
    const repeated=[...s.count].filter(([,n])=>n>1).map(([w])=>w).sort((a,b)=>weight(b)-weight(a));
    s.terms=repeated.slice(0,5);
    const usable=s.sentences.map((x,i)=>({...x,i,n:studyWords(x.text).length})).filter(x=>x.n>=7&&x.n<=45&&!looksLikeCode(x.text)&&/[.!।]["”’)]*$/u.test(x.text));
    for(const x of usable){
      const keys=new Set(keyWords(x.text));
      x.score=[...keys].reduce((n,w)=>n+weight(w),0)/Math.sqrt(x.n)*(x.i===0?1.25:1)*(/\b(is called|are called|means|is defined|refers to|therefore|in general|always|never|important|must|key)\b/i.test(x.text)?1.3:1);
    }
    const seen=new Set();
    s.key=usable.sort((a,b)=>b.score-a.score).filter(x=>!seen.has(x.text)&&seen.add(x.text)).slice(0,Math.min(4,Math.max(2,Math.round(s.sentences.length/8)))).sort((a,b)=>a.i-b.i).map(({text,page})=>({text,page}));
    for(const {text,page} of s.sentences){
      const m=/^(?:An?\s+|The\s+)?([\p{L}][\p{L}\p{M}'’-]*(?: [\p{L}\p{M}'’-]+){0,3}?) (?:(?:is|are) (?:an?|the|any|called|defined as)|means|refers to) /u.exec(text);
      if(m&&!looksLikeCode(text)&&studyWords(text).length<=45&&!/^(it|this|that|there|these|those|he|she|they|we|you|i|what|which|who|here|one|if|when|as|in|for|but|and|so|each|all|some|to|by|at|on|its|his|her|their|our|my)\b/i.test(m[1]))cards.push({front:'What does the book say about “'+m[1]+'”?',back:text,page});
      for(const w of new Set(studyWords(text))){
        // Skip names such as August, which are not the deck's word.
        const hit=(text.includes(w)||text.toLowerCase().startsWith(w))&&deckWord(w);
        if(hit&&!words.has(hit.term))words.set(hit.term,{term:hit.term,meaning:hit.senses.join('; '),sentence:text.length<=400?text:'',page});
      }
    }
    for(const {text,page} of s.key){
      const word=s.terms.find(t=>studyWords(text).includes(t)&&(blanks.get(t)||0)<3);
      if(!word||cards.some(c=>c.back===text))continue;
      blanks.set(word,(blanks.get(word)||0)+1);
      const blank=new RegExp('(?<![\\p{L}\\p{M}])'+word+'(?![\\p{L}\\p{M}])','giu');
      cards.push({front:'Fill in the missing word: '+text.replace(blank,'_____'),back:text.match(blank)[0]+'. '+text,page});
    }
    delete s.count;delete s.sentences;
  }
  for(const [w,n] of total)if(total.has(w+'s')){total.set(w,n+total.get(w+'s'));total.delete(w+'s');}
  const count=blocks.reduce((n,b)=>n+studyWords(b.text).length,0);
  return {version:1,pages:pages.length,words:count,sections,cards,
    topics:[...total].filter(([,n])=>n>2).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([w,n])=>[w,n]),
    vocab:[...words.values()]};
}
function textPages(text){
  const pages=[[]];let size=0,blank=true;
  // Project Gutenberg files wrap the book in licence text and mark italics with underscores.
  text=text.replace(/^[\s\S]*?\*\*\* ?START OF TH[^\n]*\n/,'').replace(/\n\*\*\* ?END OF TH[\s\S]*$/,'').replace(/_([^_\n]+)_/g,'$1');
  for(const raw of text.replace(/\r\n?/g,'\n').split('\n')){
    const line=raw.trim();
    if(!line){blank=true;continue;}
    if(blank&&size>2500){pages.push([]);size=0;}
    const mark=/^#{1,4}\s+/.exec(line);
    pages.at(-1).push({text:line.replace(/^#{1,4}\s+/,''),h:mark?2:1,gap:blank?3:1});size+=line.length;blank=false;
  }
  return pages;
}
async function pdfPages(blob,progress){
  const pdf=await import('./vendor/pdfjs/pdf.min.mjs');
  pdf.GlobalWorkerOptions.workerSrc='./vendor/pdfjs/pdf.worker.min.mjs';
  const task=pdf.getDocument({data:await blob.arrayBuffer()}),doc=await task.promise,pages=[];
  try{
    for(let n=1;n<=doc.numPages;n++){
      if(n%5===1)progress(n,doc.numPages);
      const page=await doc.getPage(n),lines=[];let line=null,y=null,end=0;
      for(const item of (await page.getTextContent()).items){
        if(!item.str)continue;
        const [, , , ,x,top]=item.transform,h=item.height||line?.h||1;
        if(!item.str.trim()){if(line)line.text+=' ';continue;}
        if(!line||Math.abs(top-y)>Math.max(h,line.h)*.6){line={text:'',h,gap:y===null?0:Math.abs(y-top)};lines.push(line);y=top;}
        else if(x-end>h*.2)line.text+=' ';
        line.text+=item.str;line.h=Math.max(line.h,h);end=x+item.width;
      }
      for(const l of lines)l.text=l.text.replace(/\s+/g,' ').trim();
      pages.push(lines.filter(l=>l.text));page.cleanup();
    }
  }finally{await task.destroy();}
  return pages;
}
const cardState=(b,card)=>b.cards?.[cardKey(card.front||card.term)];
const bookCardsDue=b=>Object.values(b.cards||{}).filter(c=>missDue(c)).length;
let studyTab='summary';
function studyArea(b){
  const area=element('section','','study-area');
  const draw=async()=>{
    let study,blob;
    try{[study,blob]=await Promise.all([libraryFiles('readonly',s=>s.get(b.id+':study')),libraryFiles('readonly',s=>s.get(b.id))]);}catch{}
    if(!blob&&!study)return area.replaceChildren();
    if(study)return showStudy(b,study,area,make);
    if(blob.type.startsWith('image/'))return area.replaceChildren(element('h2','Study cards'),element('p','Cards need text, and an image has none that this page can read. Add a PDF or text file to get them.'));
    area.replaceChildren(element('h2','Study cards'),element('p','Turn this book into summary cards, flashcards, word cards and an easy-reading view. It happens in this browser, and nothing is uploaded.'),button('Make study cards',make,true));
  };
  async function make(){
    const status=element('p');status.setAttribute('role','status');status.textContent='Reading the book…';
    area.replaceChildren(element('h2','Study cards'),status);
    try{
      const blob=await libraryFiles('readonly',s=>s.get(b.id));
      if(!blob)throw new Error('missing');
      const pages=blob.type==='text/plain'?textPages(await blob.text()):await pdfPages(blob,(n,all)=>{status.textContent='Reading page '+n+' of '+all+'…';});
      const letters=pages.flat().reduce((n,l)=>n+l.text.length,0);
      if(letters<100||letters/pages.length<25){
        status.textContent='This file has almost no text. It is probably a scan, which is a picture of each page. Run it through a text recognition (OCR) tool, then add the new file.';
        return;
      }
      status.textContent='Making cards…';await new Promise(r=>setTimeout(r));
      const study=makeStudy(pages);
      await libraryFiles('readwrite',s=>s.put(study,b.id+':study'));
      showStudy(b,study,area,make);
    }catch(error){
      status.textContent=error?.name==='PasswordException'?'This PDF has a password. Save a copy without one, then add that copy.':'The book could not be turned into cards. The file may be damaged, or this browser may be too old. Try a current version of Chrome, Edge or Firefox.';
      area.append(button('Try again',make));
    }
  }
  draw();return area;
}
function showStudy(b,study,area,remake){
  const tabs=element('div','','library-controls'),panel=element('div'),minutes=Math.max(1,Math.round(study.words/200));
  const own=study.vocab.filter(w=>w.own).length,found=study.vocab.length-own;
  const facts=element('div','','card study-facts');
  facts.append(element('h3','Insights'),element('p',study.pages+(study.pages===1?' page, ':' pages, ')+study.words.toLocaleString('en-US')+' words. About '+(minutes<90?minutes+(minutes===1?' minute':' minutes'):Math.round(minutes/60)+' hours')+' to read.'));
  if(study.topics.length)facts.append(element('p','It talks most about: '+study.topics.map(([w,n])=>w+' ('+n+')').join(', ')+'.'));
  facts.append(element('p',(own?own+' words come from the book’s own word list. ':'')+found+' GRE words from your vocabulary deck appear in it.'));
  const views={summary:['Summary cards',summaryCards],cards:['Flashcards ('+study.cards.length+')',(p)=>cardRound(b,study.cards,p,'flashcards')],words:['Words ('+study.vocab.length+')',(p)=>cardRound(b,study.vocab,p,'words')],read:['Easy read',easyRead]};
  const draw=()=>{
    tabs.replaceChildren(...Object.entries(views).map(([id,[label]])=>{const t=button(label,()=>{studyTab=id;draw();},id===studyTab);t.setAttribute('aria-pressed',String(id===studyTab));return t;}));
    panel.replaceChildren();views[studyTab][1](panel);
  };
  function summaryCards(p){
    p.append(element('p','The most important sentences in each part, quoted from the book.','muted'));
    const grid=element('div','','study-grid');let shown=0;
    const list=study.sections.map((s,i)=>[s,i]).filter(([s])=>s.key.length),more=button('Show more cards',add);
    function add(){
      for(const [s,i] of list.slice(shown,shown+12)){
        const card=element('section','','card'),points=element('ul');
        for(const k of s.key)points.append(element('li',k.text));
        card.append(element('small',s.from===s.to?'Page '+s.from:'Pages '+s.from+' to '+s.to),element('h3',s.title),points);
        if(s.terms.length)card.append(element('p','Key words: '+s.terms.join(', '),'muted'));
        const read=button('Read this part',()=>{b.readAt=i;save();studyTab='read';draw();panel.scrollIntoView();});
        read.setAttribute('aria-label','Read this part: '+s.title);card.append(read);grid.append(card);
      }
      shown+=12;more.hidden=shown>=list.length;
    }
    add();p.append(list.length?grid:element('p','No full sentences were found to summarize. Try the word cards.'),more);
  }
  function easyRead(p){
    const at=Math.min(b.readAt||0,study.sections.length-1),s=study.sections[at];
    if(!s)return p.append(element('p','There is nothing to read here.'));
    const text=element('article','','easy-read'),meaning=element('p','Press an underlined word to see its meaning.','word-meaning'),keys=new Set(s.key.map(k=>k.text));
    meaning.setAttribute('role','status');
    const move=n=>{b.readAt=at+n;save();draw();panel.scrollIntoView();};
    const nav=()=>{const row=element('div','','actions');if(at)row.append(button('Previous part',()=>move(-1)));if(at<study.sections.length-1)row.append(button('Next part',()=>move(1),true));return row;};
    const words=(sentence,box)=>{
      for(const bit of sentence.split(/([\p{L}\p{M}'’-]+)/u)){
        const hit=deckWord(bit.toLowerCase());
        if(hit){const w=button(bit,()=>{meaning.replaceChildren(element('b',hit.term),': '+hit.senses.join('; '));});w.className='deck-word';box.append(w);}else box.append(bit);
      }
      box.append(' ');
    };
    text.append(element('p','Part '+(at+1)+' of '+study.sections.length+', page '+s.from,'label'),element('h3',s.title));
    for(const block of s.blocks){
      if(block.heading){text.append(element('h4',block.text));continue;}
      const list=studySentences(block.text);
      for(let i=0;i<list.length;i+=3){
        const para=element('p');
        for(const sentence of list.slice(i,i+3)){const box=element(keys.has(sentence)?'mark':'span');words(sentence,box);para.append(box);}
        text.append(para);
      }
    }
    p.append(element('p','Short paragraphs, with key sentences highlighted.','muted'),meaning,text,nav());
  }
  const redo=button('Make the cards again',remake);
  draw();area.replaceChildren(element('h2','Study cards'),facts,tabs,panel,redo);
}
function cardRound(b,cards,panel,kind){
  const due=cards.filter(c=>{const s=cardState(b,c);return s&&missDue(s);}),fresh=cards.filter(c=>!cardState(b,c));
  const learned=cards.filter(c=>cardState(b,c)?.step>=2).length,round=[...due,...fresh].slice(0,10),again=new Set();
  if(!cards.length)return panel.append(element('p',kind==='words'?'No words from your vocabulary deck or a word list were found in this book.':'This book has no definitions or key sentences that make good flashcards. Try the word cards.'));
  const status=element('p',cards.length+(cards.length===1?' card, ':' cards, ')+learned+' known well, '+due.length+' due today.','muted'),box=element('div');
  panel.append(status,box);let at=0;
  const show=focus=>{
    const card=round[at];
    if(!card){
      const left=cards.some(c=>{const s=cardState(b,c);return !s||missDue(s);});
      box.replaceChildren(element('p',round.length?'Round finished. Cards you knew return in a few days, and the rest return tomorrow.':'Nothing is due. New reviews appear here when it is time.'));
      if(left)box.append(button('Next 10 cards',()=>{panel.replaceChildren();cardRound(b,cards,panel,kind);},true));
      return;
    }
    const face=element('section','','vocab-card study-card'),front=element('h3',card.front||card.term,card.term?'vocab-word':''),back=element('div'),actions=element('div','','actions');
    face.tabIndex=-1;
    const grade=right=>{
      if(!again.has(card)){const state=(b.cards ||= {})[cardKey(card.front||card.term)] ||= {step:0};gradeMiss(state,right);save();}
      if(!right){again.add(card);round.push(card);}
      at++;show(true);
    };
    const turn=button('Show the answer',()=>{
      back.append(element('p',card.back||card.meaning,'card-back'));
      if(card.sentence)back.append(element('p','In the book: “'+card.sentence+'”'));
      back.append(element('small',(card.term?(card.own?'From the book’s word list, page ':'Meaning from your vocabulary deck. Found on page '):'Page ')+card.page));
      const knew=button('I knew it',()=>grade(true),true);actions.replaceChildren(knew,button('Still learning',()=>grade(false)));knew.focus();
    },true);
    actions.append(turn);back.setAttribute('aria-live','polite');
    face.append(element('p','Card '+(at+1)+' of '+round.length,'label'),front,back,actions);box.replaceChildren(face);
    if(focus)turn.focus();
  };
  show(false);
}
function cardsDueCard(){
  const books=(learner.library||[]).filter(b=>bookCardsDue(b));
  if(!books.length)return [];
  const card=element('section','','card');card.append(element('h2','Book cards to review'));
  for(const b of books)card.append(button(b.title+': '+bookCardsDue(b)+' due',()=>{studyTab='cards';openLibraryBook(b.id);}));
  return [card];
}
