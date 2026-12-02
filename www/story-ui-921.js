import {playNpcLine,silenceNpc} from './living-audio-921.js';
import {dialogueAdvance,mountDialoguePages} from './dialogue-layout-921.js';
import {readStory,advanceStory,readBeyond,advanceBeyond} from './app-921.js';
import {chapterNodes} from './beyond-921.js';
import {storyNodes} from './story-921.js';
import {sceneArtwork} from './awakening-art-921.js';
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const btn=(text,fn)=>{const b=el('button',text,'vn-choice');b.type='button';b.onclick=fn;return b};
const d=el('dialog',undefined,'pf-vn pf-story dialogue-experience');d.setAttribute('aria-label','Kampania autorska');document.body.append(d);
let chapter=false,busy=false,refresh=null,pager;
function exit(){
 if(busy)return;
 pager?.stop();
 d.close();d.replaceChildren();refresh?.();refresh=null;
}
d.addEventListener('cancel',e=>{e.preventDefault();exit()});
function draw(){pager?.stop();const s=chapter?readBeyond().chapter:readStory(),n=(chapter?chapterNodes:storyNodes)[s.node];d.dataset.theme=n.theme;const speaker=s.finished?'Narrator':n.speakers[s.line],portrait=speaker==='Narrator'?null:({Kael:'kael',Edran:'edran',Silas:'silas',Morrigan:'morrigan',Alden:'alden'})[speaker];const previousStage=d.querySelector('.vn-stage');const top=el('header',undefined,'vn-top');top.append(el('span',(chapter?'BRZEZINY':'PROLOG')+' · DZIEŃ '+n.day+' / 66','vn-location'),btn('Wróć do świata',exit));const stage=previousStage?.dataset.sceneKey===n.theme+':'+portrait?previousStage:sceneArtwork(n.theme,portrait);stage.dataset.sceneKey=n.theme+':'+portrait;const panel=el('section',undefined,'vn-panel dialogue-progress');panel.classList.toggle('narrator-panel',speaker==='Narrator');const full=s.finished?(chapter?'Rozdział Brzeziny zakończony.':'Prolog zakończony. Szlak do Brzezin jest otwarty.'):n.lines[s.line],line=el('p','','vn-line');line.setAttribute('aria-label',full);panel.append(el('small',n.location,'gold'),el('h2',speaker==='Narrator'?'Narrator':speaker,'vn-speaker'),line);const actions=el('div',undefined,'vn-choices'),status=el('p','','muted');status.setAttribute('role','status');panel.append(actions,status);d.replaceChildren(top,stage,panel);d.scrollTop=0;
 playNpcLine(d,JSON.stringify([d.dataset.theme,s.node,s.line,s.finished]),speaker,full);
 const following=!s.finished&&s.line<n.lines.length-1;
 async function next(i,leave=false){
  if(busy)return;
  busy=true;
  const enabled=[...d.querySelectorAll('button:enabled:not(.dialogue-pages button)')];
  enabled.forEach(button=>button.disabled=true);
  try{
   await (chapter?advanceBeyond:advanceStory)(s,i);
  }catch{
   status.textContent='Nie zapisano postępu. Spróbuj ponownie.';
   enabled.forEach(button=>button.disabled=false);
   return;
  }finally{busy=false;}
  if(leave)exit();else draw();
 }
 const go=dialogueAdvance(d,()=>next(null));
 if(following)actions.append(btn('Dalej',go));
 else if(s.finished)actions.append(btn('Wróć do Gildii',exit));
 else for(const [i,c] of n.choices.entries()){
  const target=c.to&&(chapter?chapterNodes:storyNodes)[c.to];
  const newDay=target&&target.day>n.day;
  actions.append(btn(newDay?c.label+' · dzień '+target.day:c.label,dialogueAdvance(d,()=>next(i))));
  if(newDay&&n.choices.length===1)
   actions.append(btn('Zakończ dzień i wróć później',dialogueAdvance(d,()=>next(i,true))));
  else if(newDay&&i===n.choices.length-1)
   actions.append(btn('Zapisz miejsce i wróć później',exit));
 }
 pager=mountDialoguePages(line,full,{
  animate:true,locked:()=>busy,compact:true,interval:22,step:2,
  tapScene:d,onReveal:()=>silenceNpc(d),
  final:visible=>{actions.hidden=!visible;},
  onContinue:following?go:undefined
 });
}
export function openStory(onClose,mode=false){
 if(d.open||mode&&!readStory().finished)return;
 chapter=mode;refresh=onClose;d.showModal();draw();
}
