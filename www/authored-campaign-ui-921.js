import {bestiaryHandover} from './bestiary-handover-921.js';
import {mountChronicler} from './chronicler-ui-921.js';
import {playNpcLine} from './living-audio-921.js';
import {dialogueAdvance,mountDialoguePages} from './dialogue-layout-921.js';
import {viewPages} from './view-pages-921.js';
import {narrativeBackdrop} from './immersion-art-921.js';
import {campaignEnded,campaignMenu} from './authored-campaign-921.js';
import {hallConversation} from './living-world-data-921.js';
import {supplyConversation} from './first-journey-interludes-921.js';
import {openRoom} from './beyond-ui-921.js';
import {conversationBackdrop,sceneArtwork} from './awakening-art-921.js';
import {readAuthoredCampaign,advanceAuthoredCampaign,readLocalWorld,recordLocalConversation,canSpeakLocally,readConversationOptions,readAvailableOverheard,hasBestiaryHandover,recordBestiaryHandover,readAuthoredOffer,openAuthoredRitual,hasAuthoredRitual} from './app-921.js';
import {availableConversation} from './authored-story-921.js';

function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function continueButton(dialog,label,callback) {
  const control=choiceButton(dialog,label,callback);
  control.dataset.dialogueContinue='';
  return control;
}

function choiceButton(dialog,label,callback) {
  return button(label,dialogueAdvance(dialog,callback));
}

function clickContinuation(actions) {
  return event=>{
    const control=actions.querySelector('[data-dialogue-continue]:enabled');
    if(!actions.hidden)control?.onclick(event);
  };
}

function button(label, callback) {
  const control = node('button', label, 'vn-choice');
  control.type = 'button';
  control.onclick = callback;
  return control;
}

export function showAuthoredCampaign(onClose) {
  let busy = false, pager;
  const dialog = node('dialog', '', 'pf-vn pf-story authored-scene dialogue-experience');
  dialog.setAttribute('aria-label', 'Kroniki Zapomnianych Dróg');
  dialog.addEventListener('close', () => { pager?.stop(); dialog.remove(); onClose?.(); }, {once: true});
  const header = node('header', '', 'vn-top');
  const exit = button('Wróć do świata', () => { if (!busy) dialog.close(); });
  dialog.addEventListener('cancel',event => { if (busy) event.preventDefault(); });
  header.append(node('span', 'Kroniki Zapomnianych Dróg', 'vn-location'), exit);
  let stage = sceneArtwork('road');
  const panel = node('section', '', 'vn-panel dialogue-progress');
  dialog.append(header, stage, panel);
  document.body.append(dialog);

  function draw() {
    const progress = readAuthoredCampaign();
    const state = campaignMenu(progress);
    if (campaignEnded(state.id) && state.id!=='book-two-end') { dialog.close(); return; }
    const scene = state.scene;
    const line = scene.lines[progress.line];
    dialog.dataset.position = progress.trail.length + ':' + progress.line;
    dialog.dataset.scene = state.id;
    const speaker = line?.speaker === 'NARRATOR' ? 'Narrator' : line?.speaker;
    const portrait = {KAEL:'kael',EDRAN:'edran',ROVAN:'rovan',MORRIGAN:'morrigan',SILAS:'silas',ALDEN:'alden',
      LITA:'lita',TAREK:'tarek',NERI:'neri',TORVEN:'torven',MIRA:'mira'}[line?.speaker];
    const backdrop = narrativeBackdrop(state.id,scene.theme);
    const artwork = backdrop+':'+portrait;
    if (stage.dataset.sceneKey !== artwork) {
      const next = sceneArtwork(backdrop, portrait);
      next.dataset.sceneKey = artwork;
      stage.replaceWith(next);
      stage = next;
    }
    panel.classList.toggle('narrator-panel',!portrait && (speaker==='Narrator'||line?.type==='direction'));
    const title = node('h2', speaker || scene.title, 'vn-speaker');
    title.tabIndex = -1;
    const text = node(line?.type === 'direction' ? 'em' : 'p', line?.text, 'vn-line');
    const actions = node('div', '', 'vn-choices');
    const status = node('p','','muted');
    status.setAttribute('role','status');
    async function next(choice,detail) {
      if (busy) return;
      busy = true;
      const enabled=[...dialog.querySelectorAll('button:enabled:not(.dialogue-pages button)')];
      enabled.forEach(control => control.disabled = true);
      try {
        await advanceAuthoredCampaign({line:progress.line,length:progress.trail.length,...detail},choice);
        draw();
      } catch {
        status.textContent = 'Nie udało się zapisać. Spróbuj ponownie.';
      } finally {
        enabled.forEach(control => control.disabled = false);
        busy = false;
      }
    }
    if (progress.line + 1 < scene.lines.length) {
      actions.append(continueButton(dialog,'Dalej', () => next(null)));
    } else {
      const nameChoice = state.id==='I.02';
      if(nameChoice) {
        const label = node('label','Imię lub przydomek');
        const input = node('input');
        input.maxLength = 40;
        input.autocomplete = 'off';
        label.append(input);
        actions.append(label);
        for (const choice of state.choices) actions.append(choiceButton(dialog,choice.label, () => {
          if (choice.id === 'name' && !input.value.trim()) {
            status.textContent = 'Wpisz imię lub wybierz pozostanie bezimiennym.';
            input.focus();
            return;
          }
          next(choice.id,{name:input.value});
        }));
      } else if(state.id==='II.21.oath.custom'){
        const label=node('label','Własne słowa');
        const input=node('textarea');
        input.maxLength=1200;
        input.rows=4;
        input.value=progress.oathDraft??'';
        label.append(input);
        actions.append(label);
        for(const choice of state.choices)actions.append(choiceButton(dialog,choice.label,()=>{
          if(choice.id==='save'&&!input.value.trim()){input.focus();return;}
          next(choice.id,{oath:input.value});
        }));
      } else {
        const offerState = state.id === 'I.09.status' ? readAuthoredOffer(state.facts.get('firstPlan')) : null;
        const choices = state.choices.filter(choice => !choice.serviceOutcome && (state.id !== 'I.09.status' || choice.id === 'continue' || choice.id === offerState));
        for (const choice of choices) {
          if(state.id==='II.16' && (['fits','hard'].includes(choice.id) ? !hasAuthoredRitual() : choice.id==='none' && hasAuthoredRitual()))continue;
          const label=choice.locked ? choice.label+' · zablokowane (poziom '+choice.level+')' : choice.label;
          const control=choiceButton(dialog,label, () => next(choice.id));
          control.disabled=Boolean(choice.locked);
          actions.append(control);
        }
        const service = scene.service || (offerState === 'pending' ? 'toggleOffers' : null);
        const labels = {toggleOffers:'Otwórz Tablicę Gildii',merchantWorldEntry:'Otwórz sklep',newQuest:'Własne zlecenie',ritualAdd:'Zapisz własny rytuał',privateDiary:'Otwórz prywatny pamiętnik'};
        if(service)actions.prepend(button(labels[service],() => {
          const modal = {toggleOffers:'guildBoard',merchantWorldEntry:'guildMerchant',newQuest:'editor'}[service];
          if(service === 'privateDiary')openRoom();
          else if(service === 'ritualAdd')openAuthoredRitual();
          else document.getElementById(service)?.click();
          const opened = document.getElementById(modal);
          opened?.addEventListener('close',()=>{
            if (progress.graphVersion===2 && state.id==='I.10.shop' && opened.dataset.tradeOutcome)
              next(opened.dataset.tradeOutcome);
            else draw();
          },{once:true});
        }));
      }
    }
    if (actions.children.length>5 && !actions.querySelector('input,textarea')) {
      viewPages(actions,[...actions.children],innerHeight<420?3:5);
    }
    pager?.stop();
    panel.replaceChildren(title,text,actions,status);
    if(dialog.open)playNpcLine(dialog,state.id+':'+dialog.dataset.position,line?.type==='direction'?null:speaker,line?.text);
    pager=mountDialoguePages(text,line?.text??'',{animate:true,locked:()=>busy,onContinue:clickContinuation(actions),final:visible=>{actions.hidden=!visible;}});
    panel.scrollTop = 0;
    title.focus();
  }

  dialog.showModal();
  draw();
}

export async function showLocalConversation(npc,onClose,services=[]) {
  const ambient = npc === 'ambient';
  const chronicler = npc==='edran' && services.find(service=>service.chronicler);
  const formalVisit = chronicler && !canSpeakLocally(npc);
  if (!ambient && !formalVisit && !canSpeakLocally(npc)) return;
  const ambientId = ambient ? readAvailableOverheard() : null;
  if (ambient&&!ambientId) return;
  const profile = ambient ? {name:'Przy kominku',location:'hall'} : formalVisit ? {name:'Edran',location:'archive',greetings:[]} : readConversationOptions(npc);
  const memory = readLocalWorld().npcs[npc];
  const newCandidates = ambient ? [] : profile.greetings.filter(row=>!memory?.recent.includes(row.id));
  const regular = newCandidates.filter(row=>row.id!=='I.R.10');
  const candidates = regular.length ? regular : newCandidates;
  const greeting = ambient || formalVisit ? null : candidates.length ? candidates[Math.floor(Math.random()*candidates.length)] :
    availableConversation(profile.greetings.map(row=>({...row,npc,location:profile.location})),
      {npc,location:profile.location,day:1,facts:new Map(),recent:memory?.recent??[]});
  const dialog = node('dialog','','pf-vn pf-story authored-scene dialogue-experience npc-conversation');
  dialog.setAttribute('aria-label',ambient?'Zasłyszana rozmowa':'Rozmowa · '+profile.name);
  const header = node('header','','vn-top');
  const leave = button('‹',() => {if(!busy){if(dialog.classList.contains('chronicler-active'))dialog.dispatchEvent(new Event('cancel',{cancelable:true}));else dialog.close();}});
  leave.classList.add('round-control');
  leave.setAttribute('aria-label','Wróć do świata');
  header.append(node('span',profile.name,'vn-location'),leave);
  const panel = node('section','','vn-panel dialogue-progress');
  const status = node('p','','muted');
  status.setAttribute('role','status');
  const actions = node('div','','vn-choices');
  const title = node('h2',profile.name,'vn-speaker');
  const line = node('p','','vn-line');
  let busy = false, pager;
  async function save(id,after) {
    if (busy) return;
    busy = true;
    const controls = [...dialog.querySelectorAll('button:enabled:not(.dialogue-pages button)')];
    controls.forEach(control => control.disabled = true);
    try { await recordLocalConversation(npc,id); after(); }
    catch { status.textContent = 'Nie udało się zapisać rozmowy.'; }
    finally { controls.forEach(control => control.disabled = false); busy = false; }
  }
  function text(value,speaker=profile.name) {
    line.style.fontStyle='';title.textContent=speaker;panel.scrollTop=0;
    pager?.stop();
    playNpcLine(dialog,speaker+'|'+value,value==='…'?null:speaker,value);
    pager=mountDialoguePages(line,value,{animate:true,locked:()=>busy,compact:true,onContinue:clickContinuation(actions),final:visible=>{actions.hidden=!visible;}});
  }
  function choices(...controls) {
    if(controls.length>4){
      viewPages(actions,controls,()=>innerWidth>innerHeight?6:4);
      for(const [index,control] of [...actions.querySelectorAll('.view-page-controls button')].entries()){
        control.setAttribute('aria-label',control.textContent);
        control.textContent=index===0?'‹':'›';
        control.classList.add('round-control');
      }
    }else actions.replaceChildren(...controls);
    if(!actions.hidden)actions.querySelector('button')?.focus();
  }
  function forward(callback,label='Dalej'){
    const control=continueButton(dialog,'›',callback);
    control.classList.add('round-control');control.setAttribute('aria-label',label);
    return control;
  }
  function decorateReply(control,icon){
    const mark=node('span',icon,'npc-reply-icon');
    mark.setAttribute('aria-hidden','true');
    control.prepend(mark);
    return control;
  }
  function serviceChoices(){
    const report = () => {
      pager?.stop();
      mountChronicler(dialog,panel,menu);
    };
    const local = chronicler
      ? [decorateReply(button('Opowiedz o swojej drodze',report),'✦'),
         decorateReply(button('Rozlicz swoje dokonania',report),'◈'),
         decorateReply(button('Zajrzyj do Kroniki',()=>{dialog.close();document.querySelector('nav [data-tab=history]').click();}),'▤')]
      : [];
    return [...local,...services.filter(service=>!service.chronicler).map(({label,activate,icon})=>{
      const control=button(label,activate);
      return decorateReply(control,icon);
    })];
  }
  function options(items,after) {
    return items.map((item,index) => {
      const control=choiceButton(dialog,item.label,() => {
      if (item.service) { document.getElementById(item.service)?.click(); return; }
      text(item.reply.startsWith('— ')?item.reply:'— '+item.reply,item.speaker??profile.name);
      const continuation=forward(after);
      if(item.serviceAfter)choices(button('Otwórz sklep',()=>{
        document.getElementById(item.serviceAfter)?.click();
      }),continuation);
      else choices(continuation);
      });
      return decorateReply(control,['◇','✦','◈','◌'][index%4]);
    });
  }
  function finish() {
    const pool=readConversationOptions(npc).farewells;
    const eligible=pool.filter(row=>row.id!==readLocalWorld().npcs[npc]?.farewell);
    if(!eligible.length){dialog.close();return;}
    const farewell=eligible[Math.floor(Math.random()*eligible.length)];
    save(farewell.id,()=>{
      text(farewell.text.startsWith('— ')?farewell.text:'— '+farewell.text);
      choices(button('Wróć do świata',()=>dialog.close()));
    });
  }
  function menu() {
    const legacy = chronicler ? [button('Opcje archiwum',()=>{
      choices(button('Zaimportuj wcześniejszy raport JSON',()=>{
        dialog.close();
        chronicler.activate();
      }),button('Wróć do rozmowy',menu));
    })] : [];
    if(formalVisit){choices(...serviceChoices(),...legacy,button('Zakończ rozmowę',()=>dialog.close()));return;}
    choices(...readConversationOptions(npc).topics.map(topic => choiceButton(dialog,topic.label,() => showLines(topic.lines,() => {
      const end = () => {
        if (readLocalWorld().npcs[npc]?.topics.includes(topic.id)) menu();
        else save(topic.id,menu);
      };
      choices(...options(topic.options,end),button('Wróć do tematów',end));
    }))),...serviceChoices(),...legacy,choiceButton(dialog,'Pożegnaj się',finish));
  }
  function showLines(lines,done,index=0) {
    const row = lines[index];
    text(row.text,!row.speaker?profile.name:row.speaker === 'VEYRA' ? 'Wyrocznia' : row.speaker);
    line.style.fontStyle=row.speaker?'':'italic';
    choices(forward(() => index+1<lines.length ? showLines(lines,done,index+1) : done()));
  }
  panel.append(title,line,actions,status);
  const portrait = npc;
  const theme = conversationBackdrop(({torven:'workshop',mira:'herbalist'}[npc] ?? profile.location));
  const artwork=sceneArtwork(theme,portrait);
  dialog.append(header,artwork,panel);
  dialog.addEventListener('cancel',event => { if (busy) event.preventDefault(); });
  dialog.addEventListener('close',() => {pager?.stop();dialog.remove();onClose?.();},{once:true});
  document.body.append(dialog);
  dialog.showModal();
  if(chronicler&&!formalVisit&&!hasBestiaryHandover()){
    showLines(bestiaryHandover,()=>{
      const receive=forward(async()=>{
        if(busy)return;
        busy=true;
        receive.disabled=true;
        try{
          await recordBestiaryHandover();
          status.textContent='';
          pager?.stop();
          dialog.classList.add('bestiary-handover');
          header.hidden=true;
          const frame=node('img','','bestiary-reward-art');
          frame.src='./bestiary-art/edran_handover.webp';
          frame.alt='Edran podaje Wędrowcowi zamknięty Bestiariusz';
          const shade=node('div','','bestiary-reward-shade');
          shade.setAttribute('aria-hidden','true');
          artwork.replaceWith(frame,shade);
          const reward=node('section','','bestiary-reward');
          const open=button('Otwórz Bestiariusz',()=>{
            dialog.close();
            document.querySelector('#pathfinderHud [data-tab=bestiary]').click();
          });
          reward.append(node('p','Otrzymano przedmiot','bestiary-reward-label'),
            node('h2','Bestiariusz Wędrowca'),node('p','Nie każda droga prowadzi przez te same ciemności.'),
            open);
          panel.replaceWith(reward);
          open.focus({preventScroll:true});
        }catch{
          status.textContent='Nie zapisano wręczenia Bestiariusza. Spróbuj ponownie.';
          receive.disabled=false;
        }finally{busy=false;}
      },'Przyjmij Bestiariusz');
      choices(receive);
      receive.textContent='Przyjmij Bestiariusz';
    });
  } else if (formalVisit) {
    text('— Jeśli chcesz, opowiedz mi o swojej drodze.');
    menu();
  } else if (ambient) {
    showLines(ambientId==='IX.A02'?hallConversation:supplyConversation,() => choices(button('Odejdź od kominka',() => save(ambientId,() => dialog.close()))));
  } else {
    text(greeting.text);
    const start = () => {
      status.textContent='';
      choices(...serviceChoices(),...options(greeting.options,menu),choiceButton(dialog,'Przejdź do rozmowy',menu),choiceButton(dialog,'Pożegnaj się',finish));
    };
    save(greeting.id,start).then(()=>{
      if(!actions.children.length){
        choices(button('Ponów zapis rozmowy',()=>save(greeting.id,start)));
      }
    });
  }
}
