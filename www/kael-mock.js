import {playerPageSize,viewPages} from './view-pages-921.js';
import {replacePortrait, visualIcon} from './visual-assets-v01.js';
import {activeOrigin,consultationToken,openServerSettings} from './server-921.js';
import {responseEditor,consultationTabs,setupScene,openConsultationScene,heading as sceneHeading,speech,quickReplies,chapterButton,personas} from './living-characters-921.js';
// PF_KAEL_CONTRACT_ENGINE_1
import {offerKaelContracts,readKaelMemory,writeKaelMemory,kaelHistory,kaelProfileDraft,kaelVisitOffer,settleKaelVisit,latestApprovedChapter,recoverDialogueArchive} from './app-921.js';
import {stats} from './core-921.js';
import {contractXP} from './kael-contracts.js';
(() => {
  const cap=window.Capacitor;
  if (!cap?.isNativePlatform?.() || cap.getPlatform()!=='android') return;
  const menu=document.getElementById('worldServices');
  if(!menu) return;
  const make=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e};
  const button=make('button','Kael · konsultacja');button.type='button';button.id='kaelWorldEntry';button.prepend(visualIcon('resources-consultation',null,'visual-control-icon'));menu.append(button);
  const dialog=make('dialog');dialog.setAttribute('aria-label','Konsultacja z Kaelem');
  const section=make('section');
  const close=make('button','Wróć do świata');close.type='button';const heading=sceneHeading('kael',close);
  const note=make('p','TRYB TESTOWY USB. Używaj fikcyjnych informacji. W trybie OPENAI wiadomość trafia do zewnętrznego API i może generować koszt. Wybrane kontrakty zapiszesz lokalnie bez kolejnego zapytania. Bez terminu i bez kary.');
  let origin=activeOrigin(), token='';
  const msg=make('textarea');msg.rows=4;msg.maxLength=2000;msg.value='';msg.placeholder='Co sprowadza cię do Gildii?';
  const mins=make('input');mins.type='number';mins.min='0';mins.max='240';mins.step='1';mins.value='30';
  function label(t,e){const l=make('label',t);l.append(e);return l}
  const price=make('p');price.className='lc-price';price.setAttribute('role','status');
  function showPrice(){const o=kaelVisitOffer();price.textContent=(o.kind==='free'?'Dzisiejsza wizyta: bezpłatna':'Dodatkowa wizyta: 1 Pieczęć Gildii')+' · Pieczęcie: '+o.seals+(!o.allowed?' · brak dostępu do kolejnej wizyty':'')+' · MOCK również rozlicza wizyty lokalnie.';}
  const send=make('button','Poproś o kontrakty · AI');send.type='button';send.className='primary';
  const status=make('p');status.className='lc-notice';status.setAttribute('role','status');const result=make('div');result.className='lc-result';result.setAttribute('aria-live','polite');
  const memory=make('details'),memoryTitle=make('summary','Prywatna pamięć Kaela · lokalna');
  const profile=make('textarea'),goals=make('textarea'),preferences=make('textarea');
  for(const [e,max] of [[profile,600],[goals,600],[preferences,400]]){e.rows=3;e.maxLength=max;}
  const memorySave=make('button','Zapisz pamięć'), memoryClear=make('button','Usuń pamięć'), memoryDraft=make('button','Wczytaj szkic z profilu i celów');
  for(const e of [memorySave,memoryClear,memoryDraft])e.type='button';
  const memoryStatus=make('p');memoryStatus.setAttribute('role','status');
  const shareMemory=make('input'),shareHistory=make('input');for(const e of [shareMemory,shareHistory]){e.type='checkbox';e.style.width='auto';}
  const preview=make('pre');preview.style.whiteSpace='pre-wrap';preview.style.overflowWrap='anywhere';
  function memoryFields(){return {profile:profile.value,goals:goals.value,preferences:preferences.value}}
  function populate(v){profile.value=v.profile;goals.value=v.goals;preferences.value=v.preferences;}
  function context(){const c={};if(shareMemory.checked)c.memory=readKaelMemory();if(shareHistory.checked)c.history=kaelHistory();return c;}
  function refreshPreview(){preview.textContent=JSON.stringify(context(),null,2);}
  shareMemory.onchange=shareHistory.onchange=refreshPreview;
  memoryDraft.onclick=()=>{if(busy||saving||vaultBusy)return;const d=kaelProfileDraft();profile.value=d.profile;goals.value=d.goals;if(d.preferences)preferences.value=d.preferences;memoryStatus.textContent='Szkic niewysłany. Sprawdź, popraw i zapisz.';};
  async function storeMemory(clear){if(busy||saving||vaultBusy)return;if(clear&&!confirm('Usunąć aktualną pamięć Kaela? Starsze kopie nie zmienią się.'))return;saving=true;for(const e of [send,memorySave,memoryClear,memoryDraft,profile,goals,preferences])e.disabled=true;try{await writeKaelMemory(clear?{profile:'',goals:'',preferences:''}:memoryFields());populate(readKaelMemory());refreshPreview();memoryStatus.textContent='Zapis lokalny gotowy.';}catch{memoryStatus.textContent='Nie udało się zapisać pamięci.';}finally{saving=false;for(const e of [send,memorySave,memoryClear,memoryDraft,profile,goals,preferences])e.disabled=false;}}
  memorySave.onclick=()=>storeMemory(false);memoryClear.onclick=()=>storeMemory(true);
  const memoryFieldsPanel=make('div');
  memory.append(memoryTitle,make('p','Zapis w archiwum gry, także w szyfrowanej kopii. Pamięć lokalna nie jest osobno szyfrowana. Wpisuj tylko informacje, które chcesz zachować. Nie wpisuj danych osób trzecich, haseł ani informacji medycznych.'),memoryFieldsPanel,memoryDraft,memorySave,memoryClear,memoryStatus);
  viewPages(memoryFieldsPanel,[
    label('Profil i doświadczenie',profile),label('Cele',goals),label('Preferencje i ograniczenia',preferences),
  ],playerPageSize(113,1,3));
  const sharing=make('details');sharing.className='living-context';sharing.append(make('summary','Kontekst i zgoda na udostępnienie'),label('Dołącz zapisaną pamięć do tej wizyty (Kael może zaproponować zmiany)',shareMemory),label('Dołącz maks. 4 aktywne i 4 ukończone zadania',shareHistory),make('p','Podgląd dodatkowych danych. W trybie OPENAI wiadomość i zaznaczone dane trafią do API. Dane nie są wysyłane przy samym zapisie.'),preview);
  const disclosure=make('details');
  disclosure.append(make('summary','Prywatność i koszty'),note);
  const greeting=speech('kael',personas.kael.greeting);
  const composer=make('div');
  composer.className='lc-composer';
  const chapter=chapterButton(msg,latestApprovedChapter);
  const next=make('button','Zwróć się do Kaela ponownie');
  next.type='button';next.hidden=true;
  next.onclick=()=>{
    if(busy||saving||vaultBusy)return;
    if(!confirm('Porzucić nieprzyjęte propozycje? Kolejna wysłana prośba będzie osobną wizytą.'))return;
    result.replaceChildren();status.textContent='';msg.value='';composer.hidden=false;next.hidden=true;greeting.hidden=false;edit.focus();
  };
  const notice=make('p','W trybie OPENAI wiadomość i zaznaczony kontekst trafią do dostawcy AI. Same wybory nic nie kosztują.');
  notice.className='lc-notice';
  const editor=responseEditor('Twoja odpowiedź dla Kaela',[
    label('Twoje słowa',msg),quickReplies('kael',msg),chapter,label('Czas na kontrakty (min)',mins),notice,sharing,send,
  ]);
  const edit=make('button','Odpowiedz własnymi słowami');
  edit.type='button';edit.onclick=()=>{if(!busy&&!saving&&!vaultBusy&&!pending&&!editor.open){editor.showModal();msg.focus();}};
  const connection=make('button','Ustawienia Dev · autoryzacja');
  connection.type='button';connection.onclick=()=>openServerSettings();
  composer.append(edit,editor);
  const retry=make('button','Ponów zapis odpowiedzi bez API');retry.hidden=true;retry.type='button';
  section.append(heading,price,status,retry,consultationTabs([
    ['Rozmowa',[greeting,result,composer,next]],['Pamięć',[memory]],['Prywatność',[disclosure,connection]],
  ],{}));
  dialog.append(replacePortrait(setupScene(dialog,'kael'),'kael'),section);document.body.append(dialog);
  let pending=null,busy=false, saving=false, generation=0, opening=0, vaultBusy=false;

  button.onclick=async()=>{
    if(dialog.open||busy||saving||vaultBusy)return;
    origin=activeOrigin();
    const o=++opening;
    populate(readKaelMemory());
    shareMemory.checked=shareHistory.checked=false;
    sharing.open=false;memory.open=false;disclosure.open=false;memoryStatus.textContent='';
    refreshPreview();showPrice();retry.hidden=!pending;
    if(pending)status.textContent='Odpowiedź czeka na ponowienie zapisu bez API.';
    composer.hidden=false;greeting.hidden=false;next.hidden=true;
    chapter.disabled=!latestApprovedChapter();openConsultationScene(dialog,'kael');
    vaultBusy=true;send.disabled=true;
    try{const value=await consultationToken(cap,origin);if(o===opening)token=value;}
    catch{status.textContent='Autoryzacja jest dostępna w ustawieniach Dev.';}
    finally{vaultBusy=false;send.disabled=false;}
  };
  retry.onclick=async()=>{
    if(!pending||busy||saving)return;
    busy=true;retry.disabled=true;
    try{await recoverDialogueArchive();await pending();}
    catch{status.textContent='Zapis nadal nieudany. Nie wysłano nowego zapytania.';}
    finally{busy=false;retry.disabled=false;}
  };
  close.onclick=()=>{if(!saving&&!busy&&!vaultBusy)dialog.close()};
  dialog.oncancel=e=>{if(saving||busy||vaultBusy)e.preventDefault()};
  dialog.onclose=()=>{if(editor.open)editor.close();generation++;opening++;token='';shareMemory.checked=shareHistory.checked=false;preview.textContent='{}';profile.value=goals.value=preferences.value='';result.replaceChildren();status.textContent='';};
  send.onclick=async()=>{
    if(busy||saving||vaultBusy||pending||composer.hidden)return;
    const t=token.trim(), m=msg.value.trim(), n=Number(mins.value);
    result.replaceChildren();
    if(!/^[a-f0-9]{64}$/i.test(t)||!m||m.length>2000||mins.value===''||!Number.isInteger(n)||n<0||n>240){if(!/^[a-f0-9]{64}$/i.test(t)){
      editor.close();
      status.textContent='Ustaw token w ustawieniach Dev i otwórz rozmowę ponownie.';
    }else { editor.close(); status.textContent='Sprawdź wiadomość i czas (0–240 min).'; }
    return;}
    const http=cap.Plugins?.CapacitorHttp;
    if(!http?.request){status.textContent='Brak natywnego modułu CapacitorHttp.';return;}
    const ctx=context();if(JSON.stringify(ctx)!==JSON.stringify(JSON.parse(preview.textContent))){refreshPreview();status.textContent='Kontekst się zmienił. Sprawdź podgląd i ponownie zatwierdź.';return;}
    const startedAt=Date.now(),offer=kaelVisitOffer(startedAt);showPrice();
    if(!offer.allowed){status.textContent='Brak Pieczęci lub dzienny limit 3 konsultacji. Wróć jutro.';return;}
    if(offer.kind==='seal'&&!confirm('Wydać 1 Pieczęć Gildii za poprawną odpowiedź Kaela?'))return;
    const receipt=crypto.randomUUID();
    editor.close();busy=true;send.disabled=true;status.textContent='Łączenie z Kaelem…';let g=++generation;const started=performance.now();
    try{
      const r=await http.request({url:origin+'/v1/guild/consult',method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+t},data:{message:m,availableMinutes:n,context:ctx},connectTimeout:5000,readTimeout:60000,disableRedirects:true,responseType:'json'});
      if(g!==generation)return;
      if(r.status!==200){status.textContent='Serwer: HTTP '+Number(r.status)+(r.status===401?' — sprawdź token.':r.status===429?' — limit konsultacji, budżetu lub zapytanie w toku.':r.status===502?' — błąd dostawcy AI lub niepoprawna odpowiedź.':'');return;}
      const b=typeof r.data==='string'?JSON.parse(r.data):r.data;
      if(b?.schema!=='pathfinder-guild-response-v1'||!['mock','openai'].includes(b.mode)||b.npc!=='kael'||typeof b.dialogue!=='string'||!Array.isArray(b.contracts)||b.contracts.length>3||(!Number.isFinite(b.usage?.apiCost)||b.usage.apiCost<0||(b.mode==='mock'&&b.usage.apiCost!==0)||(b.mode==='openai'&&b.usage.currency!=='USD'))||!b.contracts.every(c=>c&&typeof c.title==='string'&&typeof c.action==='string'&&typeof c.completion==='string'&&Number.isInteger(c.minutes)&&c.minutes>0)||b.contracts.reduce((s,c)=>s+c.minutes,0)>n){status.textContent='Nieprawidłowa odpowiedź testowa.';return;}
      const elapsed=((performance.now()-started)/1000).toFixed(1);
      pending=async()=>{
      g=generation;
      try{await settleKaelVisit(receipt,startedAt,offer.kind)}
      catch{retry.hidden=false;status.textContent='Odpowiedź dotarła. Zapis nie powiódł się. Możesz ponowić sam zapis, bez kolejnego zapytania AI.';return;}
      pending=null;retry.hidden=true;
      showPrice();
      if(g!==generation)return;
      result.append(speech('kael',b.dialogue,true));composer.hidden=true;greeting.hidden=true;next.hidden=false;section.scrollTop=0;
      // PF_MEMORY_V2: proposals are inert until explicitly approved, and never grant XP.
      if(ctx.memory&&Array.isArray(b.memoryUpdates)&&b.memoryUpdates.length<=3){
        const seen=new Set(), updates=b.memoryUpdates.filter(x=>{
          if(!x||!['profile','goals','preferences'].includes(x.field)||typeof x.value!=='string'||x.value.length>(x.field==='preferences'?400:600)||typeof x.evidence!=='string'||!x.evidence.trim()||x.evidence.length>300||!m.includes(x.evidence)||seen.has(x.field)||x.value===ctx.memory[x.field])return false;
          seen.add(x.field);return true;
        });
        if(updates.length){
          const panel=make('section'), feedback=make('p'), apply=make('button','Zapisz wybrane zmiany pamięci');apply.type='button';
          panel.append(make('h4','Kael proponuje nowe ustalenia'),make('p','Sprawdź całą nową treść. Nie zaznaczono nic automatycznie. Zapis jest lokalny i nie wymaga API. Zatwierdź pamięć przed przyjęciem kontraktów, jeśli chcesz ją zmienić.'));
          const fields={profile:'Profil',goals:'Cele',preferences:'Preferencje'}, rows=[], cards=[];
          for(const x of updates){const selected=make('input');selected.type='checkbox';selected.style.width='auto';const edit=make('textarea');edit.rows=3;edit.maxLength=x.field==='preferences'?400:600;edit.value=x.value;
            const card=make('div');
            card.append(label(fields[x.field],selected),make('p','Poprzednio: '+(ctx.memory[x.field]||'(puste)')),make('p','Na podstawie: '+x.evidence),label('Nowa treść (możesz poprawić)',edit));
            cards.push(card);rows.push({x,selected,edit});}
          const refresh=()=>{apply.disabled=saving||!rows.some(r=>r.selected.checked)};rows.forEach(r=>r.selected.onchange=refresh);refresh();
          const proposals=make('div');
          viewPages(proposals,cards,1);
          panel.append(proposals,apply,feedback);result.append(panel);
          apply.onclick=async()=>{if(saving||busy||vaultBusy||g!==generation)return;const chosen=rows.filter(r=>r.selected.checked);if(!chosen.length)return;
            const current=readKaelMemory();if(chosen.some(r=>current[r.x.field]!==ctx.memory[r.x.field])){feedback.textContent='Pamięć zmieniła się od wizyty. Zapisz zmiany ręcznie w edytorze pamięci.';return;}
            if(JSON.stringify(memoryFields())!==JSON.stringify(current)){feedback.textContent='Masz niezapisane zmiany w edytorze pamięci. Zapisz je lub zamknij wizytę.';return;}
            const next={...current};for(const r of chosen)next[r.x.field]=r.edit.value;
            saving=true;send.disabled=close.disabled=true;rows.forEach(r=>{r.selected.disabled=r.edit.disabled=true});refresh();
            try{await writeKaelMemory(next);populate(readKaelMemory());refreshPreview();feedback.textContent='Pamięć zaktualizowana lokalnie.';apply.remove();}
            catch{feedback.textContent='Zapis nieudany. Spróbuj ponownie bez zapytania AI.';rows.forEach(r=>{r.selected.disabled=r.edit.disabled=false});}
            finally{saving=false;send.disabled=close.disabled=false;refresh();}
          };
        }
      }
      const visit=receipt, choices=[];
      for(const [index,c] of b.contracts.entries()){
        const card=make('section'), selected=make('input'), stat=make('select');selected.type='checkbox';selected.checked=true;selected.style.width='auto';
        stats.forEach((name,i)=>{const option=make('option',name);option.value=String(i);stat.append(option)});stat.value='3';
        card.append(make('h4',c.title),make('p',c.action),make('p',c.minutes+' min · '+c.completion),make('p','Nagroda po wykonaniu: '+contractXP(c.minutes)+' EXP'),label('Atrybut (wybierz)',stat),label('Wystaw na tablicy',selected));result.append(card);choices.push({c,index,selected,stat});
      }
      if(choices.length){
        const accept=make('button','Wystaw wybrane na tablicy');accept.type='button';accept.className='primary';
        const summary=make('p');const refresh=()=>{const chosen=choices.filter(x=>x.selected.checked);summary.textContent='Wybrane: '+chosen.length+' · '+chosen.reduce((a,x)=>a+x.c.minutes,0)+' min';accept.disabled=saving||!chosen.length};
        choices.forEach(x=>x.selected.onchange=refresh);refresh();result.append(summary,accept);
        accept.onclick=async()=>{
          if(saving||busy||g!==generation)return;
          const chosen=choices.filter(x=>x.selected.checked).map(x=>({...x.c,index:x.index,stat:Number(x.stat.value)}));if(!chosen.length)return;
          saving=true;send.disabled=close.disabled=true;choices.forEach(x=>{x.selected.disabled=x.stat.disabled=true});refresh();
          status.textContent='Wystawianie ofert…';
          try{await offerKaelContracts(visit,chosen,n);accept.remove();status.textContent='Nowe oferty na tablicy Gildii: '+chosen.length+'. Przyjmij wybrane w Sali Gildii.'}
          catch{status.textContent='Nie udało się zapisać kontraktów. Sprawdź stan archiwum i spróbuj ponownie bez nowego zapytania.'}
          finally{saving=false;send.disabled=close.disabled=false;choices.forEach(x=>{x.selected.disabled=x.stat.disabled=false});refresh()}
        };
      }
      viewPages(result,[...result.children],1);
      msg.value='';
      status.textContent=(offer.kind==='free'?'Wizyta darmowa':'Wydano 1 Pieczęć')+' · '+b.mode.toUpperCase()+' · '+elapsed+' s · szac. '+b.usage.apiCost.toFixed(6)+' USD · pozostałe próby: '+b.usage.remainingAttempts;
      };
      await pending();
    }catch{if(g===generation)status.textContent='Nie udało się połączyć. Sprawdź aktywny serwer, internet lub USB.';}
    finally{busy=false;send.disabled=false;}
  };
})();
