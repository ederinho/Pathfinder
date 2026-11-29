const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');

function moduleUrl(file, dependencies = {}) {
  let source = readFileSync(join(__dirname, '..', 'www', file),'utf8');
  for (const [name,url] of Object.entries(dependencies)) source = source.replace("'./"+name+"'",JSON.stringify(url));
  return 'data:text/javascript;base64,' + Buffer.from(source).toString('base64');
}
const load = file => import(moduleUrl(file));

(async () => {
  const {openNarrative, narrativeStep, availableConversation} = await load('authored-story-921.js');
  const {campaignGraph} = await load('authored-campaign-data-921.js');
  const reached = new Set();
  const states = new Set();
  let oldHandoff;
  let reportTrail;
  let forestReport, forestWitness;
  let endings = 0;
  function traverse(trail) {
    const state = openNarrative(campaignGraph,trail);
    const step = Number(state.id.match(/^II\.(\d+)/)?.[1]);
    const local = state.id.split('.').slice(0,2).join('.')+'.';
    const keyFacts = [...state.facts].filter(([key])=>
      key.startsWith(local) ||
      (['compass','ringRoute'].includes(key) && (Number.isNaN(step) ? state.id.startsWith('I.') : step<=1)) ||
      key==='expedition' || key==='forestExpedition' ||
      (key==='ringRoute' && ['book-two-end','III.01'].includes(state.id)) ||
      (key==='wolvesTalk' && state.id.startsWith('III.')) ||
      (/^III\.07[A-D]$/.test(key) && ['III.06.menu','III.07A.menu','III.07B.menu'].includes(state.id)) ||
      (/^III\.14[A-D]$/.test(key) && (state.id.startsWith('III.14') || state.id==='III.13.traces')) ||
      (['workA','workB','workC'].includes(key) && step>=11 && step<=19) ||
      (key==='guildIntention' && (state.id.startsWith('I.') || step<=21)) ||
      (['oath','askedOath'].includes(key) && step>=21 && step<=22));
    const key = JSON.stringify([state.id,keyFacts.sort()]);
    if(trail.length>=1000)throw Error('unexpected cycle at '+state.id);
    if (states.has(key)) return;
    states.add(key);
    reached.add(state.id);
    if (state.id === 'I.08.closing' && !oldHandoff) oldHandoff = [...trail,'continue'];
    assert(!state.journal.some(entry => entry.id === 'I.00'));
    if (!state.choices.length) {
      assert.equal(state.id,'book-three-end');
      if (state.facts.get('expedition') === 'report') reportTrail ??= trail;
      if(state.facts.get('forestExpedition')==='stay' && state.visited.has('III.28.report'))forestReport ??= trail;
      if(state.visited.has('III.24'))forestWitness ??= trail;
      assert(state.facts.has('entry'));
      assert(state.facts.has('motivation'));
      endings++;
    }
    for (const choice of state.choices) {
      const progress = {trail:[...trail]};
      assert(narrativeStep(campaignGraph,progress,trail.length,choice.id));
      assert(!narrativeStep(campaignGraph,progress,trail.length,choice.id));
      traverse(progress.trail);
    }
  }
  traverse([]);
  assert(endings >= 2);
  assert.deepEqual(reached,new Set(Object.keys(campaignGraph.scenes).filter(id=>!['day-two-handoff','book-one-end','book-two-day-four-end','book-two-rejoin'].includes(id))));
  const opened = openNarrative(campaignGraph,['continue','window']);
  assert(!opened.visited.has('I.01.A'));
  assert.throws(() => openNarrative(campaignGraph,['continue','knock','help']));
  const graph = {start:'intro',scenes:{
    intro:{choices:[{id:'learn',to:'fork',set:{known:true}},{id:'pass',to:'fork'}]},
    fork:{choices:[{id:'secret',to:'end',when:{known:true}}]},
    end:{choices:[]},
  }};
  assert.equal(openNarrative(graph,['learn']).choices.length,1);
  assert.equal(openNarrative(graph,['pass']).choices.length,0);
  assert.throws(() => openNarrative(graph,['pass','secret']));
  const initial = {day:2,npc:'kael',location:'hall',facts:new Map(),recent:['first']};
  const pool = ['first','second','secret','late'].map(id => ({id,npc:'kael',location:'hall'}));
  Object.assign(pool[2],{when:{known:true},priority:1});
  Object.assign(pool[3],{firstDay:7});
  assert.equal(availableConversation(pool,initial).id,'second');
  assert.equal(availableConversation(pool,{...initial,recent:['second','first']}).id,'first');
  assert.equal(availableConversation(pool,{...initial,facts:new Map([['known',true]])}).id,'secret');
  assert.equal(availableConversation(pool,{...initial,location:'archive'}),undefined);
  const conditional = {...pool[0],id:'conditional',priority:2,unless:{alarm:true}};
  assert.equal(availableConversation([...pool,conditional],initial).id,'conditional');
  assert.equal(availableConversation([...pool,conditional],{...initial,facts:new Map([['alarm',true]])}).id,'second');

  const campaignDeps = {
    'authored-story-921.js':moduleUrl('authored-story-921.js'),
    'authored-campaign-data-921.js':moduleUrl('authored-campaign-data-921.js'),
    'save-schema-921.js':moduleUrl('save-schema-921.js'),
    'story-921.js':'data:text/javascript,export const storyNodes={epilogue:{lines:[0,1]}}',
  };
  campaignDeps['brzeziny-921.js']=moduleUrl('brzeziny-921.js');
  campaignDeps['core-921.js']=moduleUrl('core-921.js');
  campaignDeps['first-journey-921.js']=moduleUrl('first-journey-921.js',{
    'authored-campaign-data-921.js':campaignDeps['authored-campaign-data-921.js'],
    'first-journey-text-921.js':moduleUrl('first-journey-text-921.js'),
  });
  const {normalizeCampaign,advanceCampaign,recordedCampaign} = await import(moduleUrl('authored-campaign-921.js',campaignDeps));
  const old = {storyWorld:{node:'fireplace',line:1,finished:false},quests:[{name:'Existing quest'}]};
  const unchanged = structuredClone(old);
  assert.equal(normalizeCampaign(old),null);
  assert.deepEqual(old,unchanged);
  const fresh = {storyWorld:{node:'arrival',line:0,finished:false},quests:[{name:'Existing quest'}]};
  assert.deepEqual(normalizeCampaign(fresh),{version:1,trail:[],line:0,sceneId:'I.00',graphVersion:1});
  assert(advanceCampaign(fresh,{line:0,length:0}));
  const restored = JSON.parse(JSON.stringify(fresh));
  assert.equal(normalizeCampaign(restored).line,1);
  assert(!advanceCampaign(restored,{line:0,length:0}));
  assert.deepEqual(recordedCampaign(restored.authoredCampaign),[]);
  assert.throws(() => normalizeCampaign({...restored,authoredCampaign:{version:1,trail:['fake'],line:0}}));
  assert.deepEqual(restored.quests,fresh.quests);
  const olderBook = {storyWorld:{node:'firstContract',line:0,finished:false},authoredCampaign:{version:1,trail:oldHandoff,line:0}};
  assert.equal(openNarrative(campaignGraph,normalizeCampaign(olderBook).trail).id,'day-two-handoff');
  const reported = recordedCampaign({trail:reportTrail,line:0}).find(page=>page.day===4);
  assert(reported.paragraphs.some(line=>line.startsWith('RAPORT:')));
  assert(!reported.paragraphs.some(line=>line.startsWith('GOSPODYNI:')));
  const forestReportPages=recordedCampaign({trail:forestReport,line:0});
  assert(!forestReportPages.some(page=>page.day>=9&&page.day<=13));
  assert(recordedCampaign({trail:forestWitness,line:0}).some(page=>page.day===12));
  const {applyNarrativeAliases,checkSaveVersions} = await load('save-schema-921.js');
  const oldIds = {storyWorld:{node:'old-prologue'},beyond:{chapter:{node:'old-bridge'}},
    authoredCampaign:{sceneId:'old-end',trail:['old-learn','secret']}};
  applyNarrativeAliases(oldIds,{
    nodes:{prologue:{'old-prologue':'arrival'},brzeziny:{'old-bridge':'bridge'}},
    scenes:{'old-end':'end'},choices:{intro:{'old-learn':'learn'}},
  },(trail,aliases)=>openNarrative(graph,trail,aliases));
  assert.deepEqual(oldIds,{storyWorld:{node:'arrival'},beyond:{chapter:{node:'bridge'}},
    authoredCampaign:{sceneId:'end',trail:['learn','secret']}});
  assert.throws(()=>openNarrative(graph,['old-learn','secret'],{fork:{'old-learn':'learn'}}));
  assert.throws(()=>checkSaveVersions({saveSchema:99}));
  assert.throws(()=>checkSaveVersions({narrativeGraph:99}));
  assert.throws(()=>checkSaveVersions({saveSchema:2,narrativeGraph:1,economy:{version:2}}));
  const currentEconomy = await load('economy-921.js');
  const renamedCatalogSource = readFileSync(join(__dirname,'..','www','economy-921.js'),'utf8').replace('price:750','price:2500');
  const changedCatalog = await import('data:text/javascript;base64,'+Buffer.from(renamedCatalogSource).toString('base64'));
  const historical = {log:Array.from({length:26},(_,i)=>({id:'contract-'+i,name:'Fikcyjne zlecenie',xp:30,guildGold:30,time:i})),
    economy:{version:2,purchases:[{id:'lantern-cloak',time:40}],equipped:'lantern-cloak',
      visits:[],campaignAwards:[],legacyCampaignIds:[]}};
  const beforeMigration = currentEconomy.wallet(historical);
  changedCatalog.normalizeEconomy(historical);
  assert.equal(historical.economy.purchases[0].paidGold,750);
  assert.deepEqual(changedCatalog.wallet(historical),beforeMigration);
  assert.deepEqual(currentEconomy.wallet(historical),beforeMigration);
  const once = structuredClone(historical);
  changedCatalog.normalizeEconomy(historical);
  assert.deepEqual(historical,once);
  assert(!changedCatalog.purchase(historical,'lantern-cloak',50));
  assert(changedCatalog.canUndo(historical,historical.log[0]));
  const offersApi = await import(moduleUrl('guild-offers-921.js',{
    'kael-contracts.js':moduleUrl('kael-contracts.js'),'oracle-921.js':moduleUrl('oracle-921.js'),
  }));
  const board = {quests:[],log:[],economy:{visits:[]}};
  offersApi.normalizeGuildOffers(board);
  assert(offersApi.postAuthoredKaelOffer(board,'learn','test'));
  assert(offersApi.postAuthoredKaelOffer(board,'learn','test'));
  assert.equal(board.guildOffers.pending.length,1);
  assert.equal(board.economy.visits.length,0);
  assert.equal(offersApi.authoredOfferState(board,'learn'),'pending');
  const id = offersApi.authoredOfferId('learn');
  assert(offersApi.acceptGuildOffer(board,id));
  assert(!offersApi.acceptGuildOffer(board,id));
  assert.equal(offersApi.authoredOfferState(board,'learn'),'accepted');
  assert.equal(board.log.length,0);
  board.log.push({id});
  assert.equal(offersApi.authoredOfferState(board,'learn'),'completed');
  const {normalizeLocalWorld,rememberConversation} = await import(moduleUrl('living-world-921.js',{
    ...campaignDeps,'authored-campaign-921.js':moduleUrl('authored-campaign-921.js',campaignDeps),
    'first-journey-interludes-921.js':moduleUrl('first-journey-interludes-921.js'),'living-world-data-921.js':moduleUrl('living-world-data-921.js'),
  }));
  assert(!rememberConversation(restored,'kael','IX.K.G01'));
  assert(!rememberConversation(restored,'ambient','IX.A02'));
  assert(rememberConversation(restored,'rovan','IX.R.G01'));
  assert(rememberConversation(restored,'rovan','IX.R.G03'));
  assert.deepEqual(normalizeLocalWorld(JSON.parse(JSON.stringify(restored))).npcs.rovan.recent,['IX.R.G03','IX.R.G01']);
  const {resolveCouncil} = await load('council-921.js');
  const ballot = (kael,morrigan,edran,veyra) => ({kael,morrigan,edran,veyra});
  const feasible = ['free','crown','pact'];
  for (const ending of feasible) {
    assert.deepEqual(resolveCouncil({feasible,first:ballot(ending,ending,ending,null)}),{ending,round:1});
  }
  const first = ballot('free','crown','pact',null);
  assert.deepEqual(resolveCouncil({feasible,first,preference:'pact'}).finalists,['pact','crown']);
  assert.deepEqual(resolveCouncil({feasible,first,second:ballot('crown','free','crown','free')}),{ending:'free',round:2,fallback:true});
  assert.deepEqual(resolveCouncil({feasible,first,second:ballot('crown','crown','crown',null)}),{ending:'crown',round:2,fallback:false});
  assert.throws(() => resolveCouncil({feasible:['free'],first}));
  console.log('OK: '+endings+' terminal states after branch convergence, stale actions, secret gates, journal, rotation and three council outcomes');
})().catch(error => {console.error(error);process.exitCode=1;});
