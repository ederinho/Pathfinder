import {cleanHybrid,hybridBodyOptions,hybridDefault,hybridIdentityOptions,hybridPortrait} from './hybrid-character-921.js';
const onboardingKey = 'pathfinder-creator-v1';
const editingKey = 'pathfinder-creator-edit-v1';
const limits = {name:40,description:1200,context:6000,currentGoals:3000,preferences:400,narrative:12000};
const steps = ['Przed wyruszeniem','Tożsamość','Dotychczasowa droga','Kierunek podróży','Karta Wędrowca'];
export function discardCreatorDraft(){
  try { localStorage.removeItem(editingKey); } catch {}
}
const el = (tag,text) => {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
};
function button(text,run) {
  const control = el('button',text);
  control.type = 'button';
  control.onclick = run;
  return control;
}
function label(text,control) {
  const node = el('label',text);
  node.append(control);
  return node;
}

export function openCreator({first,profile,origins,progress,portraitUrl,upload,equipped,save,skip,onDone}) {
  if (document.getElementById('characterCreator')) return;
  const initial = {...profile,context:origins.context,currentGoals:origins.currentGoals,
    preferences:origins.preferences??'',narrative:origins.narrative,narrativeEdited:false,publish:origins.publish===true,step:first?0:1};
  const draftKey = first?onboardingKey:editingKey;
  let saved;
  try { saved = JSON.parse(localStorage.getItem(draftKey)); } catch {}
  const draft = {...initial};
  if(saved&&Object.hasOwn(saved,'hybrid'))draft.hybrid=cleanHybrid(saved.hybrid)??null;
  for (const [key,limit] of Object.entries(limits)) {
    if (key==='narrative'&&!saved?.narrativeEdited)continue;
    if (typeof saved?.[key] === 'string') draft[key] = saved[key].slice(0,limit);
  }
  draft.narrativeEdited=!first&&saved?.narrativeEdited===true;
  if (typeof saved?.publish === 'boolean') draft.publish = saved.publish;
  if (['','wanderer','guardian','scholar','alchemist'].includes(saved?.archetype)) draft.archetype = saved.archetype;
  if (typeof saved?.portrait === 'string' && (saved.portrait === '' ||
      (saved.portrait.length < 500000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(saved.portrait)))) draft.portrait = saved.portrait;
  if (Number.isInteger(saved?.step) && saved.step >= (first?0:1) && saved.step < steps.length) draft.step = saved.step;

  const dialog = el('dialog');
  dialog.id = 'characterCreator';
  dialog.className = 'character-creator';
  dialog.setAttribute('aria-labelledby','creatorTitle');
  const surface = el('section');
  const stage = el('main');
  const heading = el('header');
  const title = el('h2');
  title.id = 'creatorTitle';
  title.tabIndex = -1;
  const meter = el('span');
  meter.className = 'creator-progress';
  heading.append(title,meter);
  const status = el('p');
  status.className = 'creator-status';
  status.setAttribute('role','status');
  const actions = el('footer');
  surface.append(heading,stage,status,actions);
  dialog.append(surface);
  document.body.append(dialog);
  let review = 'overview';
  let identity = 'profile';
  let saving = false;
  let uploading = false;
  function persistDraft() {
    try { localStorage.setItem(draftKey,JSON.stringify(draft)); }
    catch { status.textContent = 'Szkic pozostanie dostępny do zamknięcia aplikacji.'; }
  }
  function page(step) {
    draft.step = step;
    review = 'overview';
    identity = 'profile';
    status.textContent = '';
    persistDraft();
    draw();
    title.focus({preventScroll:true});
  }
  function field(key,text,multiline=true) {
    const input = el(multiline?'textarea':'input');
    input.value = draft[key];
    input.maxLength = limits[key];
    input.oninput = () => {draft[key]=input.value;if(key==='narrative')draft.narrativeEdited=true;persistDraft();};
    return label(text,input);
  }
  function image() {
    if(draft.hybrid)return hybridPortrait(draft.hybrid,equipped,'creator-hybrid-figure');
    const img = el('img');
    img.src = portraitUrl(draft);
    img.alt = 'Portret Wędrowca';
    return img;
  }
  function showHybrid() {
    const look=draft.hybrid??hybridDefault(hybridBodyOptions()[0]);
    const layout=el('div');layout.className='creator-portrait';
    const controls=el('div');controls.className='creator-hybrid-fields';
    layout.append(hybridPortrait(look,equipped,'creator-hybrid-figure'),controls);
    function choice(name,options,value,change){
      const select=el('select');
      for(const [id,title] of options)select.add(new Option(title,id??''));
      select.value=value??'';
      select.onchange=()=>{
        change(select.value||null);persistDraft();draw();
        [...stage.querySelectorAll('select')][[...controls.querySelectorAll('select')].indexOf(select)]?.focus();
      };
      controls.append(label(name,select));
    }
    choice('Sylwetka',hybridBodyOptions().map(id=>[id,id]),look.body,id=>{draft.hybrid=hybridDefault(id);});
    for(const [slot,name,none] of [['face','Twarz','Bazowa'],['hair','Włosy','Bez włosów'],['beard','Zarost','Bez zarostu']]){
      const variants=hybridIdentityOptions(look,slot);
      choice(name,[[null,none],...variants.map((id,index)=>[id,'Wariant '+(index+1)])],
       look[slot],id=>{draft.hybrid={...look,[slot]:id};});
    }
    stage.append(layout);
    actions.append(button('Użyj tej sylwetki',()=>{draft.hybrid=look;identity='profile';persistDraft();draw();}));
  }
  function showIdentity() {
    if(identity==='hybrid'){showHybrid();return;}
    if (identity==='portrait') {
      const choice = el('select');
      for (const [key,name] of [['','Portret Wędrowca'],['wanderer','Symbol szlaku'],['guardian','Symbol tarczy'],
        ['scholar','Symbol księgi'],['alchemist','Symbol naczynia']]) choice.add(new Option(name,key));
      if (draft.portrait) choice.add(new Option('Własny portret','custom'));
      choice.value = draft.portrait?'custom':draft.archetype;
      choice.onchange = () => {
        draft.hybrid=null;
        if (choice.value!=='custom') {draft.archetype=choice.value;draft.portrait='';}
        persistDraft();
        draw();
        stage.querySelector('select')?.focus();
      };
      const file = el('input');
      file.type = 'file';
      file.accept = 'image/jpeg,image/png,image/webp';
      const selected = el('div');
      selected.append(label('Portret',choice),label('Własny obraz',file));
      const layout = el('div');
      layout.className = 'creator-portrait';
      layout.append(image(),selected);
      stage.append(layout);
      file.onchange = async () => {
        if (!file.files.length || uploading) return;
        uploading = true;
        for (const node of dialog.querySelectorAll('button,input,select')) node.disabled=true;
        try {draft.portrait=await upload(file.files[0]);draft.hybrid=null;persistDraft();}
        catch {status.textContent='Wybierz poprawny plik JPG, PNG lub WebP w mniejszym rozmiarze.';}
        finally {uploading=false;draw();}
      };
    } else {
      stage.append(field('name','Imię lub pseudonim',false),field('description','Krótka charakterystyka (opcjonalnie)'));
    }
  }
  function showReview() {
    const tabs = el('div');
    tabs.className = 'creator-review-tabs';
    const views = [['overview','Postać'],['context','Pochodzenie'],['goals','Kierunek'],['stats','Atrybuty']];
    if (!first) views.push(['biography','Biografia']);
    for (const [key,text] of views) {
      const control = button(text,()=>{review=key;draw();stage.querySelector('[aria-pressed=true]')?.focus();});
      control.setAttribute('aria-pressed',String(key===review));
      tabs.append(control);
    }
    stage.append(tabs);
    if (review==='overview') {
      const summary = el('div');
      summary.className = 'creator-portrait';
      const info = el('div');
      info.append(el('h3',draft.name.trim()||'Bezimienny wędrowiec'),el('p',progress.rank+' · Poziom '+progress.level+' · '+progress.exp+' EXP'));
      summary.append(image(),info);
      stage.append(summary);
    } else if (review==='biography') {
      stage.append(field('narrative','Biografia zatwierdzana przy zapisie'));
    } else if (review==='stats') {
      const list = el('ul');
      list.className = 'creator-stats';
      for (const [name,value] of progress.attributes) list.append(el('li',name+' · '+value));
      stage.append(list);
    } else {
      const output = el('textarea');
      output.readOnly = true;
      output.value = (review==='context'?draft.context:[draft.currentGoals,draft.preferences].filter(Boolean).join('\n\n')) || 'Brak wpisu.';
      stage.append(label(review==='context'?'Zapis pochodzenia':'Cele i preferencje',output));
    }
  }
  async function finish() {
    if (saving || uploading) return;
    saving = true;
    for (const node of dialog.querySelectorAll('button,textarea,input,select')) node.disabled=true;
    try {
      await save(draft);
      try {localStorage.removeItem(draftKey);} catch {}
      dialog.close();
      onDone?.();
    } catch {
      status.textContent = 'Nie zapisano postaci. Szkic pozostał dostępny. Spróbuj ponownie.';
    } finally {
      saving = false;
      if (dialog.open) draw();
    }
  }
  function draw() {
    title.textContent = steps[draft.step];
    meter.textContent = draft.step ? 'Etap '+draft.step+' z 4' : 'Pathfinder · Początek drogi';
    stage.replaceChildren();
    actions.replaceChildren();
    if (draft.step===0) {
      stage.append(el('p','W oddali pali się światło. Zanim ruszysz w jego stronę, zdecyduj, pod jakim imieniem poznają Cię na szlaku.'));
      actions.append(button('Stwórz postać',()=>page(1)),button('Pomiń na razie',async()=>{
        if (saving) return;
        saving=true;
        for(const node of actions.querySelectorAll('button'))node.disabled=true;
        try {await skip();dialog.close();}
        catch {status.textContent='Nie zapisano wyboru. Spróbuj ponownie.';draw();}
        finally {saving=false;}
      }));
      return;
    }
    if (draft.step===1) {
      showIdentity();
    } else if (draft.step===2) {
      stage.append(el('p','Każdy Wędrowiec skądś przybywa. Opowiedz, jeśli zechcesz, o swojej przeszłości, pasjach i sprawach, które wciąż czekają na domknięcie.'),
        field('context','Moja dotychczasowa droga'));
      const publish = el('input');
      publish.type = 'checkbox';
      publish.checked = draft.publish;
      publish.onchange = () => {draft.publish=publish.checked;persistDraft();};
      stage.append(label('Uwzględnij zatwierdzone pochodzenie w Księdze Wędrowca i jej eksporcie',publish));
    } else if (draft.step===3) {
      stage.append(field('currentGoals','Cele, umiejętności lub nawyki'),field('preferences','Preferencje i ograniczenia'));
    } else showReview();
    const goBack = button('‹',()=>{
      if (draft.step===1 && identity!=='profile') {identity='profile';draw();}
      else if (draft.step===1 && !first) dialog.close();
      else page(draft.step-1);
    });
    goBack.setAttribute('aria-label','Poprzedni etap');
    actions.append(goBack);
    if (draft.step===1 && identity==='profile') {
      actions.append(button('Sylwetka 2D',()=>{identity='hybrid';draw();stage.querySelector('select')?.focus();}));
      actions.append(button('Wybierz portret',()=>{identity='portrait';draw();stage.querySelector('select')?.focus();}));
    } else if(draft.step===1&&identity==='hybrid'){
      actions.append(button('Dalej',()=>{draft.hybrid??=hybridDefault(hybridBodyOptions()[0]);page(2);}));
    } else if (draft.step<4) {
      if (draft.step===2 || draft.step===3) actions.append(button('Pomiń etap',()=>page(draft.step+1)));
      actions.append(button('Dalej',()=>page(draft.step+1)));
    } else actions.append(button(first?'Przybądź do Ostatniej Latarni':'Zapisz Kartę Wędrowca',finish));
    actions.append(button('Zapisz szkic i wyjdź',()=>{
      persistDraft();
      dialog.close();
    }));
  }
  function size() {
    const viewport = window.visualViewport;
    if (viewport) dialog.style.setProperty('--creator-height',viewport.height+'px');
  }
  const viewport = window.visualViewport;
  viewport?.addEventListener('resize',size);
  dialog.addEventListener('cancel',event=>{
    event.preventDefault();
    if(saving||uploading)return;
    persistDraft();
    dialog.close();
  });
  dialog.addEventListener('close',()=>{
    viewport?.removeEventListener('resize',size);
    dialog.remove();
  },{once:true});
  draw();
  size();
  dialog.showModal();
}
