"""Integrated browser journeys from the real archive, UI and offline worker."""
import argparse
import json
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
parser.add_argument('snapshot',type=Path)
parser.add_argument('--screens',type=Path)
args=parser.parse_args()
url=args.url.rstrip('/')+'/'
if args.screens:args.screens.mkdir(parents=True,exist_ok=True)
read="""() => new Promise((resolve,reject)=>{
 const r=indexedDB.open('pathfinder-archive-v1');r.onerror=()=>reject(r.error);
 r.onsuccess=()=>{const db=r.result,req=db.transaction('snapshots').objectStore('snapshots').get('current');
 req.onsuccess=()=>{db.close();resolve(req.result.data)};};
})"""
seed="""record=>new Promise((resolve,reject)=>{
 const r=indexedDB.open('pathfinder-archive-v1',1);
 r.onupgradeneeded=()=>r.result.createObjectStore('snapshots');
 r.onerror=()=>reject(r.error);
 r.onsuccess=()=>{const db=r.result,tx=db.transaction('snapshots','readwrite');
 tx.objectStore('snapshots').put(record,'current');tx.oncomplete=()=>{db.close();resolve()};tx.onabort=()=>reject(tx.error);};
})"""

def shot(q,name):
    if args.screens:q.screenshot(path=args.screens/f'{name}.png')

def start(q):
    q.locator('#startContinue').click()
    expect(q.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')

def hall(q):
    q.locator('[data-tab=world]').click()
    q.locator('[data-dest=guild]').click()
    expect(q.locator('#world')).to_have_attribute('data-location','hall')

def settle(q):
    q.locator('[data-hotspot=board]').click()
    board=q.locator('#guildBoard')
    shot(q,'tablica-przed-przyjeciem')
    board.locator('.noticeboard-slip').first.click()
    detail=q.locator('#contractDetail')
    shot(q,'szczegoly-kontraktu')
    detail.get_by_role('button',name='Przyjmij kontrakt').click()
    expect(detail).to_be_hidden()
    after=q.evaluate(read)
    completed=after['quests'][-1]
    assert completed['id'] not in {row['id'] for row in after['log']}
    board.locator('#guildBoardClose').click()
    q.locator('[data-tab=journal]').click()
    shot(q,'dziennik-aktywny-kontrakt')
    q.get_by_role('button',name='Odbierz nagrodę').click()
    expect(q.get_by_role('button',name='Cofnij ukończenie')).to_be_visible()
    result=q.evaluate(read)
    assert len(result['log'])==len(after['log'])+1
    assert result['log'][-1]['id']==completed['id'] and result['log'][-1]['xp']==completed['xp']
    return result

def story_step(dialog):
    next_page=dialog.get_by_role('button',name='Następna strona',exact=True)
    while next_page.is_visible() and next_page.is_enabled():next_page.click()
    dialog.get_by_role('button',name='Dalej',exact=True).click()

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium')
    def page(**options):
        q=browser.new_page(viewport={'width':869,'height':400},reduced_motion='reduce',**options)
        q.set_default_timeout(8000)
        q.on('dialog',lambda d:d.accept())
        return q

    q=page(service_workers='block')
    q.goto(url);start(q)
    ui=q.locator('#characterCreator')
    shot(q,'A-wprowadzenie')
    ui.get_by_role('button',name='Stwórz postać').click()
    ui.get_by_label('Imię lub pseudonim').fill('Wędrowiec RC')
    ui.get_by_role('button',name='Wybierz portret').click()
    ui.get_by_role('button',name='Dalej').click()
    ui.get_by_label('Moja dotychczasowa droga').fill('Fikcyjna droga przed grą.')
    ui.get_by_role('button',name='Dalej').click()
    ui.get_by_role('button',name='Pomiń etap').click()
    ui.get_by_role('button',name='Przybądź do Ostatniej Latarni').click()
    prologue=q.locator('dialog.authored-scene[open]')
    expect(prologue).to_have_attribute('data-scene','I.00')
    story_step(prologue)
    expect(prologue).to_have_attribute('data-position','0:1')
    shot(q,'A-prolog')
    q.keyboard.press('Escape')
    q.locator('[data-hotspot=kael]').click()
    dialog=q.locator('dialog[open]').last
    expect(dialog).to_be_visible()
    shot(q,'A-kael')
    q.keyboard.press('Escape')
    result=settle(q)
    q.locator('[data-tab=character]').click()
    expect(q.locator('#hero')).to_contain_text(str(result['log'][-1]['xp'])+' / 100 EXP')
    shot(q,'A-rozwoj')
    print('PASS A: fresh startup, creator/Origins, I.00, Kael, accepted and settled contract, EXP on character sheet',flush=True)
    q.close()

    q=page(service_workers='block')
    value=json.loads(args.snapshot.read_text())
    legacy=value['data']
    time=1_701_234_567_000
    legacy['log']+= [dict(id=f'old-rc-{i}',name='Rozliczony fikcyjny kontrakt',stat=i,extra=[],xp=30,guildGold=30,time=time-i) for i in range(4)]
    legacy['economy']=dict(version=3,purchases=[dict(id='traveller-cloak',paidGold=100,time=time)],
        visits=[],equipped='traveller-cloak',campaignAwards=[],legacyCampaignIds=[])
    legacy['rituals']=[dict(id='ritual-rc',name='Syntetyczny rytuał',stat=2,xp=8,paused=False,days=[1,3,5],extra=[])]
    legacy['campaigns']=[dict(id='campaign-rc',name='Fikcyjna kampania osobista',description='Scenariusz QA',
        status='active',steps=[dict(name='Etap kontrolny',done=True)],history=[])]
    legacy['beasts']=[dict(id='qa-beast',name='Cień ćwiczebny',description='Syntetyczne stworzenie',
        status='active',threat=1,abilities='',weaknesses='',history=[])]
    q.goto(url+'version.json');q.evaluate(seed,value)
    q.goto(url);start(q)
    expect(q.locator('#characterCreator')).to_have_count(0)
    before=q.evaluate(read)
    expect(q.locator('#hudGold')).to_have_text('20')
    q.locator('[data-tab=character]').click()
    q.locator('[data-cview=story]').click()
    q.get_by_role('button',name='Edytuj Kartę Wędrowca').click()
    ui=q.locator('#characterCreator')
    ui.get_by_role('button',name='Wybierz portret').click()
    ui.get_by_role('button',name='Dalej').click()
    ui.get_by_label('Moja dotychczasowa droga').fill('Fikcyjny wpis RC. '*35)
    ui.get_by_role('button',name='Dalej').click()
    ui.get_by_role('button',name='Pomiń etap').click()
    ui.get_by_role('button',name='Zapisz Kartę Wędrowca').click()
    expect(ui).to_have_count(0)
    after=q.evaluate(read)
    for key in ('economy','log','quests','rituals','campaigns','authoredCampaign','beasts'):
        assert before.get(key)==after.get(key),key
    origins=q.locator('#originsPanel')
    origins.get_by_role('button',name='Następna').click()
    expect(origins.locator('.view-page-controls')).to_contain_text('Strona 2')
    q.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
    expect(origins.locator('.view-page-controls')).to_contain_text('Strona 2')
    q.locator('[data-tab=history]').click()
    expect(q.locator('[data-book=world]')).to_be_visible()
    q.locator('[data-book=world]').click()
    shot(q,'B-kronika')
    q.locator('[data-tab=bestiary]').click()
    expect(q.locator('#beasts')).to_contain_text('Cień ćwiczebny')
    hall(q)
    q.get_by_role('button',name='Spotkania w Gildii').click()
    q.get_by_role('button',name='Wznów kampanię').click()
    prologue=q.locator('dialog.authored-scene[open]')
    expect(prologue).to_have_attribute('data-scene',str(before['authoredCampaign']['sceneId']))
    completed=q.evaluate('''async value=>{
      const {campaignGraph}=await import('./authored-campaign-data-921.js');
      const {firstJourneyGraph}=await import('./first-journey-921.js');
      const {advanceCampaign,campaignMenu,recordedCampaign}=await import('./authored-campaign-921.js');
      const journey=value.authoredCampaign;
      const {scenes}=(journey.graphVersion===1?campaignGraph:firstJourneyGraph);
      const distance=new Map([['book-three-end',0]]);
      for(let changed=true;changed;){
        changed=false;
        for(const [id,scene] of Object.entries(scenes)){
          const next=Math.min(...scene.choices.map(edge=>(distance.get(edge.to)??Infinity)+1));
          if(next<(distance.get(id)??Infinity)){distance.set(id,next);changed=true;}
        }
      }
      const counts=new Map(),days=new Set();
      for(let i=0;i<1200&&journey.sceneId!=='book-three-end';i++){
        const {id,scene,choices}=campaignMenu(journey);
        days.add(scene.day);
        const expected={line:journey.line,length:journey.trail.length};
        if(journey.line<scene.lines.length-1){if(!advanceCampaign(value,expected))throw Error(id);continue;}
        const candidates=choices.filter(edge=>!edge.locked).sort((a,b)=>
          ((distance.get(a.to)??999)+(counts.get(id+a.id)??0)*10)-
          ((distance.get(b.to)??999)+(counts.get(id+b.id)??0)*10));
        const choice=id==='III.01'?candidates.find(edge=>edge.id==='join'):candidates[0];
        if(!choice||!advanceCampaign(value,expected,choice.id))throw Error(id);
        counts.set(id+choice.id,(counts.get(id+choice.id)??0)+1);
      }
      return {id:journey.sceneId,days:[...days],chronicle:recordedCampaign(journey).at(-1)?.day};
    }''',before)
    assert completed['id']=='book-three-end' and completed['chronicle']==14,completed
    assert completed['days']==list(range(8,15)),completed
    print('PASS B: legacy archive, Origins edit, continuity of progress/economy/inventory and saved scene, Chronicle and bestiary, joined Book III through day 14',flush=True)
    q.close()

    q=page(service_workers='block')
    q.goto(url+'version.json')
    q.evaluate("""()=>{
      const time=Date.now()-86400000;
      localStorage.setItem('pathfinder-v01',JSON.stringify({quests:[],log:Array.from({length:3},(_,i)=>
        ({id:'rc'+i,name:'Syntetyczny kontrakt',stat:0,extra:[],xp:30,guildGold:30,time:time-i}))}));
    }""")
    q.goto(url);start(q);hall(q)
    result=settle(q)
    earned=result['log'][-1]['guildGold']
    assert earned>=10
    q.locator('[data-tab=world]').click()
    q.locator('[data-hotspot=market]').click()
    q.locator('[data-hotspot=rovan]').click()
    npc=q.locator('dialog.npc-conversation')
    more=npc.get_by_role('button',name='Następna strona')
    while more.is_visible() and more.is_enabled():more.click()
    npc.get_by_role('button',name='Otwórz sklep',exact=True).click()
    store=q.locator('#guildMerchant')
    store.get_by_role('button',name='Kup · 100 złota',exact=True).click()
    expect(store.get_by_role('button',name='Posiadany')).to_be_disabled()
    shot(q,'D-kram')
    q.keyboard.press('Escape');q.keyboard.press('Escape')
    q.locator('[data-tab=character]').click();q.locator('[data-cview=equipment]').click()
    q.get_by_role('button',name='Płaszcz Wędrowca',exact=True).click()
    q.get_by_role('button',name='Załóż',exact=True).click()
    expect(q.get_by_role('button',name='Zdejmij',exact=True)).to_be_visible()
    q.reload();start(q)
    expect(q.locator('#hudGold')).to_have_text(str(90+earned-100))
    archived=q.evaluate(read)
    assert archived['economy']['equipped']=='traveller-cloak' and len(archived['economy']['purchases'])==1
    assert archived['log']==result['log']
    hall(q);q.locator('[data-hotspot=market]').click();q.locator('[data-hotspot=rovan]').click()
    npc=q.locator('dialog.npc-conversation')
    more=npc.get_by_role('button',name='Następna strona')
    while more.is_visible() and more.is_enabled():more.click()
    npc.get_by_role('button',name='Otwórz sklep',exact=True).click()
    expect(q.locator('#guildMerchant').get_by_role('button',name='Posiadany')).to_be_disabled()
    print('PASS D: accepted and settled contract funds the purchase, equip, restart, owned disabled and ledger agreement',flush=True)
    q.close()

    q=page(accept_downloads=True)
    q.goto(url);start(q)
    q.get_by_role('button',name='Pomiń na razie').click()
    q.wait_for_function('() => navigator.serviceWorker.controller !== null')
    q.context.set_offline(True)
    q.reload();start(q);hall(q)
    q.locator('[data-hotspot=archive]').click()
    q.locator('[data-hotspot=edran]').click()
    q.get_by_role('button',name='Opowiedz o swojej drodze').click()
    workspace=q.locator('.chronicler-workspace')
    workspace.locator('textarea').fill('Prywatny fikcyjny szkic RC.')
    shot(q,'E-szkic-offline')
    workspace.get_by_role('button',name='Wróć do rozmowy').click()
    q.keyboard.press('Escape')
    q.locator('#settingsOpen').click()
    q.locator('[data-settings-open=backup]').click()
    q.locator('#export').click()
    password=q.locator('dialog[open] input[type=password]')
    expect(password).to_have_count(2)
    for field in password.all():field.fill('Synthetic-QA-backup-password')
    with q.expect_download() as download:
        q.get_by_role('button',name='Zatwierdź',exact=True).click()
    exported=download.value.path()
    assert json.loads(exported.read_text())['schema']=='pathfinder-encrypted-v1'
    q.locator('[data-settings-next]').click()
    control=q.locator('#import')
    before=q.evaluate(read)
    control.set_input_files({'name':'invalid.json','mimeType':'application/json','buffer':b'broken'})
    expect(control).to_be_enabled()
    assert q.evaluate(read)==before
    control.set_input_files(exported)
    expect(password).to_have_count(1)
    password.fill('Synthetic-QA-backup-password')
    q.get_by_role('button',name='Zatwierdź',exact=True).click()
    expect(control).to_be_enabled()
    assert q.evaluate(read)==before
    wire=[]
    q.on('request',lambda request:wire.append(request.url))
    q.context.set_offline(False)
    q.wait_for_function("() => navigator.onLine")
    assert not any('/v1/chronicle/report' in uri for uri in wire)
    assert 'Prywatny fikcyjny szkic RC.' in q.evaluate("localStorage.getItem('pathfinder-chronicler-draft-v1')")
    print('PASS E: actual service-worker offline reload, draft, encrypted backup, invalid import, restore and no auto-send',flush=True)
