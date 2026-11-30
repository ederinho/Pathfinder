import {playerPageSize} from './view-pages-921.js';
import {textPages} from './view-pages-921.js';
import {beastIllustration} from './art-921.js';
import {backupLimit} from './crypto-921.js';
export const rarities={common:'Pospolite',rare:'Rzadkie',elite:'Elitarne',legendary:'Legendarne',boss:'Boss kampanii'};
export const statuses={active:'Aktywne',retreat:'W odwrocie',defeated:'Pokonane'};
export const rarityOf=b=>Object.hasOwn(rarities,b.rarity)?b.rarity:'common';
export const validBeastImage=s=>typeof s==='string'&&s.length<=300000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(s);
export function checkBeastExtras(b){if(b.rarity!==undefined&&!Object.hasOwn(rarities,b.rarity))throw Error('Nieprawidłowa rzadkość');if(b.campaignId!==undefined&&b.campaignId!==''&&(typeof b.campaignId!=='string'||!/^[a-z0-9_-]{3,80}$/.test(b.campaignId)))throw Error('Nieprawidłowe powiązanie kampanii');if(b.image!==undefined&&b.image!==''&&!validBeastImage(b.image))throw Error('Nieprawidłowa ilustracja');}
export function changeStatus(b,status,note,time=Date.now()){if(!Object.hasOwn(statuses,status)||b.status===status)return false;b.status=status;(b.history||(b.history=[])).push({time,note:note.trim().slice(0,500)||'Zmieniono status: '+statuses[status],status});return true}
function imageNode(b,el){if(validBeastImage(b.image)){let img=el('img');img.src=b.image;img.alt='Ilustracja stworzenia';img.className='monster-picture';return img}let frame=el('div',undefined,'monster-fallback');frame.append(beastIllustration(b));return frame}
function stars(b){let t=Math.max(1,Math.min(5,Number(b.threat)||1));return '★'.repeat(t)+'☆'.repeat(5-t)}
async function localImage(f){if(!f||!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>12000000)throw Error('Wybierz JPG, PNG lub WebP do 12 MB.');let u=URL.createObjectURL(f);try{let img=new Image();img.src=u;await img.decode();if(!img.width||!img.height||img.width*img.height>40000000)throw Error('Zbyt duży obraz.');let c=document.createElement('canvas'),scale=Math.min(1,720/Math.max(img.width,img.height));c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);for(let q of [.85,.72,.6,.45]){let s=c.toDataURL('image/jpeg',q);if(validBeastImage(s))return s}throw Error('Nie udało się zmniejszyć ilustracji.')}finally{URL.revokeObjectURL(u)}}
export function renderMonsters(root,data,ui,{el,action,day,save,redraw,copy,paginate,worldEntry}){
 root.replaceChildren();let beasts=data.beasts||[],counts=el('div',undefined,'monster-counts');for(let [label,n] of [['Odkryte',beasts.length],['Aktywne',beasts.filter(b=>b.status==='active').length],['W odwrocie',beasts.filter(b=>b.status==='retreat').length],['Pokonane',beasts.filter(b=>b.status==='defeated').length]]){let x=el('div');x.append(el('strong',String(n)),el('small',label));counts.append(x)}root.append(counts);
 const filters=el('div',undefined,'monster-filters');
 for(const [key,label] of [['all','Wszystkie'],...Object.entries(statuses)]){
  const btn=action(label,()=>{ui.filter=key;ui.pages.page=0;ui.detailPage={page:0};ui.reading=false;redraw()},ui.filter===key?'primary':'');
  btn.setAttribute('aria-pressed',String(ui.filter===key));filters.append(btn);
 }
 root.append(filters);
 const list=beasts.filter(b=>ui.filter==='all'||b.status===ui.filter);
 if(worldEntry&&ui.filter==='all')list.push(worldEntry);
 const chosen=list.find(b=>b.id===ui.selected)??list[0];
 const book=el('div',undefined,'monster-book');
 book.classList.toggle('monster-reading',Boolean(ui.reading&&chosen));
 const index=el('section',undefined,'monster-index');
 const body=el('section',undefined,'monster-leaf');
 index.setAttribute('aria-label','Odkryte stworzenia');
 body.setAttribute('aria-label','Szczegóły stworzenia');
 book.append(index,body);root.append(book);
 if(!chosen){
  index.append(el('p',beasts.length?'Brak stworzeń w tej kategorii.':'Bestiariusz czeka na pierwsze odkrycie.','monster-empty'));
  book.classList.add('monster-book-empty');
 }
 const buttons=list.map(b=>{
  const card=action('',()=>{
   if(ui.selected!==b.id)ui.detailPage={page:0};
   ui.selected=b.id;ui.reading=true;redraw();
   const focus=matchMedia('(orientation:portrait), (max-width:599px)').matches
    ?'.monster-return':'[data-beast-selected]';
   root.querySelector(focus)?.focus();
  },'monster-index-entry');
  card.setAttribute('aria-pressed',String(chosen===b));
  if(chosen===b)card.dataset.beastSelected='';
  if(b===worldEntry)card.dataset.knowledge=b.knowledge;
  card.append(el('strong',b.name),el('small',b===worldEntry?b.description:statuses[b.status]||'Nieznane'));
  return card;
 });
 if(buttons.length)compactPages(index,buttons,playerPageSize(55,1,8),ui.pages);
 const note=el('details',undefined,'monster-info');
 note.append(el('summary','O bestiariuszu'),el('p','Osobiste bestie symbolizują życiowe trudności Wędrowca. Kronikarz uzupełnia wpisy według identyfikatorów. Zmiana statusu i ilustracji nie przyznaje EXP. Ilustracje pozostają lokalne.'));
 index.append(note);
 if(chosen)detail(chosen);

 function compactPages(container,entries,size,state){
  paginate(container,entries,size,state);
  for(const [i,button] of [...container.querySelectorAll('.view-page-controls > button')].entries()){
   button.setAttribute('aria-label',button.textContent);
   button.classList.add('round-control');
   button.textContent=i?'›':'‹';
  }
 }
 function detail(b){
 const page=ui.detailPage??={page:0};
 const header=el('header',undefined,'monster-leaf-heading');
 const back=action('‹',()=>{
  ui.reading=false;book.classList.remove('monster-reading');
  index.querySelector('[data-beast-selected]')?.focus();
 },'round-control monster-return');
 back.setAttribute('aria-label','Wróć do listy stworzeń');
 header.append(back,el('h3',b.name));
 body.append(header);
 if(b===worldEntry){
  body.append(el('p',b.description,'monster-lore'));
  return;
 }
 header.append(el('p',statuses[b.status]+' · '+b.threat+'/5','monster-leaf-status'));
 const overview=el('div',undefined,'monster-overview');
 overview.append(imageNode(b,el),el('p',rarities[rarityOf(b)],'monster-rarity rarity-'+rarityOf(b)),el('p',stars(b),'monster-stars'));
 const camp=(data.campaigns||[]).find(c=>c.id===b.campaignId);
 if(camp)overview.append(el('p','Kampania: '+camp.name,'gold'));
 const entries=[overview];
 function addText(title,content){
  for(const part of textPages(content||'Jeszcze nieznane.',200)){
   const panel=el('section');panel.append(el('h3',title),el('p',part,'monster-lore'));entries.push(panel);
  }
 }
 for(const [title,content] of [['Archetyp',b.archetype],['Charakterystyka',b.description],['Zagrożenie',b.danger],['Zdolności',b.abilities],['Odkryte słabości',b.weaknesses]])if(content||!['Archetyp','Zagrożenie'].includes(title))addText(title,content);
 const history=b.history||[];
 if(!history.length)addText('Historia spotkań','Brak zapisanych spotkań.');
 for(const h of [...history].reverse())addText('Historia spotkań · '+day(h.time)+(statuses[h.status]?' · '+statuses[h.status]:''),h.note||'Odnotowano spotkanie.');
 let tools=el('section');tools.append(el('h3','Status'));let label=el('label','Status'),status=el('select');for(let [k,v] of Object.entries(statuses)){let opt=el('option',v);opt.value=k;status.append(opt)}status.value=b.status;label.append(status);let note=el('textarea');note.placeholder='Co się zmieniło? (opcjonalnie)';note.maxLength=500;tools.append(label,note,action('Zapisz status',()=>{if(changeStatus(b,status.value,note.value)){save();redraw()}}));let rlabel=el('label','Rzadkość'),rsel=el('select');for(let [k,v] of Object.entries(rarities)){let opt=el('option',v);opt.value=k;rsel.append(opt)}rsel.value=rarityOf(b);rlabel.append(rsel);rsel.onchange=()=>{b.rarity=rsel.value;save();redraw()};let clabel=el('label','Powiązana kampania'),csel=el('select');for(let c of [{id:'',name:'Brak'},...(data.campaigns||[])]){let o=el('option',c.name);o.value=c.id;csel.append(o)}csel.value=b.campaignId||'';clabel.append(csel);csel.onchange=()=>{b.campaignId=csel.value;save();redraw()};const metadata=el('section');metadata.append(el('h3','Szczegóły wpisu'),rlabel,clabel);const artwork=el('section');artwork.append(el('h3','Ilustracja'));
 let file=el('input');file.type='file';file.accept='image/jpeg,image/png,image/webp';let fLabel=el('label','Wgraj własną ilustrację');fLabel.append(file);file.onchange=async()=>{file.disabled=true;try{let s=await localImage(file.files[0]);if(!body.isConnected||!(data.beasts||[]).includes(b))return;let size=new TextEncoder().encode(JSON.stringify(data)).length-(b.image||'').length+s.length+20;if(size>backupLimit-100000)throw Error('Za mało miejsca w limicie kopii zapasowej. Usuń część ilustracji.');b.image=s;save();redraw()}catch(e){alert(e.message)}finally{file.disabled=false;file.value=''}};artwork.append(fLabel,action('Kopiuj opis ilustracji',()=>copy('Stwórz ilustrację fikcyjnego stworzenia w stylu dark fantasy manga seinen, tusz, sepia, ciemna czerwień, pionowy kadr 3:4, bez napisów i bez podobieństwa do realnych osób. Nazwa: '+b.name+'; charakterystyka: '+b.description+'; zdolności: '+b.abilities+'.')));if(b.image)artwork.append(action('Usuń ilustrację',()=>{delete b.image;save();redraw()}));metadata.append(action('Usuń wpis',()=>{if(confirm('Usunąć stworzenie i historię jego spotkań?')){data.beasts=data.beasts.filter(x=>x!==b);save();ui.detailPage={page:0};redraw()}},'danger'));const panels=el('div');body.append(panels);compactPages(panels,[...entries,tools,metadata,artwork],1,page)}
}
