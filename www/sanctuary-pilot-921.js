import {contextMenu} from './immersion-world-921.js';

const asset='./living-locations-v1/';
const visuals={
  oracle:{file:'characters/oracle.webp',label:'Wyrocznia'},
  books:{file:'ui/hotspot-dot.webp',label:'Kampanie'},
  door:{file:'ui/hotspot-rune.webp',label:'Sala Gildii'},
};

export function sanctuaryPilot({oracle,books,door,atlas}) {
  const scene=document.createElement('section');
  scene.className='sanctuary-pilot';
  scene.setAttribute('aria-labelledby','sanctuary-title');
  const plane=document.createElement('div');
  plane.className='sanctuary-plane';
  for(const [key,actions] of Object.entries({oracle,books,door})){
    const {file,label}=visuals[key];
    const hotspot=document.createElement('button');
    hotspot.type='button';
    hotspot.dataset.hotspot=key;
    hotspot.className='sanctuary-target sanctuary-'+key;
    if(actions.length>1){
      hotspot.setAttribute('aria-haspopup','dialog');
      hotspot.onclick=()=>contextMenu(label,actions,'sanctuary-context');
    }else hotspot.onclick=actions[0]?.activate;
    hotspot.disabled=!actions.length;
    const art=document.createElement('img');
    art.src=asset+file;art.alt='';art.draggable=false;
    const caption=document.createElement('span');
    caption.textContent=label;
    hotspot.append(art,caption);
    plane.append(hotspot);
  }
  const title=document.createElement('h2');
  title.id='sanctuary-title';
  title.textContent='Sanktuarium Wyroczni';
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
  toolbar.append(map,reveal);
  scene.append(plane,title,toolbar);
  return {scene,title};
}
