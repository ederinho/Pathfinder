import {hybridPortrait} from './hybrid-character-921.js';
import {drawAttributeSheet,drawInventory,drawProgress,rankAt,recordAdvance} from './wanderer-921.js';
import {openCreator,discardCreatorDraft} from './creator-921.js';
import {mountChronicler,discardBiographyDraft} from './chronicler-ui-921.js';
import {applyPersonalReport, personalBeast, personalReport} from './chronicler-save-921.js';
import {chronicleLibrary} from './chronicle-library-921.js';
import {physicalBoard,physicalContract} from './guild-physical-921.js';
import {formSteps} from './form-wizard-921.js';
import {textPages,viewPages,playerPageSize} from './view-pages-921.js';
import {canMeet,normalizeLocalWorld,rememberConversation,conversationOptions,availableOverheard} from './living-world-921.js';
import {brzezinyOfferStates,zlotnicaKnowledge} from './brzeziny-921.js';
import {normalizeCampaign,advanceCampaign,campaignPosition,acceptBrzezinyOffer} from './authored-campaign-921.js';
import {showAuthoredCampaign} from './authored-campaign-ui-921.js';
import {sceneArtwork} from './awakening-art-921.js';
import {applyStaticArtwork, attributeIcon, visualIcon} from './visual-assets-v01.js';
import {questRecord,deedRecord} from './living-chronicle-921.js';
import {openReader,renderBook,startCycle,saveBookChapter,cycle,narrativeDay} from './book-921.js';
import {normalizeBeyond,chapterStep,weeklyOffers,acceptWeekly,addGoal,setGoalStep,removeGoal,relationship} from './beyond-921.js';
import {playRewardChime as chime} from './living-audio-921.js';
import {normalizeStory,storyStep,noteEncounter} from './story-921.js';
import {offerOracle,newOracle,appendOracle} from './oracle-921.js';
import {contractGold,rewardCampaign,wallet,shop,purchase,equip,visitOffer,recordVisit,canUndo} from './economy-921.js';
import {postKaelOffers,postOracleOffer,acceptGuildOffer,postAuthoredKaelOffer,authoredOfferState} from './guild-offers-921.js';
import {renderMonsters} from './bestiary-921.js';
import {renderChronicle} from './chronicle-921.js';
import {questArt,questInstructions} from './guild-921.js';
import {gearArt,beastIllustration,upgradeMessages,evolutionPrompt} from './art-921.js';
import {openArchive,queueArchive,flushArchive,watchArchive,recoverMissingArchive} from './archive-921.js';
import {stats,types,day,allocation,chronKey,chronMetrics,ascClasses,ascState,canonical} from './core-921.js';
import {key,normalize,cleanProfile,validateBackup,validateJourney,normalizeOrigins} from './storage-921.js';
import {backupLimit,backupSchema,encryptBackup,decryptBackup} from './crypto-921.js';
import {parseReport as parseReportData,mergeWorld} from './reports-921.js';
applyStaticArtwork();
function parseReport(raw){return parseReportData(raw,data)}
const $=id=>document.getElementById(id), templates=[['Powtórka japońskiego – 30 min',2,25],['Obejrzenie wykładu',2,25],['Trening fizyczny',1,25],['Porządek w kwaterze',5,10],['Praca nad projektem',3,50],['Spacer',1,10],['Przygotowanie posiłku',9,25]];
let data={quests:[],log:[],profile:cleanProfile()}, editing=null, restoring=false;
try{data=await openArchive()}catch(e){
 $('splash')?.remove();document.querySelector('main').style.display='none';let panel=el('section');panel.style.margin='20px';panel.append(el('h2','Nie można otworzyć archiwum'),el('p','Nie nadpisano istniejących danych. '+e.message),action('Spróbuj ponownie',()=>location.reload()));let label=el('label','Przywróć kopię, jeśli archiwum jest puste'),input=el('input');input.type='file';input.accept='.json,application/json';label.append(input);panel.append(label);document.body.append(panel);input.onchange=async()=>{input.disabled=true;try{let f=input.files[0];if(!f)return;if(f.size>14000000)throw Error('size');let raw=JSON.parse(await f.text());if(raw?.schema===backupSchema){let password=await backupPassword(false);if(password===null)return;raw=await decryptBackup(raw,password)}else if(f.size>backupLimit)throw Error('size');let d=validateBackup(raw);if(confirm('Przywrócić kopię do pustego archiwum?')){await recoverMissingArchive(d);location.reload()}}catch(err){alert('Nie przywrócono kopii. '+err.message)}finally{input.disabled=false;input.value=''}};throw e;
}
function hudValues(state){return {gold:wallet(state).gold,day:narrativeDay(state)};}
function showHudValues(values){
 $('hudGold').textContent=String(values.gold);
 $('hudDay').parentElement.hidden=values.day===null;
 $('hudDay').textContent=values.day??'';
}
function persist(next){
 const values=hudValues(next);
 const task=queueArchive(next);
 task.then(()=>showHudValues(values),()=>{});
 return task;
}
function save(){persist(data)}
watchArchive(({pending,failure})=>{let p=$('archiveStatus');p.textContent=failure?'Błąd zapisu: '+failure.message+' Wyeksportuj kopię przed zamknięciem.':pending?'Zapisywanie w archiwum…':'Zapis lokalny · IndexedDB';p.classList.toggle('gold',!!failure);p.closest('.archive-footer').classList.toggle('archive-ok',!pending&&!failure);$('archiveRetry').hidden=!failure||!!failure.conflict||!!pending;});
$('archiveRetry').onclick=()=>save();
export async function recoverDialogueArchive(){if(!$('archiveRetry').hidden)await persist(data);}
window.addEventListener('beforeunload',e=>{if($('archiveStatus').textContent!=='Zapis lokalny · IndexedDB'){e.preventDefault();e.returnValue=''}});

function el(tag,txt,cls){let e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e}function bar(x){let p=el('progress');p.max=100;p.value=x%100;return p}function completion(q){return data.log.find(l=>l.id===q.id&&(q.type!=='daily'||day(l.time)===day()))}function resetDaily(){let changed=false;for(let q of data.quests)if(q.type==='daily'&&q.stepDay!==day()){q.steps.forEach(s=>s.done=false);q.stepDay=day();changed=true}if(changed)save()}
const chronUI={year:new Date().getFullYear(),month:new Date().getMonth(),range:1,selected:null,open:new Set(),limit:20};
const diaryArchive=$("diaryArchive");
function renderChronicles(){
 const root=$('chronicles');
 renderChronicle(root,data,chronUI,{el,action,stats,allocation,chronKey,chronMetrics,day,redraw:renderChronicles,questTitle:l=>deedRecord(l,data.quests,templateTitle).questTitle});
 renderBook(root,data,{el,action,onStart:()=>economyCommit(n=>startCycle(n)),onSaveChapter:c=>economyCommit(n=>saveBookChapter(n,c)),templateTitle});
 chronicleLibrary(root,diaryArchive,{el,action,achievements:[...awards.filter(entry=>entry[2](data)),
  ...(data.reports??[]).filter(personalReport).flatMap(report=>report.notes.map(note=>[note,'Dokonanie zatwierdzone u Kronikarza · bez dodatkowego EXP']))]});
}
function render(){
 if(restoring)return;
 renderOrigins();renderJourney();settleExpired();resetDaily();renderBestiary();renderChronicles();renderBoard();
 renderCharacter();
}
// Prevent WebView long-press and drag behavior on game scenery, not on editable controls.
document.addEventListener('contextmenu',e=>{if(e.target instanceof Element&&!e.target.closest('input,textarea,[contenteditable=true],.selectable,a'))e.preventDefault()});
document.addEventListener('dragstart',e=>{if(e.target instanceof Element&&e.target.closest('img,svg'))e.preventDefault()});
const chroniclerScene=$('chronicler');
chroniclerScene.classList.add('lc-scene');
chroniclerScene.prepend(sceneArtwork('archive','edran'));
$('merchantWorldEntry').onclick=openMerchant;
$('toggleOffers').onclick=()=>{
  $('guildBoardStatus').textContent='';
  renderBoard();
  $('guildBoard').showModal();
};
$('guildBoardClose').onclick=()=>$('guildBoard').close();
const beastUI={filter:'all',pages:{page:0}}, campaignPage={page:0};
function renderBestiary(){
 const progress=data.authoredCampaign;
 const knowledge=progress?.graphVersion===2?zlotnicaKnowledge(campaignPosition(progress,true)):'none';
 const worldEntry=knowledge==='none'?null:{id:'world:zlotnica',name:'Złotnica',knowledge,
  description:'Bestiariusz świata · '+{hearsay:'Zasłyszana relacja',observed:'Zaobserwowana',documented:'Udokumentowana'}[knowledge]};
 renderMonsters($('beasts'),data,beastUI,{el,action,day,save,redraw:renderBestiary,copy:copyCharacterText,paginate:viewPages,worldEntry});
 const root=$('campaigns'),list=data.campaigns||[];
 root.replaceChildren(el('h3','Osobiste kampanie'));
 if(!list.length)root.append(el('p','Brak kampanii. Odwiedź Wyrocznię lub przekaż raport Kronikarzowi.','muted'));
 const campaignCards=[];
 for(const campaign of list){
  const card=el('section');
  card.append(el('h4',campaign.name),el('p',campaign.description),
    el('p',({active:'Aktywna',completed:'Ukończona',paused:'Wstrzymana'})[campaign.status],'gold'));
  for(const step of campaign.steps||[]){
   const label=el('label'),check=el('input');check.type='checkbox';check.checked=step.done;
   check.onchange=()=>{if(restoring)return;step.done=check.checked;save();renderBestiary()};
   label.append(check,document.createTextNode(' '+step.name));card.append(label);
  }
  const history=el('details');history.append(el('summary','Historia'));
  for(const entry of [...(campaign.history||[])].reverse())history.append(el('p',day(entry.time)+' · '+entry.note));
  card.append(history,action('Zakończ kampanię',()=>{
   if(restoring||campaign.status==='completed')return;
   campaign.status='completed';rewardCampaign(data,campaign);save();renderBestiary();renderWallet();
  }),action('Usuń wpis',()=>{
   if(restoring||!confirm('Usunąć wpis?'))return;
   data.campaigns=list.filter(item=>item!==campaign);save();renderBestiary();
  }));
  campaignCards.push(card);
 }
 if(campaignCards.length){
  const pages=el('div');root.append(pages);viewPages(pages,campaignCards,1,campaignPage);
 }
}
function reports(){return data.reports||(data.reports=[])}
function showReport(){let root=$('reportResult');root.replaceChildren();$('reportInput').hidden=false;try{let r=parseReport($('reportText').value);let narrative=el('article',undefined,'report-narrative');narrative.append(el('small','KRONIKA · OPOWIEŚĆ','gold'),el('h2','Rozdział wędrowca'));const prose=el('div');narrative.append(prose);viewPages(prose,textPages(r.story,180).map(part=>el('p',part,'story')),1);const edit=action('Zmień raport',()=>{$('reportInput').hidden=false;root.replaceChildren();$('chronicler').scrollTop=0});const panels=[narrative,el('p','Nie dodawaj ponownie aktywności już rozliczonych w dzienniku. Anonimizuj dane innych osób przed przekazaniem tekstu do AI.')];let world=[];for(let [items,campaign] of [[r.campaigns,true]])for(let item of items){let label=el('label'),check=el('input');check.type='checkbox';check.checked=true;check.style.width='auto';label.append(check,document.createTextNode(' '+(campaign?'Kampania: ':'Bestiariusz: ')+item.name+' · '+item.status));panels.push(label,...textPages(item.description,180).map(part=>el('p',part,'muted')));world.push({item,campaign,check})}let rows=[];for(let a of r.activities){let box=el('section'),check=el('input'),xp=el('input'),label=el('label');check.type='checkbox';check.checked=!data.log.some(l=>day(l.time)===day()&&canonical(l.name)===canonical(a.name));check.style.width='auto';label.append(check,document.createTextNode(' '+a.name+(check.checked?'':' · możliwy duplikat')));xp.type='number';xp.min=1;xp.max=1000;xp.value=a.xp;box.append(label,el('small',a.indices.map(i=>stats[i]).join(' · ')),xp);panels.push(box);rows.push({a,check,xp})}let total=el('p',undefined,'gold');let update=()=>{let sum=rows.filter(x=>x.check.checked).reduce((n,x)=>n+(Number.isInteger(+x.xp.value)&&+x.xp.value>0&&+x.xp.value<=1000?+x.xp.value:0),0);total.textContent='Nagroda: '+sum+' EXP · po długu: '+Math.max(0,sum-debt())+' EXP'};rows.forEach(x=>{x.check.onchange=update;x.xp.oninput=update});update();const reportPages=el('div');root.append(reportPages,edit,total,action('Zapisz w kronice i odbierz EXP',async()=>{if(restoring)return;try{parseReport($('reportText').value);let selected=rows.filter(x=>x.check.checked);if((!selected.length&&!world.some(w=>w.check.checked)&&!r.story.trim())||selected.some(x=>!Number.isInteger(+x.xp.value)||+x.xp.value<1||+x.xp.value>1000))throw Error('Wybierz aktywności i popraw EXP.');if(!confirm('Zatwierdzić raport?'))return;settleExpired();let before=progressSnapshot(),remaining=debt(),earned=0,time=Date.now(),next=JSON.parse(JSON.stringify(data));selected.forEach((x,i)=>{let gross=+x.xp.value,withheld=Math.min(remaining,gross);remaining-=withheld;earned+=gross-withheld;next.log.push({id:'report:'+r.id+':'+i,name:x.a.name,stat:x.a.indices[0],extra:x.a.indices.slice(1),xp:gross-withheld,withheld,time})});for(let w of world.filter(w=>w.check.checked)){let previous=w.campaign?next.campaigns?.find(c=>c.id===w.item.id)?.status:null;mergeWorld(next,w.item,w.campaign,time);if(w.campaign&&previous!=='completed'&&w.item.status==='completed')rewardCampaign(next,w.item,time)}(next.reports||(next.reports=[])).push({id:r.id,story:r.story,time});restoring=true;try{await flushArchive();await persist(next);data=next;}finally{restoring=false;}normalizeOrigins(data);$('reportText').value='';$('reportInput').hidden=false;root.replaceChildren();$('chronicler').close();render();announce(before,earned)}catch(e){alert(e.message)}},'primary'));viewPages(reportPages,panels,1);$('reportInput').hidden=true;$('chronicler').scrollTop=0}catch(e){$('reportInput').hidden=false;root.append(el('p',e.message,'muted'))}}
$('storyPrompt').onclick=async()=>{let msg='Stwórz raport JSON zgodny z pathfinder-report-v1 na podstawie wydarzeń, które opiszę poniżej. Napisz rozbudowaną, klimatyczną opowieść dark fantasy w trzeciej osobie (około 400–650 słów, maksymalnie 8000 znaków), w kilku akapitach oddzielonych pustym wierszem. Nie dopisuj faktycznych zdarzeń ani danych osobowych. Następnie activities z nazwą czynności (name), xp (1–1000), stats (polskie nazwy: '+stats.join(', ')+'). Nie naliczaj ponownie nagród za wcześniej wykonane zadania. Opcjonalnie kampanie: id, name, description, status (active/completed/paused), note, steps [{name,done}]. W razie braku zmian użyj pustych tablic. Zachowaj fikcyjne archetypy, bez danych innych osób. Zwróć wyłącznie JSON z schema, unikalnym id, story, activities, campaigns.\nMoje wydarzenia:\n';try{await navigator.clipboard.writeText(msg);$('storyPromptStatus').textContent='Skopiowano. Wklej do ChatGPT i opisz wydarzenia bez danych poufnych.'}catch{$('storyPromptStatus').textContent='Nie udało się skopiować polecenia.'}};$('chroniclerOpen').onclick=()=>$('chronicler').showModal();$('chroniclerClose').onclick=()=>$('chronicler').close();$('reportPreview').onclick=showReport;$('reportText').oninput=()=>$('reportResult').replaceChildren();$('reportFile').onchange=async()=>{try{let f=$('reportFile').files[0];if(!f)return;if(f.size>100000)throw Error('Raport jest za duży.');$('reportText').value=await f.text();showReport()}catch(e){alert(e.message)}finally{$('reportFile').value=''}};
function clearForm(){editing=null;$('honorLabel').hidden=true;$('form').reset();$('dateLabel').hidden=true;$('template').value='';$('submit').textContent='Dodaj zadanie';$('cancel').hidden=true;for(let c of $('extras').querySelectorAll('input'))c.checked=false}
function editQuest(q){editing=q.id;$('name').value=q.name;$('stat').value=q.stat;$('type').value=q.type;$('honorLabel').hidden=q.type!=='contract';$('honor').value='day';$('dateLabel').hidden=true;$('xp').value=q.xp;$('steps').value=q.steps.map(s=>s.name).join('\n');for(let c of $('extras').querySelectorAll('input'))c.checked=q.extra.includes(+c.value);$('submit').textContent='Zapisz zmiany';$('cancel').hidden=false;if(!$('editor').open)$('editor').showModal()}
stats.forEach((s,i)=>{ $('stat').add(new Option(s,i));let l=el('label'),c=el('input');c.type='checkbox';c.value=i;c.style.width='auto';l.append(c,document.createTextNode(' '+s));$('extras').append(l)});templates.forEach((t,i)=>$('template').add(new Option(t[0],i)));$('template').onchange=()=>{if($('template').value==='')return;let t=templates[+$('template').value];$('name').value=t[0];$('stat').value=t[1];$('difficulty').value=t[2];$('xp').value=t[2]};$('difficulty').onchange=()=>{$('xp').value=$('difficulty').value};$('cancel').onclick=()=>{clearForm();$('editor').close()};$('form').onsubmit=e=>{e.preventDefault();let n=$('name').value.trim();if(!n)return;let old=data.quests.find(q=>q.id===editing),stat=+$('stat').value,type=$('type').value;if(!Number.isInteger(+$('xp').value)||+$('xp').value<1||+$('xp').value>1000){alert('EXP musi być liczbą całkowitą od 1 do 1000.');return}if(old&&old.type!==type&&data.log.some(l=>l.id===old.id)){alert('Nie można zmienić rodzaju zadania po zdobyciu EXP. Utwórz nowe zadanie.');return}let deadline=type==='contract'?(old?.type==='contract'?old.deadline:chosenDeadline()):null;if(type==='contract'&&!(old?.type==='contract')&&(!Number.isFinite(deadline)||deadline<=Date.now())){alert('Wybierz przyszły termin.');return}let q={story:old?.story||'',id:old?.id||Date.now().toString(36)+Math.random().toString(36).slice(2),name:n,stat,type,xp:+$('xp').value,extra:[...$('extras').querySelectorAll('input:checked')].map(c=>+c.value).filter(i=>i!==stat),steps:$('steps').value.split('\n').map(x=>x.trim()).filter(Boolean).map(name=>({name,done:old?.steps.some(s=>s.name===name&&s.done)||false})),stepDay:day(),deadline};if(old)data.quests[data.quests.indexOf(old)]=q;else data.quests.push(q);save();clearForm();$('editor').close();render()};document.querySelectorAll('nav [data-tab], #settingsOpen').forEach(b=>b.onclick=()=>{['journal','character','history','bestiary','world','settingsDialog'].forEach(t=>$(t).classList.toggle('hidden',t!==b.dataset.tab));document.querySelectorAll('nav [data-tab]').forEach(x=>{x.classList.toggle('active',x===b);if(x===b)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});$(b.dataset.tab).scrollTop=0;window.scrollTo(0,0)});document.querySelector('nav button').classList.add('active');function validPortrait(f){return ['image/jpeg','image/png','image/webp'].includes(f.type)&&f.size>0&&f.size<=15000000}
function backupPassword(repeat){return new Promise(resolve=>{let dialog=el('dialog'),form=el('form'),a=el('input'),b=el('input');dialog.className='settings-backup-password';a.type=b.type='password';a.autocomplete=b.autocomplete=repeat?'new-password':'current-password';a.required=true;let label=el('label','Hasło kopii');label.append(a);form.append(label);if(repeat){let l=el('label','Powtórz hasło (min. 12 znaków)');b.required=true;l.append(b);form.append(l)}let ok=el('button','Zatwierdź'),cancel=el('button','Anuluj');cancel.type='button';form.append(ok,cancel);dialog.append(form);document.body.append(dialog);let result=null;form.onsubmit=e=>{e.preventDefault();if(repeat&&(a.value.length<12||a.value!==b.value)){alert('Hasła muszą być identyczne i mieć minimum 12 znaków.');return}result=a.value;dialog.close()};cancel.onclick=()=>dialog.close();dialog.onclose=()=>{a.value=b.value='';dialog.remove();resolve(result)};dialog.showModal()})}
// PF_ANDROID_BACKUP_FIX_1
function backupErrorLabel(e){let name=typeof e?.name==='string'?e.name:'Error';if(!/^[A-Za-z]{1,50}$/.test(name))name='Error';let code=['size','base64','format'].includes(e?.message)?' / '+e.message:'';return name+code}
$('export').onclick=async()=>{let button=$('export');button.disabled=true;let stage='hasło';try{let password=await backupPassword(true);if(password===null)return;stage='szyfrowanie';let encrypted=await encryptBackup(data,password),text=JSON.stringify(encrypted);if(window.Capacitor?.isNativePlatform?.()){stage='moduły Android';let {Filesystem,Share}=window.Capacitor.Plugins||{};if(!Filesystem?.writeFile||!Share?.share)throw Error('Native plugins unavailable');stage='zapis pliku';let name='pathfinder-backup-'+Date.now()+'.json';let result=await Filesystem.writeFile({path:name,data:text,directory:'CACHE',encoding:'utf8'});stage='udostępnianie pliku';await Share.share({files:[result.uri],dialogTitle:'Zachowaj zaszyfrowaną kopię Pathfinder'});}else{stage='pobieranie';let u=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=el('a');a.href=u;a.download='pathfinder-backup-encrypted.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),3000)}}catch(e){alert('Eksport: '+stage+' / '+backupErrorLabel(e)+'. Zapis gry nie został zmieniony.')}finally{button.disabled=false}};
let failedBackupRestore;
$('import').onchange=async()=>{let input=$('import');input.disabled=true;let stage='wybór pliku';try{let f=input.files[0];if(!f)return;stage='rozmiar pliku';if(f.size>14000000)throw Error('size');stage='odczyt pliku';let text=await f.text();stage='format JSON';let raw=JSON.parse(text.replace(/^\uFEFF/,''));if(raw?.schema===backupSchema){stage='hasło';let password=await backupPassword(false);if(password===null)return;stage='odszyfrowanie';raw=await decryptBackup(raw,password)}else if(f.size>backupLimit)throw Error('size');stage='walidacja danych';let d=validateBackup(raw);stage='potwierdzenie';if(confirm('Zastąpić obecny postęp kopią?')){let main=document.querySelector('main');main.inert=true;restoring=true;try{stage='oczekujące zapisy';await flushArchive().catch(error=>{if(error!==failedBackupRestore||error.conflict)throw error});stage='zapis archiwum';try{await persist(d)}catch(error){failedBackupRestore=error;throw error}failedBackupRestore=undefined;stage='odświeżenie interfejsu';data=d;document.dispatchEvent(new Event('pathfinder-backup-restored'));clearForm();fillProfile()}finally{restoring=false;main.inert=false;render()}}}catch(e){alert('Import: '+stage+' / '+backupErrorLabel(e)+'.')}finally{input.value='';input.disabled=false}};
const glyphPaths=["M3 9h3v6H3z M18 9h3v6h-3z M6 12h12 M8 7v10 M16 7v10", "M13 2 5 14h6l-1 8 9-12h-6z", "M3 5q5-2 9 2 4-4 9-2v14q-5-2-9 2-4-4-9-2z M12 7v14", "M12 2 21 6v7q-2 6-9 9-7-3-9-9V6z M8 12l3 3 5-6", "M12 2 16 9 23 10 18 16 19 22 12 19 5 22 6 16 1 10 8 9z", "M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5", "M12 20 3 11Q0 4 7 4l5 4 5-4q7 0 4 7z", "M3 4h18v12H10l-6 5v-5H3z M7 9h10 M7 12h7", "M12 2q8 4 8 11t-8 9q-8-2-8-9t8-11z M12 6v12 M8 10l4 3 4-3", "M5 3v7q0 3 3 3v9 M11 3v7q0 3-3 3 M19 3q-5 5-5 10h5v9z", "M12 2 22 12 12 22 2 12z M15 8l-2 5-5 3 2-5z", "M12 12Q1 11 4 5t8 7Q13 1 19 4t-7 8Q23 13 20 19t-8-7Q11 23 5 20t7-8 M12 12v10"]; function glyph(i){let n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("viewBox","0 0 24 24");n.setAttribute("class","glyph");n.setAttribute("aria-hidden","true");let p=document.createElementNS(n.namespaceURI,"path");p.setAttribute("d",glyphPaths[i]);p.setAttribute("fill","none");p.setAttribute("stroke","currentColor");p.setAttribute("stroke-width","1.5");p.setAttribute("stroke-linejoin","round");n.append(p);return attributeIcon(i,n)} const icons=['💪','🏃','📚','⚔️','⚽','📋','🤝','🗣️','🧠','🍳','🧭','🍀'];
const talents=[['Silne ramię','Żelazny chwyt','Tytan'],['Wędrowiec','Niezłomny','Maratończyk'],['Uczeń','Badacz','Mędrzec'],['Wytrwały','Strażnik przysięgi','Żelazna wola'],['Zawodnik','Atleta','Mistrz areny'],['Planista','Strateg','Architekt'],['Towarzysz','Sojusznik','Filary wspólnoty'],['Rozmówca','Mediator','Dyplomata'],['Uważność','Troska o siebie','Wewnętrzna równowaga'],['Kucharz','Alchemik smaku','Mistrz kuchni'],['Odkrywca','Podróżnik','Pionier'],['Szczęśliwy traf','Ulubieniec losu','Dziecko fortuny']];
const awards=[['Pierwszy krok','Ukończ 1 zadanie',d=>d.log.length>=1],['Łowca kontraktów','Ukończ 10 zadań dowolnego rodzaju',d=>d.log.length>=10],['Doświadczony','Zdobądź 500 EXP',d=>d.log.reduce((a,l)=>a+l.xp,0)>=500],['Legenda szlaku','Zdobądź 1000 EXP',d=>d.log.reduce((a,l)=>a+l.xp,0)>=1000],['Wszechstronny','Rozwiń 6 różnych atrybutów',d=>stats.filter((_,i)=>d.log.some(l=>allocation(l,i)>0)).length>=6],['Siedem rozdziałów','Wykonuj zadania w 7 różnych dniach',d=>new Set(d.log.map(l=>day(l.time))).size>=7]];
function progressSnapshot(){let total=data.log.reduce((a,l)=>a+l.xp,0),values=stats.map((_,i)=>data.log.reduce((a,l)=>a+allocation(l,i),0));return {guild:wallet(data),levels:[total,...values].map(x=>1+Math.floor(x/100)),awards:awards.map(a=>a[2](data)),asc:{...ascState(values,total),total}}}
let noticeTimer,flashTimer;const sound=$('sound');try{sound.checked=localStorage.getItem('pathfinder-sound')==='1'}catch(e){}sound.onchange=()=>{try{localStorage.setItem('pathfinder-sound',sound.checked?'1':'0')}catch(e){}if(sound.checked)chime(false)};function announce(before,xp){let after=progressSnapshot(),messages=['+'+xp+' EXP'];const gain=wallet(data);if(before.guild){for(const [k,label] of [['gold','złota'],['seals','Pieczęć Gildii'],['shards','Odłamek Przeznaczenia']])if(gain[k]>before.guild[k])messages.push('+'+(gain[k]-before.guild[k])+' '+label)}let level=false,award=false;after.levels.forEach((v,i)=>{if(v>before.levels[i]){level=true;messages.push((i?stats[i-1]:'AWANS POSTACI')+' — poziom '+v)}});awards.forEach((a,i)=>{if(after.awards[i]&&!before.awards[i]){award=true;messages.push('OSIĄGNIĘCIE: '+a[0])}});let upgrades=upgradeMessages(before.asc,after.asc);messages.push(...upgrades);if(upgrades.length)award=true;let n=$('notice');n.hidden=true;n.className='notice'+(level?' level':'')+(award?' award':'');n.textContent=messages.join('\n');void n.offsetWidth;n.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.hidden=true,level||award?6500:2200);document.body.classList.remove('xpflash');void document.body.offsetWidth;document.body.classList.add('xpflash');clearTimeout(flashTimer);flashTimer=setTimeout(()=>document.body.classList.remove('xpflash'),1000);chime(level||award);if(document.getElementById("livingHaptic").checked&&navigator.vibrate)navigator.vibrate(level?[35,55,70]:25)}
function forgeArt(kind){const colors={wanderer:'#786449',guardian:'#50545a',scholar:'#55466a',alchemist:'#486452'},c=colors[kind]||colors.wanderer;const prop={wanderer:'<path d="M210 140L225 340" stroke="#c5a77a" stroke-width="7"/>',guardian:'<path d="M210 135L235 150L230 230L210 250L190 230L185 150Z" fill="#777b80" stroke="#c5a77a"/>',scholar:'<path d="M180 175L220 165L245 190L205 205Z" fill="#c5a77a" stroke="#37291e" stroke-width="3"/>',alchemist:'<path d="M218 165V190L235 220Q218 245 200 220L215 190V165Z" fill="#80a56a" stroke="#d4bd83" stroke-width="3"/>'}[kind]||'';return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450"><rect width="300" height="450" fill="#171310"/><circle cx="150" cy="125" r="91" fill="#352a20" stroke="#9b7948"/><path d="M55 400L85 180L115 125H185L215 180L245 400Z" fill="${c}" stroke="#b49a6a" stroke-width="3"/><path d="M105 125Q100 45 150 40Q200 45 195 125L180 155H120Z" fill="#211d1b" stroke="#a58b62" stroke-width="3"/><path d="M126 96Q150 80 174 96L169 130L150 145L131 130Z" fill="#b89a79"/><path d="M131 105L144 108M156 108L169 105" stroke="#201a17" stroke-width="3"/><path d="M115 155L150 205L185 155M150 205V380M90 250H210" fill="none" stroke="#d0b17c" stroke-width="3"/><path d="M110 395L120 275H145V395M155 395V275H180L190 395" fill="#24211f" stroke="#786449" stroke-width="3"/>${prop}<rect x="12" y="12" width="276" height="426" fill="none" stroke="#927342" stroke-width="2"/></svg>`)}
let forgeURL='';function forgePreview(){let f=$('portraitFile').files[0],p=cleanProfile(data.profile),img=$('forgePreview');if(forgeURL){URL.revokeObjectURL(forgeURL);forgeURL=''}if(f&&validPortrait(f))forgeURL=URL.createObjectURL(f);let kind=$('heroArchetype').value;let url=forgeURL||p.portrait||(kind?forgeArt(kind):'');img.hidden=!url;img.style.display=url?'block':'none';if(url)img.src=url;else img.removeAttribute('src')}
$('portraitFile').addEventListener('change',forgePreview);$('heroArchetype').addEventListener('change',forgePreview);async function forgeCopy(selfie){let prompt=(selfie?'Przekształć załączone selfie, zachowując rozpoznawalne rysy twarzy. ':'Stwórz fikcyjnego bohatera na podstawie opisu. ')+'Pathfinder: pełna sylwetka, dark fantasy manga seinen, szczegółowa kreska tuszem, przygaszone brązy, czerń i złoto, średniowieczny strój, pionowa kompozycja 2:3, bez tekstu. '+$('heroName').value+' '+$('heroTitle').value+' '+$('heroDescription').value;try{await navigator.clipboard.writeText(prompt);$('forgeStatus').textContent='Polecenie skopiowane. Wklej je do ChatGPT.'}catch{window.prompt('Skopiuj polecenie:',prompt)}}$('forgePrompt').onclick=()=>forgeCopy(false);$('forgeSelfie').onclick=()=>forgeCopy(true);

// Character views are independent of the archive and reward rules.
let characterView='overview', resetCharacterAttributes;
const characterLandscape=window.matchMedia('(orientation: landscape) and (min-width:600px)');
function placeCharacterAttributes(){
 const inOverview=characterLandscape.matches&&characterView==='overview';
 const target=$(inOverview?'c-overview':'c-stats');
 if($('stats').parentElement!==target)target.append($('stats'));
 if(inOverview)resetCharacterAttributes?.();
}
characterLandscape.addEventListener('change',placeCharacterAttributes);
placeCharacterAttributes();
function setCharacterView(view,scroll=true){characterView=view;placeCharacterAttributes();for(let id of ['overview','equipment','development','titles','achievements','story','stats'])$('c-'+id).hidden=id!==view;document.querySelectorAll('[data-cview]').forEach(b=>{b.classList.toggle('selected',b.dataset.cview===view);b.setAttribute('aria-pressed',String(b.dataset.cview===view))});if(scroll)$('character').scrollTop=0}
export function backCharacterPage(){
 const back=$('c-'+characterView)?.querySelector('[data-wanderer-back]');
 if(back){back.click();return true;}
 if(characterView==='overview')return false;
 setCharacterView(['titles','achievements'].includes(characterView)?'development':'overview');
 return true;
}
function infoDialog(title,content){let d=el('dialog'),body=el('section'),head=el('div',undefined,'character-heading');head.append(el('h3',title),action('✕',()=>d.close(),'close-red'));head.lastChild.setAttribute('aria-label','Zamknij');body.append(head);const paragraphs=content.filter(item=>typeof item==='string');const pages=el('div');body.append(pages);viewPages(pages,paragraphs.flatMap(item=>textPages(item,200).map(part=>el('p',part))),1);body.append(...content.filter(item=>typeof item!=='string'));d.append(body);d.onclose=()=>d.remove();document.body.append(d);d.showModal();return d}
function infoButton(title,fn){let b=action('i',fn,'info-dot');b.setAttribute('aria-label',title);return b}
async function copyCharacterText(text){try{await navigator.clipboard.writeText(text);alert('Skopiowano. Wklej do wybranego AI.')}catch{window.prompt('Skopiuj tekst:',text)}}
const titlePage={page:0}, achievementPage={page:0};
function playerPortrait(p=cleanProfile(data.profile)){
 if(p.hybrid)return hybridPortrait(p.hybrid,data.economy?.equipped);
 const image=el('img',undefined,'character-portrait');
 image.src=p.portrait||(p.archetype?forgeArt(p.archetype):'./overhaul-art/wanderer.webp');
 image.alt='Portret Wędrowca';
 return image;
}
function characterLink(label,view){
 const link=action(label,()=>setCharacterView(view));
 link.dataset.cview=view;
 link.setAttribute('aria-pressed',String(characterView===view));
 return link;
}
function renderCharacter(){
 const p=cleanProfile(data.profile),progress=progressSnapshot(),{asc}=progress;
 const [level]=progress.levels,total=asc.total,rank=rankAt(level);
 const values=stats.map((_,i)=>data.log.reduce((sum,row)=>sum+allocation(row,i),0));
 const root=$('profile'),hero=$('hero'),description=$('characterDescription');
 root.dataset.stage=rank;
 root.replaceChildren(playerPortrait(p));
 const currentTitle=p.title||asc.titles.filter(t=>t.unlocked).at(-1)?.name;
 const heading=el('div',undefined,'character-heading');
 heading.append(el('h2',p.name||'Bezimienny wędrowiec'));
 const characterInfo=infoButton('Ustawienia postaci i portretu',()=>{
  const edit=action('Edytuj Kartę Wędrowca',()=>{dialog.close();launchCreator()});
  const forge=action('Otwórz Kuźnię bohaterów',()=>{dialog.close();fillProfile();$('forgeDialog').showModal()});
  const copy=action('Kopiuj opis awansu',()=>copyCharacterText(evolutionPrompt(asc,level)));
  const paths=action('Ścieżki klas',()=>{dialog.close();infoDialog('Dawne ścieżki symboliczne',
   ascClasses.map(([name,i,j])=>name+' · '+stats[i]+' '+values[i]+' / '+stats[j]+' EXP'))});
  const descriptionLink=p.description?action('Opis postaci',()=>{dialog.close();infoDialog('Opis postaci',[p.description])}):null;
  const dialog=infoDialog('Informacje o postaci',[currentTitle?[p.name||'Bezimienny wędrowiec',currentTitle].join(' · '):(p.name||'Bezimienny wędrowiec'),'Rangi i relikty odzwierciedlają rozliczone aktywności.',edit,forge,copy,paths,...(descriptionLink?[descriptionLink]:[])]);
 });
 const ranks=el('div',undefined,'character-rankline');
 ranks.append(el('span',rank,'gold'),el('strong','Poziom '+level));
 const experience=bar(total);
 experience.setAttribute('aria-label','Postęp do następnego poziomu');
 const equipped=shop.find(item=>item.id===data.economy.equipped);
 const slot=el('div',undefined,'wanderer-equipped');
 if(equipped)slot.append(cloakImage(equipped));
 slot.append(el('span',equipped?equipped.name:'Slot płaszcza · pusty'));
 hero.replaceChildren(heading,ranks,experience,el('p',total+' / '+(level*100)+' EXP do progu','gold'),slot);
 if(currentTitle&&currentTitle!==rank)hero.append(el('small',currentTitle,'muted'));
 description.replaceChildren(characterLink('Pochodzenie','story'),characterInfo);
 resetCharacterAttributes=drawAttributeSheet($('stats'),{el,action,glyph,bar,values,log:data.log,talents,onSelect:()=>setCharacterView('stats')});
 drawProgress($('wandererProgress'),{el,action,exp:total,bar,log:data.log,campaigns:data.campaigns??[],
  awards:data.economy.campaignAwards,reports:data.reports??[],
  links:[characterLink('Tytuły','titles'),characterLink('Osiągnięcia','achievements')]});
 drawInventory($('equipmentList'),{el,action,portrait:()=>playerPortrait(p),cloakImage,gearArt,
  wallet:wallet(data),economy:data.economy,gear:asc.gear,
  changeGear:id=>economyCommit(next=>equip(next,id)),balances:drawGuildBalances});
 const titles=$('titleList'),deeds=$('achievements');
 const cards=asc.titles.filter(t=>t.unlocked).map(t=>{
  const row=el('article',undefined,'title-item');
  row.append(el('strong','✦ '+t.name),el('small','Zdobyty przy '+t.xp+' EXP','muted'));return row;
 });
 if(cards.length)viewPages(titles,cards,playerPageSize(61,1,6),titlePage);
 else titles.replaceChildren(el('p','Nie zdobyto jeszcze żadnego tytułu.','muted'));
 const achievements=awards.filter((_,index)=>progress.awards[index]).map(([title,detail])=>{
  const box=el('article',undefined,'title-item');
  box.append(el('strong','✦ '+title),el('p',detail,'muted'));return box;
 });
 if(achievements.length)viewPages(deeds,achievements,playerPageSize(81,1,4),achievementPage);
 else deeds.replaceChildren(el('p','Pierwsze osiągnięcie przed Tobą.','muted'));
}
for(let b of document.querySelectorAll('[data-cview]'))b.onclick=()=>setCharacterView(b.dataset.cview);
setCharacterView('overview',false);
$('forgeClose').onclick=()=>$('forgeDialog').close();
$('titlesInfo').onclick=()=>infoDialog('Tytuły',['Wyświetlamy tylko zdobyte tytuły. Zależą od aktualnego globalnego EXP i mogą się zmienić po cofnięciu aktywności. W Kuźni możesz ustawić własny przydomek.']);
function fillProfile(){let p=cleanProfile(data.profile);$('heroName').value=p.name;$('heroTitle').value=p.title;$('portraitFile').value='';$('heroDescription').value=p.description;$('heroArchetype').value=p.archetype;forgePreview()}
$('profileForm').onsubmit=async e=>{e.preventDefault();let p=cleanProfile(data.profile),f=$('portraitFile').files[0];try{if(f)p.portrait=await readPlayerPortrait(f);const archetype=$('heroArchetype').value;if(f||p.archetype!==archetype)delete p.hybrid;p.description=$('heroDescription').value.trim();p.archetype=archetype;p.name=$('heroName').value.trim();p.title=$('heroTitle').value.trim();data.profile=p;save();fillProfile();render();$('forgeDialog').close()}catch(e){alert('Nie udało się wczytać portretu. Wybierz mniejszy obraz.')}};$('removePortrait').onclick=()=>{data.profile=cleanProfile(data.profile);data.profile.portrait='';$('portraitFile').value='';save();fillProfile();render()};
const lore=[['Tajemnica pradawnych run','W ruinach skryptorium znaleziono znaki, których nikt nie potrafi odczytać. Zgłęb ich znaczenie.',0],['Nauki starego mistrza','Mistrz czeka w bibliotece. Wysłuchaj jego nauk i zachowaj je w pamięci.',1],['Próba żelaza','Cień bezczynności krąży po szlaku. Zahartuj ciało, by stawić mu czoła.',2],['Plugastwo w kwaterze','Domowe licho zagnieździło się pośród rzeczy. Przywróć porządek w swojej siedzibie.',3],['Kuźnia przeznaczenia','Nieznany szlak wymaga odwagi. Poczynij krok w stronę własnego dzieła.',4],['Szlakiem leśnych duchów','Leśne ścieżki wzywają. Wyrusz na wędrówkę.',5],['Uczta alchemika','Kocioł czeka na składniki. Przygotuj posiłek godny wędrowca.',6]];
const artPaths=['M18 66 Q8 45 24 25 L40 12 55 25 Q72 45 62 66 L52 57 40 75 28 57Z M26 40l10 6-10 4 M54 40l-10 6 10 4 M32 59h16 M40 12V4','M12 65L40 9 68 65Z M20 57h40 M40 20v34 M29 38h22','M15 70L62 12 68 18 21 76Z M12 52l22 20 M65 70L18 12 12 18 59 76Z M68 52L46 72','M13 64Q8 38 30 25L25 8 40 20 55 8 50 25Q72 38 67 64L55 57 40 72 25 57Z M25 42l9 5-9 3 M55 42l-9 5 9 3','M40 7L67 21V50L40 74 13 50V21Z M40 18v44 M25 37h30','M40 5L18 32h12L10 57h25v17h10V57h25L50 32h12Z','M12 35h56L60 65Q40 80 20 65Z M20 35Q10 15 30 10 M40 30Q55 17 40 5 M60 35Q72 20 60 12'];
function art(i){let n=document.createElementNS('http://www.w3.org/2000/svg','svg');n.setAttribute('viewBox','0 0 80 80');n.setAttribute('class','contractart');n.setAttribute('aria-hidden','true');let c=document.createElementNS(n.namespaceURI,'circle');c.setAttribute('cx',40);c.setAttribute('cy',40);c.setAttribute('r',37);c.setAttribute('fill','none');c.setAttribute('stroke','currentColor');c.setAttribute('stroke-dasharray','1 4');let p=document.createElementNS(n.namespaceURI,'path');p.setAttribute('d',artPaths[i%7]);p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.7');let hatch=document.createElementNS(n.namespaceURI,'path');hatch.setAttribute('d','M13 52L23 62 M12 57L20 65 M57 18L65 26 M60 15L68 23 M15 40L19 44 M61 43L67 49 M26 70H54 M30 73H50 M26 10H54');hatch.setAttribute('stroke','currentColor');hatch.setAttribute('stroke-width','.65');hatch.setAttribute('opacity','.65');hatch.setAttribute('fill','none');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');n.append(c,hatch,p);return n}
function templateTitle(name){const i=templates.findIndex(t=>t[0]===name);return i>=0?lore[i][0]:null}
function questLore(q){if(q.id.startsWith('kael-'))return [q.story||q.name,'Kontrakt powierzony przez Kaela.',q.stat%7];let i=templates.findIndex(t=>t[0]===q.name);return i>=0?lore[i]:[q.story||q.name,'Zlecenie zapisane przez wędrowca.',q.stat%7]}
function action(txt,fn,cls){let b=el('button',txt,cls);b.onclick=fn;return b}
function events(){return data.consequences||(data.consequences=[])}
function debt(){return Math.max(0,events().reduce((a,x)=>a+x.penalty,0)-data.log.reduce((a,x)=>a+(Number.isInteger(x.withheld)?Math.max(0,x.withheld):0),0))}
function endToday(){let d=new Date();d.setHours(24,0,0,0);return +d}
function chosenDeadline(){let mode=$('honor').value;if(mode==='day')return endToday();let d=new Date();if(mode==='week'){d.setDate(d.getDate()+(7-d.getDay())%7);d.setHours(24,0,0,0);return +d}let v=$('dueDate').value;if(!v)return NaN;d=new Date(v+'T00:00:00');d.setHours(24,0,0,0);return +d}
function activeOffer(i){return data.quests.some(q=>q.type==='contract'&&q.name===templates[i][0]&&!completion(q))||data.quests.some(q=>q.type==='contract'&&q.name===templates[i][0]&&completion(q)&&day(completion(q).time)===day())||events().some(x=>x.name===templates[i][0]&&day(x.time)===day())}
function settleExpired(){let expired=data.quests.filter(q=>q.type==='contract'&&Number.isFinite(q.deadline)&&q.deadline<=Date.now()&&!completion(q));if(!expired.length)return false;for(let q of expired){if(!events().some(x=>x.id===q.id))events().push({id:q.id,name:q.name,time:q.deadline,penalty:Math.ceil(q.xp*.2)});data.quests=data.quests.filter(x=>x!==q)}save();return true}
function timer(q){let e=el('p',undefined,'countdown');e.dataset.deadline=q.deadline;return e}
function tick(){if(restoring)return;if(settleExpired()){if($('contractDetail').open)$('contractDetail').close();render()}for(let e of document.querySelectorAll('[data-deadline]')){let n=Math.max(0,Math.ceil((+e.dataset.deadline-Date.now())/1000));e.textContent='⌛ '+[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(x=>String(x).padStart(2,'0')).join(':');e.classList.toggle('urgent',n<3600)}}
function offerAccepted(label='Przyjęto kontrakt. Znajdziesz go w Dzienniku.'){
 $('guildBoardStatus').textContent=label;
}
async function acceptOffer(i){
 const t=templates[i];
 if(!dailyOffers().includes(i)){alert('To zlecenie nie jest już dostępne.');return}
 try{
  await economyCommit(n=>{
   if(!dailyOffers().includes(i) || n.quests.some(q=>q.type==='contract'&&q.name===t[0]&&!n.log.some(entry=>entry.id===q.id)))return false;
   n.quests.push({id:crypto.randomUUID(),name:t[0],story:lore[i][0],stat:t[1],type:'contract',
    deadline:endToday(),xp:t[2],extra:[],steps:[],stepDay:day()});
   return true;
  });
  $('contractDetail').close();offerAccepted();
 }catch{alert('Nie udało się zapisać kontraktu.')}
}
function paper(title,subtitle,xp,i){let a=el('article',undefined,'paper');a.append(questArt(i),el('small',subtitle,'paperlabel'),el('h3',title),el('strong','✦ '+xp+' EXP','reward'));return a}
function showOffer(i){
 const t=templates[i],l=lore[i],d=$('contractDetail');
 const accept=action('Przyjmij kontrakt',async()=>{
  if(accept.disabled)return;
  accept.disabled=true;
  try{await acceptOffer(i);}finally{accept.disabled=false;}
 },'primary');
 physicalContract(d,l[0],[
  'Wystawiający: Gildia Wędrowców · '+stats[t[1]], 'Opis: '+l[1], 'Wymagania: '+t[0],
  ...Array.from(questInstructions(t[0],t[1]).querySelectorAll('li'),item=>item.textContent),
  'Termin: do północy · kara: '+Math.ceil(t[2]*.2)+' EXP z przyszłych nagród',
  'Nagroda: '+t[2]+' EXP · '+contractGold(t[2])+' złota',
 ],accept,{el,action});
}
function renderQuestDetails(q,root,reading){
 const done=completion(q),l=questLore(q);
 root.replaceChildren();
 const a=paper(l[0],types[q.type],q.xp,q.stat);
 a.classList.add('journal-detail-paper');
 const content=el('div',undefined,'journal-quest-body');
 content.tabIndex=0;
 content.setAttribute('role','region');
 content.setAttribute('aria-label','Treść zlecenia');
 content.append(...a.children,el('p',l[1],'story'),questInstructions(q.name,q.stat,q.steps),
  el('p','Cel: '+q.name),el('p',[q.stat,...q.extra].map(i=>stats[i]).join(' · ')));
 if(q.type==='contract'&&!done)content.append(el('p','Nagroda gildii: '+contractGold(q.xp)+' złota','gold'));
 if(q.deadline&&!done)content.append(timer(q),el('p','Kara: '+Math.ceil(q.xp*.2)+' EXP z przyszłych nagród'));
 for(const step of q.steps){
  const label=el('label'),check=el('input');
  check.type='checkbox';check.checked=step.done;check.disabled=!!done;
  check.onchange=()=>{reading.scroll=content.scrollTop;step.done=check.checked;save();render()};
  label.append(check,document.createTextNode(' '+step.name));
  content.append(label);
 }
 a.append(content);
 let finish=action(done?'Cofnij ukończenie':'Odbierz nagrodę',async()=>{
 if(finish.disabled||restoring||!data.quests.includes(q)||completion(q)!==done)return;
 if(done&&!confirm(done.guildGold===undefined?'Cofnąć nagrodę EXP?':'Cofnąć EXP i nagrody gildii?'))return;
 if(done&&!canUndo(data,done)){alert('Nie można cofnąć: część nagrody została już wydana.');return;}
 if(!done&&(settleExpired()||q.steps.some(step=>!step.done))){render();return;}
 const before=progressSnapshot(),withheld=Math.min(debt(),q.xp),earned=q.xp-withheld;
 finish.disabled=true;
 try{
  await economyCommit(next=>{
   if(done){next.log.splice(data.log.indexOf(done),1);return true;}
   const entry={id:q.id,name:q.name,...questRecord(q,templateTitle(q.name)),stat:q.stat,
    extra:[...q.extra],xp:earned,withheld,time:Date.now()};
   if(q.type==='contract')entry.guildGold=contractGold(q.xp);
   recordAdvance(entry,before.asc.total);
   next.log.push(entry);
   return true;
  });
  if(!done)announce(before,earned);
 }catch{alert('Nie zapisano nagrody. Spróbuj ponownie.');}
 finally{finish.disabled=false;}
},done?'primary':'primary visual-confirm');finish.disabled=!done&&q.steps.some(s=>!s.done);const actions=el('div',undefined,'paged-actions');a.append(actions);actions.append(finish);if(q.type!=='contract')actions.append(action('Edytuj',()=>{editQuest(q)}));actions.append(action(q.type==='contract'&&!done?'Anuluj kontrakt':'Usuń',()=>{if(confirm(q.deadline&&!done?'Zwolnić z przysięgi bez kary?':'Usunąć zadanie? Zdobyte EXP pozostanie w kronice.')){if(q.deadline&&!done)events().push({id:q.id,name:q.name,time:Date.now(),penalty:0,cancelled:true});data.quests=data.quests.filter(x=>x!==q);save();render()}},'visual-danger'));root.append(a);content.scrollTop=reading.scroll;content.onscroll=()=>{reading.scroll=content.scrollTop};tick()}
let journalView='quests';function setJournalView(view,scroll=true){journalView=view;$('journalQuestPreview').hidden=view!=='quests';if(view!=='quests')$('journal').classList.remove('journal-detail-open');for(const id of ['quests','journey','campaigns'])$(id).hidden=id!==view;$('customQuestAction').hidden=view!=='quests';document.querySelectorAll('[data-jview]').forEach(b=>{b.classList.toggle('selected',b.dataset.jview===view);b.setAttribute('aria-pressed',String(b.dataset.jview===view))});if(scroll){$('journal').scrollTop=0;window.scrollTo(0,0)}}export function drawGuildBalances(grid,w=wallet(data)){
 grid.replaceChildren();
 for(const [icon,symbol,label,value] of [['gold','◈','Złoto',w.gold],['seal','✦','Pieczęcie',w.seals],['shard','◇','Odłamki',w.shards]]){
  const tile=el('div',undefined,'guild-wallet-tile');
  const amount=el('strong');
  amount.append(visualIcon('resources-'+icon,el('span',symbol),'visual-resource'),el('span',String(value)));
  tile.append(amount,el('small',label));grid.append(tile);
 }
}
function renderWallet(force=false){
 const w=wallet(data);
 if(!force&&!$('guildWalletDialog').open)return;
 const root=$('guildWallet');
 root.replaceChildren();
 const grid=el('div',undefined,'guild-wallet-grid');
 drawGuildBalances(grid,w);
 const next=el('progress');next.max=5;next.value=w.contracts%5;next.setAttribute('aria-label','Postęp do kolejnej Pieczęci Gildii');
 const history=el('div');
 root.append(grid,el('small','Kolejna Pieczęć: '+w.contracts%5+'/5 · Odłamek co 20 kontraktów','muted'),next,
  el('h3','Historia transakcji · '+w.transactions.length),history);
 if(!w.transactions.length)history.append(el('p','Pierwsza nagroda przed Tobą.','muted'));
 else viewPages(history,w.transactions.map(t=>{
  const amounts=[t.gold?((t.gold>0?'+':'')+t.gold+' złota'):'',t.seals?((t.seals>0?'+':'')+t.seals+' pieczęć'):'',t.shards?((t.shards>0?'+':'')+t.shards+' odłamek'):''].filter(Boolean);
  return el('p',day(t.time)+' · '+t.name+' · '+(amounts.join(' · ')||'bezpłatnie'),'muted');
 }),1,walletPage);
}
function boardEmblem(file,className){
 const img=el('img',undefined,className);
 img.alt='';
 img.decoding='async';
 img.src='./visual-v03/guild-board/'+file+'.webp';
 img.addEventListener('error',()=>img.hidden=true,{once:true});
 return img;
}
function boardDescription(title,description){
 const name=canonical(title),detail=canonical(description);
 if(name===detail)return '';
 if(detail.startsWith(name+' · '))return description.split(' · ').slice(1).join(' · ');
 return description;
}
function boardCard({id,title,category,kind,issuer,seal,description,requirements,reward,term,open,button}){
 const card=action('',open??(()=>{
  const sheet=el('dialog');
  sheet.addEventListener('close',()=>sheet.remove(),{once:true});
  document.body.append(sheet);
  physicalContract(sheet,title,[
   'Wystawiający: '+issuer,description&&'Opis: '+description,'Wymagania: '+requirements,'Termin: '+term,'Nagroda: '+reward,
  ],button,{el,action});
 }),'noticeboard-slip');
 card.dataset.offerKey=id;
 card.setAttribute('aria-label','Odczytaj: '+title);
 card.title=title;
 card.append(el('span',category,'guild-slip-kind'),el('strong',title,'guild-slip-title'),
  el('small',reward,'guild-slip-reward'));
 if(kind!=='standard')card.append(boardEmblem('guild-seal-'+seal,'noticeboard-seal'));
 return card;
}
const boardPage={page:0};
const walletPage={page:0};
$('guildWalletOpen').onclick=()=>{renderWallet(true);$('guildWalletDialog').showModal()};
$('guildWalletClose').onclick=()=>$('guildWalletDialog').close();
function renderBoard(){
 renderWallet();
 setJournalView(journalView,false);
 const board=$('offers');
 const today=day();
 if(boardPage.day!==today){boardPage.day=today;boardPage.slots=[];boardPage.page=0;}
 board.replaceChildren();
 const groups=[];
 const storyOffers=currentBrzezinyOffers().filter(offer=>offer.status==='available');
 if(storyOffers.length){
  const section=el('section',undefined,'noticeboard-group');
  section.append(el('h3','Zlecenia fabularne · Brzeziny'));
  for(const offer of storyOffers){
   const accept=action('Przyjmij zlecenie fabularne',async()=>{
    if(accept.disabled)return;
    accept.disabled=true;
    try{
     await economyCommit(next=>acceptBrzezinyOffer(next,offer.id));
    accept.closest('dialog')?.close();
     offerAccepted('Przyjęto zlecenie fabularne. Znajdziesz je w Dzienniku.');
    }catch{offerAccepted('Nie udało się przyjąć zlecenia fabularnego.');}
    finally{accept.disabled=false;}
   });
   const card=boardCard({id:'story:'+offer.id,title:offer.name,category:'FABUŁA',kind:'npc',issuer:offer.issuer,seal:'guild',
    description:offer.description,requirements:'Rozegraj zlecenie w kampanii autorskiej',reward:'Bez nagrody',term:'W obrębie dnia piątego',button:accept});
   card.dataset.storyOffer=offer.id;
   section.append(card);
  }
  groups.push(section);
 }
 const npc=el('section',undefined,'noticeboard-group');
 npc.append(el('h3','Oferty od postaci'));
 for(const offer of data.guildOffers.pending){
  const kael=offer.issuer==='kael',item=kael?offer.quest:offer.campaign;
  const title=kael?item.story:item.name;
  const reward=kael?item.xp+' EXP · '+contractGold(item.xp)+' złota':'1 Odłamek po ukończeniu';
  const accept=action(kael?'Przyjmij kontrakt':'Przyjmij kampanię',async()=>{
   if(accept.disabled)return;
   accept.disabled=true;
   try{
    await economyCommit(n=>acceptGuildOffer(n,offer.id));
    accept.closest('dialog')?.close();
    offerAccepted(kael?undefined:'Przyjęto kampanię. Znajdziesz ją w Dzienniku → Kampanie.');
   }catch{accept.disabled=false;alert('Oferta nie jest dostępna lub zapis się nie powiódł.')}
  });
  const steps=item.steps.map(step=>kael?step.name:step).join(' · ');
  const description=boardDescription(title,kael?item.name:item.description);
  const requirements=steps;
  npc.append(boardCard({id:'npc:'+offer.id,title,description,category:kael?'Kontrakt NPC':'Kampania osobista',kind:'npc',
   issuer:kael?'Kael':'Wyrocznia',seal:offer.issuer,requirements,reward,term:'Bez terminu',button:accept}));
 }
 if(data.guildOffers.pending.length)groups.push(npc);
 const standard=el('section',undefined,'noticeboard-group');
 standard.append(el('h3','Zlecenia standardowe'));
 const available=dailyOffers();
 for(const i of available){
  const [name,stat,xp]=templates[i],title=lore[i][0];
  const requirements=[boardDescription(title,name),stats[stat]].filter(Boolean).join(' · ');
  standard.append(boardCard({id:'standard:'+day()+':'+i,title,category:'Kontrakt standardowy',kind:'standard',issuer:'Gildia Wędrowców',seal:'guild',
   requirements,reward:xp+' EXP · '+contractGold(xp)+' złota',term:'Do północy',open:()=>showOffer(i)}));
 }
 if(available.length)groups.push(standard);
 const weekly=el('section',undefined,'noticeboard-group');
 weekly.append(el('h3','Zlecenia tygodnia'));
 const weeklyAvailable=weeklyOffers(data);
 for(const offer of weeklyAvailable){
  const button=action('Przyjmij kontrakt',async()=>{
   if(button.disabled)return;
   button.disabled=true;
   try{await economyCommit(n=>acceptWeekly(n,offer.key));button.closest('dialog')?.close();offerAccepted()}
   catch{alert('Nie zapisano zlecenia.');button.disabled=false}
  });
  weekly.append(boardCard({id:'weekly:'+offer.key,title:offer.name,category:'Kontrakt tygodniowy',kind:'weekly',issuer:'Gildia Wędrowców',seal:'weekly',
   requirements:offer.steps.join(' · '),reward:offer.xp+' EXP · '+contractGold(offer.xp)+' złota',
   term:'Bez terminu po przyjęciu',button}));
 }
 if(weeklyAvailable.length)groups.push(weekly);
 physicalBoard(board,groups.flatMap(group=>[...group.querySelectorAll('.noticeboard-slip')]),boardPage);
 if(!groups.length)board.append(el('p','Nie ma nowych ofert. Wróć po kolejnej zmianie albo odwiedź postacie w Świecie.','noticeboard-empty'));
 renderJournalContracts();
}
let selectedJournalQuest=null;
let journalReading={scroll:0};
let journalListScroll=0, journalOrder=[];
const journalList=$('quests');
journalList.addEventListener('scroll',()=>{
 if(journalList.clientHeight)journalListScroll=journalList.scrollTop;
});
function restoreJournalList(){journalList.scrollTop=journalListScroll;}
window.matchMedia('(orientation: landscape)').addEventListener('change',restoreJournalList);
function previewJournalQuest(quest){
 const preview=$('journalQuestPreview');
 if(!quest){
  preview.replaceChildren(el('p','Wybierz zlecenie, aby zobaczyć jego szczegóły.'));
  $('journal').classList.remove('journal-detail-open');
  return;
 }
 renderQuestDetails(quest,preview,journalReading);
 const back=action('‹',()=>{
  $('journal').classList.remove('journal-detail-open');
  restoreJournalList();
  $('quests').querySelector('[data-journal-selected]')?.focus({preventScroll:true});
 },'round-control journal-return');
 back.setAttribute('aria-label','Wróć do listy zleceń');
 preview.prepend(back);
}
function currentBrzezinyOffers(){
 const progress=data.authoredCampaign;
 return progress?.graphVersion===2?brzezinyOfferStates(progress,campaignPosition(progress,true)):[];
}
const storyJournalPage={page:0};
function renderJournalContracts(){
 const root=$('quests');
 const previousGroup=root.querySelector('details[open]')?.dataset.group;
 const hasGroups=root.querySelector('details')!==null;
 const listScroll=root.clientHeight?root.scrollTop:journalListScroll;
 root.replaceChildren();
 const storyOffers=currentBrzezinyOffers().filter(offer=>offer.status!=='available');
 if(storyOffers.length){
  const group=el('details',undefined,'journal-contract-group');
  group.name='journal-contract-groups';group.dataset.group='story';
  group.open=previousGroup==='story'||!hasGroups;
  group.append(el('summary','Zlecenia fabularne · Brzeziny'));
  for(const offer of storyOffers){
   const row=el('article',undefined,'journal-contract-row');
   row.dataset.storyQuest=offer.id;
   row.append(el('h4',offer.name),el('p',offer.description),el('p',{
    active:'Aktywne · rozegraj w kampanii autorskiej (Świat → Ostatnia Latarnia)',
    completed:'Ukończone w fabule',withdrawn:'Wycofane · zakończył się etap prac',
   }[offer.status],'muted'));
   if(offer.status==='active')row.append(action('Wznów kampanię',()=>showAuthoredCampaign()));
   group.append(row);
  }
  if(storyOffers.length>1){
   const pages=el('div');
   viewPages(pages,[...group.children].slice(1),playerPageSize(130,1,3),storyJournalPage);
   group.append(pages);
  }
  root.append(group);
 }
 const xpDebt=debt();
 if(xpDebt)root.append(el('p','Dług gildii: '+xpDebt+' EXP','journal-debt'));
 const entries=data.quests.map(quest=>({quest,record:completion(quest)}));
 const active=entries.filter(entry=>!entry.record);
 const timed=active.filter(({quest})=>Number.isFinite(quest.deadline)).sort((a,b)=>a.quest.deadline-b.quest.deadline);
 const free=active.filter(({quest})=>!Number.isFinite(quest.deadline));
 const done=entries.filter(entry=>entry.record).sort((a,b)=>b.record.time-a.record.time);
 const ordered=[...timed,...free,...done].map(({quest})=>quest);
 const previousIndex=journalOrder.indexOf(selectedJournalQuest);
 const selected=ordered.find(quest=>quest.id===selectedJournalQuest)??
  ordered[Math.min(Math.max(0,previousIndex),ordered.length-1)]??null;
 journalOrder=ordered.map(quest=>quest.id);
 const journalGroups=[['Najbliższe terminy',timed,false],['Aktywne bez terminu',free,false],['Ukończone zadania',done,true]];
 const replacementGroup=journalGroups.find(([,rows])=>rows.some(({quest})=>quest===selected))?.[0];
 const retainedGroup=journalGroups.find(([title,rows])=>title===previousGroup&&rows.length)?.[0];
 const activeGroup=previousGroup==='story'&&storyOffers.length?'story':retainedGroup??replacementGroup;
 if(selectedJournalQuest!==selected?.id)journalReading={scroll:0};
 selectedJournalQuest=selected?.id??null;
 previewJournalQuest(selected);
 for(const [title,list,finished] of journalGroups){
  if(!list.length)continue;
  const group=el('details',undefined,finished?'journal-contract-group journal-completed':'journal-contract-group');
  group.name='journal-contract-groups';group.dataset.group=title;
  group.open=activeGroup===title&&!root.querySelector('details[open]');
  group.append(el('summary',title+' · '+list.length));
  const rows=el('div',undefined,'journal-contract-rows');
  for(const {quest:q,record} of list){
   const title=questLore(q)[0];
   const row=action('',()=>{
    if(selectedJournalQuest!==q.id)journalReading={scroll:0};
    selectedJournalQuest=q.id;
    for(const item of root.querySelectorAll('[data-journal-selected]'))item.removeAttribute('data-journal-selected');
    row.dataset.journalSelected='';
    journalListScroll=root.scrollTop;
    $('journal').classList.add('journal-detail-open');
    previewJournalQuest(q);
    if(!characterLandscape.matches)$('journalQuestPreview').querySelector('.journal-return').focus();
   },'journal-contract-row');
   const summary=el('div',undefined,'journal-contract-copy');
   summary.append(el('h4',title));
   const metadata=el('div',undefined,'journal-contract-meta');
   if(finished)metadata.append(el('span','✓ '+day(record.time)));
   else if(Number.isFinite(q.deadline))metadata.append(timer(q));
   else if(q.type==='daily')metadata.append(el('span','Reset dzienny'));
   metadata.append(el('strong',(record?.xp??q.xp)+' EXP'));
   summary.append(metadata);
   if(q.id===selectedJournalQuest)row.dataset.journalSelected='';
   row.dataset.questId=q.id;
   row.setAttribute('aria-label','Odczytaj: '+title);
   row.append(questArt(q.stat),summary);
   rows.append(row);
  }
  group.append(rows);
  root.append(group);
 }
 if(!active.length){
  const empty=el('p','Brak aktywnych zleceń. Zapisz własne lub odwiedź Salę Gildii.','journal-empty');
  root.prepend(empty);
 }
 journalListScroll=listScroll;
 restoreJournalList();
}
$('honor').onchange=()=>{$('dateLabel').hidden=$('honor').value!=='custom'};$('type').onchange=()=>{$('honorLabel').hidden=$('type').value!=='contract'};$('newQuest').onclick=()=>{clearForm();$('editor').showModal()};$('closeEditor').onclick=()=>{clearForm();$('editor').close()};document.querySelectorAll('[data-jview]').forEach(b=>b.onclick=()=>setJournalView(b.dataset.jview));

for(const [id,k,def] of [['livingFx','pathfinder-fx',true],['livingHaptic','pathfinder-haptic',false]]){let e=$(id);try{let v=localStorage.getItem(k);e.checked=v===null?def:v==='1'}catch{}let apply=()=>{if(id==='livingFx')document.body.classList.toggle('fx-off',!e.checked);try{localStorage.setItem(k,e.checked?'1':'0')}catch{}};e.onchange=apply;apply()}

function journeyCommit(next){try{validateJourney(next);persist(next);data=next;render();return true}catch(e){alert('Nie zapisano zmian. Sprawdź wolne miejsce lub dane.');return false}}
function journeyId(){return crypto.randomUUID()}
function ritualDone(r){return data.log.some(l=>l.id==='ritual:'+r.id+':'+chronKey(Date.now()))}
async function ritualReward(r){
 if(restoring||ritualDone(r)||r.paused||!r.days.includes(new Date().getDay()))return;
 const before=progressSnapshot(),withheld=Math.min(debt(),r.xp);
 const entry={id:'ritual:'+r.id+':'+chronKey(Date.now()),name:r.name,stat:r.stat,extra:[...(r.extra||[])],
  xp:r.xp-withheld,withheld,time:Date.now()};
 recordAdvance(entry,before.asc.total);
 try{
  await economyCommit(next=>{next.log.push(entry);return true;});
  announce(before,entry.xp);
 }catch{alert('Nie zapisano rytuału. Spróbuj ponownie.');}
}
const currentRitualPage={page:0},manageRitualPage={page:0};
function ritualEditor(old){let d=el('dialog'),name=el('input'),xp=el('input'),stat=el('select'),days=[];name.placeholder='Nazwa rytuału';name.maxLength=120;name.value=old?.name||'';xp.type='number';xp.min=1;xp.max=100;xp.value=old?.xp||10;stats.forEach((v,i)=>stat.add(new Option(v,i)));stat.value=old?.stat??3;d.append(el('h2',old?'Edytuj rytuał':'Nowy rytuał'));
const basic=[el('label','Nazwa'),name,el('label','EXP (1–100)'),xp,el('label','Główny atrybut'),stat];let extraBox=el('fieldset'),extraInputs=[];extraBox.append(el('legend','Dodatkowe atrybuty'));stats.forEach((v,i)=>{let c=el('input'),l=el('label');c.type='checkbox';c.style.width='auto';c.checked=(old?.extra||[]).includes(i);extraInputs.push(c);l.append(c,document.createTextNode(' '+v));extraBox.append(l)});let sync=()=>extraInputs.forEach((c,i)=>{c.disabled=i===+stat.value;if(c.disabled)c.checked=false});stat.onchange=sync;sync();const attributes=[extraBox,el('p','EXP jest dzielone między wybrane atrybuty, nie mnożone.','muted')];const weekday=el('fieldset');['Nd','Pn','Wt','Śr','Cz','Pt','So'].forEach((v,i)=>{let l=el('label'),c=el('input');c.type='checkbox';c.style.width='auto';c.checked=old?old.days.includes(i):true;days.push(c);l.append(c,document.createTextNode(' '+v+' '));weekday.append(l)});const store=action('Zapisz',()=>{let selected=days.flatMap((c,i)=>c.checked?[i]:[]);if(!name.value.trim()||!selected.length||!Number.isInteger(+xp.value)||+xp.value<1||+xp.value>100){alert('Uzupełnij nazwę, dni i EXP.');return}let next=structuredClone(data),r={id:old?.id||journeyId(),name:name.value.trim(),xp:+xp.value,stat:+stat.value,extra:extraInputs.flatMap((c,i)=>c.checked&&i!==+stat.value?[i]:[]),days:selected,paused:old?.paused||false};next.rituals=next.rituals.filter(x=>x.id!==r.id);next.rituals.push(r);if(journeyCommit(next))d.close()},'primary');
const fields=el('div');
d.append(fields);
formSteps(fields,[
 ['Nazwa i nagroda',basic],
 ['Atrybuty dodatkowe',attributes],
 ['Dni i zapis',[weekday,store]],
]);
d.append(action('Anuluj',()=>d.close()));
d.onclose=()=>d.remove();document.body.append(d);d.showModal()}
function renderJourney(){let root=$('journey');if(!root)return;data.rituals??=[];data.diary??=[];root.replaceChildren(el('h2','Rytuały wędrowca'));const personal=cycle(data);const tracker=el('section',undefined,'book-cover');tracker.append(el('strong',personal.started?'Dzień osobisty '+personal.day+' / 66':'66 dni własnej drogi'),el('p',personal.started?personal.ritualDays+' dni z rytuałem · bez kar za przerwy':'Rozpocznij cykl niezależny od fabuły.','muted'));if(!personal.started)tracker.append(action('Rozpocznij cykl',async()=>{if(confirm('Rozpocząć cykl od dzisiaj?'))try{await economyCommit(n=>startCycle(n))}catch{alert('Nie zapisano cyklu.')}}));root.append(tracker);let active=data.rituals.filter(r=>!r.paused&&r.days.includes(new Date().getDay()));let info=action('i',()=>{hint.hidden=!hint.hidden;info.setAttribute('aria-expanded',String(!hint.hidden))},'info-dot'),hint=el('p','Rytuały odnawiają się zgodnie z wybranymi dniami. Za pominięcie nie ma kar. EXP za ukończenie może zostać podzielone między atrybuty.','muted');hint.hidden=true;info.setAttribute('aria-label','Informacje o rytuałach');info.setAttribute('aria-expanded','false');let heading=el('div',undefined,'ritual-status');heading.append(el('p',active.filter(ritualDone).length+' / '+active.length+' wykonanych','gold'),info);root.append(heading,hint,action('Dodaj rytuał',()=>ritualEditor()));const activeEntries=[];for(let r of active){let a=el('article');a.append(el('strong',r.name),el('p',[r.stat,...(r.extra||[])].map(i=>stats[i]).join(' + ')+' · '+r.xp+' EXP łącznie'),action(ritualDone(r)?'✓ Wykonano':'Wykonaj',()=>ritualReward(r),'primary'));a.lastChild.disabled=ritualDone(r);activeEntries.push(a)}if(activeEntries.length){const pages=el('div');root.append(pages);viewPages(pages,activeEntries,playerPageSize(107,1,4),currentRitualPage);}let manage=el('details');manage.append(el('summary','Zarządzaj rytuałami'));for(let r of data.rituals){let a=el('article');a.append(el('strong',r.name+(r.paused?' · zawieszony':'')),action('Edytuj',()=>ritualEditor(r)),action(r.paused?'Wznów':'Zawieś',()=>{let n=structuredClone(data);n.rituals.find(x=>x.id===r.id).paused=!r.paused;journeyCommit(n)}),action('Usuń',()=>{if(confirm('Usunąć rytuał? EXP pozostanie.')){let n=structuredClone(data);n.rituals=n.rituals.filter(x=>x.id!==r.id);journeyCommit(n)}}));manage.append(a)}if(manage.children.length>1){const entries=[...manage.children].slice(1),pages=el('div');manage.append(pages);viewPages(pages,entries,playerPageSize(107,1,4),manageRitualPage);}root.append(manage);renderOldDiary()}
const oldDiaryPage={page:0};
function renderOldDiary(){
 const root=diaryArchive.querySelector('#oldDiary'), entries=[...data.diary].sort((a,b)=>b.time-a.time);
 diaryArchive.hidden=!entries.length;
 viewPages(root,entries.map((entry,index)=>{
  const card=el('article');
  card.append(action('Odczytaj wpis · '+day(entry.time),()=>openReader('Archiwum dawnych wpisów',
   entries.map((item,i)=>({id:item.id,title:'Wpis '+(entries.length-i)+' · '+day(item.time),paragraphs:item.text.split(/\n\s*\n/)})),index,{el,action})),
   action('Kopiuj wpis',async()=>{try{await navigator.clipboard.writeText(entry.text)}catch{alert('Nie udało się skopiować.')}}),
   action('Usuń',()=>{if(confirm('Usunąć ten dawny wpis?')){let next=structuredClone(data);next.diary=next.diary.filter(item=>item.id!==entry.id);journeyCommit(next)}}));
  return card;
 }),1,oldDiaryPage);
}

const guildIdeas=[['Ćwiczenia z masą ciała','Rozciąganie siłowe','Trening górnej części ciała','Trening nóg','Ćwiczenia stabilizacji','Nauka techniki ćwiczenia','Lekki trening siłowy','Ćwiczenia chwytu','Trening z gumą','Ćwiczenia równowagi','Trening z hantlami','Rozgrzewka siłowa'],['Spacer szybkim krokiem','Marsz w terenie','Spacer po schodach','Spokojna jazda rowerem','Dłuższa wędrówka','Spacer regeneracyjny','Ćwiczenia oddechowe podczas marszu','Marsz z przerwami','Spacer nową trasą','Lekki trening cardio','Spacer po parku','Marsz pod górę'],['Czytanie książki','Powtórka słownictwa','Notatki z wykładu','Nauka nowej konstrukcji językowej','Rozwiązanie quizu','Przeczytanie artykułu naukowego','Powtórka notatek','Nauka kanji','Ćwiczenie słuchania','Ćwiczenie pisania','Obejrzenie tutorialu','Nauka historii'],['Praca bez rozpraszaczy','Rozpoczęcie odkładanego zadania','Ułożenie planu dnia','Ograniczenie scrollowania','Dokończenie drobnego zadania','Przygotowanie rzeczy na jutro','Przerwa od telefonu','Praca w skupieniu','Uporządkowanie nawyków','Realizacja jednego priorytetu','Wieczorne podsumowanie','Przygotowanie miejsca pracy'],['Ćwiczenie techniki sportowej','Lekka rozgrzewka','Trening mobilności','Gra rekreacyjna','Ćwiczenia koordynacji','Trening celności','Ćwiczenia pracy nóg','Praktyka nowej umiejętności sportowej','Rozciąganie po treningu','Analiza techniki sportowej','Ćwiczenie refleksu','Spokojna sesja sportowa'],['Uporządkowanie dokumentów','Przegląd wydatków','Porządek na biurku','Zaplanowanie tygodnia','Przegląd kalendarza','Uporządkowanie plików','Przygotowanie listy zakupów','Załatwienie zaległej sprawy','Porządek w szafie','Przegląd projektu','Ułożenie priorytetów','Przygotowanie kopii zapasowej'],['Kontakt z bliską osobą','Wspólna aktywność','Pomoc komuś','Wysłuchanie bliskiej osoby','Wspólny posiłek','Zaproponowanie spotkania','Okazanie wdzięczności','Zabawa ze zwierzęciem','Wspólny spacer','Przygotowanie drobnej niespodzianki','Rozmowa o planach','Zadbanie o granice'],['Napisanie rzeczowej wiadomości','Przećwiczenie wypowiedzi','Rozmowa w obcym języku','Zadanie konkretnego pytania','Udzielenie konstruktywnej informacji','Przygotowanie argumentów','Wyjaśnienie trudnego tematu','Przećwiczenie prezentacji','Uważne słuchanie','Podsumowanie ustaleń','Przećwiczenie negocjacji','Wyrażenie własnej potrzeby'],['Świadomy odpoczynek','Krótka relaksacja','Czas bez ekranu','Zapisanie refleksji','Spokojny spacer','Przyjemna aktywność','Przerwa w pracy','Praktyka uważności','Przygotowanie do snu','Zadbanie o komfort','Rozpoznanie emocji','Czas na hobby'],['Przygotowanie śniadania','Ugotowanie obiadu','Wypróbowanie przepisu','Przygotowanie warzyw','Zaplanowanie posiłków','Nauka techniki kuchennej','Przygotowanie przekąski','Wykorzystanie resztek','Przygotowanie herbaty liściastej','Upieczenie deseru','Przygotowanie sosu','Porządek po gotowaniu'],['Wypróbowanie nowej metody pracy','Nauka obsługi narzędzia','Zmiana nieskutecznego planu','Rozwiązanie drobnego problemu','Poznanie nowej trasy','Przetestowanie pomysłu','Praca nad alternatywą','Znalezienie nowego źródła wiedzy','Próba nowego hobby','Analiza błędu','Dostosowanie harmonogramu','Znalezienie rozwiązania zastępczego']];
function dailyOffers(){let seed=Number(chronKey(Date.now()).replace(/-/g,'')),pool=templates.map((_,i)=>i);for(let i=pool.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let j=seed%(i+1);[pool[i],pool[j]]=[pool[j],pool[i]]}return pool.filter(i=>!activeOffer(i)).slice(0,12)}
for(let [stat,ideas] of guildIdeas.entries())for(let [i,name] of ideas.entries()){templates.push([name+' · '+(i%3===0?'10 min':i%3===1?'20 min':'30 min'),stat,15+5*(i%3)]);lore.push([name, ['Kuźnia gildii czeka na tych, którzy hartują ciało cierpliwie, bez lekkomyślności.','Szlak za murami wzywa wędrowca. Każdy krok prowadzi dalej.','W skryptorium gildii czeka kolejna zagadka. Otwórz księgę i wydobądź z niej wiedzę.','Strażnik przysięgi przypomina: największe dzieła powstają z małych kroków.','Na placu treningowym gildii liczy się wysiłek i kunszt, nie zwycięstwo.','Archiwista prosi o uporządkowanie spraw, zanim kolejna wyprawa ruszy w drogę.','Ognisko gildii płonie jaśniej, gdy wędrowcy dbają o swoje więzi.','Posłaniec niesie słowa, które potrafią otworzyć niejedną bramę.','Schronienie gildii oferuje chwilę wytchnienia od szlaku.','W kuchni gildii czeka zadanie dla cierpliwego alchemika.','Nie każdy szlak jest prosty. Wędrowiec musi czasem znaleźć inną drogę.'][stat],stat])}

for(let i=7;i<templates.length;i++)$('template').add(new Option(templates[i][0],i));


// The original Origins records and settled awards remain part of existing saves.
function creatorProgress(){
 const {asc,levels}=progressSnapshot(),[level,...attributes]=levels;
 return {exp:asc.total,level,rank:rankAt(level),attributes:stats.map((name,index)=>[name,attributes[index]])};
}
let failedCreatorWrite;
async function creatorCommit(update){
 if(restoring)throw Error('archive_busy');
 restoring=true;
 try{
  await flushArchive().catch(error=>{if(error!==failedCreatorWrite||error.conflict)throw error;});
  const next=structuredClone(data);
  update(next);
  validateBackup(next);
  try{await persist(next);}catch(error){failedCreatorWrite=error;throw error;}
  failedCreatorWrite=undefined;
  data=next;
 }finally{restoring=false;}
 try{fillProfile();render();}catch{console.error('Karta Wędrowca zapisana. Odświeżenie widoku nie powiodło się.');}
}
function launchCreator(first=false,onDone,startInMirror=false){
 openCreator({first,profile:cleanProfile(data.profile),origins:normalizeOrigins(data),progress:creatorProgress(),
  portraitUrl:p=>p.portrait||(p.archetype?forgeArt(p.archetype):'./overhaul-art/wanderer.webp'),
  upload:readPlayerPortrait,equipped:data.economy?.equipped,
  save:draft=>creatorCommit(next=>{
   next.profile=cleanProfile({...next.profile,name:draft.name.trim(),description:draft.description.trim(),
    portrait:draft.portrait,archetype:draft.archetype,hybrid:draft.hybrid});
   const origins=normalizeOrigins(next);
   if(draft.narrativeEdited)origins.narrative=draft.narrative.trim();
   Object.assign(origins,{context:draft.context.trim(),currentGoals:draft.currentGoals.trim(),
    preferences:draft.preferences.trim(),publish:draft.publish,creatorPending:false,seen:true,updated:Date.now()});
  }),
  skip:()=>creatorCommit(next=>{next.origins.creatorPending=false;}),
  onDone,startInMirror,
 });
}
// Location actions can open the mirror directly and resume their own flow after a successful save.
export function openWandererMirror({onDone}={}) {
 launchCreator(false,onDone,true);
}

function openBiography(){
 const dialog=el('dialog',undefined,'pf-vn dialogue-experience');
 const anchor=el('section');
 const o=normalizeOrigins(data);
 dialog.setAttribute('aria-label','Biografia Wędrowca');
 dialog.append(sceneArtwork('archive','edran'),anchor);
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 document.body.append(dialog);
 dialog.showModal();
 mountChronicler(dialog,anchor,()=>dialog.close(),{
  biography:true,
  seed:[data.profile.description,o.context,o.currentGoals,o.preferences].filter(Boolean).join('\n\n').slice(0,3000),
  replace:()=>Boolean(data.origins.narrative),
 });
}
const originsViewPage={page:0};
function renderOrigins(){
 const root=$('originsPanel');
 if(!root)return;
 const o=normalizeOrigins(data);
 root.replaceChildren(el('h2','Pochodzenie Wędrowca'));
 const fields=[
  ['Dotychczasowa droga',o.context],['Kierunek podróży',o.currentGoals],['Preferencje',o.preferences],
  ['Zatwierdzona biografia',o.narrative],
  ['Dawne zapiski pochodzenia',[o.story,o.achievements,o.goals].filter(Boolean).join('\n\n')],
 ].filter(([,value])=>value);
 if(fields.length){
  const pages=el('div');
  root.append(pages);
  viewPages(pages,fields.flatMap(([title,value])=>textPages(value,200).map(part=>{
   const row=el('section');row.append(el('h3',title),el('p',part,'character-narrative'));return row;
  })),1,originsViewPage);
 }else root.append(el('p','Wędrowiec nie dopisał jeszcze swojego pochodzenia.','muted'));
 root.append(action('Edytuj Kartę Wędrowca',()=>launchCreator()),action('Przygotuj biografię z Kronikarzem',openBiography));
 if(fields.length)root.append(action('Usuń informacje o pochodzeniu',async()=>{
  if(!confirm('Usunąć historię, cele, preferencje i szkic biografii? Rozliczone nagrody pozostaną.'))return;
  try{
   await creatorCommit(next=>Object.assign(next.origins,{context:'',currentGoals:'',preferences:'',narrative:'',
    story:'',achievements:'',goals:'',publish:false}));
   discardCreatorDraft();
   discardBiographyDraft();
  }catch{alert('Nie udało się usunąć informacji. Spróbuj ponownie.');}
 }));
}
async function readPlayerPortrait(file){
 if(!validPortrait(file))throw Error('portrait_file');
 const url=URL.createObjectURL(file);
 try{
  const img=new Image();img.src=url;await img.decode();
  if(img.width*img.height>40000000)throw Error('portrait_size');
  const canvas=document.createElement('canvas'),scale=Math.min(1,640/Math.max(img.width,img.height));
  canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
  canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
  const portrait=canvas.toDataURL('image/jpeg',.82);
  if(portrait.length>=500000)throw Error('portrait_size');
  return portrait;
 }finally{URL.revokeObjectURL(url);}
}

fillProfile();let lastDay=day();setInterval(()=>{if(day()!==lastDay){lastDay=day();render()}},1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});render();tick();setInterval(tick,1000);
export function readyStart(onArrival,onResume){
showHudValues(hudValues(data));
const start=$('startContinue');
const splash=$('splash');
$('startLoading').hidden=true;
start.hidden=false;
start.focus();
splash.addEventListener('click',()=>{
 const main=document.querySelector('main');
 main.inert=false;
 splash.remove();
 $('hudStatus').hidden=false;
 const world=document.querySelector('nav [data-tab=world]');
 world.click();
 world.focus();
 const untouched=data.origins.creatorPending===true&&!data.log.length&&!data.quests.length&&
  !data.authoredCampaign?.trail?.length&&!data.authoredCampaign?.line&&
  data.storyWorld?.node==='arrival'&&!data.storyWorld?.line;
 if(untouched)launchCreator(true,onArrival);
 else onResume?.();
},{once:true});
}

// PF_KAEL_CONTRACT_ENGINE_1 — commit through the existing archive, not a second store.
export async function offerKaelContracts(visit,chosen,availableMinutes){
 await economyCommit(n=>postKaelOffers(n,visit,chosen,availableMinutes,day()));
}

// PF_MEMORY_V1 — local archive, only explicit context sharing.
// Only approved personal chapters; callers must explicitly request sharing.
export function latestApprovedChapter(){const rows=(data.book?.chapters||[]).slice().sort((a,b)=>b.week.localeCompare(a.week));return rows.length?{title:rows[0].title,prose:rows[0].prose}:null}
export function readKaelMemory(){return {...(data.kaelMemory||{profile:'',goals:'',preferences:''})}}
export function kaelProfileDraft(){
 const o=data.origins;
 return {profile:[data.profile?.description,o?.context].filter(Boolean).join('\n\n').slice(0,600),
  goals:String(o?.currentGoals||o?.goals||'').slice(0,600),preferences:o?.preferences||''};
}
export function kaelHistory(){const clip=s=>String(s||'').slice(0,100);return {active:data.quests.filter(q=>!completion(q)).slice(-4).map(q=>clip(q.name)),completed:[...data.log].sort((a,b)=>b.time-a.time).slice(0,4).map(q=>clip(q.name))}}
export async function writeKaelMemory(value){
 await economyCommit(next=>{next.kaelMemory={...value};return true;});
}

// The same archive transaction serves purchases, equipment and reward settlement.
let failedEconomyWrite;
async function economyCommit(mutate){
 if(restoring)throw Error('archive_busy');restoring=true;
 try{
  await flushArchive().catch(error=>{if(error!==failedEconomyWrite||error.conflict)throw error;});
  const next=structuredClone(data);
  if(!mutate(next))throw Error('economy_denied');
  validateBackup(next);
  try{await persist(next);}catch(error){failedEconomyWrite=error;throw error;}
  failedEconomyWrite=undefined;
  data=next;
 }
 finally{restoring=false;}
 try{render()}catch(e){console.error('Economy: saved, redraw failed',e?.name||'Error')}
}
export function hasBestiaryHandover(){return data.bestiaryHandover===true;}
export function recordBestiaryHandover(){
 if(hasBestiaryHandover())return Promise.resolve();
 return economyCommit(next=>{
  next.bestiaryHandover=true;
  return true;
 });
}
export function chroniclerContext(){
 return {
  beasts:(data.beasts??[]).filter(personalBeast).map(({id,name,archetype,danger,abilities,description,weaknesses})=>({id,name,archetype:archetype??'',danger,abilities,description,weaknesses})),
  continuity:((data.reports??[]).filter(row=>personalReport(row)&&row.story).at(-1)?.story??latestApprovedChapter()?.prose??'').slice(0,500),
 };
}
let failedChroniclerSave;
export async function saveChroniclerReport(id,report,references,{biography=false}={}){
 if(restoring)throw Error('archive_busy');
 restoring=true;
 try{
  await flushArchive().catch(error=>{if(error!==failedChroniclerSave||error.conflict)throw error;});
  if(data.reports?.some(row=>row.id==='personal-ai:'+id))return;
  const next=structuredClone(data);
  const time=Date.now();
  const originStory=biography&&report.story;
  if(originStory){
   Object.assign(normalizeOrigins(next),{narrative:originStory,publish:true,updated:time});
  }
  applyPersonalReport(next,id,originStory?{...report,title:'',story:''}:report,references,time,mergeWorld);
  if(originStory&&!next.reports.some(row=>row.id==='personal-ai:'+id)){
   next.reports.push({id:'personal-ai:'+id,time,title:'',story:'',notes:[]});
  }
  validateBackup(next);
  try{await persist(next);}catch(error){failedChroniclerSave=error;throw error;}
  failedChroniclerSave=undefined;
  data=next;
 }finally{restoring=false;}
 try{render();}catch{console.error('Kronikarz: zapis ukończony, odświeżenie widoku nieudane.');}
}
function cloakImage(p){const img=el('img',undefined,'living-cloak');img.src='./living-art/'+p.id+'.svg';img.alt='';return img}
function openMerchant(){
 if(restoring||document.querySelector('#guildMerchant'))return;
 const d=el('dialog');d.id='guildMerchant';d.className='rovan-shop dialogue-experience';d.setAttribute('aria-label','Kupiec gildii');const section=el('section',undefined,'rovan-shop-content');d.append(sceneArtwork('market','rovan'),section);document.body.append(d);let busy=false;const shopPage={page:0};
 const initialPurchases=data.economy.purchases.length;
 const unowned=shop.filter(item=>item.category!=='room'&&!data.economy.purchases.some(p=>p.id===item.id));
 const gold=wallet(data).gold;
 const cannotAfford=unowned.length>0&&unowned.every(item=>gold<item.price);
 d.addEventListener('close',()=>{
  d.dataset.tradeOutcome = data.economy.purchases.length>initialPurchases?'bought':cannotAfford?'insufficient':'browsed';
 },{once:true});
 function draw(message=''){
  const w=wallet(data),e=data.economy;const counter=el('header',undefined,'merchant-counter');
  const back=action('‹',()=>{if(!busy)d.close()},'round-control');
  back.setAttribute('aria-label','Zamknij');
  counter.append(el('h3','Kram Rovana'),el('p','◈ '+w.gold+' złota','gold'),back);
  const stock=el('div',undefined,'merchant-stock');
  section.replaceChildren(counter,el('p','Wyposażenie kosmetyczne','merchant-note'),stock);
  for(const p of shop.filter(x=>x.category!=='room')){const owned=e.purchases.some(x=>x.id===p.id),row=el('article',undefined,'guild-merchant-item');row.dataset.rarity=p.rarity;const buy=action(owned?'Posiadany':'Kup · '+p.price+' złota',async()=>{if(busy||!confirm('Kupić '+p.name+' za '+p.price+' złota?'))return;busy=true;section.querySelectorAll('button').forEach(x=>x.disabled=true);try{await economyCommit(n=>purchase(n,p.id));draw('Zakup zapisany. Znajdziesz go w zakładce Postać → Ekwipunek.')}catch{draw('Nie udało się kupić. Sprawdź saldo i zapis archiwum.')}finally{busy=false}});buy.disabled=owned||w.gold<p.price;row.append(cloakImage(p),el('h4',p.symbol+' '+p.name),el('small',p.rarity+' · '+p.price+' złota','gold'),el('p',p.description),buy);stock.append(row)}
  viewPages(stock,[...stock.children],()=>innerWidth>innerHeight?3:2,shopPage);
  const status=el('p',message,'muted');status.setAttribute('role','status');section.append(status);
 }
 d.oncancel=e=>{if(busy)e.preventDefault()};d.onclose=()=>d.remove();draw();d.showModal();
}
export function kaelVisitOffer(time=Date.now()){return {...visitOffer(data,time),seals:wallet(data).seals}}
export async function settleKaelVisit(id,time,kind){await economyCommit(n=>recordVisit(n,id,time,kind))}

// Oracle: same durable archive transaction as guild purchases.
export function readOracle(){return structuredClone(data.oracle)}
export function oracleOffer(t=Date.now()){return {...offerOracle(data,wallet(data).shards,t),shards:wallet(data).shards}}
export async function startOracle(id,t){await economyCommit(n=>newOracle(n,id,t))}
export async function finishOracle(id){await economyCommit(n=>{if(n.oracle.session?.id!==id)return false;n.oracle.session.closed=true;return true})}
export async function eraseOracle(id){await economyCommit(n=>{if(n.oracle.session?.id!==id)return false;n.oracle.session=null;return true})}
export async function saveOracleTurn(payload){await economyCommit(n=>appendOracle(n,payload,wallet(n).shards))}
export async function saveOracleMemory(value){await economyCommit(n=>{n.oracle.memory=value;return true})}
export async function offerOracleCampaign(id,index){await economyCommit(n=>postOracleOffer(n,id,index))}

// Authored story, separate from personal campaigns and rewards.
export function canSpeakLocally(npc){return canMeet(data,npc)}
export function readConversationOptions(npc){return conversationOptions(data,npc)}
export function readAvailableOverheard(){return availableOverheard(data)}
export function readLocalWorld(){return structuredClone(normalizeLocalWorld(data))}
export async function recordLocalConversation(npc,id){await economyCommit(n=>rememberConversation(n,npc,id))}
export function readAuthoredCampaign(){return structuredClone(normalizeCampaign(data))}
export function hasAuthoredRitual(){return Boolean(data.rituals?.length)}
export function openAuthoredRitual(){ritualEditor()}
export function readAuthoredOffer(choice){return authoredOfferState(data,choice)}
export async function advanceAuthoredCampaign(expected,choice){
 await economyCommit(n=>{
  const current=campaignPosition(normalizeCampaign(n));
  if(current==='I.09.status' && ['accepted','completed','pending'].includes(choice)){
   const selected=campaignPosition(n.authoredCampaign,true).facts.get('firstPlan');
   if(authoredOfferState(n,selected)!==choice)return false;
  }
  if(!advanceCampaign(n,expected,choice))return false;
  if(current==='I.09' && ['learn','move','order'].includes(choice))return postAuthoredKaelOffer(n,choice,day());
  return true;
 });
}
export function readStory(){return structuredClone(normalizeStory(data))}
export async function advanceStory(expected,choice=null){await economyCommit(n=>storyStep(n,expected,choice))}
export async function recordEncounter(id){await economyCommit(n=>noteEncounter(n,id))}

// Beyond the Lantern — archive transactions, no network calls.
export function readBeyond(){return structuredClone(normalizeBeyond(data))}
export async function advanceBeyond(expected,choice=null){await economyCommit(n=>chapterStep(n,expected,choice))}
export function readRoom(){return {diary:structuredClone(data.diary||[]).sort((a,b)=>b.time-a.time),gold:wallet(data).gold,decor:shop.filter(x=>x.category==='room').map(x=>({...x,owned:data.economy.purchases.some(p=>p.id===x.id)})),today:data.log.filter(l=>day(l.time)===day()).length,week:data.log.filter(l=>{const x=new Date();x.setDate(x.getDate()-((x.getDay()+6)%7));x.setHours(0,0,0,0);return l.time>=+x&&l.time<=Date.now()}).length,relations:['kael','merchant','oracle'].map(id=>({id,count:data.storyWorld.encounters[id],label:relationship(data,id)}))}}
export async function addRoomDiary(text){await economyCommit(n=>{if(typeof text!=='string'||!text.trim()||text.length>2000||n.diary.length>=5000)return false;n.diary.push({id:crypto.randomUUID(),text:text.trim(),time:Date.now()});return true})}
export async function deleteRoomDiary(id){await economyCommit(n=>{const i=n.diary.findIndex(x=>x.id===id);if(i<0)return false;n.diary.splice(i,1);return true})}
export async function buyRoom(id){await economyCommit(n=>shop.some(x=>x.id===id&&x.category==='room')&&purchase(n,id))}
export async function createGoal(name,steps){await economyCommit(n=>addGoal(n,crypto.randomUUID(),name,steps))}
export async function toggleGoal(id,index,value){await economyCommit(n=>setGoalStep(n,id,index,value))}
export async function deleteGoal(id){await economyCommit(n=>removeGoal(n,id))}
