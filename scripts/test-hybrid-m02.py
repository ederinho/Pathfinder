"""Hybrid M02 through the game's own onboarding, character card and equipment."""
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
  creator.get_by_label('Imię lub pseudonim').fill('Wędrowiec M02')
  creator.get_by_role('button',name='Lustro Wędrowca').click()
  creator.get_by_role('button',name='Wygląd',exact=True).click()
  creator.get_by_role('button',name='Twarz — następny wariant').click()
  creator.get_by_role('button',name='Fryzura',exact=True).click()
  creator.get_by_role('button',name='Fryzura — następny wariant').click()
  creator.get_by_role('button',name='Zarost',exact=True).click()
  for _ in range(2):
   creator.get_by_role('button',name='Zarost — następny wariant').click()
  creator.get_by_role('button',name='Kolor włosów i zarostu — następny wariant').click()
  expect(creator.get_by_text('Czarny',exact=True)).to_be_visible()
  expect(creator.locator('canvas[data-layers]')).to_have_attribute('data-layers','base face beard hair')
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
  name.fill('  Żagiew M02  ')
  creator.get_by_role('button',name='Poprzedni etap').click()
  expect(creator.get_by_text('Strój z kamizelką',exact=True)).to_be_visible()
  creator.get_by_role('button',name='Dalej').click()
  expect(name).to_have_value('  Żagiew M02  ')
  creator.get_by_role('button',name='Zapisz szkic i wyjdź').click()
  page.reload()
  page.locator('#startContinue').click()
  creator.get_by_role('button',name='Lustro Wędrowca').click()
  expect(name).to_have_value('  Żagiew M02  ')
  assert creator.evaluate('''d => d.scrollHeight===d.clientHeight && d.scrollWidth===d.clientWidth &&
    [...d.querySelectorAll('button,input')].filter(e=>e.getClientRects().length).every(e=>{
      const r=e.getBoundingClientRect();
      return r.x>=0&&r.right<=innerWidth+.5&&r.y>=0&&r.bottom<=innerHeight+.5;
    })''')
  canvas=creator.locator('canvas[data-layers]')
  expect(canvas).to_have_attribute('data-hybrid-body','M02')
  expect(canvas).to_have_attribute('data-layers','base face vest boots beard hair')
  page.screenshot(path=shots/f'{width}-M02-TOZSAMOSC.png')
  name.press('Enter')
  expect(creator).to_have_count(0)
  expect(page.locator('dialog.authored-scene[open]')).to_have_attribute('data-scene','I.00')
  saved=page.evaluate(read)
  assert saved['profile']['name']=='Żagiew M02'
  assert saved['profile']['hybrid']=={'body':'M02','face':'FACE-02','hair':'HAIR-02','beard':'BEARD-02','hairColor':'black','starterOutfit':'vest'}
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
      log:Array.from({length:4},(_,i)=>({id:'m02-fixture-'+i,name:'Kontrakt QA',xp:40,stat:0,extra:[],guildGold:30,time:time+i})),
      economy:{version:3,campaignAwards:[],legacyCampaignIds:[],purchases:[{id:'traveller-cloak',time,paidGold:100}],visits:[],equipped:null}}));
    localStorage.setItem('pathfinder-m02-fixture',JSON.stringify(hybrid));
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
    data.profile.hybrid=JSON.parse(localStorage.getItem('pathfinder-m02-fixture'));
    await queueArchive(data);
  }""")
  page.reload()
  page.locator('#startContinue').click()
  page.locator('[data-tab=character]').click()
  outline=page.locator('#profile canvas[data-layers]')
  expect(outline).to_have_attribute('data-layers','base face vest boots beard hair')
  page.screenshot(path=shots/f'{width}-02-karta.png')
  page.locator('[data-cview=equipment]').click()
  page.get_by_role('button',name='Płaszcz Wędrowca',exact=True).click()
  page.get_by_role('button',name='Załóż',exact=True).click()
  gear=page.locator('#equipmentList canvas[data-layers]')
  expect(gear).to_have_attribute('data-layers','cloakBack base face vest boots cloakFront beard hair')
  page.screenshot(path=shots/f'{width}-03-zalozony-plaszcz.png')
  stored=page.evaluate(read)
  assert stored['economy']['equipped']=='traveller-cloak'
  assert stored['economy']['purchases']==record['economy']['purchases'] and stored['log']==record['log']
  page.reload()
  page.locator('#startContinue').click()
  page.locator('[data-tab=character]').click()
  expect(outline).to_have_attribute('data-layers','cloakBack base face vest boots cloakFront beard hair')
  page.locator('[data-cview=equipment]').click()
  page.get_by_role('button',name='Płaszcz Wędrowca · założony',exact=True).click()
  page.get_by_role('button',name='Zdejmij',exact=True).click()
  expect(gear).to_have_attribute('data-layers','base face vest boots beard hair')
  assert not errors,errors
  print(f'PASS {width}×{height}: creator, actual card, legacy migration, equipment commit and restart',flush=True)
  context.close()
 page=browser.new_page()
 page.goto(url+'version.json')
 count=page.evaluate("""async ()=>{
  const {hybridBodies}=await import('./hybrid-catalog-921.js');
  const {cleanHybrid,hybridIdentityOptions,hybridLayers,hybridPortrait,hybridFigure}=await import('./hybrid-character-921.js');
  const look=cleanHybrid({body:'M02'});
  const body=hybridBodies.M02, seen=new Set();
  for(const [role,options] of Object.entries(body.slots))for(const [id,path] of Object.entries(options)){
    const pairs=hybridLayers({...look,...(['face','hair','beard'].includes(role)?{[role]:id}:{})},{[role]:id});
    if(!pairs.some(([r,p])=>r===role&&p===path))throw Error(id);
    const image=new Image();image.src=path;await image.decode();
    if(image.width!==1024||image.height!==1536)throw Error(id);
    const c=document.createElement('canvas');c.width=1024;c.height=1536;
    const ctx=c.getContext('2d');ctx.drawImage(image,0,0);
    if(!ctx.getImageData(0,0,1024,1536).data.some((alpha,index)=>index%4===3&&alpha>0))throw Error(id);
    seen.add(id);
  }
  const dressed=hybridLayers(look,{armor:'ARMOR-01',shirt:'SHIRT-01',vest:'VEST-01'}).map(x=>x[0]);
  if(!dressed.includes('armor')||dressed.includes('shirt')||dressed.includes('vest'))throw Error('armor');
  const armor=hybridFigure(look,{armor:'ARMOR-01',shirt:'SHIRT-01',vest:'VEST-01',boots:'BOOTS-01'});
  while(armor.hasAttribute('aria-busy'))await new Promise(resolve=>requestAnimationFrame(resolve));
  if(!armor.dataset.layers.includes('armor boots')||!armor.getContext('2d').getImageData(512,600,1,1).data[3])throw Error('armor rendered');
  let combinations=0;
  for(const face of [null,...hybridIdentityOptions(look,'face')])
   for(const hair of [null,...hybridIdentityOptions(look,'hair')])
    for(const beard of [null,...hybridIdentityOptions(look,'beard')]){
     const order=hybridLayers({body:'M02',face,hair,beard});
     if(order[0][0]!=='base'||order.length!==1+Number(!!face)+Number(!!hair)+Number(!!beard))throw Error('order');
     const canvas=hybridPortrait({body:'M02',face,hair,beard});
     while(canvas.hasAttribute('aria-busy'))await new Promise(resolve=>requestAnimationFrame(resolve));
     if(!canvas.dataset.layers || !canvas.getContext('2d').getImageData(512,600,1,1).data[3])throw Error('render');
     canvas.width=0;
     combinations++;
    }
  return [seen.size,combinations];
 }""")
 assert count==[19,48],count
 print('PASS 19 decoded, registered and nonempty overlays, 48 rendered identity combinations and exclusive armor')
