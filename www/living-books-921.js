import {playBookSound} from './living-audio-921.js';

const books={
 journal:'#journal .journal-folio',
 history:'#history .chronicle-entry',
 bestiary:'#bestiary .monster-book',
};
const bookSelector=Object.values(books).join(',');
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let currentEffect;

function removeEffect(){
 currentEffect?.stopSound?.();
 currentEffect?.animation.cancel();
 currentEffect?.layer.remove();
 currentEffect=undefined;
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)removeEffect();
});
reduceMotion.addEventListener('change',()=>{
 if(reduceMotion.matches)removeEffect();
});

function motionAllowed(){
 return typeof Element.prototype.animate==='function'&&!document.hidden&&!reduceMotion.matches&&
   !document.body.classList.contains('fx-off')&&!document.body.classList.contains('living-battery');
}

function motion(kind,direction){
 if(kind==='open')return {duration:700,angles:[0,-43,-90],soundAt:.1};
 if(kind==='close')return {duration:450,angles:[-90,-42,0],soundAt:.14};
 return {duration:350,angles:[0,-86*direction,-178*direction],soundAt:.045};
}
function animateBook(book,kind,direction=1){
 if(!book||!motionAllowed())return;
 const rect=book.getBoundingClientRect();
 if(!rect.width||!rect.height)return;
 removeEffect();
 const layer=document.createElement('div');
 const leaf=document.createElement('div');
 const front=document.createElement('div');
 const reverse=document.createElement('div');
 const shadow=document.createElement('div');
 leaf.className='living-book-leaf';
 front.className='living-book-face living-book-front';
 reverse.className='living-book-face living-book-reverse';
 shadow.className='living-book-shadow';
 leaf.append(front,reverse);
 layer.className='living-book-effect';
 layer.dataset.effect=kind;
 if(book.matches('.monster-book'))layer.dataset.cover='bestiary';
 layer.setAttribute('aria-hidden','true');
 layer.inert=true;
 Object.assign(layer.style,{left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px'});
 layer.append(leaf,shadow);
 if(kind==='turn'&&direction<0)layer.dataset.backward='';
 document.body.append(layer);
 const {duration,angles,soundAt}=motion(kind,direction);
 const animation=leaf.animate(angles.map(angle=>({transform:'rotateY('+angle+'deg)'})),
   {duration,easing:'cubic-bezier(.36,.09,.29,1)',fill:'both'});
 shadow.animate([{opacity:0},{opacity:1,offset:.46},{opacity:0}],{duration,fill:'both'});
 currentEffect={layer,animation,stopSound:playBookSound(kind,soundAt)};
 const cleanup=()=>{
  layer.remove();
  if(currentEffect?.layer===layer)currentEffect=undefined;
 };
 animation.addEventListener('finish',cleanup,{once:true});
 animation.addEventListener('cancel',cleanup,{once:true});
}

export function animateBookSection(tab,kind,direction){
 if(Object.hasOwn(books,tab))animateBook(document.querySelector(books[tab]),kind,direction);
}
export function animateBookPage(inside,direction){
 animateBook(inside.closest(bookSelector),'turn',direction);
}

document.addEventListener('pathfinder-page-turn',event=>animateBookPage(event.target,event.detail));

const journalChoices=[...document.querySelectorAll('#journal .journal-menu [data-jview]')];
for(const [index,choice] of journalChoices.entries()){
 choice.addEventListener('click',()=>{
  const selected=journalChoices.findIndex(control=>control.getAttribute('aria-pressed')==='true');
  if(selected<0||selected===index)return;
  requestAnimationFrame(()=>{
   if(choice.getAttribute('aria-pressed')==='true')animateBookSection('journal','turn',Math.sign(index-selected));
  });
 },{capture:true});
}
