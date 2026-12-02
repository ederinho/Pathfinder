"""Check the physical board with synthetic persisted offers and real IndexedDB."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
parser.add_argument('snapshot', type=Path)
parser.add_argument('--screens', type=Path)
args = parser.parse_args()
snapshot = json.loads(args.snapshot.read_text())

seed = """value=>new Promise((resolve,reject)=>{
 const request=indexedDB.open('pathfinder-archive-v1',1);
 request.onupgradeneeded=()=>request.result.createObjectStore('snapshots');
 request.onerror=()=>reject(request.error);
 request.onsuccess=()=>{
  const db=request.result,tx=db.transaction('snapshots','readwrite');
  const store=tx.objectStore('snapshots');store.clear();store.put(value,'current');
  tx.oncomplete=()=>{db.close();resolve()};
  tx.onabort=()=>reject(tx.error);
 };
})"""

with sync_playwright() as runner:
    browser = runner.chromium.launch(executable_path='/usr/bin/chromium')
    for width, height in [(640,360),(869,400),(900,400),(1024,600),(360,800)]:
        page = browser.new_page(viewport={'width':width,'height':height},service_workers='block')
        page.set_default_timeout(6000)
        errors = []
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.goto(args.url)
        expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
        page.locator('#startContinue').click()
        page.get_by_role('button',name='Pomiń na razie').click()
        names = page.locator('#template option').evaluate_all('options=>options.slice(1).map(o=>o.text)')
        now, today, week = page.evaluate("""async()=>{
          const {day}=await import('./core-921.js');
          const {weekKey}=await import('./beyond-921.js');
          return [Date.now(),day(Date.now()),weekKey()];
        }""")
        data = snapshot['data']
        data['quests'] = [
            dict(id=f'qa-daily-{i}',name=name,type='contract',stat=1,xp=25,extra=[],
                 steps=[],stepDay=today,deadline=now+86_400_000)
            for i,name in enumerate(names)
        ]
        data['beyond']['accepted'] = [f'beyond:{week}:{key}' for key in ('weekly-plan','weekly-learn','weekly-follow')]

        def shot(label):
            if args.screens:
                page.screenshot(path=args.screens/f'{label}-{width}x{height}.png')

        long_title = 'Wyprawa QA z rozbudowaną nazwą i powtarzaną wskazówką ' + 'W' * 40
        for count in (0,1,6,7,30):
            data['guildOffers']['pending'] = [
                dict(id=f'oracle-10000000-0000-4000-8000-{i:012d}',issuer='oracle',campaign=dict(
                    name=(long_title if i==2 else f'Wyprawa QA {i}'),description=('Długi opis kampanii. '*45 if i==1 else 'Zbadaj wskazane miejsce.'),
                    steps=(['Rozbudowany etap '+str(j)+' z kryterium. '*8 for j in range(5)] if i==1 else ['Sprawdź wskazówki'])))
                for i in range(count)
            ]
            page.goto(args.url.rstrip('/')+'/version.json')
            page.evaluate(seed,snapshot)
            page.goto(args.url)
            expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
            page.locator('#startContinue').click()
            page.locator('[data-tab=world]').click()
            page.locator('[data-dest=guild]').click()
            page.locator('[data-hotspot=board]').click()
            board = page.locator('#guildBoard')
            slips = board.locator('.noticeboard-slip')
            expect(slips).to_have_count(min(count,6))
            if not count:
                expect(board.locator('.noticeboard-empty')).to_be_visible()
                shot('tablica-pusta')
                continue
            if count==1:
                shot('tablica-jedna')
                slips.first.click()
                dialog=page.get_by_role('dialog',name='Wyprawa QA 0')
                assert dialog.locator('.guild-contract-body').evaluate('e=>e.scrollHeight<=e.clientHeight+1')
                expect(dialog.locator('.guild-contract-body')).to_contain_text('Sprawdź wskazówki')
                shot('pergamin-krotki')
                dialog.get_by_role('button',name='Odłóż').click()
                expect(slips).to_have_count(1)
            if count==6:
                shot('tablica-pelna')
                slips.nth(1).click()
                dialog=page.get_by_role('dialog',name='Wyprawa QA 1')
                body=dialog.locator('.guild-contract-body')
                assert body.evaluate('e=>e.scrollHeight>e.clientHeight')
                shot('pergamin-dlugi')
                body.focus()
                page.keyboard.press('End')
                expect(body.get_by_text('Nagroda:',exact=True)).to_be_in_viewport()
                if width==900:
                    page.set_viewport_size({'width':360,'height':800})
                    page.evaluate('async()=>{await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame)}')
                    assert body.evaluate('e=>e.scrollTop>0')
                    page.keyboard.press('End')
                    expect(body.get_by_text('Nagroda:',exact=True)).to_be_in_viewport()
                    page.set_viewport_size({'width':width,'height':height})
                page.evaluate('pathfinderBack()')
                expect(board.get_by_role('button',name='Odczytaj: '+long_title,exact=True)).to_be_visible()
                expect(board).to_be_visible()
            if count in (7,30):
                forward=board.get_by_role('button',name='Następna',exact=True)
                available=set(slips.evaluate_all('cards=>cards.map(card=>card.dataset.offerKey)'))
                for _ in range((count-1)//6):
                    forward.click()
                    available.update(slips.evaluate_all('cards=>cards.map(card=>card.dataset.offerKey)'))
                assert len(available)==count
                expect(slips).to_have_count((count-1)%6+1)
                expect(forward).to_be_disabled()
                shot(f'tablica-ostatnia-{count}')
                board.get_by_role('button',name='Skarbiec',exact=True).click()
                expect(page.locator('#guildWalletDialog')).to_be_visible()
                shot('skarbiec')
                page.evaluate('pathfinderBack()')
                expect(slips).to_have_count((count-1)%6+1)
            if count==7:
                slips.first.click()
                dialog=page.get_by_role('dialog',name='Wyprawa QA 6')
                dialog.get_by_role('button',name='Przyjmij kampanię').click()
                expect(dialog).to_have_count(0)
                expect(slips).to_have_count(6)
                expect(board.get_by_role('button',name='Następna',exact=True)).to_be_hidden()
                board.get_by_role('button',name='Zamknij tablicę').click()
                expect(page.locator('#world')).to_have_attribute('data-location','hall')
            if count==30:
                def positions():
                    return slips.evaluate_all(
                        "cards=>Object.fromEntries(cards.map(c=>[c.dataset.offerKey,[c.dataset.slot,c.offsetLeft,c.offsetTop]]))")
                before=positions()
                chosen=slips.nth(2)
                accepted=chosen.get_attribute('data-offer-key')
                chosen.click()
                dialog=page.get_by_role('dialog',name='Wyprawa QA 26')
                dialog.get_by_role('button',name='Przyjmij kampanię').evaluate('button=>{button.click();button.click()}')
                expect(dialog).to_have_count(0)
                expect(slips).to_have_count(5)
                assert positions()=={key:position for key,position in before.items() if key!=accepted}
                shot('tablica-po-przyjeciu')
                page.reload()
                expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
                page.locator('#startContinue').click()
                page.locator('[data-tab=journal]').click()
                page.locator('[data-jview=campaigns]').click()
                expect(page.get_by_text('Wyprawa QA 26',exact=True)).to_be_visible()
        assert not errors,errors
        print(f'PASS {width}×{height} · 0/1/6/7/30 ofert, paginacja, pergamin, Skarbiec, akceptacja i restart',flush=True)
