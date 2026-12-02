import {hybridBodies} from './hybrid-catalog-921.js';

const identitySlots = ['face','hair','beard'];
const drawOrder = ['cloakBack','base','face','shirt','trousers','vest','armor','boots',
 'belt','pouch','cloakFront','gloves','accessory','compass','amulet','beard','hair'];
const images = new Map();

// Midtones and highlights are shared by hair and beard. Source luminance and alpha
// drive the result, so highlights, individual strands and antialiased edges remain.
const hairPalette = {
 black: ['Czarny', [42, 37, 34], [134, 123, 112]],
 darkBrown: ['Ciemnobrązowy', [76, 51, 35], [178, 147, 115]],
 lightBrown: ['Jasnobrązowy', [118, 80, 52], [206, 169, 121]],
 blond: ['Blond', [158, 118, 72], [234, 205, 151]],
 red: ['Rudy', [144, 65, 36], [222, 150, 100]],
 gray: ['Siwy', [137, 134, 128], [228, 223, 212]]
};
const tintedLayers = new Map();

export const hybridHairColors = Object.entries(hairPalette).map(([id,[label]])=>[id,label]);

function tintHair(path, image, color) {
 const key = path+':'+color;
 if(tintedLayers.has(key)) return tintedLayers.get(key);
 const [,mid,highlight] = hairPalette[color];
 const ramp = Array.from({length:256},(_,value)=>{
  const t = value/100;
  const light = (value-100)/155;
  return mid.map((channel,i)=>value<=100 ? channel*t : channel+(highlight[i]-channel)*light);
 });
 const scratch = document.createElement('canvas');
 scratch.width = image.width;
 scratch.height = image.height;
 const ctx = scratch.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(image,0,0);
 const pixels = ctx.getImageData(0,0,image.width,image.height);
 const data = pixels.data;
 let left=image.width, right=-1, top=image.height, bottom=-1;
 for(let i=0;i<data.length;i+=4){
  if(!data[i+3]) continue;
  const x = (i/4)%image.width;
  const y = Math.floor(i/4/image.width);
  left=Math.min(left,x);
  right=Math.max(right,x);
  top=Math.min(top,y);
  bottom=Math.max(bottom,y);
  const luminance = Math.round(data[i]*.2126+data[i+1]*.7152+data[i+2]*.0722);
  const rgb = ramp[luminance];
  data[i]=rgb[0];
  data[i+1]=rgb[1];
  data[i+2]=rgb[2];
 }
 if(right<left) return [image,0,0];
 const canvas = document.createElement('canvas');
 canvas.width=right-left+1;
 canvas.height=bottom-top+1;
 canvas.getContext('2d').putImageData(pixels,-left,-top,left,top,canvas.width,canvas.height);
 scratch.width=0;
 const layer = [canvas,left,top];
 if(tintedLayers.size>=12) tintedLayers.delete(tintedLayers.keys().next().value);
 tintedLayers.set(key,layer);
 return layer;
}

// Clothing in the character profile is cosmetic. Equipment ownership is still
// resolved independently by the inventory and takes precedence when rendered.
const starterOutfits = {
 linen: {name:'Lniany strój', description:'Prosta koszula i spodnie z lnu. W sam raz na odpoczynek przy palenisku.', layers:{}},
 trail: {name:'Strój na szlak', description:'Lniany strój i znoszone trzewiki. Na drogę za mury Latarni.', layers:{boots:'BOOTS-01'}},
 vest: {name:'Strój z kamizelką', description:'Skórzana kamizelka i trzewiki. Okrycie na chłodny świt przy trakcie.', layers:{vest:'VEST-01',boots:'BOOTS-01'}}
};

export function hybridStarterOptions(body) {
 const slots = hybridBodies[body]?.slots;
 return Object.entries(starterOutfits).filter(([,outfit])=>slots &&
  Object.entries(outfit.layers).every(([role,id])=>Object.hasOwn(slots[role] ?? {},id)));
}

export function cleanHybrid(value) {
 const body = value && Object.hasOwn(hybridBodies,value.body) ? hybridBodies[value.body] : null;
 if(!body) return undefined;
 const clean = {body:value.body};
 for(const slot of identitySlots) {
  const id = value[slot];
  const options = body.slots[slot] ?? {};
  clean[slot] = id === null || Object.hasOwn(options,id) ? id : body.defaults[slot] ?? null;
 }
 if(Object.hasOwn(hairPalette,value.hairColor)) clean.hairColor=value.hairColor;
 if(value.starterOutfit&&hybridStarterOptions(value.body).some(([id])=>id===value.starterOutfit)){
  clean.starterOutfit=value.starterOutfit;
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
 const outfit = Object.hasOwn(starterOutfits,look.starterOutfit) ? starterOutfits[look.starterOutfit].layers : {};
 return hybridFigure(look,{...outfit,...gear},className);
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
  const color = Object.hasOwn(hairPalette,look.hairColor) ? look.hairColor : null;
  for(const [index,[role,path]] of layers.entries()){
   const image = bitmaps[index];
   const layer = color&&(role==='hair'||role==='beard') ? tintHair(path,image,color) : [image,0,0];
   ctx.drawImage(...layer);
  }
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
