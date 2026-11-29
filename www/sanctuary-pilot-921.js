import {contextMenu} from './immersion-world-921.js';

const asset='./living-locations-v1/';
const visuals={
  oracle:{file:'characters/oracle.webp',label:'Wyrocznia'},
  books:{file:'ui/hotspot-dot.webp',label:'Kampanie'},
  door:{file:'ui/hotspot-rune.webp',label:'Sala Gildii'},
};

export function sanctuaryPilot({oracle,books,door,atlas}) {
  return locationScene({name:'Sanktuarium Wyroczni',key:'sanctuary',
    spots:Object.entries({oracle,books,door}).map(([id,actions])=>({id,actions,...visuals[id],file:asset+visuals[id].file})),atlas});
}

export function locationScene({name,key,art,spots,atlas,back,balances}) {
  const scene=document.createElement('section');
  scene.className='sanctuary-pilot'+(key==='hall'?' guild-hall-scene':'');
  if(art)scene.style.setProperty('--art','url('+art+')');
  scene.setAttribute('aria-labelledby','sanctuary-title');
  const plane=document.createElement('div');
  plane.className='sanctuary-plane';
  for(const {id,actions,file,label,x,y,actor} of spots){
    if(!actions.length)continue;
    const hotspot=document.createElement('button');
    hotspot.type='button';
    hotspot.dataset.hotspot=id;
    hotspot.className='sanctuary-target '+(key!=='sanctuary'?'hall-target':'sanctuary-'+id);
    if(x!==undefined){hotspot.style.left=x+'%';hotspot.style.top=y+'%';}
    if(actor)hotspot.classList.add('hall-actor');
    hotspot.setAttribute('aria-label',label);
    if(actions.length>1){
      hotspot.setAttribute('aria-haspopup','dialog');
      hotspot.onclick=()=>contextMenu(label,actions,'sanctuary-context');
    }else hotspot.onclick=actions[0]?.activate;
    const art=document.createElement('img');
    art.src=file;art.alt='';art.draggable=false;
    art.addEventListener('error',()=>{art.remove();hotspot.classList.remove('hall-actor');},{once:true});
    const caption=document.createElement('span');
    caption.textContent=label;
    hotspot.append(art,caption);
    plane.append(hotspot);
  }
  const title=document.createElement('h2');
  title.id='sanctuary-title';
  title.textContent=name;
  const toolbar=document.createElement('div');
  toolbar.className='sanctuary-controls';
  const map=document.createElement('button');
  map.type='button';map.textContent='Atlas';map.onclick=atlas;
  const reveal=document.createElement('button');
  reveal.type='button';reveal.textContent='✧';reveal.setAttribute('aria-label','Podświetl interakcje');
  let timeout;
  reveal.onclick=()=>{
    clearTimeout(timeout);
    scene.classList.add('sanctuary-revealed');
    timeout=setTimeout(()=>scene.classList.remove('sanctuary-revealed'),2200);
  };
  if(back){
    const previous=document.createElement('button');
    previous.type='button';previous.textContent='‹ Wróć';previous.onclick=back;
    toolbar.append(previous);
  }
  toolbar.append(map,reveal);
  if(balances)scene.append(balances);
  const atmosphere=document.createElement('div');
  atmosphere.className='location-atmosphere';
  atmosphere.dataset.location=key;
  atmosphere.setAttribute('aria-hidden','true');
  for(let i=0;i<12;i++){
    const mote=document.createElement('i');
    mote.style.setProperty('--x',(i*37%94+3)+'%');
    mote.style.setProperty('--y',(i*19%80+8)+'%');
    mote.style.setProperty('--delay',(-i*.83)+'s');
    atmosphere.append(mote);
  }
  plane.prepend(atmosphere);
  scene.append(plane,title,toolbar);
  return {scene,title};
}
