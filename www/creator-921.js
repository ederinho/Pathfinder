import {cleanHybrid,hybridBodyOptions,hybridDefault,hybridHairColors,hybridIdentityOptions,hybridPortrait,hybridStarterOptions} from './hybrid-character-921.js';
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

export function openCreator({first,profile,origins,progress,portraitUrl,upload,equipped,save,skip,onDone,startInMirror=false}) {
  if (document.getElementById('characterCreator')) return;
  const initial = {...profile,context:origins.context,currentGoals:origins.currentGoals,
    preferences:origins.preferences??'',narrative:origins.narrative,narrativeEdited:false,publish:origins.publish===true,step:first?0:1};
  const draftKey = first?onboardingKey:editingKey;
  let saved;
  try { saved = JSON.parse(localStorage.getItem(draftKey)); } catch {}
  const draft = {...initial};
  if(saved&&Object.hasOwn(saved,'hybrid'))draft.hybrid=cleanHybrid(saved.hybrid)??null;
  const mirrorViews = ['body','appearance','clothing','identity'];
  let mirrorView = mirrorViews.includes(saved?.mirrorView)?saved.mirrorView:'body';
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

  if (startInMirror) draft.step = 1;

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
  let identity = startInMirror?'hybrid':'profile';
  let saving = false;
  let uploading = false;
  function persistDraft() {
    try { localStorage.setItem(draftKey,JSON.stringify({...draft,mirrorView})); }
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
    const bodies = hybridBodyOptions();
    const names = {M02:'Mężczyzna', F01:'Kobieta'};
    const variantNames = {
      M02: {
        'FACE-02':'Z wyraźnymi bruzdami', 'FACE-03':'O mocnych brwiach',
        'HAIR-01':'Krótkie, zaczesane na bok', 'HAIR-02':'Jasne, falowane', 'HAIR-03':'Ciemne, zmierzwione',
        'BEARD-01':'Lekki zarost', 'BEARD-02':'Krótka broda', 'BEARD-03':'Pełna broda'
      },
      F01: {
        'FACE-02':'O wyraźnych kościach policzkowych',
        'HAIR-01':'Długi warkocz', 'HAIR-02':'Krótkie, zaczesane na bok', 'HAIR-03':'Rudy kok'
      }
    };
    let look = draft.hybrid ?? hybridDefault(bodies[0]);
    const diagnostic = new URLSearchParams(location.search).get('creator-debug')==='1';
    const appearanceHistory = [];
    let appearanceSlot = 'face';
    const scene = el('div');
    scene.className = 'creator-scene';
    scene.dataset.camera = 'FULL_BODY';
    const world = el('div');
    world.className = 'creator-mirror-world';
    const panorama = el('div');
    panorama.className = 'creator-scene-panorama';
    const reflection = el('div');
    reflection.className = 'creator-mirror-reflection';
    const ground = el('div');
    ground.className = 'creator-scene-ground';
    const actor = el('div');
    actor.className = 'creator-scene-actor';
    const figure = el('div');
    figure.className = 'creator-scene-figure';
    actor.append(figure);
    const glass = el('div');
    glass.className = 'creator-mirror-glass';
    reflection.append(ground,actor,glass);
    const frame = el('div');
    frame.className = 'creator-mirror-frame';
    world.append(panorama,reflection,frame);
    scene.append(world);

    const nav = el('nav');
    nav.className = 'creator-scene-steps';
    nav.setAttribute('aria-label','Etapy kreatora');
    const silhouette = button('Sylwetka',()=>showControls('body'));
    const appearance = button('Wygląd',()=>showControls('appearance'));
    const clothing = button('Ubiór',()=>showControls('clothing'));
    const profile = button('Tożsamość',()=>showControls('identity'));
    nav.append(silhouette,appearance,clothing,profile);
    for (const [control,glyph] of [[silhouette,'♙'],[appearance,'◐'],[clothing,'♢'],[profile,'✎']]) {
      const icon = el('span',glyph);
      icon.setAttribute('aria-hidden','true');
      control.prepend(icon);
    }

    const panel = el('aside');
    panel.className = 'creator-scene-controls';
    const options = el('div');
    options.className = 'creator-scene-options';
    const cameras = el('div');
    if (diagnostic) {
      cameras.className = 'creator-scene-cameras';
      cameras.setAttribute('role','group');
      cameras.setAttribute('aria-label','Diagnostyka kadru');
      for (const [mode,caption] of [['FULL_BODY','Cała postać'],['PORTRAIT','Portret'],['UPPER_BODY','Górna część']]) {
        const control = button(caption,()=>setCamera(mode));
        control.dataset.frame = mode;
        cameras.append(control);
      }
      const effects = button('Animacje',()=>{
        scene.classList.toggle('creator-scene-still');
        effects.setAttribute('aria-pressed',String(!scene.classList.contains('creator-scene-still')));
      });
      effects.setAttribute('aria-pressed','true');
      cameras.append(effects);
      stage.append(cameras);
    }
    function setCamera(mode) {
      scene.dataset.camera = mode;
      for (const item of cameras.querySelectorAll('[data-frame]')) {
        item.setAttribute('aria-pressed',String(item.dataset.frame===mode));
      }
    }
    panel.append(options);
    surface.prepend(scene);
    const bodyPicker = el('div');
    bodyPicker.className = 'creator-scene-body';
    stage.append(nav,bodyPicker,panel);
    meter.textContent = 'Krok 1 z 4';

    let displayedFigure;
    let pendingFigure;
    function paint() {
      const canvas = hybridPortrait(look,equipped,'creator-scene-canvas');
      // Keep exactly one visible composition while the latest request decodes.
      pendingFigure?.remove();
      pendingFigure = canvas;
      const observer = new MutationObserver(()=>{
        if (canvas.hasAttribute('aria-busy')) return;
        observer.disconnect();
        if (pendingFigure!==canvas) return;
        displayedFigure?.remove();
        displayedFigure = canvas;
        pendingFigure = null;
      });
      observer.observe(canvas,{attributes:true,attributeFilter:['aria-busy']});
      figure.append(canvas);
    }
    function choose(value) {
      look = value;
      draft.hybrid = look;
      persistDraft();
      paint();
    }
    function selector(name,values,getValue,change,target=options) {
      const row = el('div');
      row.className = 'creator-scene-selector';
      const heading = el('span',name);
      const current = el('output');
      current.setAttribute('aria-live','polite');
      function move(delta) {
        const index = values.findIndex(([id])=>id===getValue());
        const [id,caption] = values[(index+delta+values.length)%values.length];
        change(id);
        current.textContent = caption;
      }
      const previous = button('‹',()=>move(-1));
      previous.setAttribute('aria-label',name+' — poprzedni wariant');
      const next = button('›',()=>move(1));
      next.setAttribute('aria-label',name+' — następny wariant');
      current.textContent = values.find(([id])=>id===getValue())?.[1] ?? '';
      row.append(heading,previous,current,next);
      target.append(row);
    }
    const next = button('Dalej',()=>showControls(mirrorViews[mirrorViews.indexOf(mirrorView)+1]));
    next.className = 'creator-scene-next';
    actions.append(next);
    function showControls(view) {
      const bodyView = view==='body';
      mirrorView = view;
      next.hidden = view==='identity';
      const index = mirrorViews.indexOf(view);
      for (const [i,control] of [silhouette,appearance,clothing,profile].entries()) {
        control.setAttribute('aria-current',i===index?'step':'false');
      }
      meter.textContent = 'Krok '+(index+1)+' z 4';
      if (view!=='appearance') setCamera('FULL_BODY');
      panel.hidden = bodyView;
      bodyPicker.hidden = !bodyView;
      bodyPicker.replaceChildren();
      options.replaceChildren();
      if (bodyView) {
        selector('Sylwetka',bodies.map(id=>[id,names[id]]),()=>look.body,id=>{
          appearanceHistory.length = 0;
          appearanceSlot = 'face';
          choose(hybridDefault(id));
        },bodyPicker);
        return;
      }
      if (view==='clothing') {
        const outfits = hybridStarterOptions(look.body);
        const description = el('p');
        description.className = 'creator-outfit-description';
        description.setAttribute('aria-live','polite');
        function outfitDescription(id){
          description.textContent = outfits.find(([key])=>key===id)[1].description;
        }
        options.append(el('h3','Strój początkowy'));
        selector('Strój',outfits.map(([id,outfit])=>[id,outfit.name]),()=>look.starterOutfit??'linen',id=>{
          choose({...look,starterOutfit:id});
          outfitDescription(id);
        });
        outfitDescription(look.starterOutfit??'linen');
        options.append(description);
        return;
      }
      if (view==='identity') {
        const parchment = el('form');
        parchment.className = 'creator-identity-parchment';
        parchment.noValidate = true;
        const name = field('name','Imię Wędrowca',false);
        const input = name.querySelector('input');
        input.autocomplete = 'off';
        input.required = true;
        const feedback = el('p');
        feedback.className = 'creator-identity-feedback';
        feedback.setAttribute('role','alert');
        input.oninput = () => {
          draft.name = input.value;
          input.removeAttribute('aria-invalid');
          feedback.textContent = '';
          persistDraft();
        };
        const confirm = el('button','Zatwierdź tożsamość');
        confirm.type = 'submit';
        parchment.append(el('h3','Tożsamość Wędrowca'),name,
          el('p','Nie ma znaczenia, kim byłeś przed przekroczeniem progu Latarni. Od tej chwili sam zdecydujesz, kim się staniesz.'),
          feedback,confirm);
        parchment.onsubmit = event=>{
          event.preventDefault();
          const chosenName = input.value.trim();
          if (!chosenName || chosenName.length>limits.name || /[\u0000-\u001f\u007f-\u009f]/.test(chosenName)) {
            input.setAttribute('aria-invalid','true');
            feedback.textContent = 'Wpisz imię do 40 znaków.';
            input.focus({preventScroll:true});
            return;
          }
          draft.name = chosenName;
          draft.hybrid = look;
          persistDraft();
          void finish({fade:true});
        };
        options.append(parchment);
        return;
      }
      options.append(el('h3','Wygląd Wędrowca'));
      const categories = [['face','Twarz','Rysy naturalne'],['hair','Fryzura','Bez włosów'],['beard','Zarost','Gładko ogolony']]
        .filter(([slot])=>hybridIdentityOptions(look,slot).length);
      const tabs = el('div');
      tabs.className = 'creator-appearance-categories';
      tabs.setAttribute('role','group');
      tabs.setAttribute('aria-label','Kategorie wyglądu');
      const variants = el('div');
      function showVariants([slot,name,none]) {
        appearanceSlot = slot;
        setCamera(slot==='face'?'FACE_DETAIL':'PORTRAIT');
        for (const tab of tabs.children) tab.setAttribute('aria-pressed',String(tab.dataset.slot===slot));
        variants.replaceChildren();
        const undo = button('Cofnij zmianę',()=>{
          const previous = appearanceHistory.pop();
          choose(previous.look);
          showVariants(categories.find(([key])=>key===previous.slot));
          variants.querySelector('.creator-appearance-undo:not(:disabled)')?.focus({preventScroll:true});
          if (!appearanceHistory.length) variants.querySelector('button').focus({preventScroll:true});
        });
        undo.className = 'creator-appearance-undo';
        undo.disabled = !appearanceHistory.length;
        selector(name,[[null,none],...hybridIdentityOptions(look,slot).map(id=>[id,variantNames[look.body][id]])],
          ()=>look[slot],id=>{
            appearanceHistory.push({slot,look});
            choose({...look,[slot]:id});
            undo.disabled = false;
          },variants);
        if (slot==='hair'||slot==='beard') {
          const colorLabel = hybridIdentityOptions(look,'beard').length?'Kolor włosów i zarostu':'Kolor włosów';
          selector(colorLabel,[[null,'Oryginalny'],...hybridHairColors],()=>look.hairColor??null,id=>{
            appearanceHistory.push({slot,look});
            const updated = {...look};
            if (id) updated.hairColor = id;
            else delete updated.hairColor;
            choose(updated);
            undo.disabled = false;
          },variants);
        }
        variants.append(undo);
      }
      for (const category of categories) {
        const tab = button(category[1],()=>showVariants(category));
        tab.dataset.slot = category[0];
        tabs.append(tab);
      }
      options.append(tabs,variants);
      showVariants(categories.find(([slot])=>slot===appearanceSlot) ?? categories[0]);
    }
    function accept() {
      draft.hybrid = look;
      identity = 'profile';
      persistDraft();
      draw();
      title.focus({preventScroll:true});
    }
    showControls(mirrorView);
    paint();
    return ()=>{
      const index = mirrorViews.indexOf(mirrorView);
      if (index>0) showControls(mirrorViews[index-1]);
      else accept();
    };
  }
  function showIdentity() {
    if(identity==='hybrid')return showHybrid();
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
  async function finish({fade=false}={}) {
    if (saving || uploading) return;
    saving = true;
    for (const node of dialog.querySelectorAll('button,textarea,input,select')) node.disabled=true;
    try {
      await save(draft);
      try {localStorage.removeItem(draftKey);} catch {}
      if (fade && !matchMedia('(prefers-reduced-motion: reduce)').matches &&
          !document.body.classList.contains('fx-off') && !document.body.classList.contains('living-battery')) {
        await surface.animate([{opacity:1},{opacity:0}],{duration:240,easing:'ease-out',fill:'forwards'}).finished.catch(()=>{});
      }
      dialog.close();
      // The launcher owns the destination. A future authored scene can use the same callback.
      onDone?.({name:draft.name,hybrid:cleanHybrid(draft.hybrid)});
    } catch {
      status.textContent = 'Nie zapisano postaci. Szkic pozostał dostępny. Spróbuj ponownie.';
    } finally {
      saving = false;
      if (dialog.open) draw();
    }
  }
  function draw() {
    const scenic = draft.step===1&&identity==='hybrid';
    dialog.classList.toggle('creator-scenic',scenic);
    title.textContent = scenic?'Kreator Wędrowca':steps[draft.step];
    meter.textContent = draft.step ? 'Etap '+draft.step+' z 4' : 'Pathfinder · Początek drogi';
    surface.querySelector(':scope > .creator-scene')?.remove();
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
    let backInMirror;
    if (draft.step===1) {
      backInMirror = showIdentity();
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
    const goBack = button(scenic?'‹ Wróć':'‹',()=>{
      if (backInMirror) backInMirror();
      else if (draft.step===1 && identity!=='profile') {identity='profile';draw();}
      else if (draft.step===1 && !first) dialog.close();
      else page(draft.step-1);
    });
    goBack.setAttribute('aria-label','Poprzedni etap');
    if (scenic) goBack.className = 'creator-scene-back';
    actions.append(goBack);
    if (draft.step===1 && identity==='profile') {
      actions.append(button('Lustro Wędrowca',()=>{identity='hybrid';draw();stage.querySelector('[aria-current=step]')?.focus();}));
      actions.append(button('Wybierz portret',()=>{identity='portrait';draw();stage.querySelector('select')?.focus();}));
      actions.append(button('Dalej',()=>page(2)));
    } else if (!scenic && draft.step<4) {
      if (draft.step===2 || draft.step===3) actions.append(button('Pomiń etap',()=>page(draft.step+1)));
      actions.append(button('Dalej',()=>page(draft.step+1)));
    } else if (draft.step===4) actions.append(button(first?'Przybądź do Ostatniej Latarni':'Zapisz Kartę Wędrowca',finish));
    const saveDraft = button('Zapisz szkic i wyjdź',()=>{
      persistDraft();
      dialog.close();
    });
    if (scenic) saveDraft.className = 'creator-scene-draft';
    actions.append(saveDraft);
  }
  const viewport = window.visualViewport;
  function size() {
    const height = viewport?.height ?? window.innerHeight;
    dialog.style.setProperty('--creator-height',height+'px');
    dialog.style.setProperty('--creator-offset',(viewport?.offsetTop ?? 0)+'px');
    dialog.classList.toggle('creator-keyboard',height<290);
  }
  viewport?.addEventListener('resize',size);
  viewport?.addEventListener('scroll',size);
  viewport?.addEventListener('scroll',size);
  dialog.addEventListener('cancel',event=>{
    event.preventDefault();
    if(saving||uploading)return;
    persistDraft();
    dialog.close();
  });
  dialog.addEventListener('close',()=>{
    viewport?.removeEventListener('resize',size);
    viewport?.removeEventListener('scroll',size);
    viewport?.removeEventListener('scroll',size);
    dialog.remove();
  },{once:true});
  draw();
  size();
  dialog.showModal();
}
