import {panorama,silhouette} from './immersion-art-921.js';

const painted = new Set(['kael','rovan','oracle','edran']);
const portraits = new Set(['kael','rovan','oracle','edran','silas','morrigan','alden']);

export function conversationBackdrop(fallback){
  const room=document.getElementById('world')?.dataset.location;
  return panorama(room)?room:fallback;
}

function backdropFor(theme){
  const room=theme==='village'?'road':theme==='guild'?'hall':theme;
  if(room==='hall')return './living-locations-v1/scenes/guild-hall.webp';
  if(room==='sanctuary')return './living-locations-v1/scenes/oracle-sanctuary.webp';
  return panorama(room);
}

export function refreshConversationBackdrop(stage,fallback){
  const theme=conversationBackdrop(fallback);
  const art=stage.querySelector('.immersion-vn-background');
  const source=backdropFor(theme);
  if(art&&source&&art.getAttribute('src')!==source)art.src=source;
  stage.dataset.art=theme;
}

export function sceneArtwork(theme,portrait){
  const stage=document.createElement('div');
  stage.className='vn-stage awakening-stage';
  stage.dataset.art=theme;
  stage.setAttribute('aria-hidden','true');
  const backdrop=backdropFor(theme);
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
