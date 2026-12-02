import {personalReport} from './chronicler-save-921.js';
import {playerPageSize,viewPages} from './view-pages-921.js';
import {hallConversation} from './living-world-data-921.js';
import {campaignDay,campaignPosition,recordedCampaign} from './authored-campaign-921.js';
import {deedRecord,validWeek,periodLabel} from './living-chronicle-921.js';
import {openBookAI} from './book-ai-921.js';
import {storyNodes} from './story-921.js';
import {chapterNodes} from './beyond-921.js';
import {chronKey} from './core-921.js';
export const worldBookTitle='Kroniki Zapomnianych Dróg';
export const personalBookTitle='Księga Wędrowca';
export function normalizeBook(d){if(d.book===undefined)d.book={version:1,started:null,chapters:[]};const b=d.book;if(!b||b.version!==1||!(b.started===null||validDay(b.started)))throw Error('book');if(b.chapters===undefined)b.chapters=[];if(!Array.isArray(b.chapters)||new Set(b.chapters.filter(c=>c?.sourceWeek!==undefined).map(c=>c.sourceWeek)).size!==b.chapters.filter(c=>c?.sourceWeek!==undefined).length||b.chapters.length>1000||new Set(b.chapters.map(c=>c?.week)).size!==b.chapters.length||b.chapters.some(c=>!validDay(c?.week)||(c.sourceWeek!==undefined&&!validWeek(c.sourceWeek))||typeof c.title!=='string'||!c.title.trim()||c.title.length>100||typeof c.prose!=='string'||!c.prose.trim()||c.prose.length>2500))throw Error('book chapters');return b}
export function saveBookChapter(d,c){const b=normalizeBook(d);if(b.chapters.length>=1000||b.chapters.some(x=>x.week===c.week||(c.sourceWeek!==undefined&&x.sourceWeek===c.sourceWeek)))return false;b.chapters.push({week:c.week,title:c.title,prose:c.prose,...(c.sourceWeek!==undefined?{sourceWeek:c.sourceWeek}:{})});normalizeBook(d);return true}
function validDay(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+'T00:00:00Z');return Number.isFinite(+d)&&d.toISOString().slice(0,10)===s}
const dayNumber=s=>Date.parse(s+'T00:00:00Z')/86400000;
export function cycle(d,now=Date.now()){const start=d.book?.started,today=chronKey(now);if(!start)return {started:null,day:0,active:0,ritualDays:0,finished:false};const elapsed=Math.max(0,dayNumber(today)-dayNumber(start)+1),end=dayNumber(start)+65,days=new Set(),rituals=new Set();for(const l of d.log||[]){if(!Number.isFinite(l.time)||l.time>now)continue;const k=chronKey(l.time),n=dayNumber(k);if(n<dayNumber(start)||n>end)continue;days.add(k);if(l.id.startsWith('ritual:'))rituals.add(k)}return {started:start,day:Math.min(66,elapsed),active:days.size,ritualDays:rituals.size,finished:elapsed>=67}}
export function startCycle(d,now=Date.now()){const b=normalizeBook(d);if(b.started!==null)return false;b.started=chronKey(now);return true}
// All authored branches currently reconverge. Never include unreached nodes or unchosen flags.
function readPath(nodes,start,state){const chapters=[],seen=new Set();let id=start,day=null;while(id&&!seen.has(id)){seen.add(id);const n=nodes[id];if(!n)break;const here=id===state.node;let count=here&&!state.finished?state.line: n.lines.length;if(count>0){if(day!==n.day){chapters.push({title:'Dzień '+n.day,paragraphs:[]});day=n.day}const out=chapters.at(-1).paragraphs;for(let i=0;i<count;i++)out.push(n.speakers[i]==='Narrator'?n.lines[i]:'— '+n.lines[i]+' — '+n.speakers[i]+'.');if(!here||state.finished){const choice=n.choices.find(c=>c.flag&&state.flags.includes(c.flag))||(n.choices.length===1?n.choices[0]:null);if(choice?.flag)out.push('Wybór Wędrowca: '+choice.label)}}if(here)break;const choice=n.choices.find(c=>c.flag&&state.flags.includes(c.flag))||(n.choices.every(c=>c.to===n.choices[0].to)?n.choices[0]:null);if(!choice||choice.end)break;id=choice.to}return chapters}
export function worldBook(d){
 const story=d.storyWorld, chapter=d.beyond?.chapter;
 if(!story)return [];
 const authored=d.authoredCampaign;
 const chapters=authored?recordedCampaign(authored):[];
 const legacy=!authored||campaignPosition(authored)==='day-two-handoff'?readPath(storyNodes,authored?'firstContract':'arrival',story):[];
 for(const page of legacy){
  const previous=chapters.at(-1);
  if(previous?.title===page.title)previous.paragraphs.push(...page.paragraphs);
  else chapters.push(page);
 }
 if(story.finished&&chapter){
  const position=campaignPosition(authored);
  const start=['book-two-day-four-end','book-two-rejoin'].includes(position)?'mira':'bridge';
  if(position!=='book-two-end' && position!=='book-three-end' && !position?.startsWith('III.'))chapters.push(...readPath(chapterNodes,start,chapter));
 }
 if(d.localWorld?.overheard.includes('IX.A02'))chapters.push({title:'Zasłyszane przy kominku',paragraphs:hallConversation.map(line=>line.speaker+': '+line.text)});
 return chapters.map(page=>({...page,id:page.id??(page.day?'day-'+page.day:/^Dzień \d+$/.test(page.title)?'day-'+page.title.slice(6):'overheard-IX.A02')}));
}
export function personalBook(d,templateTitle=()=>null){const groups=new Map();const add=(time,paragraph)=>{if(!Number.isFinite(time))return;const k=chronKey(time);if(!groups.has(k))groups.set(k,[]);groups.get(k).push({time,paragraph})};for(const l of d.log||[]){const m=deedRecord(l,d.quests||[],templateTitle);add(l.time,'W Kronice zapisano dokonanie: '+(m.questTitle!==l.name?'„'+m.questTitle+'” — ':'')+l.name+'.')}for(const r of d.reports||[])if(!personalReport(r))add(r.time,r.story);const daily=[...groups].map(([date,items])=>({date,title:date,paragraphs:items.sort((a,b)=>a.time-b.time).map(x=>x.paragraph)})),literary=(d.book?.chapters||[]).map(c=>({id:'approved-'+c.week,date:c.sourceWeek||c.week,title:(c.sourceWeek?periodLabel(d,c.sourceWeek):'Rozdział wcześniejszy · '+c.week)+' · '+c.title,heading:c.title,paragraphs:[c.prose]}));const reports=(d.reports||[]).filter(row=>personalReport(row)&&row.story).map(row=>({id:'approved-'+row.id,date:chronKey(row.time),title:row.title,paragraphs:[row.story]}));const origin=d.origins?.publish===true&&(d.origins.narrative||d.origins.context);
const biography=origin?[{id:'approved-origins',date:'',title:'Pochodzenie · Przed Ostatnią Latarnią',paragraphs:[origin]}]:[];
return [...biography,...daily,...literary,...reports].sort((a,b)=>a.date.localeCompare(b.date))}
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function bookHtml(title,chapters){return '<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+escape(title)+'</title><style>body{font:18px/1.75 Georgia,serif;color:#2f281f;background:#f5eddb;max-width:42em;margin:0 auto;padding:2em}header{text-align:center;min-height:70vh;display:grid;place-content:center;border:2px solid #92754a}h1,h2{font-weight:normal}section{margin:3em 0}p{white-space:pre-wrap}nav li{margin:.5em 0}@media print{body{background:white;color:black;padding:0;font-size:12pt}header,section{break-after:page}header{min-height:85vh}section:last-child{break-after:auto}p{orphans:3;widows:3}}</style><header><small>PATHFINDER</small><h1>'+escape(title)+'</h1><p>✦</p></header><nav><h2>Spis treści</h2><ol>'+chapters.map((c,i)=>'<li><a href="#c'+i+'">'+escape(c.title)+'</a></li>').join('')+'</ol></nav>'+chapters.map((c,i)=>'<section id="c'+i+'"><h2>'+escape(c.title)+'</h2>'+c.paragraphs.map(p=>'<p>'+escape(p)+'</p>').join('')+'</section>').join('')+'</html>'}
export function bookText(title,chapters){return title+'\n\n'+chapters.map(c=>c.title+'\n\n'+c.paragraphs.join('\n\n')).join('\n\n———\n\n')}
const contentsPages = new Map();
const readerStorageKey='pathfinder-chronicle-position-v1';

function readingPosition(key, value){
 try{
  const saved=JSON.parse(localStorage.getItem(readerStorageKey))||{};
  if(value===undefined)return saved[key];
  localStorage.setItem(readerStorageKey,JSON.stringify({...saved,[key]:value}));
 }catch{/* Reading remains available when storage is disabled. */}
}

export function openReader(title,chapters,index,{el,action,bookId=title}){
 const entry=document.querySelector('#chronicles .chronicle-entry');
 const chapter=chapters[index];
 if(!entry||!chapter)return;
 const library=[...entry.children];
 const origin=document.activeElement;
 const key=JSON.stringify([bookId,chapter.id??chapter.title]);
 const source=Array.from(chapter.paragraphs.join('\n\n'));
 const reader=el('div',undefined,'chronicle-reader');
 reader.setAttribute('role','region');
 reader.setAttribute('aria-label',title);
 const left=el('div',undefined,'chronicle-leaf chronicle-leaf-left');
 const right=el('div',undefined,'chronicle-leaf chronicle-leaf-right');
 const first=el('div',undefined,'chronicle-leaf-text selectable');
 const second=el('div',undefined,'chronicle-leaf-text selectable');
 first.setAttribute('aria-label','Lewa strona');
 second.setAttribute('aria-label','Prawa strona');
 const heading=el('h3',chapter.heading??chapter.title);
 heading.tabIndex=-1;
 const back=action('‹ Spis tomów',close,'chronicle-reader-back');
 back.dataset.chronicleBack='';
 const prev=action('❮',()=>turn(-1),'chronicle-turn chronicle-prev');
 const next=action('❯',()=>turn(1),'chronicle-turn chronicle-next');
 prev.setAttribute('aria-label','Poprzednia rozkładówka');
 next.setAttribute('aria-label','Następna rozkładówka');
 const progress=el('span',undefined,'chronicle-progress');
 progress.setAttribute('aria-live','polite');
 left.append(el('small',title),heading,first,back);
 right.append(second);
 reader.append(left,right,prev,progress,next);
 library.forEach(node=>{node.inert=true;});
 entry.classList.add('chronicle-reading');
 entry.append(reader);
 let spreads=[],current=0,geometry='';
 let anchor=readingPosition(key);
 if(!Number.isInteger(anchor)||anchor<0||anchor>=source.length)anchor=0;

 // Measure in the actual page boxes. Slices concatenate to the original text,
 // including whitespace and paragraph breaks.
 function take(box,start){
  let low=start+1,high=source.length,end=start;
  while(low<=high){
   const middle=Math.floor((low+high)/2);
   box.textContent=source.slice(start,middle).join('');
   if(box.scrollHeight<=box.clientHeight){end=middle;low=middle+1;}
   else high=middle-1;
  }
  if(end===start)return Math.min(start+1,source.length);
  // Preserve a whole paragraph when the break still uses most of the page.
  if(end<source.length){
   const minimum=start+Math.ceil((end-start)/2);
   for(let boundary=end;boundary>=minimum;boundary--){
    if(source[boundary-2]==='\n'&&source[boundary-1]==='\n')return boundary;
   }
  }
  if(end<source.length&&!/\s/u.test(source[end])){
   let boundary=end;
   while(boundary>start&&!/\s/u.test(source[boundary-1]))boundary--;
   if(boundary>start)end=boundary;
  }
  return end;
 }
 function layout(){
  if(!reader.isConnected){observer.disconnect();return;}
  if(!first.clientHeight||!second.clientHeight)return;
  const size=[first.clientWidth,first.clientHeight,second.clientWidth,second.clientHeight].join(':');
  if(size===geometry)return;
  geometry=size;
  spreads=[];
  let start=0;
  do{
   const middle=take(first,start),end=take(second,middle);
   spreads.push([start,middle,end]);
   start=end;
  }while(start<source.length);
  current=Math.max(0,spreads.findIndex(([, ,end])=>end>anchor));
  paint();
 }
 function paint(){
  const [start,middle,end]=spreads[current];
  first.textContent=source.slice(start,middle).join('');
  second.textContent=source.slice(middle,end).join('');
  progress.textContent=(current+1)+' / '+spreads.length;
  prev.disabled=current===0;
  next.disabled=current===spreads.length-1;
 }
 function turn(offset){
  if(!spreads[current+offset])return;
  current+=offset;
  anchor=spreads[current][0];
  readingPosition(key,anchor);
  paint();
  reader.dispatchEvent(new CustomEvent('pathfinder-page-turn',{bubbles:true,detail:offset}));
 }
 function close(){
  observer.disconnect();
  reader.remove();
  entry.classList.remove('chronicle-reading');
  library.forEach(node=>{node.inert=false;});
  origin?.focus();
 }
 const observer=new ResizeObserver(layout);
 observer.observe(first);observer.observe(second);
 layout();
 heading.focus({preventScroll:true});
}
export function narrativeDay(d){
 const story=d.storyWorld,chapter=d.beyond?.chapter;
 if(!story)return null;
 if(d.authoredCampaign&&((story.node==='arrival'&&story.line===0&&!story.finished)||chapter?.finished))
  return campaignDay(d.authoredCampaign);
 return story.finished?chapterNodes[chapter?.node]?.day??null:storyNodes[story.node]?.day??null;
}
export function renderBook(root,d,{el,action,onStart,onSaveChapter,templateTitle}){const panel=el('section',undefined,'book-cover'),c=cycle(d),world=worldBook(d),personal=personalBook(d,templateTitle).filter(chapter=>chapter.id?.startsWith('approved-'));panel.append(el('small','PATHFINDER · DWIE KSIĘGI','gold'),el('h2','Kronika Wędrowca'),el('p','66 dni własnej drogi · opowieść w twoim tempie'));const bar=el('progress');bar.max=66;bar.value=c.day;bar.setAttribute('aria-label','Dni cyklu osobistego');panel.append(el('strong',c.started?'Dzień osobisty '+c.day+' / 66':'Rozpocznij własne 66 dni'),bar);if(c.started){panel.append(el('p',c.active+' dni z dokonaniami · '+c.ritualDays+' dni z rytuałem','muted'));if(c.finished)panel.append(el('p','Pierwszy cykl dobiegł końca. Twoje rytuały pozostają z tobą.'))}else panel.append(action('Rozpocznij cykl osobisty',async()=>{if(confirm('Rozpocząć 66-dniowy cykl od dzisiaj? Nie ma kar za przerwy.'))try{await onStart()}catch{alert('Nie zapisano początku cyklu.')}}));panel.append(el('p','Czas fabularny: '+(narrativeDay(d)??"—")+' / 66 · fabuła bez blokady czasu','muted'));
 for(const [title,chapters] of [[worldBookTitle,world],[personalBookTitle,personal]]){const card=el('details',undefined,'book-volume');card.append(el('summary',title+' · '+chapters.length+' zapisanych dni'));const note=el('p',title===worldBookTitle?'Poznane sceny i zapisane wybory.':'Zatwierdzona osobista opowieść.','muted');card.append(note);if(chapters.length){
  const contents=el('div',undefined,'book-contents');
  if(!contentsPages.has(title))contentsPages.set(title,{page:0});
  viewPages(contents,chapters.map((ch,index)=>{
    const control=action(ch.heading??ch.title,()=>openReader(title,chapters,index,{el,action}),'book-chapter');
    if(ch.heading)control.title=ch.title;
    return control;
  }),playerPageSize(58,1,6),contentsPages.get(title));
  card.append(contents);
 }else{card.append(el('p','Brak rozdziałów w tej księdze.','muted'));
 }if(title===personalBookTitle)card.append(action('Napisz rozdział z narratorem AI',()=>openBookAI(d,onSaveChapter,templateTitle),'chronicle-ink-link'));panel.append(card)}root.prepend(panel)}
