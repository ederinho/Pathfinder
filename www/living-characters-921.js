import {mountDialoguePages} from './dialogue-layout-921.js';
// Shared consultation scene primitives. No transport, persistence or rewards.
import {refreshConversationBackdrop,sceneArtwork} from './awakening-art-921.js';
import {dialogueIcon,KAEL_REVEAL_MS} from './dialogue-pilot-921.js';
export const personas={
 kael:{name:'Kael',location:'Ostatnia Latarnia · Sala Gildii',theme:'hall',greeting:'Zanim ruszysz w drogę, wybierz jeden krok, któremu naprawdę możesz podołać.',choices:['Pomóż mi wybrać najważniejsze zadanie.','Chcę ruszyć z miejsca, choć trudno mi zacząć.','Mam trochę czasu. Znajdźmy sensowny kontrakt.']},
 oracle:{name:'Wyrocznia',location:'Ostatnia Latarnia · Sanktuarium',theme:'sanctuary',greeting:'Nie widzę twojej przyszłości. Mogę jednak pomóc ci dostrzec drogi, których jeszcze nie rozważyłeś.',choices:['Chcę lepiej zrozumieć, czego potrzebuję.','Pomóż mi rozważyć dwie możliwe drogi.','Chcę zastanowić się nad swoim długofalowym celem.']}
};
export function node(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e}
export function button(text,fn,cls){const b=node('button',text,cls);b.type='button';b.onclick=fn;return b}
export function setupScene(d,npc){const p=personas[npc];d.classList.add('lc-scene','dialogue-experience');if(npc==='kael')d.classList.add('pf-dialog-pilot');d.dataset.theme=p.theme;const stage=sceneArtwork(p.theme,npc);stage.classList.add('lc-stage');return stage}
export function openConsultationScene(dialog,npc){
  refreshConversationBackdrop(dialog.querySelector('.lc-stage'),personas[npc].theme);
  dialog.showModal();
}
export function heading(npc,close){const p=personas[npc],h=node('header',undefined,'lc-heading'),text=node('div');text.append(node('small',p.location),node('h3',p.name));if(npc==='kael'){close.classList.add('pilot-exit');close.textContent='Wyjdź';close.setAttribute('aria-label','Opuść rozmowę i wróć do świata')}h.append(text,close);return h}
if(globalThis.customElements)customElements.define('pf-speech',class extends HTMLElement {
 connectedCallback(){this.disposeDialogue=this.mountDialogue?.();}
 disconnectedCallback(){this.disposeDialogue?.();}
});
export function speech(npc,text,animate=false){
 const a=node('pf-speech',undefined,'lc-speech'),line=node('p',text,'lc-line');
 a.append(node('small',personas[npc].name,'lc-speaker'),line);
 a.mountDialogue=()=>{
  const pager=mountDialoguePages(line,text,{
   previousLabel:'‹ Wstecz',nextLabel:'Dalej ›',animate,
   interval:npc==='kael'?KAEL_REVEAL_MS:20,step:npc==='kael'?1:5
  });
  return ()=>pager.stop();
 };
 return a;
}
export function quickReplies(npc,input,onEdit=()=>{}){const box=node('div',undefined,'lc-choices');for(const choice of personas[npc].choices){const b=button(choice,()=>{if(input.disabled)return;if(input.value.trim()&&input.value!==choice&&!confirm('Zastąpić obecną odpowiedź?'))return;input.value=choice;onEdit(choice);input.focus()},'lc-choice');if(npc==='kael')b.dataset.pilotIcon=dialogueIcon(choice);box.append(b)}return box}
// An approved personal chapter is only copied into the editable message on request.
// The whole quoted excerpt remains visible before send. No implicit context sharing.
export function chapterDraft(title,prose,existing,max){if(typeof title!=='string'||typeof prose!=='string'||!prose.trim())return null;const prefix=(existing.trim()?existing.trim()+'\n\n':'')+'Fragment zatwierdzonej osobistej opowieści (fikcja, nie nowe fakty): '+title+' — ';const room=max-prefix.length;if(room<40)return null;return prefix+prose.slice(0,Math.min(room,400));}
export function chapterButton(input,chapter,onEdit=()=>{}){const b=button('Przywołaj fragment ostatniego rozdziału',()=>{const c=chapter();if(!c)return;const next=chapterDraft(c.title,c.prose,input.value,input.maxLength);if(!next){alert('Brak miejsca na fragment. Skróć swoją wiadomość.');return}input.value=next;onEdit(next);input.focus()},'lc-choice');b.dataset.pilotIcon='book';b.disabled=!chapter();return b}
export function fold(title,...children){const d=node('details',undefined,'lc-fold');d.append(node('summary',title),...children);return d}

export function responseEditor(title, fields) {
 const dialog=node('dialog',undefined,'consultation-editor');
 dialog.setAttribute('aria-label',title);
 const section=node('section');
 const header=node('header');
 header.append(node('h3',title),button('Wróć do rozmowy',()=>dialog.close()));
 section.append(header,...fields);
 dialog.append(section);
 return dialog;
}

export function consultationTabs(groups, state) {
 const root=node('div',undefined,'consultation-tabs'),nav=node('div',undefined,'consultation-navigation'),area=node('div');
 nav.setAttribute('aria-label','Widoki konsultacji');
 nav.setAttribute('role','navigation');
 const tabs=groups.map(([label,children])=>{
  const page=node('div',undefined,'consultation-tab');
  page.append(...children);
  const tab=button(label,()=>show(label));
  nav.append(tab);area.append(page);
  return {label,tab,page};
 });
 function show(label){
  state.tab=label;
  for(const row of tabs){
   row.page.hidden=row.label!==label;
   row.tab.setAttribute('aria-pressed',String(!row.page.hidden));
  }
 }
 root.append(nav,area);
 show(tabs.some(row=>row.label===state.tab)?state.tab:tabs[0].label);
 return root;
}
