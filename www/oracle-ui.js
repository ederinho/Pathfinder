import {openReader} from './book-921.js';
import {viewPages} from './view-pages-921.js';
import {visualIcon} from './visual-assets-v01.js';
import {activeOrigin,consultationToken,openServerSettings} from './server-921.js';
import {responseEditor,consultationTabs,setupScene,openConsultationScene,heading as sceneHeading,speech,quickReplies,chapterButton,fold,personas} from './living-characters-921.js';
import {readOracle,oracleOffer,startOracle,finishOracle,eraseOracle,saveOracleTurn,saveOracleMemory,offerOracleCampaign,latestApprovedChapter,recoverDialogueArchive} from './app-921.js';
import {validTurn,ORACLE_MAX} from './oracle-921.js';
const cap=window.Capacitor;
if(cap?.isNativePlatform?.()&&cap.getPlatform()==='android'){
 const menu=document.getElementById('worldServices');
 if(menu){
 const el=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e};
 const btn=(text,fn)=>{const e=el('button',text);e.type='button';e.onclick=fn;return e};
 const label=(text,e)=>{const l=el('label',text);l.append(e);return l};
 const open=btn('Wyrocznia · konsultacja',show);open.id='oracleWorldEntry';open.prepend(visualIcon('resources-consultation-token',null,'visual-control-icon'));menu.append(open);
 const d=el('dialog');d.id='oracleDialog';d.setAttribute('aria-label','Wyrocznia');const section=el('section');d.append(setupScene(d,'oracle'),section);document.body.append(d);
 let metrics='',busy=false,token='',share=false,draft='',status='',pending=null,lastShown='',memOpen=false,shareOpen=false;
 let origin=activeOrigin();
 const consultationView={tab:'Rozmowa'};
 const historyPage={page:0};
 function lock(v){busy=v;for(const e of section.querySelectorAll('button,input,textarea'))e.disabled=v;}
 async function show(){
  if(busy||d.open)return;
  origin=activeOrigin();consultationView.tab='Rozmowa';token='';share=false;status='';lastShown='';
  memOpen=false;shareOpen=false;metrics='';
  draw();openConsultationScene(d,'oracle');lock(true);
  try{token=await consultationToken(cap,origin);}
  catch{status='Autoryzacja jest dostępna w ustawieniach Dev.';}
  finally{lock(false);draw();}
 }
 d.oncancel=e=>{if(busy)e.preventDefault()};d.onclose=()=>{token='';share=false;section.replaceChildren();};
 async function change(fn,success){if(busy)return;lock(true);try{await fn();status=success}catch{status='Nie udało się zapisać. Sprawdź archiwum i spróbuj ponownie.'}finally{busy=false;draw()}}
 function draw(){
  const pos=section.scrollTop,o=readOracle(),s=o.session,offer=oracleOffer();
  const close=btn('Wróć do świata',()=>{if(!busy)d.close()});
  section.replaceChildren(sceneHeading('oracle',close));
  const price=el('p',s&&!s.closed?'Konsultacja · '+s.turns.length+'/'+ORACLE_MAX+' wymian'+(s.turns.length===0?' · '+(offer.kind==='free'?'bezpłatna':'1 Odłamek'):''):'Nowa konsultacja: '+(offer.kind==='free'?'bezpłatna w tym tygodniu':'1 Odłamek')+' · Odłamki: '+offer.shards);price.className='lc-price';
  section.append(price);
  const dialogue=[];
  let archive;
  if(!s||!s.turns.length)dialogue.push(speech('oracle',personas.oracle.greeting));
  const mem=fold('Prywatna pamięć Wyroczni'),m=el('textarea');m.maxLength=600;m.rows=3;m.value=o.memory;const check=el('input');check.type='checkbox';check.checked=share;check.onchange=()=>{share=check.checked;};mem.append(label('Zapis lokalny (niezależny od Kaela)',m),btn('Zapisz pamięć',()=>change(()=>saveOracleMemory(m.value),'Pamięć zapisana.')),btn('Usuń pamięć',()=>{if(confirm('Usunąć pamięć Wyroczni? Stare kopie pozostają bez zmian.'))change(()=>saveOracleMemory(''),'Pamięć usunięta.')}));mem.open=memOpen;mem.ontoggle=()=>{if(mem.isConnected)memOpen=mem.open};
  const sharing=fold('Kontekst i zgoda na udostępnienie',label('Dołącz zapisaną pamięć Wyroczni do kolejnej wiadomości',check),el('p','W trybie OPENAI wiadomość, dotychczasowy dialog tej sesji i zaznaczona pamięć trafią do dostawcy AI. Nie wpisuj sekretów ani danych innych osób.'));sharing.open=shareOpen;sharing.ontoggle=()=>{if(sharing.isConnected)shareOpen=sharing.open};
  let newReply=false;
  if(s){const old=el('div');
   for(const [i,t] of s.turns.entries()){
    const row=el('article');row.className='lc-turn-card';const you=el('p',t.message);you.className='lc-notice';row.append(el('small','Wędrowiec'),you);
    const isLatest=i===s.turns.length-1,key=s.id+':'+i;const animate=isLatest&&key!==lastShown&&!!lastShown; if(isLatest){newReply=animate;lastShown=key;}
    row.append(speech('oracle',t.dialogue,animate));
    if(t.campaign){const card=fold('Propozycja kampanii: '+t.campaign.name,el('p',t.campaign.description));for(const step of t.campaign.steps)card.append(el('p','• '+step));const b=btn(s.campaignSaved?'Propozycja już przekazana Gildii':'Wystaw kampanię na tablicy',()=>{if(confirm('Wystawić propozycję na tablicy Gildii?'))change(()=>offerOracleCampaign(s.id,i),'Nowa oferta jest na tablicy Gildii. O przyjęciu zdecydujesz w Sali Gildii.')});b.disabled=s.campaignSaved;card.append(b);row.append(card)}
    if(t.memory){const edit=el('textarea');edit.rows=3;edit.maxLength=600;edit.value=t.memory;row.append(fold('Proponowana pamięć (opcjonalnie)',label('Sprawdź i popraw przed zapisaniem',edit),btn('Zatwierdź pamięć',()=>{if(confirm('Zastąpić aktualną pamięć Wyroczni tą treścią?'))change(()=>saveOracleMemory(edit.value),'Pamięć zatwierdzona.')})));}
    if(isLatest)dialogue.push(row);else old.append(row);
   }
   if(old.children.length){archive=old;viewPages(old,[...old.children],1,historyPage);}
   if(!s.closed){
    const input=el('textarea');input.rows=3;input.maxLength=800;input.value=draft;
    input.placeholder='Powiedz, co jest dla ciebie ważne…';
    const onEdit=value=>{draft=value;};
    input.oninput=()=>onEdit(input.value);
    const notice=el('p','W trybie OPENAI wiadomość, historia tej sesji i zaznaczona pamięć trafią do dostawcy AI.');
    notice.className='lc-notice';
    const editor=responseEditor('Twoja odpowiedź dla Wyroczni',[
     label('Twoja odpowiedź',input),fold('Podpowiedzi odpowiedzi',quickReplies('oracle',input,onEdit)),
     chapterButton(input,latestApprovedChapter,onEdit),notice,sharing,
     btn('Porozmawiaj',()=>{editor.close();send(s);}),
    ]);
    dialogue.push(btn('Odpowiedz własnymi słowami',()=>{editor.showModal();input.focus();}),editor,
     btn('Zakończ konsultację',()=>{
      if(confirm('Zakończyć tę konsultację? Nie będzie można dopisać kolejnej odpowiedzi.'))
       change(()=>finishOracle(s.id),'Konsultacja zakończona.');
     }));
   }
  }
  if(!s||s.closed){const b=btn('Rozpocznij nową konsultację',()=>{if(s&&!confirm('Nowa konsultacja zastąpi poprzedni dialog. Kontynuować?'))return;draft='';pending=null;change(()=>startOracle(crypto.randomUUID(),Date.now()),'Możesz rozpocząć rozmowę.')});b.disabled=!offer.allowed;dialogue.push(b)}
  if(pending)dialogue.push(btn('Ponów zapis odpowiedzi bez API',retry));
  const memories=[mem];
  if(s)memories.push(fold('Zarządzanie rozmową',btn('Usuń rozmowę',()=>{
    if(confirm('Usunąć lokalny dialog? Rozliczenie wizyty i starsze kopie pozostaną.')){
      pending=null;change(()=>eraseOracle(s.id),'Rozmowa usunięta.');
    }
  })));
  const history=s?.turns.length?[btn('Czytaj całą rozmowę',()=>{
    const chapters=s.turns.map((turn,index)=>({id:s.id+':'+index,title:'Wymiana '+(index+1),
     paragraphs:['Wędrowiec',turn.message,'Wyrocznia',turn.dialogue]}));
    openReader('Historia rozmowy z Wyrocznią',chapters,chapters.length-1,{el,action:btn});
  }),...(archive?[archive]:[])]:[];
  const groups=[['Rozmowa',dialogue],...(history.length?[['Historia',history]]:[]),['Pamięć',memories],
    ['Prywatność',[btn('Ustawienia Dev · autoryzacja',()=>openServerSettings())]]];
  section.append(consultationTabs(groups,consultationView));
  if(pending)for(const b of section.querySelectorAll('button'))if(['Porozmawiaj','Zakończ konsultację','Rozpocznij nową konsultację'].includes(b.textContent))b.disabled=true;
  const out=el('p',status);out.className='lc-notice';out.setAttribute('role','status');section.append(out);
  section.scrollTop=newReply?0:pos;
 }
 async function retry(){if(!pending||busy)return;lock(true);try{await recoverDialogueArchive();await saveOracleTurn(pending.payload);status=pending.status;pending=null;draft=''}catch{status='Zapis nadal nieudany. Nie wysłano nowego zapytania.'}finally{busy=false;draw()}}
 async function send(s){if(busy||pending)return;const msg=draft.trim(),t=token;if(!/^[a-f0-9]{64}$/i.test(t)||!msg||msg.length>800){status='Sprawdź wiadomość (maks. 800 znaków) i token w ustawieniach Dev. Po zmianie tokenu otwórz rozmowę ponownie.';draw();return;}const startedAt=Date.now(),offer=oracleOffer(startedAt);if(!s.turns.length&&(!offer.allowed||(offer.kind==='shard'&&!confirm('Wydać 1 Odłamek po pierwszej poprawnej odpowiedzi?')))){status='Nie rozpoczęto płatnej konsultacji.';draw();return;}
  const ctx={message:msg,history:s.turns.map(x=>({message:x.message,dialogue:x.dialogue})),memory:share?readOracle().memory:null};
  lock(true);status='Łączenie…';section.querySelector('[role=status]').textContent=status;const start=performance.now();try{
   const r=await cap.Plugins.CapacitorHttp.request({url:origin+'/v1/oracle/consult',method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t,'X-Pathfinder-Session':s.id},data:ctx,connectTimeout:5000,readTimeout:60000,disableRedirects:true,responseType:'json'});
   if(r.status!==200){status=r.status===429?'Limit konsultacji lub budżetu. Jeśli sesja pochodzi z poprzedniego tygodnia, zakończ ją i rozpocznij nową.':'Błąd HTTP '+r.status+' · brak nowej opłaty w grze; możliwy koszt API.';return;}
   const b=typeof r.data==='string'?JSON.parse(r.data):r.data,turn={message:msg,dialogue:b?.dialogue,campaign:b?.campaign,memory:share?b?.memory:''};
   if(b?.schema!=='pathfinder-oracle-response-v1'||b.npc!=='oracle'||!['mock','openai'].includes(b.mode)||!validTurn(turn)||!Number.isFinite(b.usage?.apiCost)||b.usage.apiCost<0||(b.mode==='mock'&&b.usage.apiCost!==0)){status='Niepoprawna odpowiedź; nie pobrano waluty.';return;}
   metrics=b.mode.toUpperCase()+' · '+((performance.now()-start)/1000).toFixed(1)+' s · szac. '+b.usage.apiCost.toFixed(6)+' USD';if(!lastShown)lastShown='new';pending={payload:{sessionId:s.id,index:s.turns.length,turn,startedAt,kind:offer.kind},status:'Odpowiedź zapisana · '+metrics};
   try{await recoverDialogueArchive();await saveOracleTurn(pending.payload);status=pending.status;pending=null;draft=''}catch{status='Odpowiedź dotarła, ale zapis nie powiódł się. Ponów sam zapis, nie zapytanie API.';}
  }catch{status='Błąd połączenia. Sprawdź serwer, internet lub USB. Możliwy koszt API.'}finally{busy=false;draw()}
 }
 }
}
