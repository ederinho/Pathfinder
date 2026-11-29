import {campaignPosition,campaignDay} from './authored-campaign-921.js';
import {interludes} from './first-journey-interludes-921.js';
import {localConversations} from './living-world-data-921.js';

const missedWagon='DF.02.report';
const wagonText='— Przywieźli dziś człowieka z innego szlaku. Martwego. Przywoził nam kiedyś drewno. Kael wie, gdzie mieszka jego rodzina. Sam ich zawiadomi.';
export const supplyId = 'II.LT.ambient';
const sectionLocations = {lita:{name:'Lita',location:'hall'},tarek:{name:'Tarek',location:'hall'}};
export function conversationProfile(npc) {
  const existing = Object.hasOwn(localConversations,npc) ? localConversations[npc] : Object.hasOwn(sectionLocations,npc) ? sectionLocations[npc] : null;
  if (!existing) return null;
  const extra = interludes[npc];
  return {
    ...existing,
    greetings:[...(extra?.greetings??[]),...(existing.greetings??[])],
    topics:[...(extra?.topics??[]),...(existing.topics??[]),
      ...(npc==='tarek'?[{id:missedWagon,label:'Co się stało na dziedzińcu?',lines:[{speaker:'TAREK',text:wagonText}],options:[]}]:[])],
    farewells:[...(extra?.farewells??[]),...(existing.farewells??[]).map((text,i)=>({text,id:'base-farewell-'+i}))],
  };
}

export function canMeet(data,npc) {
  const profile = conversationProfile(npc);
  if (!profile) return false;
  if (npc === 'oracle' || npc === 'rovan') return true;
  const progress = data.authoredCampaign;
  const visited = progress ? campaignPosition(progress,true).visited : new Set();
  if (npc==='lita' || npc==='tarek') return progress?.graphVersion===2 && visited.has(npc==='lita'?'I.02':'I.07');
  if (profile.location === 'road') return Boolean(data.beyond?.chapter.finished ||
    (progress?.graphVersion===2 && (visited.has('II.06.return') || visited.has('II.06.report'))));
  if (data.storyWorld.finished) return true;
  return visited.has({kael:'I.02',edran:'I.04',silas:'I.08',alden:'I.12',morrigan:'I.13'}[npc]);
}

function availability(data,npc,{session=false,hour=new Date().getHours()}={}) {
  const progress = data.authoredCampaign;
  const isBase = id => id.startsWith('IX.') || id.startsWith('base-farewell-');
  if (progress?.graphVersion!==2) return isBase;
  const state = campaignPosition(progress,true);
  const day = campaignDay(progress);
  const seen = id => state.visited.has(id);
  const sceneSeen = id => [...state.visited].some(node=>node===id || node.startsWith(id+'.'));
  const expedition = seen('II.02');
  const supplies = seen('II.19.conversation') || seen('II.20');
  const afterCeremony = seen('II.21.finish') || seen('II.22');
  const tests = {
    'I.R.01':Boolean(data.localWorld?.npcs.rovan?.visits),
    'I.R.02':hour>=5&&hour<12,
    'I.R.04':session,
    'I.R.05':Boolean(data.economy?.purchases.length),
    'I.R.06':seen('I.10.browsed') || seen('I.10.insufficient'),
    'I.R.07':hour>=18,
    'I.R.08':seen('I.12') && !seen('II.01.choice'),
    'I.R.09':day===3 && seen('I.13.closing'),
    'I.R.F5':data.localWorld?.npcs.rovan?.topics.includes('I.R.11'),
    'I.K.04':seen('I.13.closing'),
    'I.S.04':seen('I.12'),
    'I.M.F3':data.localWorld?.npcs.morrigan?.recent[0]==='I.M.02',
    'II.TO.03':seen('II.18') || seen('II.20'),
    'II.TO.05':supplies,
    'II.TO.07':state.facts.get('workB')==='completed',
    'II.TO.08':state.playerKnowledge.get('DF.01')==='report_only',
    'II.N.03':sceneSeen('II.15') || seen('II.20'),
    'II.N.06':supplies,
    'II.N.07':state.facts.get('workA')==='completed',
    'II.N.08':seen('II.18') || seen('II.20'),
    'II.MI.03':seen('II.05'),
    'II.MI.04':seen('II.08') || state.playerKnowledge.has('II.12.report.moths'),
    'II.MI.05':supplies,
    'II.MI.07':state.facts.get('workC')==='completed',
    'II.MI.08':seen('II.18') || seen('II.20'),
    'II.A.G3':sceneSeen('II.15') || seen('II.20'),
    'II.A.02':sceneSeen('II.04') || seen('II.20'),
    'II.A.03':expedition || seen('II.12'),
    'II.R.18':day<=6 && (seen('II.06.return') || seen('II.06.report')),
    'II.R.19':supplies,
    'II.R.21':afterCeremony,
    'II.LT.lita':supplies,
    'II.LT.tarek':seen('II.06.return') || seen('II.06.report') || seen('II.12'),
  };
  return id => {
    if (isBase(id)) return true;
    if (id===missedWagon) return npc==='tarek' && (day===7 || day===8) &&
      state.world.get('DF.02')==='occurred' && state.presence.get('DF.02')==='absent' &&
      !state.playerKnowledge.has('DF.02') && !data.localWorld?.npcs.tarek?.topics.includes(id);
    if (id===supplyId) return supplies && !data.localWorld?.overheard.includes(id);
    if (id.startsWith('II.') && day<4) return false;
    if (id.startsWith('I.R.') && !seen('I.10')) return false;
    if (id.startsWith('I.') && npc==='morrigan' && day<3) return false;
    return !Object.hasOwn(tests,id) || Boolean(tests[id]);
  };
}

export function conversationAvailable(data,npc,id,context) {
  return availability(data,npc,context)(id);
}

const liveSession = new Set();
export function conversationOptions(data,npc) {
  const profile = conversationProfile(npc);
  const permits = availability(data,npc,{session:liveSession.has(npc)});
  const available = row => permits(row.id);
  const topics=profile.topics.filter(available).map(topic=>{
    if(topic.id!==missedWagon || campaignDay(data.authoredCampaign)===7) return topic;
    return {...topic,lines:topic.lines.map(line=>({...line,text:line.text.replace(' dziś ',' wczoraj ')}))};
  });
  return {...profile,greetings:profile.greetings.filter(available),topics,
    farewells:profile.farewells.filter(available)};
}

export function availableOverheard(data) {
  if (conversationAvailable(data,'ambient',supplyId)) return supplyId;
  if (data.storyWorld.node!=='arrival' && !data.localWorld?.overheard.includes('IX.A02')) return 'IX.A02';
  return null;
}

export function normalizeLocalWorld(data) {
  if (data.localWorld === undefined) data.localWorld = {version:1,npcs:{},overheard:[]};
  const world = data.localWorld;
  if (world?.version !== 1 || !world.npcs || typeof world.npcs !== 'object' || Array.isArray(world.npcs) ||
      !Array.isArray(world.overheard) || world.overheard.length > 2 || new Set(world.overheard).size !== world.overheard.length ||
      world.overheard.some(id => !['IX.A02',supplyId].includes(id))) throw Error('localWorld');
  for (const [npc, memory] of Object.entries(world.npcs)) {
    const profile=conversationProfile(npc);
    if (!profile || !memory || !Number.isSafeInteger(memory.visits) ||
        memory.visits < 0 || memory.visits > 1000000 || !Array.isArray(memory.recent) ||
        memory.recent.length > 2 || new Set(memory.recent).size !== memory.recent.length ||
        memory.recent.some(id => !profile.greetings.some(line => line.id === id)) ||
        !Array.isArray(memory.topics) || memory.topics.length > profile.topics.length ||
        new Set(memory.topics).size !== memory.topics.length ||
        memory.topics.some(id => !profile.topics.some(topic => topic.id === id)) ||
        (memory.farewell!==undefined&&!profile.farewells.some(row=>row.id===memory.farewell))) throw Error('localWorld npc');
  }
  return world;
}

export function rememberConversation(data,npc,id) {
  const world = normalizeLocalWorld(data);
  if (npc === 'ambient') {
    if (!id || id!==availableOverheard(data)) return false;
    world.overheard.push(id);
    return true;
  }
  if (!canMeet(data,npc)) return false;
  const {greetings,topics,farewells} = conversationOptions(data,npc);
  const memory = world.npcs[npc] ??= {visits:0,recent:[],topics:[]};
  if (greetings.some(row => row.id === id)) {
    liveSession.add(npc);
    memory.visits = Math.min(memory.visits+1,1000000);
    memory.recent = [id,...memory.recent.filter(previous => previous !== id)].slice(0,2);
    return true;
  }
  if(farewells.some(row=>row.id===id)) {
    if(memory.farewell===id) return false;
    memory.farewell=id;
    return true;
  }
  if (!topics.some(topic => topic.id === id) || memory.topics.includes(id)) return false;
  memory.topics.push(id);
  return true;
}
