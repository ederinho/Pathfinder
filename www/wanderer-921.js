import {allocation,day,stats} from './core-921.js';
import {shop} from './economy-921.js';
import {personalReport} from './chronicler-save-921.js';
import {viewPages} from './view-pages-921.js';

const meanings = [
 'Ćwiczenia siłowe i aktywności wymagające pracy mięśni.',
 'Wysiłek podtrzymywany w czasie i praca nad kondycją.',
 'Nauka, ćwiczenie umiejętności i porządkowanie wiedzy.',
 'Regularna praktyka i realizacja zaplanowanych działań.',
 'Ruch, trening i aktywności sportowe.',
 'Planowanie, porządkowanie i dbanie o sprawy codzienne.',
 'Działania służące budowaniu i podtrzymywaniu więzi.',
 'Rozmowy, wyrażanie potrzeb i ćwiczenie porozumiewania się.',
 'Symbol dobrowolnych działań wspierających dobrostan. Bez oceny stanu zdrowia.',
 'Przygotowywanie posiłków i zdobywanie doświadczeń kulinarnych.',
 'Dostosowywanie planów i próbowanie innych sposobów działania.',
 'Symbol wybranych okazji i doświadczeń. Bez wpływu na losowy łup.',
];
const ranks = [
 [1,'◆','Nowicjusz','Pierwsze kroki na szlaku Gildii.'],
 [5,'✦','Adept','Wędrowiec z doświadczeniem w pracy na szlaku.'],
 [10,'✧','Weteran','Ranga długoletniej służby Gildii.'],
 [25,'◇','Legenda','Najwyższa ranga na szlaku Gildii.'],
];
export function rankAt(level) {
 return ranks.findLast(([threshold])=>level>=threshold)[2];
}
const levelAt = exp => 1+Math.floor(exp/100);
export function recordAdvance(entry,priorExp) {
 const from=levelAt(priorExp),to=levelAt(priorExp+entry.xp);
 if(to>from)entry.advance={from,to};
}
const byTime = (a,b)=>b.time-a.time;
const value = (progress,text) => {
 progress.setAttribute('aria-label',text);
 return progress;
};
const attributeIndex={page:0}, historyIndex= {page:0}, gearIndex={page:0}, relicIndex={page:0};
let selectedAttribute=null, selectedGear=null, inventoryView='owned';
let historyPage=0;

function pager(root,items,size,state,render) {
 viewPages(root,items,size,state,render);
 for(const [i,button] of [...root.querySelectorAll(':scope > .view-page-controls button')].entries()){
  button.setAttribute('aria-label',button.textContent);
  button.textContent=i?'›':'‹';
 }
}
function pressed(button,selected) {
 button.setAttribute('aria-pressed',String(selected));
 return button;
}
function pane(el,title) {
 const root=el('section',undefined,'wanderer-panel');
 root.append(el('h3',title));
 return root;
}
export function drawAttributeSheet(root,{el,action,glyph,bar,values,log,talents,onSelect}) {
 function draw(focus=false){
  root.replaceChildren();
  if(selectedAttribute===null){
   const cards=stats.map((name,index)=>{
    const button=action('',()=>{selectedAttribute=index;onSelect();draw(true);},'wanderer-attribute');
    button.append(glyph(index),el('span',name),el('strong',String(levelAt(values[index]))));
    button.dataset.attribute=String(index);
    return button;
   });
   const list=el('div',undefined,'wanderer-attributes');
   root.append(list);
   pager(list,cards,()=>innerWidth>innerHeight?12:4,attributeIndex);
   if(focus)list.querySelector('button')?.focus();
   return;
  }
  const index=selectedAttribute,xp=values[index],level=levelAt(xp),name=stats[index];
  const detail=pane(el,name);
  const back=action('‹',()=>{selectedAttribute=null;draw(true);},'round-control');
  back.dataset.wandererBack='';
  back.setAttribute('aria-label','Wróć do atrybutów');
  const title=detail.querySelector('h3');
  title.prepend(glyph(index));
  title.append(back);
  const last=log.filter(row=>allocation(row,index)>0).sort(byTime)[0];
  const trait=level>=10?talents[index][2]:level>=5?talents[index][1]:level>=2?talents[index][0]:'';
  detail.append(el('p','Poziom '+level+' · '+xp+' EXP'+(trait?' · '+trait:''),'gold'),
   value(bar(xp),'Postęp atrybutu '+name),el('p',meanings[index]),
   el('p','Rozwój przez rozliczone aktywności i rytuały przypisane do tego atrybutu.'),
   el('p',last?'Ostatni zapis: +'+allocation(last,index)+' EXP · '+day(last.time):'Brak zapisanego przyrostu.','muted'));
  root.append(detail);
  if(focus)back.focus();
 }
 draw();
 return ()=>{
  if(selectedAttribute===null)return;
  selectedAttribute=null;
  draw();
 };
}

export function drawProgress(root,{el,action,exp,bar,log,campaigns,awards,reports,links}){
 const level=levelAt(exp),rank=ranks.findLast(([threshold])=>level>=threshold);
 const next=ranks.find(row=>row[0]>level);
 const overview=pane(el,rank[1]+' '+rank[2]);
 const last=[...log].sort(byTime).find(entry=>entry.xp>0);
 overview.append(el('p',rank[3]),
   el('p','Poziom '+level+' · '+exp+' / '+(level*100)+' EXP do progu','gold'),
   value(bar(exp),'Postęp do następnego poziomu'),
   el('p',next?'Kolejna ranga: '+next[2]+' · '+((next[0]-1)*100)+' EXP':'Osiągnięto najwyższą rangę.'),
   el('p',last?'Ostatnia nagroda: +'+last.xp+' EXP · '+day(last.time):'Brak zapisanych nagród.','muted'));
 const history=el('div',undefined,'wanderer-history');
 const campaignIds=new Set(awards.map(row=>row.id));
 const events=[
  ...log.map(row=>({time:row.time,title:row.questTitle||row.name,
   label:(row.id.startsWith('ritual:')?'Rytuał':row.guildGold!==undefined?'Kontrakt':'Dokonanie')+' · +'+row.xp+' EXP',
   advance:row.advance})),
  ...awards.map(row=>({time:row.time,title:row.name,label:'Ukończona kampania'})),
  ...reports.filter(personalReport).flatMap(row=>row.notes.map(title=>({time:row.time,title,label:'Zatwierdzone dokonanie · bez dodatkowego EXP'}))),
 ].sort(byTime);
 const drawEvent=row=>{
  const card=el('article',undefined,'wanderer-history-record');
  const clipped=Array.from(row.title);
  card.append(el('strong',clipped.slice(0,93).join('')+(clipped.length>93?'…':'')),
   el('small',(row.time===null?'Data nieznana':day(row.time))+' · '+row.label));
  if(row.advance)card.append(el('small','Awans na poziom '+row.advance.to+
   (rankAt(row.advance.to)===rankAt(row.advance.from)?'':' · '+rankAt(row.advance.to)),'gold'));
  return card;
 };
 for(const campaign of campaigns)if(campaign.status==='completed'&&!campaignIds.has(campaign.id)){
  events.push({time:null,title:campaign.name,label:'Ukończona kampania'});
 }
 if(events.length)pager(history,events,()=>innerWidth>innerHeight?2:3,historyIndex,drawEvent);
 else history.append(el('p','Dziennik rozwoju nie ma jeszcze rozliczonych aktywności.','muted'));
 const tabs=el('div',undefined,'wanderer-tools');
 function select(page){
  historyPage=page;
  overview.hidden=page!==0;
  history.hidden=page!==1;
  [...tabs.children].slice(0,2).forEach((button,i)=>pressed(button,page===i));
 }
 tabs.append(action('Ranga i EXP',()=>select(0)),action('Historia rozwoju',()=>select(1)),...links);
 root.replaceChildren(tabs,overview,history);
 select(historyPage);
}

export function drawInventory(root,{el,action,portrait,cloakImage,gearArt,wallet,economy,gear,changeGear,balances}){
 let error='';
 function draw(focus=false){
  root.replaceChildren();
  const tools=el('div',undefined,'wanderer-tools');
  const choices=[['owned','Wyposażenie kupieckie'],['relics','Relikty atrybutów'],['wallet','Zasoby']];
  for(const [key,title] of choices)tools.append(pressed(action(title,()=>{
   inventoryView=key;selectedGear=null;error='';draw(true);
  }),inventoryView===key));
  root.append(tools);
  if(inventoryView==='wallet'){
   const panel=pane(el,'Zasoby Wędrowca'),tiles=el('div',undefined,'wanderer-balances');
   balances(tiles,wallet);panel.append(tiles);root.append(panel);
  }else if(inventoryView==='relics'){
   const id=selectedGear?.relic;
   if(id!==undefined){
    const g=gear[id],panel=pane(el,g.name);
    appendBack(panel);
    panel.append(gearArt(id,g.tier),el('p',g.stat+' · '+g.xp+' EXP atrybutu'),
     el('p',g.tier===3?'Ranga III · maksymalna':'Kolejny próg: '+[100,500,1000][g.tier]+' EXP'),
     el('p','Relikt odzwierciedla rozwój atrybutu. Nie jest częścią slotu płaszcza.','muted'));
    root.append(panel);
   }else{
    const list=el('div',undefined,'wanderer-relics');
    root.append(list);
    pager(list,gear.map((g,i)=>{
     const button=action('',()=>{selectedGear={relic:i};draw(true);},'wanderer-attribute');
     button.append(gearArt(i,g.tier),el('span',g.name),el('small',g.tier?'I'.repeat(g.tier):'—'));
     return button;
    }),()=>innerWidth>innerHeight?6:4,relicIndex);
   }
  }else drawOwned();
  if(focus)(root.querySelector('[data-wanderer-back]')??tools.querySelector('[aria-pressed=true]'))?.focus();
 }
 function appendBack(panel){
  const back=action('‹',()=>{selectedGear=null;error='';draw(true);},'round-control');
  back.setAttribute('aria-label','Wróć do wyposażenia');
  back.dataset.wandererBack='';
  panel.querySelector('h3').append(back);
 }
 function drawOwned(){
  const owned=shop.filter(item=>economy.purchases.some(row=>row.id===item.id));
  const selected=owned.find(item=>item.id===selectedGear?.id);
  const panel=el('div',undefined,'wanderer-gear-layout');
  const model=el('aside',undefined,'wanderer-gear-model');
  const equipped=owned.find(item=>item.id===economy.equipped);
  model.append(portrait(),el('small','Slot płaszcza'),el('strong',equipped?.name??'Pusty'));
  const detail=pane(el,selected?selected.name:'Posiadane przedmioty');
  if(selected){
   appendBack(detail);
   const active=economy.equipped===selected.id;
   const icon=selected.category==='room'?el('span',selected.symbol):cloakImage(selected);
   detail.append(icon,el('p',selected.description),
    el('p',selected.category==='room'?'Dekoracja kwatery':active?'Założony · kosmetyka':'W ekwipunku · kosmetyka','muted'));
   if(selected.category!=='room'){
    const control=action(active?'Zdejmij':'Załóż',async()=>{
     if(control.disabled)return;
     control.disabled=true;
     error='';
     try{await changeGear(active?null:selected.id);}
     catch{error='Nie zapisano wyposażenia. Możesz spróbować ponownie.';draw(true);}
    });
    detail.append(control);
   }
   if(error){const status=el('p',error);status.setAttribute('role','status');detail.append(status);}
  }else if(owned.length){
   const list=el('div',undefined,'wanderer-owned');
   detail.append(list);
   pager(list,owned.map(item=>action(item.name+(item.id===economy.equipped?' · założony':''),
    ()=>{selectedGear={id:item.id};draw(true);})),()=>innerWidth>innerHeight?3:4,gearIndex);
  }else detail.append(el('p','Nie posiadasz jeszcze kupieckich przedmiotów.','muted'));
  panel.append(model,detail);root.append(panel);
 }
 draw();
}
