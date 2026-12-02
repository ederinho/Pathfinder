// Measure the rendered line, keeping page boundaries in Unicode code points.
export function fitDialogue(text,line) {
 const chars=Array.from(text);
 if(!line.clientWidth||!chars.length)return [{offset:0,text}];
 const style=getComputedStyle(line);
 const px=value=>Number.parseFloat(value)||0;
 const probe=document.createElement('div');
 probe.className='dialogue-measure';
 Object.assign(probe.style,{width:Math.max(1,line.clientWidth-px(style.paddingLeft)-px(style.paddingRight))+'px',font:style.font,lineHeight:style.lineHeight,
  whiteSpace:'pre-wrap',overflowWrap:'anywhere'});
 line.parentElement.append(probe);
 const lineHeight=Number.parseFloat(style.lineHeight)||24;
 const panel=line.closest('.dialogue-progress');
 const panelHeight=panel&&Math.min(innerHeight-80,innerWidth<innerHeight?innerHeight*.56:Infinity);
 const height=panelHeight?Math.max(lineHeight,Math.min(panelHeight*.36,panelHeight-140)):
  lineHeight*(innerHeight<=440?4:6);
 const pages=[];
 try{
  for(let start=0;start<chars.length;){
   let low=start+1,high=chars.length;
   while(low<high){
    const mid=Math.ceil((low+high)/2);
    probe.textContent=chars.slice(start,mid).join('');
    if(probe.scrollHeight<=height+1)low=mid;
    else high=mid-1;
   }
   let end=low;
   if(end<chars.length){
    for(let i=end-1;i>start+(end-start)/2;i--){
     if(/\s/u.test(chars[i])){end=i+1;break;}
    }
   }
   pages.push({offset:start,text:chars.slice(start,end).join('')});
   start=end;
  }
 }finally{probe.remove();}
 return pages;
}

export function mountDialoguePages(line,text,{animate=false,final=()=>{},onContinue,onReveal,locked=()=>false,tapScene,interval=25,step=3,previousLabel='Poprzednia strona',nextLabel='Następna strona',compact=false}={}) {
 const nav=document.createElement('div');
 nav.className='view-page-controls dialogue-pages';
 const previous=document.createElement('button'),next=document.createElement('button'),counter=document.createElement('span');
 previous.type=next.type='button';
 previous.textContent=compact?'‹':previousLabel;
 next.textContent=compact?'›':nextLabel;
 if(compact){
  previous.classList.add('round-control');next.classList.add('round-control');
  previous.setAttribute('aria-label',previousLabel);next.setAttribute('aria-label',nextLabel);
 }
 counter.setAttribute('aria-live','polite');
 nav.append(previous,counter,next);
 const reveal=document.createElement('button');
 reveal.type='button';reveal.className='dialogue-reveal';
 reveal.textContent='Pokaż całą wypowiedź';reveal.hidden=true;
 line.after(reveal,nav);
 let timer=null,finish=null;
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;finish=null;};
 let index=0,anchor=0,pages=[],lastWidth=-1,lastHeight=-1;
 const show=(page,animated,repaginating=false)=>{
  stop();reveal.hidden=true;
  index=page;
  if(!repaginating)anchor=pages[page].offset;
  const value=pages[page].text;
  line.textContent=value;line.setAttribute('aria-label',value);
  previous.disabled=index===0;
  const last=index===pages.length-1;
  next.disabled=last;
  nav.hidden=pages.length<=1;
  counter.textContent=(index+1)+' / '+pages.length;
  if(!animate||!animated||!value||matchMedia('(prefers-reduced-motion: reduce)').matches||
   document.body.matches('.text-fx-off,.living-battery')){final(last);return;}
  const units=Array.from(value);
  let shown=0;
  line.textContent='';reveal.hidden=false;final(false);
  finish=()=>{stop();line.textContent=value;reveal.hidden=true;final(last);};
  timer=setInterval(()=>{
   if(!line.isConnected){stop();return;}
   shown+=step;line.textContent=units.slice(0,shown).join('');
   if(shown>=units.length)finish();
  },interval);
 };
 const layout=()=>{
  const width=line.clientWidth,height=innerHeight;
  if(lastWidth===width&&lastHeight===height)return;
  lastWidth=width;lastHeight=height;
  const first=!pages.length;
  const previousPages=pages;
  pages=fitDialogue(text,line);
  if(!first&&previousPages.length===pages.length&&pages.every((page,i)=>page.text===previousPages[i].text))return;
  let page=pages.length-1;
  while(page>0&&pages[page].offset>anchor)page--;
  show(page,first&&animate,true);
 };
 previous.onclick=()=>{if(!locked())show(index-1,false);};
 const advancePage=dialogueAdvance(line.closest('dialog')??line,()=>show(index+1,true));
 const revealNow=()=>{if(finish){onReveal?.();finish();}};
 const forward=event=>{
  if(finish){revealNow();return;}
  if(locked())return;
  if(index<pages.length-1)advancePage(event);
  else onContinue?.(event);
 };
 next.onclick=forward;
 reveal.onclick=revealNow;
 const tapTarget=tapScene??line;
 const tap=event=>{
  if(!event.target.closest('button,a,input,textarea,select,label,[role=button]'))forward(event);
 };
 tapTarget.addEventListener('click',tap);
 const observe=new ResizeObserver(layout);
 observe.observe(line);
 const panel=line.closest('.dialogue-progress');
 if(panel)observe.observe(panel);
 window.addEventListener('resize',layout);
 layout();
 return {stop(){stop();observe.disconnect();window.removeEventListener('resize',layout);tapTarget.removeEventListener('click',tap);nav.remove();reveal.remove();}};
}

// Ignore a repeated tap at the same spot after a transition rendered new controls.
const lastAdvance=new WeakMap();
export function dialogueAdvance(dialog, callback) {
 return event=>{
  if(event?.detail){
   const {clientX:x,clientY:y}=event,now=performance.now();
   const previous=lastAdvance.get(dialog);
   const repeated=event.detail>1||event.sourceCapabilities?.firesTouchEvents;
   if(repeated&&previous&&now-previous.time<300&&Math.hypot(previous.x-x,previous.y-y)<12)return;
   lastAdvance.set(dialog,{time:now,x,y});
  }
  callback();
 };
}
