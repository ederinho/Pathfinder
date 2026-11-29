import {viewPages} from './view-pages-921.js';

const art='./visual-guild-v01/board/';

export function physicalBoard(root, cards, state) {
 const draw=viewPages(root,cards,6,state);
 const grid=root.querySelector('.view-page-content');
 function setSlots(){
  Array.from(grid.children).forEach((card,index)=>{
   card.style.setProperty('--notice', 'url('+art+'notice-0'+(index+1)+'.webp)');
  });
 }
 root.querySelectorAll('.view-page-controls button').forEach(button=>button.addEventListener('click',setSlots));
 setSlots();
 return ()=>{draw();setSlots()};
}

export function physicalContract(dialog, title, paragraphs, accept, {el,action}) {
 const sheet=el('article',undefined,'guild-contract');
 const header=el('header');
 header.append(el('h3',title));
 const region=el('div',undefined,'guild-contract-body');
 region.setAttribute('aria-live','polite');
 const pager=el('div',undefined,'guild-contract-pager');
 const footer=el('footer');
 const close=action('Odłóż',()=>{if(!accept.disabled)dialog.close()});
 footer.append(close,accept);
 const status=el('span');
 const prev=action('‹',()=>move(index-1));
 const next=action('›',()=>move(index+1));
 prev.setAttribute('aria-label','Poprzednia strona kontraktu');
 next.setAttribute('aria-label','Następna strona kontraktu');
 pager.append(prev,status,next);
 sheet.append(header,region,pager,footer);
 dialog.setAttribute('aria-label',title);
 dialog.classList.add('board-reading','guild-contract-dialog');
 dialog.replaceChildren(sheet);
 dialogueRules();
 dialog.showModal();
 const chars=Array.from(paragraphs.filter(Boolean).join('\n'));
 let pages=[],index=0;
 function dialogueRules(){
  dialog.addEventListener('cancel',whileSaving);
  dialog.addEventListener('close',()=>{
   observer.disconnect();
   dialog.classList.remove('board-reading','guild-contract-dialog');
   dialog.removeAttribute('aria-label');
   dialog.removeEventListener('cancel',whileSaving);
  },{once:true});
 }
 function whileSaving(event){if(accept.disabled)event.preventDefault();}
 function content(start,end){
  region.textContent=chars.slice(start,end).join('').trim();
 }
 function move(to){
  index=to;content(...pages[index]);
  prev.disabled=index===0;next.disabled=index===pages.length-1;
  status.textContent=(index+1)+' / '+pages.length;
 }
 function layout(){
  const offset=pages[index]?.[0]??0;
  pages=[];
  region.textContent=chars.join('');
  pager.hidden=true;
  if(region.scrollHeight<=region.clientHeight+1){
   pages=[[0,chars.length]];
  }else{
   pager.hidden=false;
   for(let start=0;start<chars.length;){
    let low=start+1, high=chars.length;
    while(low<high){
     const mid=Math.ceil((low+high)/2);
     content(start,mid);
     if(region.scrollHeight<=region.clientHeight+1)low=mid;
     else high=mid-1;
    }
    let end=low;
    if(end<chars.length){
     const boundary=chars.slice(start,end).findLastIndex(c=>/\s/u.test(c));
     if(boundary>(end-start)/2)end=start+boundary+1;
    }
    pages.push([start,end]);start=end;
   }
  }
  index=Math.max(0,pages.findIndex(([from,to])=>from<=offset&&offset<to));
  move(index);
 }
 layout();
 const observer=new ResizeObserver(layout);
 observer.observe(region);
}
