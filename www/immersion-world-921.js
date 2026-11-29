import {panorama,silhouette} from './immersion-art-921.js';

const layouts = {
  hall:[
    ['kael',60,74,'Kael',60,71],['board',81,47,'Tablica'],
    ['lita',18,76,'Lita',19,72],['silas',77,59,'Silas',77,61],
    ['market',31,42,'Kram'],['archive',65,40,'Archiwum'],
    ['chamber',92,35,'Komnata'],['courtyard',42,49,'Dziedziniec'],
  ],
  market:[['shop',61,66,'Handel',63,63],['hall',47,44,'Gildia']],
  archive:[['edran',47,69,'Edran',44,67],['chronicle',70,65,'Kronika'],['hall',89,37,'Gildia']],
  chamber:[['diary',21,70,'Pamiętnik'],['character',58,58,'Postać'],['hall',88,46,'Gildia']],
  sanctuary:[['oracle',40,66,'Wyrocznia'],['hall',88,42,'Gildia']],
  courtyard:[['tarek',70,60,'Tarek',71,61],['hall',20,45,'Gildia'],['atlas',86,49,'Atlas']],
  road:[['workshop',55,46,'Warsztat'],['herbalist',27,42,'Dom Miry'],['bridge',83,58,'Most'],
    ['mill',67,65,'Młyn'],['stone',16,72,'Kamień'],['neri',46,71,'Neri',45,66]],
  workshop:[['torven',54,64,'Torven',55,62],['road',84,40,'Brzeziny']],
  herbalist:[['mira',38,64,'Mira',36,61],['road',83,37,'Brzeziny']],
  bridge:[['road',18,62,'Brzeziny']],
  mill:[['road',78,66,'Brzeziny']],
  stone:[['road',75,70,'Brzeziny']],
};

const symbols = {kael:'◆',board:'▤',lita:'♨',silas:'◆',shop:'◈',archive:'▤',chamber:'☾',diary:'▤',chronicle:'▤'};

export function contextMenu(title,actions,style){
  const dialog=document.createElement('dialog');
  dialog.className='scene-context';
  if(style)dialog.classList.add(style);
  dialog.setAttribute('aria-label',title);
  const heading=document.createElement('h3');heading.textContent=title;
  dialog.append(heading);
  for(const {label,activate} of actions){
    const item=document.createElement('button');
    item.type='button';item.textContent=label;
    item.onclick=()=>{dialog.close();activate()};
    dialog.append(item);
  }
  const close=document.createElement('button');
  close.type='button';close.textContent='Zamknij';close.onclick=()=>dialog.close();
  dialog.append(close);
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  document.body.append(dialog);
  dialog.showModal();
}

export function immersionRoom(id,actions,hasCharacter){
  const room=document.createElement('div');
  room.className='immersion-room';
  const art=document.createElement('img');
  art.className='immersion-panorama';
  art.src=panorama(id); art.alt=''; art.draggable=false; art.decoding='async';
  room.append(art);
  for(const [key,x,y,label,sx,sy] of layouts[id]??[]){
    const activate=actions[key];
    if(!activate)continue;
    const spriteId=key==='shop'?'rovan':key;
    const source=silhouette(spriteId);
    if(sx&&hasCharacter(spriteId)&&(source||key==='kael')){
      const sprite=document.createElement('img');
      sprite.className='immersion-actor';
      if(!source)sprite.classList.add('immersion-framed');
      sprite.src=source||'./living-art/kael.webp';
      sprite.alt=''; sprite.draggable=false; sprite.decoding='async';
      sprite.style.setProperty('--x',sx+'%');sprite.style.setProperty('--y',sy+'%');
      sprite.addEventListener('error',()=>sprite.remove(),{once:true});
      room.append(sprite);
    }
    const control=document.createElement('button');
    control.type='button';control.className='immersion-hotspot';control.dataset.hotspot=key;
    control.style.setProperty('--x',x+'%');control.style.setProperty('--y',y+'%');
    const marker=document.createElement('span');
    marker.className='immersion-marker';marker.setAttribute('aria-hidden','true');marker.textContent=symbols[key]??'➜';
    const caption=document.createElement('span');
    caption.className='immersion-hotspot-label';caption.textContent=label;
    control.append(marker,caption);
    control.addEventListener('click',activate);
    room.append(control);
  }
  art.addEventListener('error',()=>room.classList.add('immersion-room-fallback'),{once:true});
  return room;
}
