import {panorama,silhouette} from './immersion-art-921.js';

const themes = new Set(['hall','market','sanctuary','archive','road','chamber','guild','village']);
const painted = new Set(['kael','rovan','oracle','edran']);
const portraits = new Set(['kael','rovan','oracle','edran','silas','morrigan','alden']);

export function sceneArtwork(theme,portrait){
  const stage=document.createElement('div');
  stage.className='vn-stage awakening-stage';
  stage.dataset.art=themes.has(theme)?theme:'hall';
  stage.setAttribute('aria-hidden','true');
  const room=theme==='village'?'road':theme==='guild'?'hall':theme;
  const backdrop={hall:'./living-locations-v1/scenes/guild-hall.webp',
    sanctuary:'./living-locations-v1/scenes/oracle-sanctuary.webp'}[room]??panorama(room);
  if(backdrop){
    const art=document.createElement('img');
    art.src=backdrop;
    art.alt='';
    art.className='immersion-vn-background';
    art.decoding='async';
    art.addEventListener('error',()=>art.remove(),{once:true});
    stage.append(art);
  }
  const sprite=portrait==='oracle'?'./living-locations-v1/characters/oracle.webp':silhouette(portrait);
  if(sprite||portraits.has(portrait)){
    const img=document.createElement('img');
    img.className='awakening-portrait';
    const fallback=painted.has(portrait)?'./living-art/'+portrait+'.webp':
      portraits.has(portrait)?'./awakening-art/'+portrait+'.svg':null;
    img.src=sprite||fallback;
    img.classList.add(sprite?'immersion-silhouette':painted.has(portrait)?'living-portrait':'immersion-line-art');
    if(sprite)img.addEventListener('error',()=>{
      if(!fallback){img.remove();return;}
      img.classList.remove('immersion-silhouette');
      img.classList.toggle('living-portrait',painted.has(portrait));
      img.src=fallback;
    },{once:true});
    img.alt='';
    img.decoding='async';
    stage.append(img);
  }
  stage.append(Object.assign(document.createElement('div'),{className:'living-weather'}));
  return stage;
}
export function decorateService(dialog,theme,portrait){
  dialog.classList.add('awakening-service','living-service');
  dialog.dataset.theme=theme;
  return sceneArtwork(theme,portrait);
}
