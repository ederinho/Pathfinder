import {worldBookTitle,personalBookTitle} from './book-921.js';
import {playerPageSize,viewPages} from './view-pages-921.js';

const shelves = [
 ['world',worldBookTitle,'Poznana fabuła i wybory','◇'],
 ['personal',personalBookTitle,'Zatwierdzona powieść osobista','✦'],
 ['deeds','Księga Dokonań','Ukończone zadania i osiągnięcia','◈'],
 ['archive','Prywatne Archiwum','Dawne prywatne wpisy','▤'],
];
let selected=null;
let deedsView=0;
const achievementPage={page:0};

export function chronicleLibrary(root,archive,{el,action,achievements=[]}){
 const cover=root.querySelector('.book-cover');
 const [world,personal]=cover.querySelectorAll('.book-volume');
 const overview=[...cover.children].filter(node=>node!==world&&node!==personal);
 const deeds=[...root.children].filter(node=>node!==cover);
 const home=el('div',undefined,'chronicle-shelves');
 const pane=el('section',undefined,'chronicle-shelf-pane');
 const heading=el('h3');
 const contents=el('div',undefined,'chronicle-shelf-content');
 const back=action('‹ Biblioteka',()=>show(null,true));
 back.dataset.chronicleBack='';
 const emptyArchive=el('p','Archiwum jest puste.','muted');
 const bar=el('header');
 bar.append(heading,back);pane.append(bar,contents);
 const buttons=new Map();
 for(const [key,title,description,mark] of shelves){
  const button=action('',()=>show(key,true));
  button.dataset.book=key;
  const sigil=el('span',mark,'chronicle-cover-mark');
  sigil.setAttribute('aria-hidden','true');
  button.append(sigil,el('strong',title),el('span',description));
  buttons.set(key,button);home.append(button);
 }
 const volumes={world,personal,archive};
 const standalone=el('section',undefined,'chronicle-cycle');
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
 function show(key,focus=false){
  const previous=selected;
  selected=key;
  home.hidden=key!==null;
  pane.hidden=key===null;
  if(key!=='archive')storage.append(archive);
  if(!key){if(focus)(buttons.get(previous)??buttons.values().next().value).focus();return;}
  heading.textContent=shelves.find(([id])=>id===key)[1];
  pane.scrollTop=0;
  if(key==='deeds'){
   contents.replaceChildren(deedsMenu,...blocks);
   showDeeds();
   records.open=true;
  }else{
   contents.replaceChildren(volumes[key]);
   volumes[key].open=true;
   if(key==='archive')contents.append(emptyArchive);
  }
  if(focus)back.focus();
 }
 // Keep the archive attached even while another shelf is visible.
 const storage=el('div');storage.hidden=true;
 home.append(storage);storage.append(archive);
 root.replaceChildren(home,pane);
 emptyArchive.className='chronicle-empty-archive muted';
 show(selected);
}
