import {hybridBodies} from './hybrid-catalog-921.js';

const identitySlots = ['face','hair','beard'];
const drawOrder = ['cloakBack','base','face','shirt','trousers','vest','armor','boots',
 'belt','pouch','cloakFront','gloves','accessory','compass','amulet','beard','hair'];
const images = new Map();

export function cleanHybrid(value) {
 const body = value && Object.hasOwn(hybridBodies,value.body) ? hybridBodies[value.body] : null;
 if(!body) return undefined;
 const clean = {body:value.body};
 for(const slot of identitySlots) {
  const id = value[slot];
  const options = body.slots[slot] ?? {};
  clean[slot] = id === null || Object.hasOwn(options,id) ? id : body.defaults[slot] ?? null;
 }
 return clean;
}

export function hybridIdentityOptions(look,slot) {
 return Object.keys(hybridBodies[look.body].slots[slot] ?? {});
}

export function hybridLayers(look, gear={}) {
 const body = hybridBodies[look.body];
 return drawOrder.flatMap(role => {
  if(role==='base') return [[role, body.base]];
  if(body.cloaks && (role==='cloakBack'||role==='cloakFront')){
   const cloak = Object.hasOwn(body.cloaks,gear.cloak) ? body.cloaks[gear.cloak] : null;
   return cloak ? [[role,cloak[role]]] : [];
  }
  // A full outer garment replaces the shirt and vest.
  if((role==='shirt'||role==='vest') && Object.hasOwn(body.slots.armor ?? {},gear.armor)) return [];
  const id = identitySlots.includes(role) ? look[role] : gear[role];
  const options = body.slots[role] ?? {};
  if(!id || !Object.hasOwn(options,id)) return [];
  return [options[id]].flat().map(path => [role,path]);
 });
}

function artwork(path) {
 if(!images.has(path)){
  const image = new Image();
  image.src = path;
  images.set(path,image.decode().then(()=>image).catch(error=>{images.delete(path);throw error;}));
 }
 return images.get(path);
}

export function hybridPortrait(look,equipped,className='character-portrait') {
 const body = hybridBodies[look.body];
 const gear = Object.hasOwn(body.ownedEquipment,equipped) ? body.ownedEquipment[equipped] : {};
 return hybridFigure(look,gear,className);
}

export function hybridFigure(look,gear,className='character-portrait') {
 const body = hybridBodies[look.body];
 const layers = hybridLayers(look,gear);
 const canvas = document.createElement('canvas');
 [canvas.width,canvas.height] = body.canvas;
 canvas.className = className+' hybrid-figure';
 canvas.setAttribute('role','img');
 canvas.setAttribute('aria-label','Sylwetka Wędrowca');
 canvas.setAttribute('aria-busy','true');
 canvas.dataset.hybridBody = look.body;
 Promise.all(layers.map(([,path])=>artwork(path))).then(bitmaps=>{
  const ctx=canvas.getContext('2d');
  for(const image of bitmaps)ctx.drawImage(image,0,0);
  canvas.dataset.layers=layers.map(([role])=>role).join(' ');
 }).catch(()=>{
  canvas.setAttribute('aria-label','Sylwetka Wędrowca niedostępna');
 }).finally(()=>canvas.removeAttribute('aria-busy'));
 return canvas;
}

export function hybridDefault(body) {
 return {body,...hybridBodies[body].defaults};
}

export function hybridBodyOptions() { return Object.keys(hybridBodies); }
