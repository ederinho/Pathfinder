import {setAudioLocation} from './living-audio-921.js';
import {panorama,silhouette} from './immersion-art-921.js';
import {locationScene,sanctuaryPilot} from './sanctuary-pilot-921.js';
import {campaignDay,campaignPosition,canContinueAuthored} from './authored-campaign-921.js';
import {showAuthoredCampaign,showLocalConversation} from './authored-campaign-ui-921.js';
import {openServerSettings} from './server-921.js';
// Living World 0.15.0: offline navigation, existing service screens.
import './app-921.js';
import './kael-mock.js';
import './oracle-ui.js';
import {openRoom,openCompass,openRelations} from './beyond-ui-921.js';
import {drawGuildBalances,readBeyond,readStory,readAuthoredCampaign,canSpeakLocally,readAvailableOverheard} from './app-921.js';
import {openStory} from './story-ui-921.js';
import {storyNodes} from './story-921.js';
import {openScene} from './vn-921.js';
const district = {
 courtyard:{name:'Dziedziniec Ostatniej Latarni',actions:[]},
 workshop:{name:'Warsztat Torvena',actions:[]},
 herbalist:{name:'Dom Miry',actions:[]},
 bridge:{name:'Stary most',actions:[]},
 mill:{name:'Stary młyn wodny',actions:[]},
 stone:{name:'Kamień pod korzeniami',actions:[]},
};
const villageRooms={workshop:'II.03',herbalist:'II.05',bridge:'II.07',mill:'II.15',stone:'II.09'};
const locations=Object.freeze({
 ...district,
 guild:{name:'Ostatnia Latarnia',kind:'GILDIA WĘDROWCÓW',symbol:'⚜',description:'Tu Wędrowcy odnajdują zlecenia, zapasy i ludzi gotowych wysłuchać ich opowieści.',routes:['hall','market','sanctuary','archive','chamber','road'],actions:[]},
 hall:{name:'Sala Gildii',kind:'KONTRAKTY I ROZMOWY',symbol:'⚔',description:'Tablica zleceń czeka na tych, którzy chcą obrać kolejny krok. Kael pomaga wyznaczyć zadania na dziś.',routes:['guild'],actions:[['Porozmawiaj z Kaelem','kaelWorldEntry'],['Tablica Gildii','toggleOffers'],['Moje zlecenia','quests','journal']]},
 market:{name:'Kram Rovana',kind:'HANDEL I WYPOSAŻENIE',symbol:'◈',description:'Przyjrzyj się towarom kupca albo sprawdź stan swoich zasobów.',routes:['guild'],actions:[['Odwiedź Rovana','merchantWorldEntry'],['Ekwipunek','equipment','character']]},
 sanctuary:{name:'Sanktuarium Wyroczni',kind:'REFLEKSJA I KAMPANIE',symbol:'◇',description:'Miejsce spokojnej rozmowy o możliwych drogach. Nie każda decyzja wymaga natychmiastowej odpowiedzi.',routes:['guild'],actions:[['Porozmawiaj z Wyrocznią','oracleWorldEntry'],['Osobiste kampanie','campaigns','journal']]},
 chamber:{name:'Kwatera Wędrowca',kind:'ODPOCZYNEK',symbol:'☾',description:'Własne miejsce w Ostatniej Latarni. Tutaj nic nie wymaga pośpiechu.',routes:['guild'],actions:[['Postać Wędrowca','profile','character']]},
 road:{name:'Szlak do Brzezin',kind:'TAJEMNICA SZLAKU',symbol:'◇',description:'W oddali droga znika wśród drzew. Brzeziny czekają na odkrycie. Rozdział obejmuje dni fabularne 4–7.',routes:['guild'],actions:[]},
 archive:{name:'Archiwum Gildii',kind:'HISTORIA WĘDROWCA',symbol:'▤',description:'Kroniki i opowieści pozwalają spojrzeć wstecz na przebytą drogę.',routes:['guild'],actions:[['Otwórz kronikę','history','history'],['Odwiedź Kronikarza','chroniclerOpen']]}
});
const root=document.getElementById('world');
const el=(tag,text,cls)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node};
const button=(text,fn,cls)=>{const b=el('button',text,cls);b.type='button';b.addEventListener('click',fn);return b};
let current='guild';
try{const stored=localStorage.getItem('pathfinder-world-location-v1');if(Object.hasOwn(locations,stored))current=stored}catch{}
let mapOpen=current==='guild'?'region':false,travelTimer=null;
let mapOpenedFromRoom=false;
function canTravel(id){
 if(!Object.hasOwn(locations,id))return false;
 if(id==='road')return readStory().finished||canSpeakLocally('neri');
 if(!Object.hasOwn(villageRooms,id))return true;
 const progress=readAuthoredCampaign();
 if(!progress)return false;
 const {visited}=campaignPosition(progress,true);
 return canTravel('road')&&visited.has(villageRooms[id]);
}
function motion(){return !document.hidden&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.body.classList.contains('fx-off')&&!document.body.classList.contains('living-battery')}
function cancelTravel(){if(travelTimer!==null)clearTimeout(travelTimer);travelTimer=null;root.classList.remove('world-leaving');root.removeAttribute('aria-busy');root.querySelectorAll('.map-pin,.atlas-destination').forEach(b=>{b.disabled=b.dataset.locked==='true'})}
function transition(target,enter){if(travelTimer!==null)return;const finish=()=>{cancelTravel();enter();if(motion())root.querySelector('.world-map,.world-scene')?.animate?.([{opacity:.3,transform:'scale(1.012)'},{opacity:1,transform:'scale(1)'}],{duration:440,easing:'cubic-bezier(.2,.65,.2,1)'})};if(!motion()||!mapOpen){finish();return}const map=root.querySelector('.world-map');if(map&&target){const r=map.getBoundingClientRect(),b=target.getBoundingClientRect();map.style.transformOrigin=`${b.left+b.width/2-r.left}px ${b.top+b.height/2-r.top}px`};root.setAttribute('aria-busy','true');root.querySelectorAll('.map-pin,.atlas-destination').forEach(b=>b.disabled=true);root.classList.add('world-leaving');travelTimer=setTimeout(finish,350)}
let lastSceneLocation;
function remember(id){if(id!=='sanctuary')mapOpenedFromRoom=false;current=id;try{localStorage.setItem('pathfinder-world-location-v1',id)}catch{}}
let previousRooms=[];
function leaveRoom(){
 const last=previousRooms.pop();
 if(last&&canTravel(last)){remember(last);render(true);return;}
 showMap(current==='road'||Object.hasOwn(villageRooms,current)?'region':'town');
}
function enterRoom(id){
 if(!canTravel(id)||id===current)return;
 if(previousRooms.at(-1)===id)previousRooms.pop();
 else previousRooms.push(current);
 mapOpen=false;remember(id);render(true);root.scrollTop=0;window.scrollTo(0,0);
}
function go(id,target){if(!canTravel(id)||travelTimer!==null)return;transition(target,()=>{if(id!=='guild'){remember(id);mapOpenedFromRoom=false;}mapOpen=id==='guild'?'town':false;render(true);root.scrollTop=0;window.scrollTo(0,0)})}
function showMap(level='region'){previousRooms=[];cancelTravel();mapOpen=level==='town'?'town':'region';if(!canTravel(current))current='guild';render();root.scrollTop=0;window.scrollTo(0,0)}
const regionPins=[['guild',72,34],['road',69,76]];
const townPins=[['hall',28,43],['sanctuary',80,29],['market',80,53],['archive',25,65],['chamber',71,69]];
const iconPaths={guild:'M12 2v20M7 7h10M9 22h6M12 2l-5 5h10zM5 12h14l-2 7H7z',hall:'M4 4l15 15m1-15L5 19M3 15l6 6m6-18l6 6M3 3l4 1-3 3zM21 3l-4 1 3 3z',market:'M12 3v18M4 7h16M5 7l-3 8h6zM19 7l-3 8h6zM7 21h10',sanctuary:'M12 2l8 6H4zM6 10v10m6-10v10m6-10v10M3 22h18',archive:'M12 6Q6 2 3 5v15q5-3 9 0q4-3 9 0V5q-5-3-9 1zm0 0v14',chamber:'M17 3a9 9 0 1 0 4 15 9 9 0 0 1-4-15z',road:'M12 3l7 9-7 9-7-9zM12 8v5m0 3v1',lock:'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4'};
function mapIcon(id){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');p.setAttribute('d',iconPaths[id]);p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.5');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');svg.append(p);return svg}
function worldStoryDay(story){
 const progress=readAuthoredCampaign();
 return canContinueAuthored(progress) ? campaignDay(progress) : storyNodes[story.node].day;
}
function campaignLabel(story){
 const progress=readAuthoredCampaign();
 if(campaignPosition(progress)==='book-two-end')return 'Rozpocznij Księgę III';
 return story.node==='arrival'&&story.line===0&&!(progress?.line||progress?.trail.length)
   ?'Rozpocznij kampanię':'Wznów kampanię';
}
function enterCampaign(story){
 const refresh=()=>render();
 if(canContinueAuthored(readAuthoredCampaign()))showAuthoredCampaign(refresh);
 else openStory(refresh);
}
function renderMap(){root.replaceChildren();const town=mapOpen==='town';const top=el('div',undefined,'atlas-toolbar');if(town)top.append(button('‹ Mapa świata',()=>showMap(),'atlas-back'));else top.append(el('span','ATLAS WĘDROWCA','atlas-eyebrow'));root.append(top);
 const title=el('h2',town?'Ostatnia Latarnia':'Mapa świata','atlas-title');root.append(title);
 const map=el('section',undefined,'world-map atlas-map '+(town?'atlas-town':'atlas-region'));map.setAttribute('aria-label',town?'Mapa Ostatniej Latarni':'Mapa regionu');const art=el('img',undefined,'atlas-art');art.src='./overhaul-art/'+(town?'settlement':'region')+'.webp';art.alt='';art.draggable=false;map.append(art);const effects=el('div',undefined,'atlas-atmosphere');effects.setAttribute('aria-hidden','true');effects.append(el('i',undefined,'atlas-mist'),el('i',undefined,'atlas-beacon'));map.append(effects);
 for(const [id,x,y] of town?townPins:regionPins){const loc=locations[id],locked=!canTravel(id);const b=button('',()=>go(id,b),'map-pin');b.dataset.dest=id;b.dataset.locked=String(locked);b.style.setProperty('--pin-x',String((x-50)/100));b.style.setProperty('--pin-y',String((y-50)/100));b.style.left=x+'%';b.style.top=y+'%';b.disabled=locked;b.setAttribute('aria-label',loc.name+(locked?' — po prologu':''));const mark=el('span',undefined,'map-symbol');mark.append(mapIcon(locked?'lock':id));b.append(mark,el('span',loc.name,'map-label'));if(locked)b.append(el('small','Po prologu','map-lock'));map.append(b)}
 const atlas=el('div',undefined,'atlas-layout');
 const destinations=el('section',undefined,'atlas-destinations');
 destinations.append(el('h3','Miejsca'));
 for(const [id] of town?townPins:regionPins){
   const loc=locations[id],locked=!canTravel(id);
   const entry=button('',()=>go(id,map.querySelector('[data-dest="'+id+'"]')),'atlas-destination');
   entry.dataset.locked=String(locked);entry.disabled=locked;entry.append(mapIcon(locked?'lock':id));
   const label=el('span',loc.name);if(locked)label.append(el('small','Po prologu'));
   entry.append(label);destinations.append(entry);
 }
 atlas.append(map,destinations);root.append(atlas);
 if(town){
   const story=readStory();
   const chapter=el('div',undefined,'atlas-chapter');
   if(!story.finished||canContinueAuthored(readAuthoredCampaign())){
     chapter.append(el('div','Kroniki Zapomnianych Dróg · dzień '+worldStoryDay(story)+' / 66','atlas-chapter-title'));
     chapter.append(button(campaignLabel(story),()=>enterCampaign(story),'atlas-chapter-action'));
   }
   if(chapter.children.length)atlas.append(chapter);
 }
}
function activate(id,tab){
 if(tab){document.querySelector('nav [data-tab="'+tab+'"]').click();if(id==='quests')document.querySelector('[data-jview="quests"]').click();else if(id==='equipment')document.querySelector('[data-cview="equipment"]').click();else if(id==='campaigns'){document.querySelector('[data-jview=campaigns]').click()}else if(id!=='history'&&id!=='profile')document.getElementById(id).click();return;}
 if(openScene(id,service=>{const entry=document.getElementById(service);if(entry&&!entry.disabled)entry.click();else alert('Konsultacja AI jest dostępna w aplikacji Android z uruchomionym backendem.')}))return;const target=document.getElementById(id);if(target&&!target.disabled)target.click();
}
const worldTab=document.querySelector('nav [data-tab=world]');
const sceneReturn=button('',()=>worldTab.click(),'scene-return');
const previousView=button('‹ Wstecz',()=>returnToView(),'scene-return');
document.querySelector('main > header').append(previousView,sceneReturn);
const viewStack=[];
let activeTab='journal', returning=false;
function syncHud(){
 setAudioLocation(current);
 const worldVisible=activeTab==='world';
 document.body.classList.toggle('player-interface-active',['journal','character','bestiary','history'].includes(activeTab));
 document.body.classList.toggle('chronicle-active',activeTab==='history');
 const backdrop=current==='hall'||current==='sanctuary'
  ? './living-locations-v1/scenes/'+(current==='hall'?'guild-hall':'oracle-sanctuary')+'.webp'
  : panorama(current)??'./overhaul-art/settlement.webp';
 document.body.style.setProperty('--player-scene','url("'+backdrop+'")');
 document.body.classList.toggle('sanctuary-active',worldVisible&&!mapOpen&&current!=='guild');
 sceneReturn.hidden=worldVisible||current==='guild';
 previousView.hidden=worldVisible||!viewStack.length;
 sceneReturn.textContent='Wróć: '+locations[current].name;
}
function returnToView(){
 const target=viewStack.pop();
 if(!target)return false;
 returning=true;
 document.querySelector('nav [data-tab="'+target.tab+'"]').click();
 target.subview?.click();
 returning=false;
 syncHud();
 return true;
}
window.pathfinderBack=()=>{
 const dialog=document.activeElement?.closest('dialog[open]')??[...document.querySelectorAll('dialog[open]')].at(-1);
 if(dialog){
  if(dialog.requestClose)dialog.requestClose();
  else if(dialog.dispatchEvent(new Event('cancel',{cancelable:true})))dialog.close();
  return true;
 }
 const libraryBack=activeTab==='history'&&document.querySelector('.chronicle-shelf-pane:not([hidden]) [data-chronicle-back]');
 if(libraryBack){libraryBack.click();return true;}
 if(activeTab!=='world')return returnToView();
 if(mapOpen&&mapOpenedFromRoom){mapOpenedFromRoom=false;mapOpen=false;render(true);return true;}
 if(!mapOpen){leaveRoom();return true;}
 if(mapOpen==='town'){showMap();return true;}
 return returnToView();
};
function renderGuildHall(focus){
 const spots=[];
 const marker='./living-locations-v1/ui/hotspot-dot.webp';
 const rune='./living-locations-v1/ui/hotspot-rune.webp';
 const action=(label,activate)=>({label,activate});
 const add=(id,x,y,label,actions,file=marker,actor=false)=>{
  spots.push({id,x,y,label,actions,file,actor});
 };
 function talk(id){
  showLocalConversation(id,()=>root.querySelector('[data-hotspot="'+id+'"]')?.focus({preventScroll:true}));
 }
 const atlas=()=>{showMap('town');mapOpenedFromRoom=true;};
 if(canTravel('market'))add('market',26,51,'Kram Rovana',[action('Idź: Kram Rovana',()=>enterRoom('market'))]);
 if(canTravel('archive'))add('archive',39,43,'Archiwum',[action('Idź: Archiwum Gildii',()=>enterRoom('archive'))]);
 add('board',61,45,'Tablica Gildii',[action('Tablica Gildii',()=>activate('toggleOffers'))]);
 if(canTravel('sanctuary'))add('sanctuary',88,47,'Sanktuarium',[action('Odszukaj Sanktuarium w atlasie',atlas)],rune);
 const meeting=[];
 if(canSpeakLocally('kael'))meeting.push(action('Pogawędka z Kaelem',()=>talk('kael')));
 meeting.push(action('Porozmawiaj z Kaelem',()=>activate('kaelWorldEntry')));
 const story=readStory();
 if(!story.finished||canContinueAuthored(readAuthoredCampaign()))meeting.push(action(campaignLabel(story),()=>enterCampaign(story)));
 meeting.push(action('Znajomości w Gildii',openRelations));
 if(readAvailableOverheard())meeting.push(action('Przysłuchaj się przy kominku',()=>showLocalConversation('ambient',()=>render())));
 add('meeting',48,76,'Spotkania w Gildii',meeting);
 const passage=[];
 for(const id of ['chamber','courtyard'])if(canTravel(id))passage.push(action('Idź: '+locations[id].name,()=>enterRoom(id)));
 add('passages',84,74,'Przejścia',passage,rune);
 add('journal',64,79,'Moje zlecenia',[action('Moje zlecenia',()=>activate('quests','journal'))]);
 for(const [id,label,x,y] of [
  ['silas','Silas',75,57],['morrigan','Morrigan',55,98],['lita','Lita',35,91],['tarek','Tarek',94,80],
 ]){
  if(canSpeakLocally(id))add(id,x,y,label,[action('Pogawędka: '+label,()=>talk(id))],silhouette(id)??marker,Boolean(silhouette(id)));
 }
 const balances=el('div',undefined,'guild-wallet-grid hall-balances');
 balances.id='hallGuildBalances';
 balances.setAttribute('aria-label','Zasoby gildii');
 drawGuildBalances(balances);
 const {scene,title}=locationScene({name:'Sala Gildii',key:'hall',spots,atlas,back:leaveRoom,balances});
 root.replaceChildren(scene);
 if(focus){title.tabIndex=-1;title.focus({preventScroll:true});}
}
const roomMarkers={
 market:{rovan:[66,77],equipment:[45,73],hall:[47,40]},
 archive:{edran:[47,70],alden:[29,79],chronicle:[68,67],hall:[86,40]},
 chamber:{diary:[28,69],character:[58,60],hall:[86,46]},
 courtyard:{tarek:[70,74],hall:[28,48],atlas:[86,50]},
 road:{workshop:[54,43],herbalist:[27,45],bridge:[84,49],mill:[71,69],stone:[27,76],neri:[50,77],expedition:[66,29]},
 workshop:{torven:[54,72],road:[84,40]},
 herbalist:{mira:[39,73],road:[83,38]},
 bridge:{road:[29,60]},
 mill:{road:[78,61]},
 stone:{road:[75,63]},
};

function renderPanoramicRoom(focus){
 const room=current, loc=locations[room];
 const spots=[];
 const marker='./living-locations-v1/ui/hotspot-dot.webp';
 const rune='./living-locations-v1/ui/hotspot-rune.webp';
 const action=(label,activate)=>({label,activate});
 function add(id,label,actions,{travel=false,npc}={}){
  if(!actions.length)return;
  const [x,y]=roomMarkers[room][id];
  const actor=npc&&silhouette(npc);
  spots.push({id,x,y,label,actions,file:actor||(travel?rune:marker),actor:Boolean(actor)});
 }
 const atlas=(level='town')=>{showMap(level);mapOpenedFromRoom=true;};
 const conversation=(id,name)=>canSpeakLocally(id)
  ?[action('Pogawędka z '+name,()=>showLocalConversation(id,()=>root.querySelector('[data-hotspot="'+id+'"]')?.focus({preventScroll:true})))]
  :[];
 const route=(id,label=locations[id].name)=>{
  if(canTravel(id))add(id,label,[action('Idź: '+locations[id].name,()=>enterRoom(id))],{travel:true});
 };
 if(room==='market'){
  add('rovan','Rovan',[
   ...conversation('rovan','Rovanem'),action('Odwiedź Rovana',()=>activate('merchantWorldEntry')),
  ],{npc:'rovan'});
  add('equipment','Ekwipunek',[action('Ekwipunek',()=>activate('equipment','character'))]);
 }
 if(room==='archive'){
  add('edran','Edran',[
   ...conversation('edran','Edranem'),action('Odwiedź Kronikarza',()=>activate('chroniclerOpen')),
  ],{npc:canSpeakLocally('edran')?'edran':undefined});
  add('alden','Alden',conversation('alden','Aldenem'),{npc:'alden'});
  add('chronicle','Kronika',[action('Otwórz kronikę',()=>activate('history','history'))]);
 }
 if(room==='chamber'){
  add('diary','Pamiętnik',[
   action('Pamiętnik i kwatera',openRoom),action('Kompas · cele i kamienie milowe',openCompass),
   action('Znajomości w Gildii',openRelations),
  ]);
  add('character','Postać Wędrowca',[action('Postać Wędrowca',()=>activate('profile','character'))]);
 }
 if(room==='courtyard'){
  add('tarek','Tarek',conversation('tarek','Tarkiem'),{npc:'tarek'});
  add('atlas','Mapa świata',[action('Otwórz atlas',()=>atlas('region'))],{travel:true});
 }
 if(room==='road'){
  for(const [id,label,npc,spoken] of [
   ['workshop','Warsztat Torvena','torven','Torvenem'],['herbalist','Dom Miry','mira','Mirą'],
  ]){
   const actions=conversation(npc,spoken);
   if(canTravel(id))actions.unshift(action('Idź: '+locations[id].name,()=>enterRoom(id)));
   add(id,label,actions,{travel:true});
  }
  route('bridge');route('mill');route('stone','Kamień');
  add('neri','Neri',conversation('neri','Neri'),{npc:'neri'});
  const chapter=readBeyond().chapter;
  if(!chapter.finished&&readAuthoredCampaign()?.graphVersion!==2)
   add('expedition','Wyprawa',[action(chapter.node==='bridge'&&chapter.line===0?'Rozpocznij wyprawę':'Wznów wyprawę',()=>openStory(()=>render(),true))]);
 }
 if(room==='workshop')add('torven','Torven',conversation('torven','Torvenem'),{npc:'torven'});
 if(room==='herbalist')add('mira','Mira',conversation('mira','Mirą'),{npc:'mira'});
 const village=Object.hasOwn(villageRooms,room);
 if(village)route('road','Brzeziny');
 else if(room!=='road')route('hall','Sala Gildii');
 const {scene,title}=locationScene({name:loc.name,key:room,art:panorama(room),spots,
  atlas:()=>atlas(village||room==='road'?'region':'town'),back:leaveRoom});
 root.replaceChildren(scene);
 if(focus){title.tabIndex=-1;title.focus({preventScroll:true});}
}
function render(focus=false){
 if(!canTravel(current))remember('guild');
 syncHud();
 root.dataset.location=mapOpen?'':current;
 const entered=!mapOpen&&lastSceneLocation!==current;
 lastSceneLocation=mapOpen?null:current;
 if(entered&&motion())requestAnimationFrame(()=>{
  if(lastSceneLocation===current&&motion())
   root.querySelector('.sanctuary-pilot')?.animate([{opacity:.48},{opacity:1}],{duration:420,easing:'ease-out'});
 });
 if(current==='guild'&&!mapOpen)mapOpen='town';
 if(mapOpen){renderMap();return}
 if(current==='hall'){renderGuildHall(focus);return;}
 if(current==='sanctuary'){
  const oracle=[{label:'Porozmawiaj z Wyrocznią',activate:()=>activate('oracleWorldEntry')}];
  if(canSpeakLocally('oracle'))oracle.unshift({label:'Pogawędka z Wyrocznią',
   activate:()=>showLocalConversation('oracle',()=>root.querySelector('[data-hotspot=oracle]')?.focus({preventScroll:true}))});
  const {scene,title}=sanctuaryPilot({
   oracle,books:[{label:'Osobiste kampanie',activate:()=>activate('campaigns','journal')}],
   door:[{label:'Idź: Sala Gildii',activate:()=>enterRoom('hall')}],
   atlas:()=>{mapOpenedFromRoom=true;showMap('town');},
  });
  root.replaceChildren(scene);
  if(focus){title.tabIndex=-1;title.focus({preventScroll:true});}
  return;
 }
 renderPanoramicRoom(focus);
}
const settings=document.getElementById('settingsDialog');const aiSettings=document.getElementById('cinematicAISettings');if(window.Capacitor?.isNativePlatform?.()){aiSettings.hidden=false;aiSettings.onclick=()=>{settings.close();openServerSettings()}}
render();
document.querySelectorAll('nav [data-tab]').forEach(tab=>tab.addEventListener('click',()=>{
 const next=tab.dataset.tab;
 if(!returning&&next!==activeTab){
  const subview=document.querySelector(activeTab==='journal'?'[data-jview][aria-pressed=true]':'[data-cview][aria-pressed=true]');
  viewStack.push({tab:activeTab,subview:activeTab==='journal'||activeTab==='character'?subview:null});
  if(viewStack.length>32)viewStack.shift();
 }
 activeTab=next;
 cancelTravel();
 if(next==='world'){
  if(current==='guild'){showMap();return;}
  mapOpen=false;mapOpenedFromRoom=false;
  render();
 }else syncHud();
}));
