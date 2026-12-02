import {beastCandidates,needsPrivacyReview} from './chronicler-review-921.js';
import {chroniclerContext,saveChroniclerReport} from './app-921.js';
import {activeOrigin,consultationToken} from './server-921.js';
import {anonymize,reportInput,reportResult,responseVersion} from './chronicler-report-921.mjs';

const reportKey = 'pathfinder-chronicler-draft-v1';
const biographyKey = 'pathfinder-biography-draft-v1';
const initialState = () => ({message:'',continuity:'',ids:[],review:null,step:'draft',index:0});
export function discardBiographyDraft(){
  try { localStorage.removeItem(biographyKey); } catch {}
}
let inFlight = false;
const el = (tag,text) => {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
};
const button = (text,callback) => {
  const control = el('button',text);
  control.type = 'button';
  control.onclick = callback;
  return control;
};
function label(text,control) {
  const node = el('label',text);
  node.append(control);
  return node;
}
function editor(value,limit,update) {
  const node = el('textarea');
  node.value = value;
  node.maxLength = limit;
  if (update) node.oninput = () => update(node.value);
  else node.readOnly = true;
  return node;
}

export function mountChronicler(dialog,panel,back,{biography=false,seed='',replace=()=>false}={}) {
  const key = biography?biographyKey:reportKey;
  let state = initialState();
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (typeof saved?.message === 'string' && Array.isArray(saved.ids)) state = {...state,...saved};
  } catch {}
  const root = el('section');
  root.className = 'chronicler-workspace';
  panel.hidden = true;
  dialog.classList.add('chronicler-active');
  dialog.append(root);
  let open = true;
  let status = '';
  let field = '';
  let request;
  let saving = false;
  function write() {
    try { localStorage.setItem(key,JSON.stringify(state)); }
    catch {
      const feedback = root.querySelector('[role=status]');
      if (feedback) feedback.textContent = 'Aplikacja nie mogła utrwalić szkicu na urządzeniu.';
    }
  }
  function stage(step) {
    state.step = step;
    status = '';
    write();
    draw();
  }
  function cancelRequest() {
    if (request) request.cancelled = true;
  }
  function leave() {
    if (saving) return;
    cancelRequest();
    cleanup();
    back();
  }
  function cleanup() {
    open = false;
    root.remove();
    panel.hidden = false;
    dialog.classList.remove('chronicler-active');
    document.removeEventListener('chronicler-transport-ready',refresh);
    dialog.removeEventListener('cancel', intercept);
    dialog.removeEventListener('close', closed);
  }
  function intercept(event) {
    event.preventDefault();
    leave();
  }
  function closed() {
    cancelRequest();
    cleanup();
  }
  const refresh = () => {if(state.step==='send')draw();};
  document.addEventListener('chronicler-transport-ready',refresh);
  dialog.addEventListener('cancel',intercept);
  dialog.addEventListener('close',closed);
  const goBack = button('‹',leave);
  goBack.className = 'round-control';
  goBack.setAttribute('aria-label','Wróć do rozmowy');

  function items(report) {
    return [
      {group:'Opowieść',value:report,fields:{story:['Treść',1600],title:['Tytuł',100]}},
      ...report.deeds.map(value=>({group:'Dokonania',value,fields:{title:['Nazwa dokonania',120]}})),
      ...report.beasts.map(value=>({group:'Bestiariusz',value,fields:{
        name:['Nazwa',100],archetype:['Archetyp',80],appearance:['Wygląd',440],behavior:['Zachowanie',440],
        danger:['Opis trudności',380],weaknesses:['Słabości',500],
        encounter:['Spotkanie',500],
      }})),
    ];
  }
  function draw() {
    if (!open) return;
    const heading = el('header');
    heading.append(el('h2',biography?'Biografia Wędrowca':'Kronikarz'),goBack);
    const content = el('div');
    content.className = 'chronicler-content';
    const controls = el('footer');
    const feedback = el('p',status);
    feedback.setAttribute('role','status');
    root.replaceChildren(heading,content,feedback,controls);
    if (state.step === 'review' && state.review) {
      drawReview(content,controls);
    } else if (state.step === 'context') {
      drawContext(content,controls);
    } else if (state.step === 'send') {
      drawConsent(content,controls);
    } else {
      const message = editor(state.message,3000,value=>{state.message=value;write();});
      content.append(label(biography?'Opowiedz o drodze sprzed gry':'Opowiedz o swojej drodze',message));
      if (biography && seed) controls.append(button('Wczytaj lokalne Origins',()=>{
        if (state.message.trim()&&!confirm('Zastąpić szkic zapisanymi informacjami Origins?')) return;
        message.value=state.message=anonymize(seed);
        write();
        status='Sprawdź dane. Tekst zostanie wysłany dopiero po osobnej zgodzie.';
        feedback.textContent=status;
      }));
      controls.append(button('Usuń rozpoznane dane',()=>{
        message.value = state.message = anonymize(message.value);
        write();
        status = 'Sprawdź też nazwiska, adresy i dane innych osób.';
        feedback.textContent = status;
      }),button('Dalej',()=>{
        if (!state.message.trim()) {feedback.textContent='Wpisz treść szkicu.';return;}
        stage('context');
      }));
    }
  }
  function drawContext(content,controls) {
    const available = chroniclerContext();
    const continuity = editor(state.continuity,500,value=>{state.continuity=value;write();});
    continuity.rows = 2;
    const beast = el('select');
    beast.append(new Option('Wybierz stworzenie (opcjonalnie)',''));
    for (const row of available.beasts) beast.append(new Option(row.name,row.id));
    beast.value = state.ids[0]??'';
    beast.onchange = () => {state.ids=beast.value?[beast.value]:[];write();};
    content.append(label('Motyw wcześniejszego rozdziału (opcjonalnie)',continuity),label('Kontekst Bestiariusza',beast));
    if (available.continuity) controls.append(button('Wstaw ostatni motyw',()=>{
      state.continuity = anonymize(available.continuity);
      continuity.value = state.continuity;
      write();
    }));
    controls.append(button('Szkic',()=>stage('draft')),button('Sprawdź dane',()=>stage('send')));
  }
  function payload() {
    const selected = chroniclerContext().beasts.filter(row=>state.ids.includes(row.id));
    const references = Object.fromEntries(selected.map((row,index)=>['b'+(index+1),row.id]));
    return {references,input:{message:state.message,continuity:state.continuity,
      beasts:selected.map(({name,archetype},index)=>({ref:'b'+(index+1),name,archetype}))}};
  }
  function drawConsent(content,controls) {
    const {input,references} = payload();
    content.append(el('p','OPENAI otrzyma poniższy tekst przez skonfigurowany serwer. Usuń dane osób trzecich przed wysłaniem.'),label('Dokładna treść wysyłana do AI',editor(JSON.stringify(input,null,2),12000)));
    controls.append(button('Wróć do edycji',()=>stage('context')));
    const cap = window.Capacitor;
    const canSend = cap?.isNativePlatform?.() && cap.Plugins?.CapacitorHttp;
    if (!canSend) {
      root.querySelector('[role=status]').textContent = 'Szkic zapisany lokalnie. Wysyłanie jest dostępne w aplikacji Android.';
      return;
    }
    if (request && !request.cancelled) {
      controls.lastChild.disabled = true;
      controls.append(button('Anuluj oczekiwanie',()=>{
        cancelRequest();
        status = 'Anulowano oczekiwanie. Rozpoczęte żądanie może zużyć limit.';
        draw();
      }));
      return;
    }
    const send = button('Zatwierdź dane i wyślij',()=>generate(input,references,cap));
    send.disabled = inFlight;
    controls.append(send);
  }
  async function generate(input,references,cap) {
    if (inFlight) return;
    try { reportInput(input); }
    catch { status='Sprawdź treść szkicu i długość zaznaczonych danych.';draw();return; }
    if ([input.message,input.continuity,...input.beasts.flatMap(row=>[row.name,row.archetype])].some(needsPrivacyReview)) {
      status='Usuń rozpoznane dane identyfikujące z wiadomości lub kontekstu.';
      draw();
      return;
    }
    if (!navigator.onLine) {status='Brak połączenia. Szkic pozostał na urządzeniu.';draw();return;}
    inFlight = true;
    const thisRequest = request = {cancelled:false};
    status='Kronikarz przygotowuje propozycję…';
    draw();
    try {
      const origin = activeOrigin();
      const token = await consultationToken(cap,origin);
      if (!token) throw Error('missing_token');
      if (thisRequest.cancelled) return;
      const result = await cap.Plugins.CapacitorHttp.request({
        url:origin+'/v1/chronicle/report',method:'POST',data:input,
        headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
        connectTimeout:5000,readTimeout:50000,disableRedirects:true,responseType:'json',
      });
      if (thisRequest.cancelled) return;
      if (result.status !== 200) throw Error(String(result.status));
      const raw = typeof result.data === 'string' ? JSON.parse(result.data) : result.data;
      if (raw?.schema !== responseVersion || !['mock','openai'].includes(raw.mode)) throw Error('invalid_personal_report');
      const report = reportResult(raw.report,input);
      if (!report) return;
      state.review = {id:crypto.randomUUID(), report,references,input,selected:[],mode:raw.mode};
      state.index = 0;
      field = '';
      stage('review');
    } catch(error) {
      if (!thisRequest.cancelled) {
        status = ({
          '429':'Limit Kronikarza został wykorzystany albo trwa inna konsultacja.',
          '404':'Serwer nie obsługuje jeszcze raportów Kronikarza.',
          '401':'Sprawdź autoryzację w ustawieniach.',
          missing_token:'Połącz i autoryzuj aplikację w ustawieniach AI.',
          invalid_personal_report:'Odpowiedź nie spełnia formatu raportu.',
        })[error.message] ?? 'Nie otrzymano poprawnej odpowiedzi. Szkic pozostał lokalnie.';
      }
    } finally {
      inFlight = false;
      request = undefined;
      document.dispatchEvent(new Event('chronicler-transport-ready'));
      draw();
    }
  }
  function drawReview(content,controls) {
    const review = state.review;
    const all = items(review.report);
    const entry = all[state.index]??all[0];
    const fieldSelect = el('select');
    for (const [id,[name]] of Object.entries(entry.fields)) fieldSelect.append(new Option(name,id));
    field = Object.hasOwn(entry.fields,field)?field:fieldSelect.value;
    fieldSelect.value = field;
    fieldSelect.onchange = () => {field=fieldSelect.value;draw();};
    const counts = `Opowieść · Dokonania ${review.report.deeds.length} · Bestiariusz ${review.report.beasts.length}`;
    const selected = el('input');
    selected.type = 'checkbox';
    selected.checked = review.selected.includes(state.index);
    selected.onchange = () => {
      review.selected = review.selected.filter(i=>i!==state.index);
      if (selected.checked) review.selected.push(state.index);
      write();
      finish.disabled = !review.selected.length;
    };
    const caption = `${entry.group} ${state.index+1}/${all.length}${review.mode==='mock'?' · MOCK':''}`;
    const fieldPicker = label(caption,fieldSelect);
    fieldPicker.className = 'chronicler-fields';
    content.append(el('small',counts),fieldPicker);
    const update = value => {entry.value[field]=value;write();};
    content.append(label('Treść propozycji',editor(entry.value[field],entry.fields[field][1],update)));
    if(entry.group==='Bestiariusz'){
      const index=review.report.beasts.indexOf(entry.value);
      const candidates=candidatesFor(review,entry.value);
      if(candidates.length){
        const select=el('select');
        select.append(new Option('Zdecyduj przed zapisem',''),new Option('Utwórz odrębny wpis','new'));
        for(const row of candidates)select.append(new Option('Uzupełnij: '+row.name+' · '+row.reason,row.id));
        select.value=review.links?.[index]??'';
        select.onchange=()=>{
          (review.links??={})[index]=select.value;
          write();
        };
        content.append(label('Możliwe powtórne spotkanie',select));
      }
    }
    content.append(label('Uwzględnij tę propozycję',selected));
    function move(to) {state.index=to;field='';write();draw();}
    const prev = button('‹',()=>move(state.index-1));
    const next = button('›',()=>move(state.index+1));
    prev.setAttribute('aria-label','Poprzednia propozycja');
    next.setAttribute('aria-label','Następna propozycja');
    prev.disabled = state.index===0;
    next.disabled = state.index===all.length-1;
    const discard = button('Odrzuć raport',()=>{
      if (!confirm('Odrzucić wszystkie propozycje? Szkic pozostanie lokalnie.')) return;
      state.review=null;
      stage('draft');
    });
    const finish = button('Zapisz wybrane',()=>commit(review));
    finish.disabled = !review.selected.length || saving;
    controls.append(prev,next,discard,finish);
  }
  function candidatesFor(review,beast){
    return beastCandidates(beast,chroniclerContext().beasts,review.references[beast.target]);
  }
  async function commit(review) {
    if (saving || !review.selected.length) return;
    let slot=1;
    const {report,selected} = review;
    const includeStory = selected.includes(0);
    const validStory = {title:includeStory?report.title:'',story:includeStory?report.story:''};
    const filtered = {...validStory,deeds:report.deeds.filter(()=>selected.includes(slot++)),
      beasts:report.beasts.filter(()=>selected.includes(slot++))};
    try {
      // Validate selected edits independently. Discarded proposals are never persisted.
      reportResult(filtered,review.input,!includeStory);
    } catch {
      status='Sprawdź wybrane pola: długość, dane identyfikujące lub odniesienia do kampanii.';
      draw();
      return;
    }
    const visibleFields=[filtered.title,filtered.story,...filtered.deeds.map(row=>row.title),
      ...filtered.beasts.flatMap(row=>[row.name,row.archetype,row.appearance,row.behavior,row.danger,row.weaknesses,row.encounter])];
    if(visibleFields.some(needsPrivacyReview)){
      status='Usuń rozpoznane nazwiska, adresy lub inne dane identyfikujące z wybranych treści.';
      draw();
      return;
    }
    const references=Object.create(null);
    const beasts=[];
    for(const beast of filtered.beasts){
      const index=report.beasts.indexOf(beast);
      const candidates=candidatesFor(review,beast);
      const choice=review.links?.[index];
      const target=candidates.find(row=>row.id===choice);
      if(candidates.length&&choice!=='new'&&!target){
        status='W podglądzie rozstrzygnij, czy propozycja opisuje powtórne spotkanie.';
        state.index=1+report.deeds.length+index;
        draw();
        return;
      }
      if(choice==='new'&&candidates.some(row=>row.reason==='ta sama nazwa')){
        status='Użyj innej nazwy dla odrębnego wpisu albo wybierz istniejące stworzenie.';
        state.index=1+report.deeds.length+index;
        draw();
        return;
      }
      const ref=target?'local-'+index:'';
      if(target)references[ref]=target.id;
      beasts.push({...beast,target:ref});
    }
    if (biography && includeStory && replace() && !confirm('Zastąpić poprzednią zatwierdzoną biografię i uwzględnić nową w Księdze?')) return;
    saving = true;
    for (const control of root.querySelectorAll('button,textarea,input,select')) control.disabled=true;
    try {
      await saveChroniclerReport(review.id,{...filtered,beasts},references,{biography});
      state=initialState();
      status='Wybrane elementy zapisano w grze. Bez dodatkowego EXP.';
      write();
    } catch {
      status='Nie zapisano raportu. Możesz ponowić zapis bez ponownego wysyłania do AI.';
    } finally {
      saving=false;
      goBack.disabled=false;
      draw();
    }
  }
  draw();
}
