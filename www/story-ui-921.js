import {playNpcLine,silenceNpc} from './living-audio-921.js';
import {fitDialogue} from './dialogue-layout-921.js';
import {readStory,advanceStory,readBeyond,advanceBeyond} from './app-921.js';
import {chapterNodes} from './beyond-921.js';
import {storyNodes} from './story-921.js';
import {sceneArtwork} from './awakening-art-921.js';
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const btn=(text,fn)=>{const b=el('button',text,'vn-choice');b.type='button';b.onclick=fn;return b};
const d=el('dialog',undefined,'pf-vn pf-story dialogue-experience');d.setAttribute('aria-label','Kampania autorska');document.body.append(d);
let chapter=false,busy=false,refresh=null,timer=null,pageIndex=0,pageOffset=0;
function stop(){if(timer!==null)clearInterval(timer);timer=null}
function exit(){if(busy)return;stop();d.onclick=null;d.close();d.replaceChildren();refresh?.();refresh=null}
d.addEventListener('cancel',e=>{e.preventDefault();exit()});
function draw(resize=false){stop();const s=chapter?readBeyond().chapter:readStory(),n=(chapter?chapterNodes:storyNodes)[s.node];d.dataset.theme=n.theme;const speaker=s.finished?'Narrator':n.speakers[s.line],portrait=speaker==='Narrator'?null:({Kael:'kael',Edran:'edran',Silas:'silas',Morrigan:'morrigan',Alden:'alden'})[speaker];const previousStage=d.querySelector('.vn-stage');const top=el('header',undefined,'vn-top');top.append(el('span',(chapter?'BRZEZINY':'PROLOG')+' · DZIEŃ '+n.day+' / 66','vn-location'),btn('Wróć do świata',exit));const stage=previousStage?.dataset.sceneKey===n.theme+':'+portrait?previousStage:sceneArtwork(n.theme,portrait);stage.dataset.sceneKey=n.theme+':'+portrait;const panel=el('section',undefined,'vn-panel');panel.classList.toggle('narrator-panel',speaker==='Narrator');const full=s.finished?(chapter?'Rozdział Brzeziny zakończony.':'Prolog zakończony. Szlak do Brzezin jest otwarty.'):n.lines[s.line],line=el('p','','vn-line');line.setAttribute('aria-label',full);panel.append(el('small',n.location,'gold'),el('h2',speaker==='Narrator'?'Narrator':speaker,'vn-speaker'),line);const actions=el('div',undefined,'vn-choices'),status=el('p','','muted');status.setAttribute('role','status');const hint=btn('Dotknij, aby pominąć tekst',tap);hint.className='vn-tap-hint';panel.append(actions,hint,status);d.replaceChildren(top,stage,panel);d.scrollTop=0;
 playNpcLine(d,JSON.stringify([d.dataset.theme,s.node,s.line,s.finished]),speaker,full);
 const pages=fitDialogue(full,line);
 if(resize)pageIndex=Math.max(0,pages.findLastIndex(page=>page.offset<=pageOffset));
 pageIndex=Math.min(pageIndex,pages.length-1);pageOffset=pages[pageIndex].offset;
 const page=pages[pageIndex].text, morePages=pageIndex+1<pages.length;
 if(pageIndex>0)hint.before(btn('‹ Wstecz',()=>{pageIndex--;draw();}));
 const following=morePages||!s.finished&&s.line<n.lines.length-1;
 let revealed=false,choicesAt=Infinity,shown=0;const units=Array.from(page);
 async function next(i,leave=false){if(busy)return;busy=true;d.querySelectorAll('button').forEach(b=>b.disabled=true);try{await (chapter?advanceBeyond:advanceStory)(s,i);pageIndex=0;if(leave){busy=false;exit()}else draw()}catch{status.textContent='Nie zapisano postępu. Spróbuj ponownie.';d.querySelectorAll('button').forEach(b=>b.disabled=false);hint.disabled=!following}finally{busy=false}}
 function tap(){if(busy)return;if(!revealed){silenceNpc(d);reveal();return}if(morePages){pageIndex++;draw();}else if(following)next(null)}
 d.onclick=e=>{if(e.target.closest('button,a,input,textarea,select,label,[role=button]'))return;tap()};
 function reveal(){if(revealed)return;revealed=true;stop();line.textContent=page;if(following){hint.textContent='Dalej ›';return}hint.textContent=s.finished?(chapter?'Koniec rozdziału':'Koniec prologu'):'Wybierz odpowiedź';hint.disabled=true;choicesAt=performance.now()+450;if(s.finished)actions.append(btn('Wróć do Gildii',()=>{if(performance.now()>=choicesAt)exit()}));else for(const [i,c] of n.choices.entries()){const newDay=c.to&&(chapter?chapterNodes:storyNodes)[c.to].day>n.day;actions.append(btn(newDay?c.label+' · dzień '+(chapter?chapterNodes:storyNodes)[c.to].day:c.label,()=>{if(performance.now()>=choicesAt)next(i)}));if(newDay&&n.choices.length===1)actions.append(btn('Zakończ dzień i wróć później',()=>{if(performance.now()>=choicesAt)next(i,true)}));else if(newDay&&i===n.choices.length-1)actions.append(btn('Zapisz miejsce i wróć później',()=>{if(performance.now()>=choicesAt)exit()}))}}
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||(document.body.classList.contains('text-fx-off')||document.body.classList.contains('living-battery')))reveal();else timer=setInterval(()=>{shown=Math.min(units.length,shown+2);line.textContent=units.slice(0,shown).join('');if(shown>=units.length)reveal()},22);
}
export function openStory(onClose,mode=false){if(d.open||mode&&!readStory().finished)return;chapter=mode;refresh=onClose;pageIndex=0;d.showModal();draw()}

window.addEventListener('resize',()=>{if(d.open&&!busy)draw(true);});
