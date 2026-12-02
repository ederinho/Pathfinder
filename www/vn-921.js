import {playNpcLine,silenceNpc} from './living-audio-921.js';
import {dialogueAdvance,mountDialoguePages} from './dialogue-layout-921.js';
import {replacePortrait} from './visual-assets-v01.js';
import {conversationBackdrop,sceneArtwork} from './awakening-art-921.js';
import {readStory,readBeyond,recordEncounter} from './app-921.js';
import {scenes} from './vn-scenes-921.js';
import {initialCursor,advance,choose} from './vn-state-921.js';
import {kaelEntrance,dialogueIcon,KAEL_REVEAL_MS} from './dialogue-pilot-921.js';
const key='pathfinder-vn-position-v1';
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const btn=(text,fn,cls)=>{const b=el('button',text,cls);b.setAttribute('aria-label',text);b.type='button';b.onclick=fn;return b};
let active=null,cursor=null,pager=null,launch=null,ending=false,entrance=[],entranceIndex=null;
const d=el('dialog',undefined,'pf-vn dialogue-experience');d.id='pfVisualNovel';d.setAttribute('aria-label','Rozmowa fabularna');document.body.append(d);
function read(id){try{return JSON.parse(localStorage.getItem(key)||'{}')[id]}catch{return null}}
function save(clear=false){if(!active)return;try{let data=JSON.parse(localStorage.getItem(key)||'{}');if(!data||typeof data!=='object'||Array.isArray(data))data={};if(clear)delete data[active];else data[active]=cursor;localStorage.setItem(key,JSON.stringify(data))}catch{}}
function exit(clear=false){
 if(ending)return;
 pager?.stop();pager=null;
 save(clear);
 if(d.open)d.close();
 active=null;cursor=null;launch=null;entrance=[];entranceIndex=null;
 d.replaceChildren();
}
d.addEventListener('cancel',e=>{e.preventDefault();exit()});
function render(){
 pager?.stop();const s=scenes[active],n=s.nodes[cursor.node],pilot=active==='kaelWorldEntry',introducing=pilot&&entranceIndex!==null;save();d.classList.toggle('pf-dialog-pilot',pilot);d.dataset.theme=s.theme;const previousStage=d.querySelector('.vn-stage');
 const top=el('header',undefined,'vn-top'),leave=btn('Wróć do świata',()=>exit(),'vn-exit');if(pilot){leave.textContent='Wyjdź';leave.setAttribute('aria-label','Opuść rozmowę i wróć do świata')}top.append(el('span',s.location,'vn-location'),leave);
 const theme=conversationBackdrop(s.theme);
 const portrait=introducing?null:s.portrait,sceneKey=theme+':'+portrait;const stage=previousStage?.dataset.sceneKey===sceneKey?previousStage:sceneArtwork(theme,portrait);
 if(stage!==previousStage && pilot && portrait==='kael')replacePortrait(stage,'kael');
 stage.dataset.sceneKey=sceneKey;
 const panel=el('section',undefined,'vn-panel dialogue-progress');panel.classList.toggle('pilot-narrator',introducing);const title=el('h2',introducing?'Narrator':s.name,'vn-speaker');const line=el('p','','vn-line');line.setAttribute('aria-label',n.lines[cursor.line]);const actions=el('div',undefined,'vn-choices');actions.setAttribute('aria-label','Odpowiedzi');
 const count=readStory().encounters[s.npc]||0,known=count>0;let full=known&&cursor.node===s.start&&cursor.line===0&&s.returning?s.returning:n.lines[cursor.line];if(active==='kaelWorldEntry'&&cursor.node===s.start&&cursor.line===0&&readBeyond().chapter.finished)full='Witaj z powrotem. Wieści z Brzezin dotarły do Gildii. Dobrze, że mieszkańcy mogą znów liczyć dni.';if(introducing)full=entrance[entranceIndex];panel.append(title,line,actions);d.replaceChildren(top,stage,panel);d.scrollTop=0;
 playNpcLine(d,JSON.stringify([d.dataset.theme,cursor.node,cursor.line,entranceIndex]),(introducing?'Narrator':s.name),full);
 const following=introducing?null:advance(s,cursor);
 const go=dialogueAdvance(d,()=>{
  if(ending)return;
  if(introducing)entranceIndex=entranceIndex+1<entrance.length?entranceIndex+1:null;
  else cursor=following;
  render();
 });
 if(introducing||following)actions.append(btn('Dalej',go,'vn-choice'));
 else n.choices.forEach((v,i)=>{
  if(v.requires&&count<v.requires)return;
  const control=btn(v.label,dialogueAdvance(d,async()=>{
   if(ending)return;
   const result=choose(s,cursor,i);
   if(!result)return;
   if(result.cursor){cursor=result.cursor;render();return;}
   const cb=launch;
   ending=true;
   const enabled=[...d.querySelectorAll('button:enabled:not(.dialogue-pages button)')];
   enabled.forEach(button=>button.disabled=true);
   try{if(s.npc)await recordEncounter(s.npc);}
   catch{
    status.textContent='Nie udało się zapisać rozmowy. Spróbuj ponownie.';
    enabled.forEach(button=>button.disabled=false);
    return;
   }finally{ending=false;}
   exit(true);
   if(result.service)cb?.(result.service);
  }),'vn-choice');
  if(pilot){
   control.dataset.pilotIcon=v.end?'exit':dialogueIcon(v.label);
   if(v.end)control.classList.add('pilot-end');
  }
  actions.append(control);
 });
 const status=el('p','','dialogue-status');
 status.setAttribute('role','status');
 panel.append(status);
 if(introducing)panel.append(btn('Pomiń wprowadzenie',()=>{
  entranceIndex=null;render();
 },'pilot-skip-intro'));
 pager=mountDialoguePages(line,full,{
  animate:true,locked:()=>ending,compact:true,interval:pilot?KAEL_REVEAL_MS:22,step:pilot?1:2,
  tapScene:d,onReveal:()=>silenceNpc(d),
  final:visible=>{actions.hidden=!visible;},
  onContinue:introducing||following?go:undefined
 });
}
export function openScene(id,service){if(!Object.hasOwn(scenes,id)||d.open)return false;active=id;launch=service;cursor=initialCursor(scenes[id],read(id));entrance=[];entranceIndex=null;if(id==='kaelWorldEntry'&&cursor.node===scenes[id].start&&cursor.line===0){entrance=kaelEntrance((readStory().encounters[scenes[id].npc]||0)>0);entranceIndex=0}d.showModal();render();return true}
