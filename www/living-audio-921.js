// Original procedural audio. All buses share the same context.
const key='pathfinder-living-audio-v1';
const defaults={music:false,ambient:false,voice:false,musicVolume:35,ambientVolume:40,voiceVolume:45,effectVolume:70,battery:false};
let prefs={...defaults};
try{const saved=JSON.parse(localStorage.getItem(key)||'{}');for(const k of Object.keys(defaults)){const v=saved[k];if(typeof v===typeof defaults[k]&&(typeof v!=='number'||Number.isFinite(v)&&v>=0&&v<=100))prefs[k]=v}}catch{}
export const effectVolume=()=>prefs.effectVolume/100;
const profiles={
 guild:[55,160],hall:[55,480],market:[65.41,330],sanctuary:[73.42,220],archive:[49,180],
 chamber:[58.27,200],courtyard:[61.74,690],road:[46.25,850],workshop:[51.91,550],
 herbalist:[69.3,390],bridge:[48.99,750],mill:[43.65,610],stone:[41.2,260],
};
const buses={};
const voices=new WeakMap();
const notes=new Set();
let ctx,filter,musicTimer,uiTimer,location='guild',gesture=false,pageActive=true,activeVoice=null;
const effectsEnabled=()=>document.getElementById('sound')?.checked;
const available=()=>pageActive&&!document.hidden&&!prefs.battery;
const sustained=()=>gesture&&available()&&(prefs.music||prefs.ambient||activeVoice);
function gain(bus,value){buses[bus]?.gain.setTargetAtTime(value,ctx.currentTime,.09)}
function build(){
 if(ctx)return true;
 const Audio=window.AudioContext||window.webkitAudioContext;
 if(!Audio)return false;
 ctx=new Audio();
 for(const bus of ['music','ambient','voice','effect']){
  buses[bus]=ctx.createGain();
  buses[bus].gain.value=0;buses[bus].connect(ctx.destination);
 }
 const buffer=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate);
 const samples=buffer.getChannelData(0);
 let smooth=0;
 for(let i=0;i<samples.length;i++){
  smooth=.96*smooth+.04*(Math.random()*2-1);
  samples[i]=smooth*2.5+(Math.random()<.0008?.35:0);
 }
 const noise=ctx.createBufferSource();
 noise.buffer=buffer;noise.loop=true;
 filter=ctx.createBiquadFilter();filter.type='lowpass';
 noise.connect(filter).connect(buses.ambient);noise.start();
 return true;
}
function tone(bus,frequency,length,level,delay=0,type='sine',attack=.03){
 const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();
 o.type=type;o.frequency.setValueAtTime(frequency,t);
 o.frequency.exponentialRampToValueAtTime(frequency*(bus==='music'?.998:.78),t+length);
 g.gain.setValueAtTime(.0001,t);
 g.gain.linearRampToValueAtTime(level,t+attack);
 g.gain.exponentialRampToValueAtTime(.0001,t+length);
 o.connect(g).connect(buses[bus]);
 const note={bus,o,g};notes.add(note);
 o.onended=()=>{
  notes.delete(note);o.disconnect();g.disconnect();
  if(bus==='voice'&&activeVoice&&!Array.from(notes).some(n=>n.bus==='voice')){activeVoice=null;sync();}
 };
 o.start(t);o.stop(t+length);
}
function stopNotes(bus,fade=0){
 if(!ctx)return;
 const now=ctx.currentTime;
 for(const n of notes)if(n.bus===bus){
  n.g.gain.cancelScheduledValues(now);
  n.g.gain.setTargetAtTime(.0001,now,.08);
  n.o.stop(now+fade);
 }
}
function chord(){
 if(!ctx||ctx.state!=='running'||!sustained()||!prefs.music)return;
 const [base]=profiles[location],step=Math.floor(ctx.currentTime/9)%4;
 const intervals=step%2?[1,1.498,2,2.378]:[1,1.335,1.498,2];
 intervals.forEach((ratio,i)=>tone('music',base*ratio*(step>1?.891:1),9,.052/(i+1),0,'sine',1.7));
}
function stopVoice(){activeVoice=null;stopNotes('voice');}
async function sync(){
 document.body.classList.toggle('living-battery',prefs.battery);
 if(!available()||!prefs.voice||prefs.voiceVolume===0)stopVoice();
 if(ctx){
  gain('effect',effectsEnabled()?effectVolume():0);
  if(!effectsEnabled())stopNotes('effect');
 }
 if(!sustained()){
  clearInterval(musicTimer);musicTimer=null;
  if(ctx){stopNotes('music');stopNotes('effect');try{await ctx.suspend()}catch{}}
  return;
 }
 try{
  if(!build())return;
  await ctx.resume();
  if(!sustained()){await ctx.suspend();return}
  gain('music',prefs.music?prefs.musicVolume/100:0);
  gain('ambient',prefs.ambient?prefs.ambientVolume/500:0);
  gain('voice',prefs.voice?prefs.voiceVolume/100:0);
  filter.frequency.setTargetAtTime(profiles[location][1],ctx.currentTime,.4);
  if(prefs.music&&musicTimer==null){chord();musicTimer=setInterval(chord,9000);}
  else if(!prefs.music){clearInterval(musicTimer);musicTimer=null;stopNotes('music',.25);}
 }catch{}
}
export function setAudioLocation(id){
 const next=Object.hasOwn(profiles,id)?id:'guild';
 if(next===location)return;
 location=next;
 clearInterval(musicTimer);musicTimer=null;
 stopNotes('music',.65);stopVoice();sync();
}
export async function playNpcLine(dialog,id,speaker,text){
 if(voices.get(dialog)===id)return;
 voices.set(dialog,id);stopVoice();
 if(!speaker||/^(narrator|narratorzy|gracz|wędrowiec)$/i.test(speaker)||!text?.trim()||!prefs.voice||!prefs.voiceVolume||!gesture||!available())return;
 const voice={dialog};activeVoice=voice;
 try{
  if(!build()){activeVoice=null;return;}
  await ctx.resume();
  if(activeVoice!==voice)return;
  if(!dialog.open||!available()){stopVoice();sync();return;}
  gain('voice',prefs.voiceVolume/100);
  const hash=Array.from(speaker.toLowerCase()).reduce((sum,c)=>sum*31+c.codePointAt(0)|0,0)>>>0;
  const base=112+hash%112;
  for(let i=0;i<Math.min(7,Math.max(2,Math.ceil(text.length/14)));i++){
   const vowel=text.codePointAt(i*3%text.length)%7;
   tone('voice',base*(1+vowel*.075),.105,.045,i*.106,hash%2?'triangle':'sine');
  }
 }catch{if(activeVoice===voice)stopVoice();}
}
export function silenceNpc(dialog){if(activeVoice?.dialog===dialog){stopVoice();sync();}}
function save(){try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}}
function playEffects(frequencies,length,level,spacing=0){
 if(!effectsEnabled()||!effectVolume()||!available())return;
 try{
  if(!build())return;
  ctx.resume().catch(()=>{});
  gain('effect',effectVolume());
  frequencies.forEach((frequency,i)=>tone('effect',frequency,length,level,i*spacing));
  clearTimeout(uiTimer);
  uiTimer=setTimeout(()=>{if(!sustained())sync()},1000*(length+spacing*frequencies.length)+80);
 }catch{}
}
// Procedural paper on the existing effects bus; no separate player or media file.
let bookNoise,activeBookSound;
export function playBookSound(kind,delay){
 if(!effectsEnabled()||!effectVolume()||!available())return;
 try{
  if(!build())return;
  ctx.resume().catch(()=>{});
  if(!bookNoise){
   bookNoise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.23),ctx.sampleRate);
   const data=bookNoise.getChannelData(0);
   let smooth=0;
   for(let i=0;i<data.length;i++){
    const sample=Math.random()*2-1;
    smooth=.7*smooth+.3*sample;
    const t=i/data.length;
    data[i]=(sample-smooth)*Math.sin(Math.PI*t)*(.65+.35*Math.sin(17*Math.PI*t));
   }
  }
  activeBookSound?.stop();
  const o=ctx.createBufferSource(),g=ctx.createGain(),now=ctx.currentTime;
  const isTurn=kind==='turn';
  o.buffer=bookNoise;
  o.playbackRate.value=isTurn?1.12:.76;
  g.gain.value=isTurn?.085:.058;
  o.connect(g).connect(buses.effect);
  gain('effect',effectVolume());
  const note={bus:'effect',o,g};
  notes.add(note);
  o.onended=()=>{
   notes.delete(note);o.disconnect();g.disconnect();
   if(activeBookSound===o)activeBookSound=undefined;
  };
  o.start(now+delay);
  activeBookSound=o;
  clearTimeout(uiTimer);
  uiTimer=setTimeout(()=>{if(!sustained())sync()},420+delay*1000);
  return ()=>{
   if(activeBookSound===o)o.stop();
  };
 }catch{}
}
export function playRewardChime(special){
 playEffects(special?[261.63,329.63,392,523.25]:[392,523.25],.36,.07,.13);
}
for(const [k,id] of Object.entries({music:'livingMusic',ambient:'livingAmbient',voice:'livingVoice',musicVolume:'livingMusicVolume',ambientVolume:'livingAmbientVolume',voiceVolume:'livingVoiceVolume',effectVolume:'livingEffectVolume',battery:'livingBattery'})){
 const el=document.getElementById(id);if(!el)continue;
 if(typeof defaults[k]==='boolean')el.checked=prefs[k];else el.value=String(prefs[k]);
 el.addEventListener('input',()=>{prefs[k]=typeof defaults[k]==='boolean'?el.checked:Number(el.value);save();gesture=true;sync()});
}
document.getElementById('sound')?.addEventListener('change',sync);
document.addEventListener('pointerdown',()=>{if(!gesture){gesture=true;sync()}},{passive:true});
document.addEventListener('click',e=>{if(!gesture){gesture=true;sync()}if(e.target instanceof Element&&e.target.closest('button:not(:disabled)'))playEffects([480],.085,.025)});
new MutationObserver(records=>{
 if(records.some(r=>r.target===activeVoice?.dialog&&!r.target.open))silenceNpc(activeVoice.dialog);
}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
function lifecycle(){document.body.classList.toggle('atmosphere-paused',!pageActive||document.hidden);sync();}
document.addEventListener('visibilitychange',lifecycle);
window.addEventListener('pagehide',()=>{pageActive=false;clearTimeout(uiTimer);lifecycle()});
window.addEventListener('pageshow',()=>{pageActive=true;lifecycle()});
document.body.classList.toggle('living-battery',prefs.battery);
