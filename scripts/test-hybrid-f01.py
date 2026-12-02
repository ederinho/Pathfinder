"""Hybrid F01 through the game's own onboarding, character card and equipment."""
import sys
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

url='http://127.0.0.1:8287/'
shots=Path(sys.argv[1])
read="""() => new Promise((resolve,reject)=>{
 const r=indexedDB.open('pathfinder-archive-v1');r.onerror=()=>reject(r.error);
 r.onsuccess=()=>{const db=r.result;const g=db.transaction('snapshots').objectStore('snapshots').get('current');
 g.onsuccess=()=>{db.close();resolve(g.result.data)};};
})"""
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium')
 for width,height in [(640,360),(869,400)]:
  context=browser.new_context(viewport={'width':width,'height':height},reduced_motion='reduce',service_workers='block')
  page=context.new_page()
  errors=[]
  page.on('pageerror',lambda error:errors.append(str(error)))
  page.goto(url)
  page.locator('#startContinue').click()
  creator=page.locator('#characterCreator')
  creator.get_by_role('button',name='Stwórz postać').click()
  creator.get_by_label('Imię lub pseudonim').fill('Wędrowiec F01')
  creator.get_by_role('button',name='Sylwetka 2D').click()
  creator.get_by_role('button',name='Sylwetka — następny wariant').click()
  creator.get_by_role('button',name='Wygląd',exact=True).click()
  creator.get_by_role('button',name='Twarz — następny wariant').click()
  creator.get_by_role('button',name='Fryzura',exact=True).click()
  creator.get_by_role('button',name='Fryzura — następny wariant').click()
  creator.get_by_role('button',name='Kolor włosów i zarostu — następny wariant').click()
  expect(creator.get_by_text('Czarny',exact=True)).to_be_visible()
  expect(creator.locator('canvas[data-layers]')).to_have_attribute('data-layers','base face hair')
  expect(creator.locator('canvas[data-layers]')).to_have_attribute('data-hybrid-body','F01')
  assert creator.evaluate("""d => [...d.querySelectorAll('button,select')].every(e=>{
    const r=e.getBoundingClientRect();return r.top>=0&&r.left>=0&&r.right<=innerWidth+.5&&r.bottom<=innerHeight+.5;
  })""")
  before=page.evaluate(read)
  page.screenshot(path=shots/f'{width}-01-kreator.png')
  creator.get_by_role('button',name='Dalej').click()
  expect(creator.get_by_text('Strój początkowy',exact=True)).to_be_visible()
  creator.get_by_role('button',name='Strój — następny wariant').click()
  creator.get_by_role('button',name='Strój — następny wariant').click()
  expect(creator.get_by_text('Strój z kamizelką',exact=True)).to_be_visible()
  creator.get_by_role('button',name='Dalej').click()
  name=creator.get_by_label('Imię Wędrowca')
  name.fill('   ')
  creator.get_by_role('button',name='Zatwierdź tożsamość').click()
  expect(creator.get_by_role('alert')).to_be_visible()
  assert page.evaluate(read)['profile']==before['profile']
  name.fill('  Żagiew F01  ')
  creator.get_by_role('button',name='Poprzedni etap').click()
  expect(creator.get_by_text('Strój z kamizelką',exact=True)).to_be_visible()
  creator.get_by_role('button',name='Dalej').click()
  expect(name).to_have_value('  Żagiew F01  ')
  creator.get_by_role('button',name='Zapisz szkic i wyjdź').click()
  page.reload()
  page.locator('#startContinue').click()
  creator.get_by_role('button',name='Sylwetka 2D').click()
  expect(name).to_have_value('  Żagiew F01  ')
  assert creator.evaluate('''d => d.scrollHeight===d.clientHeight && d.scrollWidth===d.clientWidth &&
    [...d.querySelectorAll('button,input')].filter(e=>e.getClientRects().length).every(e=>{
      const r=e.getBoundingClientRect();
      return r.x>=0&&r.right<=innerWidth+.5&&r.y>=0&&r.bottom<=innerHeight+.5;
    })''')
  canvas=creator.locator('canvas[data-layers]')
  expect(canvas).to_have_attribute('data-hybrid-body','F01')
  expect(canvas).to_have_attribute('data-layers','base face vest boots hair')
  page.screenshot(path=shots/f'{width}-F01-TOZSAMOSC.png')
  name.press('Enter')
  expect(creator).to_have_count(0)
  expect(page.locator('dialog.authored-scene[open]')).to_have_attribute('data-scene','I.00')
  saved=page.evaluate(read)
  assert saved['profile']['name']=='Żagiew F01'
  assert saved['profile']['hybrid']=={'body':'F01','face':'FACE-02','hair':'HAIR-02','beard':None,'hairColor':'black','starterOutfit':'vest'}
  for key in ('log','quests','economy'): assert saved[key]==before[key]
  page.reload()
  page.locator('#startContinue').click()
  expect(creator).to_have_count(0)
  assert page.evaluate(read)['profile']==saved['profile']
  context.close()

  context=browser.new_context(viewport={'width':width,'height':height},reduced_motion='reduce',service_workers='block')
  page=context.new_page()
  page.on('pageerror',lambda error:errors.append(str(error)))
  page.goto(url+'version.json')
  page.evaluate("""hybrid=>{
    let time=Date.now()-86400000;
    let profile={name:'Wędrowiec QA',archetype:'guardian'};
    localStorage.setItem('pathfinder-v01',JSON.stringify({profile,quests:[],
      log:Array.from({length:4},(_,i)=>({id:'f01-fixture-'+i,name:'Kontrakt QA',xp:40,stat:0,extra:[],guildGold:30,time:time+i})),
      economy:{version:3,campaignAwards:[],legacyCampaignIds:[],purchases:[{id:'traveller-cloak',time,paidGold:100}],visits:[],equipped:null}}));
    localStorage.setItem('pathfinder-f01-fixture',JSON.stringify(hybrid));
  }""",saved['profile']['hybrid'])
  page.goto(url)
  page.locator('#startContinue').click()
  page.locator('[data-tab=character]').click()
  expect(page.locator('#profile img.character-portrait')).to_be_visible()
  record=page.evaluate(read)
  assert 'hybrid' not in record['profile'] and record['profile']['archetype']=='guardian'
  page.evaluate("""async () => {
    const {openArchive,queueArchive}=await import('./archive-921.js');
    const data=await openArchive();
    data.profile.hybrid=JSON.parse(localStorage.getItem('pathfinder-f01-fixture'));
    await queueArchive(data);
  }""")
  page.reload()
  page.locator('#startContinue').click()
  page.locator('[data-tab=character]').click()
  outline=page.locator('#profile canvas[data-layers]')
  expect(outline).to_have_attribute('data-layers','base face vest boots hair')
  page.screenshot(path=shots/f'{width}-02-karta.png')
  page.locator('[data-cview=equipment]').click()
  page.get_by_role('button',name='Płaszcz Wędrowca',exact=True).click()
  page.get_by_role('button',name='Załóż',exact=True).click()
  gear=page.locator('#equipmentList canvas[data-layers]')
  expect(gear).to_have_attribute('data-layers','cloakBack base face vest boots cloakFront hair')
  page.screenshot(path=shots/f'{width}-03-zalozony-plaszcz.png')
  stored=page.evaluate(read)
  assert stored['economy']['equipped']=='traveller-cloak'
  assert stored['economy']['purchases']==record['economy']['purchases'] and stored['log']==record['log']
  page.reload()
  page.locator('#startContinue').click()
  page.locator('[data-tab=character]').click()
  expect(outline).to_have_attribute('data-layers','cloakBack base face vest boots cloakFront hair')
  page.locator('[data-cview=equipment]').click()
  page.get_by_role('button',name='Płaszcz Wędrowca · założony',exact=True).click()
  page.get_by_role('button',name='Zdejmij',exact=True).click()
  expect(gear).to_have_attribute('data-layers','base face vest boots hair')
  assert not errors,errors
  print(f'PASS {width}×{height}: creator, actual card, legacy migration, equipment commit and restart',flush=True)
  context.close()
 page=browser.new_page()
 page.goto(url+'version.json')
 report=page.evaluate("""async () => {
  const {hybridBodies}=await import('./hybrid-catalog-921.js');
  const {cleanHybrid,hybridLayers,hybridFigure,hybridPortrait}=await import('./hybrid-character-921.js');
  const body=hybridBodies.F01, look=cleanHybrid({body:'F01',face:'FACE-02',hair:'HAIR-02'});
  const require=(condition,message)=>{if(!condition)throw Error(message);};
  require(cleanHybrid({body:'F01',face:'FACE-03',beard:'BEARD-01'}).face===null,'foreign face');
  require(hybridLayers(look,{belt:'BELT-01',cloakFront:'CLOAK-01-FRONT'}).length===3,'foreign belt or unpaired cloak');
  require(hybridLayers({body:'M02'},{gloves:'GLOVES-01',cloak:'CLOAK-01'}).length===1,'F01-only gear on M02');
  const choices=[
   ...Object.entries(body.slots).flatMap(([slot,options])=>Object.keys(options).map(id=>[slot,id])),
   ['cloak','CLOAK-01'],
  ];
  const paths=new Set();
  async function render(identity,gear){
   const canvas=hybridFigure(identity,gear);
   while(canvas.hasAttribute('aria-busy'))await new Promise(resolve=>requestAnimationFrame(resolve));
   require(canvas.dataset.layers && canvas.width===1024&&canvas.height===1536,'render failed');
   canvas.width=0;
  }
  for(const [slot,id] of choices){
   const identity=slot==='face'||slot==='hair'?{...look,[slot]:id}:look;
   const layers=hybridLayers(identity,{[slot]:id});
   const expected=slot==='cloak'?Object.values(body.cloaks[id]):[body.slots[slot][id]].flat();
   for(const path of expected){
    require(layers.some(([,candidate])=>candidate===path),'missing '+path);
    paths.add(path);
    const image=new Image();
    image.src=path;
    await image.decode();
    require(image.width===1024&&image.height===1536,'dimensions '+path);
    const canvas=document.createElement('canvas');
    [canvas.width,canvas.height]=body.canvas;
    const context=canvas.getContext('2d');
    context.drawImage(image,0,0);
    const pixels=context.getImageData(0,0,1024,1536).data;
    require(pixels.some((v,i)=>i%4===3&&v>0)&&pixels.some((v,i)=>i%4===3&&v===0),'alpha '+path);
    canvas.width=0;
   }
   await render(identity,{[slot]:id});
  }
  let combinations=0;
  const optional=choices.filter(([role])=>!['face','hair','shirt','vest','armor'].includes(role));
  for (const face of [null,...Object.keys(body.slots.face)])
   for (const hair of [null,...Object.keys(body.slots.hair)])
    for(const torso of [{},{shirt:'SHIRT-01'},{vest:'VEST-01'},{shirt:'SHIRT-01',vest:'VEST-01'},{armor:'ARMOR-01',shirt:'SHIRT-01',vest:'VEST-01'}]){
     const identity={body:'F01',face,hair};
     for(let mask=0;mask<2**optional.length;mask++){
      const gear={...torso,...Object.fromEntries(optional.filter((_,index)=>mask&(1<<index)))};
      const layers=hybridLayers(identity,gear);
      const roles=layers.map(([role])=>role);
      require(roles.filter(role=>role==='gloves').length===(gear.gloves?2:0),'glove pair');
      require(roles[0]===(gear.cloak?'cloakBack':'base')&&roles.includes('cloakFront')===Boolean(gear.cloak),'cloak order');
      require(!gear.armor||(roles.includes('armor')&&!roles.includes('shirt')&&!roles.includes('vest')),'armor exclusion');
      require(layers.every(([,path])=>path.includes('/F01/')),'mixed silhouettes');
      combinations++;
     }
     await render(identity,{...torso,...Object.fromEntries(optional)});
    }
  for(const bodyId of ['F01','M02']){
   const portrait=hybridPortrait(cleanHybrid({body:bodyId}),'traveller-cloak');
   while(portrait.hasAttribute('aria-busy'))await new Promise(resolve=>requestAnimationFrame(resolve));
   require(portrait.dataset.layers?.startsWith('cloakBack base')&&portrait.dataset.layers.includes('cloakFront'),'owned cloak '+bodyId);
   portrait.width=0;
  }
  return {overlays:paths.size,combinations};
 }""")
 assert report=={'overlays':16,'combinations':5120},report
 print('PASS 16 rendered overlays, 5120 layer combinations, 40 complete renders and silhouette-specific gear')
