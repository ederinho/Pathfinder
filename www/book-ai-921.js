import {activeOrigin,scopedVault} from './server-921.js';
import {weekKey} from './beyond-921.js';
import {buildDraft,DRAFT_LIMIT,validWeek,periodLabel} from './living-chronicle-921.js';
export function openBookAI(data,save,templateTitle){
 if(document.querySelector('dialog[open]'))return;
 const cap=window.Capacitor,el=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e},btn=(text,fn)=>{const b=el('button',text);b.type='button';b.onclick=fn;return b};
 const d=el('dialog'),section=el('section'),msg=el('textarea'),auth=el('input'),status=el('p'),title=el('input'),prose=el('textarea'),review=el('div'),date=el('input'),world=el('input'),previous=el('input'),period=el('p');
 d.className='living-chronicle-dialog';d.setAttribute('aria-label','Rozdział osobisty AI');msg.maxLength=DRAFT_LIMIT;msg.rows=10;msg.placeholder='Zatwierdź lub zmień szkic tygodnia.';auth.type='password';auth.maxLength=64;auth.autocomplete='off';auth.placeholder='Token serwera (nie klucz API)';title.maxLength=100;prose.maxLength=2500;prose.rows=12;status.setAttribute('role','status');review.hidden=true;date.type='date';date.value=weekKey();date.max=weekKey();date.step='7';date.min='1900-01-01';world.type=previous.type='checkbox';world.checked=true;previous.checked=false;let pending=null,busy=false,preparedWeek=null,needsDraft=true;
 const origin=activeOrigin(),native=!!(cap?.isNativePlatform?.()&&cap.Plugins?.CapacitorHttp);let vaultReady=!native;
 const label=(t,e)=>{const l=el('label',t);l.append(e);return l};
 const hasChapter=w=>(data.book?.chapters||[]).some(c=>c.sourceWeek===w);
 const updatePeriod=()=>{period.textContent=validWeek(date.value)?periodLabel(data,date.value):'Wybierz poniedziałek.';};
 const sync=()=>{generate.disabled=!native||!vaultReady||busy||!!pending||needsDraft;draft.disabled=busy||!!pending;close.disabled=busy;for(const c of [msg,auth,date,world,previous])c.disabled=busy||!!pending;};
 const close=btn('Wróć',()=>{if(!busy&&(!pending||confirm('Odrzucić niezapisany rozdział? Limit API nie zostanie zwrócony.')))d.close()});d.addEventListener('cancel',e=>{e.preventDefault();close.click()});
 const draft=btn('Przygotuj szkic tygodnia',()=>{if(busy||pending)return;const w=date.value;if(!validWeek(w)||w>weekKey()){status.textContent='Wybierz poniedziałek nie późniejszy niż bieżący tydzień.';return}if(hasChapter(w)){status.textContent='Ten okres ma już zatwierdzony rozdział.';return}if(msg.value&&!confirm('Zastąpić obecny szkic?'))return;try{const b=buildDraft(data,{week:w,includeWorld:world.checked,includePrevious:previous.checked,templateTitle});msg.value=b.message;preparedWeek=w;needsDraft=false;status.textContent='Szkic lokalny: '+b.included+' / '+b.total+' zapisanych dokonań. Przeczytaj i usuń wrażliwe dane.';show('draft');}catch{status.textContent='Nie udało się przygotować szkicu.'}sync()});
 for(const c of [date,world,previous])c.onchange=()=>{needsDraft=true;updatePeriod();status.textContent='Zmieniono wybór. Przygotuj nowy szkic przed wysłaniem.';sync()};
 const generate=btn('Wyślij do narratora · 1 próba tygodniowo',async()=>{if(busy||pending||needsDraft||preparedWeek!==date.value||hasChapter(preparedWeek))return;const message=msg.value.trim(),token=auth.value.trim();if(!message||message.length>DRAFT_LIMIT||new TextEncoder().encode(message).length>18000||! /^[a-f0-9]{64}$/i.test(token)){status.textContent='Uzupełnij treść i token lub skróć szkic.';return}if(!confirm('Wysłać wyłącznie widoczny tekst do serwera i dostawcy AI? Próba może wykorzystać tygodniowy limit także w razie błędu.'))return;busy=true;sync();status.textContent='Narrator przygotowuje rozdział…';try{const r=await cap.Plugins.CapacitorHttp.request({url:origin+'/v1/chronicle/compose',method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},data:{message},connectTimeout:5000,readTimeout:60000,disableRedirects:true,responseType:'json'});if(r.status!==200){status.textContent=r.status===429?'Limit narratora lub budżetu został wykorzystany.':r.status===401?'Serwer odrzucił token. Sprawdź połączenie AI.':r.status===400||r.status===404?'Sprawdź treść i wersję backendu v0.23.':'Błąd HTTP '+r.status+' · możliwe zużycie próby.';return}const b=typeof r.data==='string'?JSON.parse(r.data):r.data;if(b?.schema!=='pathfinder-chronicle-response-v1'||!['mock','openai'].includes(b.mode)||!validWeek(b.week)||typeof b.title!=='string'||!b.title.trim()||b.title.length>100||typeof b.prose!=='string'||!b.prose.trim()||b.prose.length>2500||!Number.isFinite(b.usage?.apiCost)||b.usage.apiCost<0)throw Error('response');pending={...b,sourceWeek:preparedWeek};title.value=b.title;prose.value=b.prose;show('review');status.textContent='Sprawdź i popraw rozdział przed zapisaniem. '+(b.mode==='mock'?'Tryb MOCK.':'Szacowany koszt '+b.usage.apiCost.toFixed(6)+' USD.');}catch{status.textContent='Nie udało się odebrać odpowiedzi. Próba mogła zostać rozliczona.'}finally{busy=false;sync()}});
 const accept=btn('Zapisz zatwierdzony rozdział',async()=>{if(!pending||busy||!title.value.trim()||!prose.value.trim())return;busy=true;accept.disabled=true;sync();try{await save({week:pending.week,sourceWeek:pending.sourceWeek,title:title.value.trim(),prose:prose.value.trim()});pending=null;d.close()}catch{status.textContent='Nie zapisano rozdziału. Możesz ponowić sam zapis, bez kolejnego zapytania.'}finally{busy=false;accept.disabled=false;sync()}});
 review.append(el('h4','Rozdział do zatwierdzenia'),label('Tytuł',title),label('Treść (możesz edytować)',prose),accept);
 const wLabel=label('Uwzględnij poznane lokacje i rozmówców',world),pLabel=label('Dołącz fragment poprzedniego zatwierdzonego rozdziału',previous);wLabel.className=pLabel.className='chronicle-option';
 const authLabel=label('Token serwera',auth);
 const privacy=el('p','Tylko widoczny tekst jest wysyłany. Pamiętnik, profil i rozmowy NPC nie są dołączane. Usuń sekrety i dane osób trzecich. Fikcyjna adaptacja nie zmienia kanonu.');
 const periodPanel=el('div'),draftPanel=el('div'),authPanel=el('div');
 const steps={period:periodPanel,draft:draftPanel,auth:authPanel,review};
 function show(key){
  for(const [id,panel] of Object.entries(steps))panel.hidden=id!==key;
  (steps[key].querySelector('textarea,input,button'))?.focus();
 }
 periodPanel.append(label('Początek okresu (poniedziałek)',date),period,wLabel,pLabel,draft);
 draftPanel.append(label('Tekst do wysłania — możesz edytować',msg),privacy,
  btn('Zmień okres',()=>show('period')),btn('Dalej: autoryzacja',()=>show('auth')));
 authPanel.append(authLabel,btn('Wróć do tekstu',()=>show('draft')),generate);
 section.append(el('h3','Księga własnej drogi'),periodPanel,draftPanel,authPanel,review,status,close);
 d.append(section);document.body.append(d);d.onclose=()=>{auth.value='';d.remove()};
 d.showModal();show('period');updatePeriod();sync();
 if(!native){status.textContent='Generowanie jest dostępne w aplikacji Android.';return}
 try{
  scopedVault(cap,origin).readToken().then(r=>{if(d.open&&!auth.value)auth.value=r.token||''}).catch(()=>{}).finally(()=>{
   if(d.open){vaultReady=true;sync()}
  });
 }catch{vaultReady=true;sync()}
}
