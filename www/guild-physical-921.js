import {viewPages} from './view-pages-921.js';

const art='./visual-guild-v01/board/';

export function physicalBoard(root, cards, state) {
 const active=new Map(cards.map(card=>[card.dataset.offerKey,card]));
 const slots=state.slots??=[];
 for(const key of active.keys())if(!slots.includes(key))slots.push(key);
 // Keep holes for the lifetime of the board. A redraw must never shift the other notices.
 const pages=[...new Set(slots.map((key,index)=>active.has(key)?Math.floor(index/6):null)
  .filter(page=>page!==null))];
 if(!pages.length)pages.push(0);
 const entries=pages.flatMap(page=>Array.from({length:6},(_,offset)=>{
  const index=page*6+offset;
  const card=active.get(slots[index]);
  if(card){
   card.dataset.slot=String(index);
   card.style.setProperty('--notice','url('+art+'notice-0'+(index%6+1)+'.webp)');
   return card;
  }
  const empty=document.createElement('span');
  empty.className='board-empty-slot';
  empty.setAttribute('aria-hidden','true');
  return empty;
 }));
 viewPages(root,entries,6,state);
}

export function physicalContract(dialog, title, paragraphs, accept, {el,action}) {
 const sheet=el('article',undefined,'guild-contract');
 const header=el('header');
 header.append(el('h3',title));
 const region=el('div',undefined,'guild-contract-body');
 region.tabIndex=0;
 region.setAttribute('role','region');
 region.setAttribute('aria-label','Treść kontraktu');
 for(const line of paragraphs.filter(Boolean)){
  const paragraph=el('p');
  const field=line.match(/^(Wystawiający|Opis|Wymagania|Termin|Nagroda): (.*)$/su);
  if(field)paragraph.append(el('strong',field[1]+': '),document.createTextNode(field[2]));
  else paragraph.textContent=line;
  region.append(paragraph);
 }
 const footer=el('footer');
 const close=action('‹',()=>{if(!accept.disabled)dialog.close()},'round-control');
 close.setAttribute('aria-label','Odłóż');
 footer.append(close,accept);
 sheet.append(header,region,footer);
 dialog.setAttribute('aria-label',title);
 dialog.classList.add('board-reading','guild-contract-dialog');
 dialog.replaceChildren(sheet);
 const whileSaving=event=>{if(accept.disabled)event.preventDefault();};
 dialog.addEventListener('cancel',whileSaving);
 dialog.addEventListener('close',()=>{
  dialog.classList.remove('board-reading','guild-contract-dialog');
  dialog.removeAttribute('aria-label');
  dialog.removeEventListener('cancel',whileSaving);
 },{once:true});
 close.autofocus=true;
 dialog.showModal();
}
