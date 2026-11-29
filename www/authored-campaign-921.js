import {brzezinyOffers,brzezinyOfferStates} from './brzeziny-921.js';
import {SAVE_SCHEMA} from './save-schema-921.js';
import {storyNodes} from './story-921.js';
import {allocation} from './core-921.js';
import {firstJourneyGraph} from './first-journey-921.js';
import {campaignGraph} from './authored-campaign-data-921.js';
import {openNarrative, narrativeStep} from './authored-story-921.js';

const handoffs = new Set(['day-two-handoff','book-one-end','book-two-day-four-end','book-two-rejoin','book-two-end','book-three-end']);

export function campaignEnded(id) { return handoffs.has(id); }

const statIndexes = {S:0,W:2,K:7};
const graphFor = progress => progress.graphVersion===2 ? firstJourneyGraph : campaignGraph;
function captureTrial(data, progress, scene) {
  if (progress.graphVersion!==2 || !scene.choices.some(choice=>choice.check)) return;
  const key = progress.trail.length;
  if (Object.hasOwn(progress.trials,key)) return;
  const snapshot = {};
  for (const {check} of scene.choices) {
    if (!check || Object.hasOwn(snapshot,check.stat)) continue;
    const base = 1+Math.floor(data.log.reduce((sum,entry)=>sum+allocation(entry,statIndexes[check.stat]),0)/100);
    // The current catalogue contains cosmetic items only.
    snapshot[check.stat] = {base,bonus:0};
  }
  progress.trials[key] = snapshot;
}

export function normalizeCampaign(data) {
  if (data.authoredCampaign === undefined) {
    const story = data.storyWorld;
    if (story.finished || story.node !== 'arrival' || story.line !== 0) return null;
    data.authoredCampaign = {version:1,trail:[],line:0,sceneId:campaignGraph.start,
      graphVersion:data.narrativeGraph===2?2:1};
    if (data.narrativeGraph===2) data.authoredCampaign.trials={};
  }
  const progress = data.authoredCampaign;
  if (progress && progress.graphVersion===undefined) {
    if (data.narrativeGraph===2 && data.saveSchema===SAVE_SCHEMA)
      throw Error('Brak wersji ścieżki fabularnej.');
    progress.graphVersion = 1;
  }
  if (progress && ![1,2].includes(progress.graphVersion)) throw Error('Wersja ścieżki fabularnej.');
  if (progress?.graphVersion===2 && data.narrativeGraph!==2) throw Error('Niezgodna wersja ścieżki fabularnej.');
  if (progress?.version !== 1 || !Array.isArray(progress.trail) || progress.trail.length > 1000 ||
      !Number.isInteger(progress.line) || progress.line < 0 ||
      (progress.name !== undefined && (typeof progress.name !== 'string' || progress.name.length > 40)) ||
      (progress.oathDraft !== undefined && (progress.graphVersion!==2 || typeof progress.oathDraft!=='string' || progress.oathDraft.length>1200)) ||
      (progress.oath !== undefined && (typeof progress.oath !== 'string' || !progress.oath.trim() || progress.oath.length > 1200))) throw Error('authoredCampaign');
  const graph = graphFor(progress);
  const state = openNarrative(graph,progress.trail);
  if (progress.brzezinyOffers!==undefined) {
    const ids=progress.brzezinyOffers;
    if(progress.graphVersion!==2 || !state.visited.has('II.10') || !Array.isArray(ids) ||
        ids.length>brzezinyOffers.length || new Set(ids).size!==ids.length ||
        ids.some(id=>!brzezinyOffers.some(offer=>offer.id===id))) throw Error('Zlecenia fabularne Brzezin.');
  }
  if (progress.graphVersion===2) {
    const trials = progress.trials;
    if (!trials || Array.isArray(trials) || typeof trials!=='object') throw Error('Zapis prób fabularnych.');
    const visits=[...state.history,{scene:graph.scenes[state.id]}];
    for (const [index,snapshot] of Object.entries(trials)) {
      if (!/^(0|[1-9]\d*)$/.test(index) || Number(index)>=visits.length || !snapshot || Array.isArray(snapshot) ||
          Object.keys(snapshot).some(stat=>!visits[index].scene.choices.some(edge=>edge.check?.stat===stat) ||
            !Number.isSafeInteger(snapshot[stat]?.base) || snapshot[stat].base<1 || snapshot[stat].bonus!==0))
        throw Error('Uszkodzony zapis próby fabularnej.');
    }
    visits.forEach(({scene,choice},index)=>{
      for(const edge of scene.choices.filter(edge=>edge.check))
        if(!trials[index]?.[edge.check.stat])throw Error('Brak wyniku próby fabularnej.');
      if(choice?.check&&!trialPassed(choice.check,trials[index]))throw Error('Niespełniony próg zapisanej próby.');
    });
  }
  if ((data.saveSchema===SAVE_SCHEMA || Object.hasOwn(progress,'sceneId')) && progress.sceneId!==state.id)
    throw Error('Niezgodny identyfikator sceny w zapisie.');
  progress.sceneId=state.id;
  const inCampaign = data.storyWorld.node === 'arrival' && data.storyWorld.line === 0 && !data.storyWorld.finished;
  const inThirdBook=state.id.startsWith('III.');
  if (inThirdBook ? !data.storyWorld.finished || !data.beyond?.chapter.finished : campaignEnded(state.id) === inCampaign)
    throw Error('authoredCampaign cursor');
  const lines = graph.scenes[state.id].lines;
  if (progress.line >= Math.max(1,lines.length)) throw Error('authoredCampaign line');
  return progress;
}

export function advanceCampaign(data, expected, choice = null) {
  const progress = normalizeCampaign(data);
  if (!progress || progress.line !== expected.line || progress.trail.length !== expected.length) return false;
  const graph = graphFor(progress);
  const {id} = openNarrative(graph,progress.trail);
  if(data.storyWorld.finished && id!=='book-two-end' && !id.startsWith('III.'))return false;
  const scene = graph.scenes[id];
  if (progress.line < scene.lines.length - 1) {
    if (choice !== null) return false;
    progress.line++;
    return true;
  }
  if (id === 'I.02' && choice === 'name') {
    const name = expected.name?.trim();
    if (!name || name.length > 40) return false;
    progress.name = name;
  }
  if(id==='II.21.oath.custom' && choice==='save'){
    const oath=typeof expected.oath==='string'?expected.oath.trim():'';
    if(!oath||oath.length>1200)return false;
    progress.oath=oath;
  }
  if(id==='II.16' && (['fits','hard'].includes(choice) ? !data.rituals?.length : choice==='none' && data.rituals?.length))return false;
  const available = campaignMenu(progress).choices.find(option=>option.id===choice);
  if (!available || available.locked || !narrativeStep(graph,progress,expected.length,choice)) return false;
  if(id==='II.21.oath.custom'){
    if(choice==='revise')progress.oathDraft=typeof expected.oath==='string'?expected.oath.slice(0,1200):'';
    else delete progress.oathDraft;
  }
  progress.line = 0;
  const next = campaignPosition(progress);
  progress.sceneId = next;
  captureTrial(data,progress,graph.scenes[next]);
  if (next === 'day-two-handoff') {
    data.storyWorld.node = 'firstContract';
    data.storyWorld.line = 0;
  } else if (campaignEnded(next) && next!=='book-three-end') {
    const last = storyNodes.epilogue.lines;
    Object.assign(data.storyWorld,{node:'epilogue',line:last.length-1,finished:true});
    if(next==='book-two-end'){
      const facts=campaignPosition(progress,true).facts;
      Object.assign(data.beyond.chapter,{node:'end',line:0,finished:true,flags:[facts.get('oath') && !['defer','refuse'].includes(facts.get('oath'))?'chapterOath':'chapterFree']});
    }else if(next!=='book-one-end')Object.assign(data.beyond.chapter,{node:'mira',line:0});
  }
  return true;
}

export function campaignPosition(progress,includeFacts=false) {
  if (!progress) return null;
  const state = openNarrative(graphFor(progress),progress.trail);
  return includeFacts ? state : state.id;
}
function trialPassed({stat,threshold},snapshot) {
  const value = snapshot?.[stat];
  return Boolean(value && value.base+Math.min(3,value.bonus)>=threshold);
}

export function campaignMenu(progress) {
  const state = campaignPosition(progress,true);
  const snapshot = progress.trials?.[progress.trail.length];
  const allowedOffers=new Set(brzezinyOfferStates(progress,state).filter(offer=>offer.status==='active').map(offer=>offer.key));
  const choices = state.choices.filter(option=>progress.graphVersion!==2 || state.id!=='II.11' ||
    !brzezinyOffers.some(offer=>offer.key===option.id) || allowedOffers.has(option.id)).map(option => option.check
    ? {...option,locked:!trialPassed(option.check,snapshot),level:snapshot?.[option.check.stat]?.base}
    : option);
  return {...state,choices,scene:graphFor(progress).scenes[state.id]};
}

export function canContinueAuthored(progress){
  const id=campaignPosition(progress);
  return Boolean(id && (!campaignEnded(id) || id==='book-two-end'));
}

export function campaignDay(progress) {
  const {id} = openNarrative(graphFor(progress),progress.trail);
  return graphFor(progress).scenes[id].day;
}

export function recordedCampaign(progress) {
  const pages = [];
  const state = campaignPosition(progress,true);
  const visits = [...state.history,{scene:graphFor(progress).scenes[state.id],choice:null}];
  for (const {scene,choice} of visits) {
    if (scene.archive === false) continue;
    const lines = choice ? scene.lines : scene.lines.slice(0,progress.line);
    const recordsChoice = choice && (Boolean(choice.set) || scene.choices.length > 1 || (scene.record && choice.id === 'name'));
    if (!lines.length && !recordsChoice) continue;
    if (pages.at(-1)?.day !== scene.day) pages.push({day:scene.day,title:'Dzień '+scene.day,paragraphs:[]});
    const page = pages.at(-1);
    page.paragraphs.push(...lines.map(line => line.speaker ? line.speaker+': '+line.text : line.text));
    if (recordsChoice) page.paragraphs.push('Wybór Wędrowca: '+choice.label);
  }
  return pages;
}

export function acceptBrzezinyOffer(data,id) {
  const progress=normalizeCampaign(data);
  if (!progress || !brzezinyOfferStates(progress,campaignPosition(progress,true))
    .some(offer=>offer.id===id&&offer.status==='available')) return false;
  (progress.brzezinyOffers??=[]).push(id);
  return true;
}
