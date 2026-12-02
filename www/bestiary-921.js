import {playerPageSize} from './view-pages-921.js';
import {textPages} from './view-pages-921.js';
import {backupLimit} from './crypto-921.js';
export const rarities={common:'Pospolite',rare:'Rzadkie',elite:'Elitarne',legendary:'Legendarne',boss:'Boss kampanii'};
export const rarityOf=b=>Object.hasOwn(rarities,b.rarity)?b.rarity:'common';
export const validBeastImage=s=>typeof s==='string'&&s.length<=300000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(s);
export function checkBeastExtras(b){if(b.rarity!==undefined&&!Object.hasOwn(rarities,b.rarity))throw Error('Nieprawidłowa rzadkość');if(b.campaignId!==undefined&&b.campaignId!==''&&(typeof b.campaignId!=='string'||!/^[a-z0-9_-]{3,80}$/.test(b.campaignId)))throw Error('Nieprawidłowe powiązanie kampanii');if(b.image!==undefined&&b.image!==''&&!validBeastImage(b.image))throw Error('Nieprawidłowa ilustracja');}
const worldPlates={
 'world:zlotnica':'zlotnica','world:korzeniowiec':'korzeniowiec',
 'world:bezdrozny':'bezdrozny','world:dwucien':'dwucien',
};
function imageNode(b,el){
 const plate=['observed','documented'].includes(b.knowledge)?worldPlates[b.id]:null;
 if(plate||validBeastImage(b.image)){
  const img=el('img');
  img.src=plate?'./bestiary-art/'+plate+'.webp':b.image;
  img.alt='Rycina: '+b.name;
  img.className='monster-picture';
  return img;
 }
 return el('p','Nie znam jeszcze prawdziwego oblicza tej istoty. Być może kolejne spotkania pozwolą mi je nakreślić.','monster-ink-note');
}
async function localImage(f){if(!f||!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>12000000)throw Error('Wybierz JPG, PNG lub WebP do 12 MB.');let u=URL.createObjectURL(f);try{let img=new Image();img.src=u;await img.decode();if(!img.width||!img.height||img.width*img.height>40000000)throw Error('Zbyt duży obraz.');let c=document.createElement('canvas'),scale=Math.min(1,720/Math.max(img.width,img.height));c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);for(let q of [.85,.72,.6,.45]){let s=c.toDataURL('image/jpeg',q);if(validBeastImage(s))return s}throw Error('Nie udało się zmniejszyć ilustracji.')}finally{URL.revokeObjectURL(u)}}
// Existing identifiers are the only source of provenance. Legacy ids may be arbitrary.
function beastGroup(beast) {
 if(beast.id.startsWith('world:'))return 'world';
 if(/^ai-[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}-[0-2]$/i.test(beast.id))return 'personal';
 return null;
}
export function renderMonsters(root,data,ui,{el,action,day,save,redraw,copy,paginate,worldEntry}){
 root.replaceChildren();
 const beasts=(data.beasts||[]).filter(beast=>beast.id!=='world:zlotnica'&&beast.knowledge!=='none');
 const filters=el('div',undefined,'monster-filters');
 for(const [key,label] of [['all','Wszystkie'],['world','Stworzenia świata'],['personal','Osobiste stworzenia']]){
  const btn=action(label,()=>{ui.filter=key;ui.pages.page=0;ui.detailPage={page:0};ui.reading=false;redraw();root.querySelector('[data-beast-group='+key+']')?.focus()},ui.filter===key?'primary':'');
  btn.dataset.beastGroup=key;
  btn.setAttribute('aria-pressed',String(ui.filter===key));filters.append(btn);
 }
 const entries=worldEntry?[...beasts,worldEntry]:beasts;
 const list=entries.filter(b=>ui.filter==='all'||beastGroup(b)===ui.filter);
 const chosen=list.find(b=>b.id===ui.selected)??list[0];
 const book=el('div',undefined,'monster-book');
 const index=el('section',undefined,'monster-index');
 const body=el('section',undefined,'monster-leaf');
 index.setAttribute('aria-label','Spis stworzeń');
 body.setAttribute('aria-label','Szczegóły stworzenia');
 book.append(index,body);root.append(book);
 index.append(el('h3','Spis stworzeń'),filters);
 if(!chosen){
  index.append(el('p',entries.length?'Brak stworzeń w tej kategorii.':'Bestiariusz czeka na pierwsze odkrycie.','monster-empty'));
  book.classList.add('monster-book-empty');
 }
 const buttons=list.map(b=>{
  const card=action('',()=>{
   if(ui.selected!==b.id)ui.detailPage={page:0};
   ui.selected=b.id;ui.reading=true;redraw();
   root.querySelector('[data-beast-selected]')?.focus();
  },'monster-index-entry');
  card.setAttribute('aria-pressed',String(chosen===b));
  if(chosen===b)card.dataset.beastSelected='';
  if(b===worldEntry)card.dataset.knowledge=b.knowledge;
  card.title=b.name;
  card.append(el('strong',b.name));
  return card;
 });
 if(buttons.length){
  const listPage=el('div',undefined,'monster-list-page');
  index.append(listPage);
  compactPages(listPage,buttons,playerPageSize(44,1,7),ui.pages);
 }
 if(chosen)detail(chosen);

 function compactPages(container,entries,size,state){
  paginate(container,entries,size,state);
  for(const [i,button] of [...container.querySelectorAll('.view-page-controls > button')].entries()){
   button.setAttribute('aria-label',button.textContent);
   button.classList.add('round-control');
   button.textContent=i?'❯':'❮';
  }
 }
 function detail(b){
 const page=ui.detailPage??={page:0};
 const header=el('div',undefined,'monster-leaf-heading');
 header.append(el('h3',b.name,b.name.length>42?'monster-long-name':undefined));
 body.append(header);
 if(beastGroup(b)==='world'&&b.knowledge==='hearsay'){
  body.append(el('p','Zasłyszana relacja','monster-lore'));
  return;
 }
 const overview=el('div',undefined,'monster-overview');
 const illustration=imageNode(b,el);
 overview.append(illustration);
 const caption=b.description?.trim().match(/^[^.!?]+[.!?]?/u)?.[0];
 if(illustration.tagName==='IMG'&&caption&&caption.length<=88){
  overview.append(el('p',caption,'monster-plate-caption'));
 }
 const camp=(data.campaigns||[]).find(c=>c.id===b.campaignId);
 if(camp)overview.append(el('p','Kampania: '+camp.name,'gold'));
 const entries=[overview];
 function addText(title,content){
  for(const part of textPages(content||'Jeszcze nieznane.',145)){
   const panel=el('section');panel.append(el('h3',title),el('p',part,'monster-lore'));entries.push(panel);
  }
 }
 if(b===worldEntry){
  addText('Wiedza o stworzeniu',b.description);
  const panels=el('div',undefined,'monster-detail-pages');
  body.append(panels);
  compactPages(panels,entries,1,page);
  return;
 }
 for(const [title,content] of [['Archetyp',b.archetype],['Charakterystyka',b.description],['Zachowanie',b.danger],['Zdolności',b.abilities],['Odkryte słabości',b.weaknesses]])if(content||!['Archetyp','Zachowanie'].includes(title))addText(title,content);
 const history=b.history||[];
 if(!history.length)addText('Historia spotkań','Brak zapisanych spotkań.');
 for(const h of [...history].reverse()){
  if(!h.note||/^Zmieniono status: /u.test(h.note))continue;
  addText('Historia spotkań · '+day(h.time),h.note);
 }
 let rlabel=el('label','Rzadkość'),rsel=el('select');for(let [k,v] of Object.entries(rarities)){let opt=el('option',v);opt.value=k;rsel.append(opt)}rsel.value=rarityOf(b);rlabel.append(rsel);rsel.onchange=()=>{b.rarity=rsel.value;save();redraw()};let clabel=el('label','Powiązana kampania'),csel=el('select');for(let c of [{id:'',name:'Brak'},...(data.campaigns||[])]){let o=el('option',c.name);o.value=c.id;csel.append(o)}csel.value=b.campaignId||'';clabel.append(csel);csel.onchange=()=>{b.campaignId=csel.value;save();redraw()};const metadata=el('section');metadata.append(el('h3','Szczegóły wpisu'),rlabel,clabel);const artwork=el('section');artwork.append(el('h3','Ilustracja'));
 let file=el('input');file.type='file';file.accept='image/jpeg,image/png,image/webp';let fLabel=el('label','Wgraj własną ilustrację');fLabel.append(file);file.onchange=async()=>{file.disabled=true;try{let s=await localImage(file.files[0]);if(!body.isConnected||!(data.beasts||[]).includes(b))return;let size=new TextEncoder().encode(JSON.stringify(data)).length-(b.image||'').length+s.length+20;if(size>backupLimit-100000)throw Error('Za mało miejsca w limicie kopii zapasowej. Usuń część ilustracji.');b.image=s;save();redraw()}catch(e){alert(e.message)}finally{file.disabled=false;file.value=''}};artwork.append(fLabel,action('Kopiuj opis ilustracji',()=>copy('Stwórz ilustrację fikcyjnego stworzenia w stylu dark fantasy manga seinen, tusz, sepia, ciemna czerwień, pionowy kadr 3:4, bez napisów i bez podobieństwa do realnych osób. Nazwa: '+b.name+'; charakterystyka: '+b.description+'; zdolności: '+b.abilities+'.')));if(b.image)artwork.append(action('Usuń ilustrację',()=>{delete b.image;save();redraw()}));metadata.append(action('Usuń wpis',()=>{if(confirm('Usunąć stworzenie i historię jego spotkań?')){data.beasts=data.beasts.filter(x=>x!==b);save();ui.detailPage={page:0};redraw()}},'danger'));const panels=el('div',undefined,'monster-detail-pages');body.append(panels);compactPages(panels,[...entries,metadata,artwork],1,page)}
}
