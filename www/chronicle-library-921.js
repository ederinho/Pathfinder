const shelves = [
 ['world','Kronika świata','Poznana fabuła i wybory'],
 ['personal','Księga własnej drogi','Zatwierdzona powieść osobista'],
 ['deeds','Dokonania','Rozwój, kalendarz, raporty i rozliczenia'],
 ['archive','Archiwum','Dawne prywatne wpisy'],
];
let selected=null;
let deedsView=0;

export function chronicleLibrary(root,archive,{el,action}){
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
 for(const [key,title,description] of shelves){
  const button=action('',()=>show(key,true));
  button.append(el('strong',title),el('span',description));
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
 const views=[[streak],[growth],[calendar,filter],[reports],[records,note]];
 const blocks=views.map((nodes,index)=>{
  const section=el('section');
  section.append(...nodes);
  const button=action(['Seria','Rozwój','Kalendarz','Raporty','Rozliczenia'][index],()=>{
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
