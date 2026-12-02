import {worldBookTitle,personalBookTitle} from './book-921.js';
import {playerPageSize,viewPages} from './view-pages-921.js';

const shelves = [
 ['personal',personalBookTitle],
 ['world',worldBookTitle],
 ['deeds','Księga Dokonań'],
 ['archive','Prywatne Archiwum'],
];
let selected='personal';
let deedsView=0;
const achievementPage={page:0};
let entryEvents;

export function chronicleLibrary(root,archive,{el,action,achievements=[]}){
 const cover=root.querySelector('.book-cover');
 const [world,personal]=cover.querySelectorAll('.book-volume');
 const overview=[...cover.children].filter(node=>node!==world&&node!==personal);
 const deeds=[...root.children].filter(node=>node!==cover);
 const entry=el('div',undefined,'chronicle-entry');
 const home=el('div',undefined,'chronicle-shelves');
 home.setAttribute('role','navigation');
 home.setAttribute('aria-label','Księgi Kroniki');
 const pane=el('div',undefined,'chronicle-shelf-pane');
 const heading=el('h3');
 const contents=el('div',undefined,'chronicle-shelf-content');
 const emptyArchive=el('p','Archiwum jest puste.','muted');
 pane.append(el('small','Wybrany tom'),heading,contents);
 home.append(el('small','Kronika'),el('h3','Spis tomów'));
 const buttons=new Map();
 for(const [key,title] of shelves){
  const button=action(title,()=>show(key));
  button.dataset.book=key;
  buttons.set(key,button);home.append(button);
 }
 const volumes={world,personal,archive};
 const standalone=el('details',undefined,'chronicle-cycle');
 standalone.append(el('summary','Cykl osobisty'));
 const storyTime=overview.at(-1);
 world.prepend(storyTime);
 world.prepend(world.querySelector('summary'));
 standalone.append(...overview.slice(3,-1));
 personal.append(standalone);
 const deedsMenu=el('div',undefined,'chronicle-deeds-menu');
 const [streak,growth,calendar,filter,reports,records,note]=deeds;
 const awards=el('section');
 awards.append(el('h4','Osiągnięcia'));
 const list=el('div');awards.append(list);
 if(achievements.length){
  viewPages(list,achievements.map(([title,description])=>{
   const row=el('article');row.append(el('strong',title),el('p',description,'muted'));return row;
  }),playerPageSize(72,1,6),achievementPage);
 }else list.append(el('p','Brak zapisanych osiągnięć.','muted'));
 const views=[[records,note],[awards],[streak],[growth],[calendar,filter],[reports]];
 const blocks=views.map((nodes,index)=>{
  const section=el('section');
  section.append(...nodes);
  const button=action(['Rozliczenia','Osiągnięcia','Seria','Rozwój','Kalendarz','Raporty'][index],()=>{
   deedsView=index;
   showDeeds();
  });
  deedsMenu.append(button);
  return section;
 });
 function showDeeds(){
  blocks.forEach((block,i)=>{
   block.hidden=i!==deedsView;
   deedsMenu.children[i].setAttribute('aria-pressed',String(i===deedsView));
  });
 }
 function show(key){
  entry.querySelector('.chronicle-reader [data-chronicle-back]')?.click();
  selected=key;
  entry.dataset.chronicleVolume=key;
  for(const [id,button] of buttons){
   if(id===key)button.setAttribute('aria-current','true');
   else button.removeAttribute('aria-current');
  }
  if(key!=='archive')storage.append(archive);
  heading.textContent=key==='personal'?personalBookTitle:shelves.find(([id])=>id===key)[1];
  if(key==='deeds'){
   contents.replaceChildren(deedsMenu,...blocks);
   showDeeds();
   records.open=true;
  }else{
   contents.replaceChildren(volumes[key]);
   volumes[key].open=true;
   if(key==='archive')contents.append(emptyArchive);
  }
  contents.scrollTop=0;
 }
 // Keep the archive attached even while another shelf is visible.
 const storage=el('div');storage.hidden=true;
 home.append(storage);storage.append(archive);
 entry.append(home,pane);
 root.replaceChildren(entry);
 entryEvents?.abort();
 entryEvents=new AbortController();
 root.addEventListener('chronicleentry',()=>show('personal'),{signal:entryEvents.signal});
 emptyArchive.className='chronicle-empty-archive muted';
 show(selected);
}
