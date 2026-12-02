"""Exercise the character, XP ledger, Rovan and equipment in Chromium."""
import argparse
from pathlib import Path
import re

from playwright.sync_api import expect, sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
parser.add_argument('--screens',type=Path)
args=parser.parse_args()
if args.screens:
    args.screens.mkdir(parents=True,exist_ok=True)
origin=args.url.rstrip('/')+'/'
read="""() => new Promise((resolve,reject)=>{
 const r=indexedDB.open('pathfinder-archive-v1');r.onerror=()=>reject(r.error);
 r.onsuccess=()=>{const db=r.result;const g=db.transaction('snapshots').objectStore('snapshots').get('current');
 g.onsuccess=()=>{db.close();resolve(g.result.data)};};
})"""
fail_next="""() => {
 const put=IDBObjectStore.prototype.put;
 IDBObjectStore.prototype.put=function(...args){
  IDBObjectStore.prototype.put=put;
  throw new DOMException('synthetic failure','QuotaExceededError');
 };
}"""

def shot(q, step, w, h, root='#character'):
    surface=q.locator(root)
    outside=surface.evaluate("""node=>{
      const limit=node.getBoundingClientRect();
      return [...node.querySelectorAll('button,progress,h2,h3,small')].filter(e=>e.getClientRects().length).filter(e=>{
        const r=e.getBoundingClientRect();return r.right>innerWidth+1 || r.bottom>Math.min(innerHeight,limit.bottom)+1;
      }).map(e=>e.textContent);
    }""")
    assert not outside,(w,h,step,outside)
    if args.screens:q.screenshot(path=args.screens/f'{w}x{h}-{step}.png')

def start(q):
    q.locator('#startContinue').click()
    skip=q.get_by_role('button',name='Pomiń na razie')
    if skip.is_visible():
        skip.click()
        expect(q.locator('#characterCreator')).to_have_count(0)

def tab(q, name):
    q.locator(f'[data-cview={name}]').click()

def seed(q, kind):
    q.goto(origin+'version.json')
    q.evaluate("""kind=>{
      const time=Date.now()-86400000;
      const contracts=kind==='full'?50:4;
      const log=Array.from({length:contracts},(_,i)=>({id:'qa-'+i,name:'Kontrakt QA '+i,xp:30,stat:i%12,extra:[],guildGold:30,time:time-i}));
      if(kind==='full'){
        log.push({id:'ritual:qa:2026-01-01',name:'Rytuał QA',xp:10,stat:3,extra:[],time});
      }
      if(kind==='reward')log.splice(0,log.length,{id:'prior',name:'Wcześniejsze dokonanie QA',xp:95,stat:2,extra:[],time});
      const ids=[['traveller-cloak',100],['guild-cloak',300],['room-lantern',60],['room-map',90],['lantern-cloak',750]];
      const record={profile:{name:'Wędrowiec QA'},log,
        quests:kind==='reward'?[{id:'reward-test',name:'Próba przyznania nagrody',type:'contract',stat:2,xp:20,extra:[],steps:[],deadline:Date.now()+86400000}]:[],
      };
      if(kind==='full')record.economy={version:3,campaignAwards:[{id:'qa-campaign',name:'Etap testowy',time}],legacyCampaignIds:[],
        purchases:ids.map(([id,paidGold])=>({id,paidGold,time})),visits:[],equipped:'traveller-cloak'};
      localStorage.setItem('pathfinder-v01',JSON.stringify(record));
    }""",kind)

def shop(q):
    q.locator('[data-tab=world]').click()
    q.locator('[data-dest=guild]').click()
    q.locator('[data-hotspot=market]').click()
    q.locator('[data-hotspot=rovan]').click()
    npc=q.locator('dialog.npc-conversation')
    next_page=npc.get_by_role('button',name='Następna strona')
    while next_page.is_visible() and next_page.is_enabled():next_page.click()
    npc.get_by_role('button',name='Otwórz sklep',exact=True).click()
    return q.locator('#guildMerchant'),npc

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium')
    for w,h in [(640,360),(869,400),(900,400),(1024,600),(360,800)]:
        q=browser.new_page(viewport={'width':w,'height':h},service_workers='block',reduced_motion='reduce')
        errors=[]
        q.on('pageerror',lambda e:errors.append(str(e)))
        if w!=869:seed(q,'full')
        q.goto(origin)
        start(q)
        q.locator('[data-tab=character]').click()
        expect(q.locator('#profile')).to_have_attribute('data-stage','Weteran' if w!=869 else 'Nowicjusz')
        expect(q.locator('#hero')).to_contain_text('1510 / 1600 EXP' if w!=869 else '0 / 100 EXP')
        if w>h:
            overview=q.locator('#c-overview [data-attribute]')
            expect(overview).to_have_count(12)
            for cell in overview.all():
                assert cell.evaluate("""e=>{
                  const r=e.getBoundingClientRect();
                  return r.left>=0 && r.bottom<=innerHeight &&
                    e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
                }"""),cell.inner_text()
            overview.last.click()
            expect(q.get_by_role('button',name='Wróć do atrybutów')).to_be_visible()
            tab(q,'overview')
            expect(overview).to_have_count(12)
        shot(q,'01-karta',w,h)
        tab(q,'stats')
        shot(q,'02-atrybuty',w,h)
        seen=set()
        while True:
            buttons=q.locator('#stats [data-attribute]')
            seen.update(buttons.evaluate_all('(rows)=>rows.map(row=>row.dataset.attribute)'))
            nxt=q.locator('#stats').get_by_role('button',name='Następna',exact=True)
            if not nxt.is_visible() or nxt.is_disabled():break
            nxt.click()
        assert seen==set(map(str,range(12)))
        q.locator('#stats [data-attribute]').last.click()
        expect(q.locator('#stats')).to_contain_text('Ostatni zapis:' if w!=869 else 'Brak zapisanego przyrostu')
        shot(q,'03-atrybut',w,h)
        tab(q,'development')
        shot(q,'04-ranga',w,h)
        q.get_by_role('button',name='Historia rozwoju',exact=True).click()
        shot(q,'05-historia',w,h)
        if w==869:
            expect(q.locator('.wanderer-history')).to_contain_text('nie ma jeszcze rozliczonych')
        else:
            expect(q.locator('.wanderer-history-record').first).to_be_visible()
            q.locator('.wanderer-history').get_by_role('button',name='Następna').click()
            expect(q.locator('.wanderer-history')).to_contain_text('Strona 2')
        tab(q,'titles')
        shot(q,'06-tytuly',w,h)
        tab(q,'development');tab(q,'achievements')
        shot(q,'07-osiagniecia',w,h)
        tab(q,'overview');tab(q,'story')
        shot(q,'08-pochodzenie',w,h)
        tab(q,'equipment')
        shot(q,'09-ekwipunek',w,h)
        if w!=869:
            owned=set()
            while True:
                owned.update(q.locator('.wanderer-owned .view-page-content button').all_text_contents())
                next_button=q.locator('.wanderer-owned').get_by_role('button',name='Następna')
                if next_button.is_disabled():break
                next_button.click()
            assert len(owned)==5,owned
            q.locator('.wanderer-owned').get_by_role('button',name='Poprzednia').click()
            q.get_by_role('button',name='Płaszcz Wędrowca · założony').click()
            shot(q,'10-przedmiot',w,h)
        q.get_by_role('button',name='Relikty atrybutów').click()
        shot(q,'11-relikty',w,h)
        q.locator('.wanderer-relics .wanderer-attribute').first.click()
        shot(q,'12-relikt',w,h)
        q.get_by_role('button',name='Zasoby',exact=True).click()
        shot(q,'13-zasoby',w,h)
        q.set_viewport_size({'width':h,'height':w})
        expect(q.locator('.wanderer-balances')).to_be_visible()
        q.set_viewport_size({'width':w,'height':h})
        store,npc=shop(q)
        shot(q,'14-kram-rovana',w,h,'#guildMerchant')
        store.get_by_role('button',name='Zamknij').click()
        expect(npc).to_be_visible()
        npc.get_by_role('button',name='Wróć do świata').click()
        expect(q.locator('#world')).to_have_attribute('data-location','market')
        assert not errors,errors
        q.close()
        print(f'PASS {w}x{h}: profile, ranks, all attributes, history, inventory, rotation, shop and return',flush=True)
    q=browser.new_page(viewport={'width':900,'height':400},service_workers='block',reduced_motion='reduce')
    q.on('dialog',lambda dialog:dialog.accept())
    seed(q,'purchase');q.goto(origin);start(q)
    store,npc=shop(q)
    before=q.evaluate(read)
    expect(store.get_by_role('button',name='Kup · 300 złota')).to_be_disabled()
    q.evaluate(fail_next)
    store.get_by_role('button',name='Kup · 100 złota').click()
    expect(store.get_by_role('status')).to_contain_text('Nie udało się kupić')
    assert q.evaluate(read)['economy']==before['economy']
    store.get_by_role('button',name='Kup · 100 złota').evaluate('b=>{b.click();b.click()}')
    expect(store.get_by_text('20 złota',exact=False)).to_be_visible()
    expect(store.get_by_role('button',name='Posiadany')).to_be_disabled()
    assert len(q.evaluate(read)['economy']['purchases'])==1
    store.get_by_role('button',name='Zamknij').click()
    npc.get_by_role('button',name='Wróć do świata').click()
    q.locator('[data-tab=character]').click();tab(q,'equipment')
    q.get_by_role('button',name='Płaszcz Wędrowca',exact=True).click()
    q.get_by_role('button',name='Załóż',exact=True).click()
    expect(q.get_by_role('button',name='Zdejmij',exact=True)).to_be_visible()
    q.get_by_role('button',name='Zdejmij',exact=True).click()
    expect(q.get_by_role('button',name='Załóż',exact=True)).to_be_visible()
    q.get_by_role('button',name='Załóż',exact=True).click()
    expect(q.get_by_role('button',name='Zdejmij',exact=True)).to_be_visible()
    q.reload();start(q)
    assert q.evaluate(read)['economy']['equipped']=='traveller-cloak'
    expect(q.locator('#hudGold')).to_have_text('20')
    print('PASS Rovan: funds, blocked repeat purchase, failed write, retry and double click, equip/unequip and restart',flush=True)
    q.close()
    q=browser.new_page(viewport={'width':900,'height':400},service_workers='block',reduced_motion='reduce')
    q.on('dialog',lambda dialog:dialog.accept())
    seed(q,'reward');q.goto(origin);start(q)
    q.locator('[data-tab=journal]').click()
    q.get_by_role('button',name=re.compile('Próba przyznania nagrody')).click()
    reward=q.get_by_role('button',name='Odbierz nagrodę')
    q.evaluate(fail_next);reward.click()
    expect(reward).to_be_enabled()
    assert len(q.evaluate(read)['log'])==1
    reward.evaluate('b=>{b.click();b.click()}')
    expect(q.get_by_role('button',name='Cofnij ukończenie')).to_be_visible()
    rows=q.evaluate(read)['log']
    assert len(rows)==2 and rows[-1]['xp']==20 and rows[-1]['advance']=={'from':1,'to':2}
    q.locator('[data-tab=character]').click()
    expect(q.locator('#hero')).to_contain_text('115 / 200 EXP')
    tab(q,'development');q.get_by_role('button',name='Historia rozwoju').click()
    expect(q.locator('.wanderer-history')).to_contain_text('Awans na poziom 2')
    q.reload();start(q)
    assert len(q.evaluate(read)['log'])==2
    print('PASS real journal reward: failed write, retry, double click, level 2 and recorded milestone after restart',flush=True)
