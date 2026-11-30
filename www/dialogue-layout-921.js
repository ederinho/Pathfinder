// Measure the rendered line, keeping page boundaries in Unicode code points.
export function fitDialogue(text,line) {
 const chars=Array.from(text);
 if(!line.clientWidth||!chars.length)return [{offset:0,text}];
 const style=getComputedStyle(line);
 const probe=document.createElement('div');
 probe.className='dialogue-measure';
 Object.assign(probe.style,{width:line.clientWidth+'px',font:style.font,lineHeight:style.lineHeight,
  whiteSpace:'pre-wrap',overflowWrap:'anywhere'});
 line.parentElement.append(probe);
 const lineHeight=Number.parseFloat(style.lineHeight)||24;
 const panel=line.closest('.npc-conversation .vn-panel');
 const panelHeight=panel&&Number.parseFloat(getComputedStyle(panel).maxHeight);
 // Leave room for the speaker, reply controls, and the page arrows.
 const height=panelHeight?Math.max(lineHeight,panelHeight-165):lineHeight*(innerHeight<=440?4:6);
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
    const split=chars.slice(start,end).findLastIndex(c=>/\s/u.test(c));
    if(split>(end-start)/2)end=start+split+1;
   }
   pages.push({offset:start,text:chars.slice(start,end).join('')});
   start=end;
  }
 }finally{probe.remove();}
 return pages;
}

export function mountDialoguePages(line,text,{display,animate=false,final=()=>{},previousLabel='Poprzednia strona',nextLabel='Następna strona',compact=false}={}) {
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
 let index=0,pages=[],lastWidth=-1,lastHeight=-1;
 const show=(page,animated)=>{
  stop();reveal.hidden=true;
  index=page;
  const value=pages[page].text;
  if(display)display(value,animated);
  else {line.textContent=value;line.setAttribute('aria-label',value);}
  previous.disabled=index===0;
  next.disabled=index>=pages.length-1;
  nav.hidden=pages.length<=1;
  counter.textContent=(index+1)+' / '+pages.length;
  if(!animate||!animated||matchMedia('(prefers-reduced-motion: reduce)').matches||
   document.body.matches('.text-fx-off,.living-battery')){final(next.disabled);return;}
  const units=Array.from(value);
  let shown=0;
  line.textContent='';reveal.hidden=false;final(false);
  finish=()=>{stop();line.textContent=value;reveal.hidden=true;final(next.disabled);};
  timer=setInterval(()=>{
   if(!line.isConnected){stop();return;}
   shown+=3;line.textContent=units.slice(0,shown).join('');
   if(shown>=units.length)finish();
  },25);
 };
 const layout=()=>{
  const width=line.clientWidth,height=innerHeight;
  if(lastWidth===width&&lastHeight===height)return;
  lastWidth=width;lastHeight=height;
  const offset=pages[index]?.offset??0;
  const first=!pages.length;
  pages=fitDialogue(text,line);
  show(Math.max(0,pages.findLastIndex(page=>page.offset<=offset)),first&&animate);
 };
 previous.onclick=()=>show(index-1,false);
 next.onclick=()=>{if(finish)finish();else show(index+1,true);};
 reveal.onclick=()=>finish?.();
 const revealLine=()=>finish?.();
 if(animate)line.addEventListener('click',revealLine);
 const observe=new ResizeObserver(layout);
 observe.observe(line);
 window.addEventListener('resize',layout);
 layout();
 return {stop(){stop();observe.disconnect();window.removeEventListener('resize',layout);line.removeEventListener('click',revealLine);nav.remove();reveal.remove();}};
}
