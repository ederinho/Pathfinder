"""Exercise large synthetic saves and the compact views in Chromium."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
parser.add_argument('snapshot', type=Path)
args = parser.parse_args()
snapshot = json.loads(args.snapshot.read_text())
seed = """value => new Promise((resolve,reject)=>{
 const request=indexedDB.open('pathfinder-archive-v1',1);
 request.onupgradeneeded=()=>request.result.createObjectStore('snapshots');
 request.onerror=()=>reject(request.error);
 request.onsuccess=()=>{
  const db=request.result,tx=db.transaction('snapshots','readwrite');
  tx.objectStore('snapshots').put(value,'current');
  tx.oncomplete=()=>{db.close();resolve()};
  tx.onabort=()=>reject(tx.error);
 };
})"""

with sync_playwright() as runner:
    browser = runner.chromium.launch(executable_path='/usr/bin/chromium')
    page = browser.new_page(viewport={'width': 640, 'height': 360}, service_workers='block')
    page.goto(args.url)
    page.locator('#archiveStatus').wait_for(state='attached')
    expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
    page.get_by_role('button',name='Pomiń na razie').click()
    page.evaluate("document.getElementById('toggleOffers').click()")
    board=page.locator('#guildBoard')
    next_offer=board.get_by_role('button',name='Następna',exact=True)
    available=set()
    for _ in range(30):
        available.update(board.locator('.noticeboard-slip .guild-slip-title').all_text_contents())
        if not next_offer.is_enabled():
            break
        next_offer.click()
    assert len(available)>=12, available
    page.keyboard.press('Escape')
    templates = page.locator('#template option').evaluate_all('options=>options.slice(1).map(o=>o.text)')
    sample = page.evaluate("""async () => {
      const {day}=await import('./core-921.js');
      const {weekKey}=await import('./beyond-921.js');
      const now=Date.now();
      return {now,today:day(now),week:weekKey(now)};
    }""")
    data = snapshot['data']
    data['quests'] = [
        dict(id=f'qa-contract-{i}', name=name, type='contract', stat=1, xp=25, extra=[],
             steps=[], stepDay=sample['today'], deadline=sample['now']+86_400_000)
        for i, name in enumerate(templates)
    ]
    long_name = 'Długie zlecenie ' + 'W' * 95
    data['quests'].insert(0, dict(
        id='qa-long', name=long_name, story='',
        type='side', stat=1, xp=15, extra=[],
        steps=[{'name': f'Etap {i}', 'done': False} for i in range(1, 21)],
        stepDay=sample['today'],
    ))
    data['guildOffers']['pending'] = []
    data['beyond']['accepted'] = [f"beyond:{sample['week']}:{key}" for key in ('weekly-plan','weekly-learn','weekly-follow')]
    data['diary'] = [dict(id=f'qa-diary-{i}',time=sample['now']-i*1000,text=f'Wpis QA {i}. ' * 80)
                     for i in range(30)]
    page.goto(args.url.rstrip('/')+'/version.json')
    page.evaluate(seed, snapshot)
    page.goto(args.url)
    expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
    page.evaluate("document.getElementById('toggleOffers').click()")
    expect(page.locator('#guildBoard .noticeboard-empty')).to_be_visible()
    page.keyboard.press('Escape')
    page.set_viewport_size({'width': 360, 'height': 800})
    page.locator('#quests').get_by_role('button', name='Odczytaj: '+long_name, exact=True).click()
    detail = page.locator('#contractDetail')
    expect(detail).to_be_visible()
    forward = detail.get_by_role('button', name='Następna', exact=True)
    for _ in range(50):
        if not forward.is_enabled():
            break
        forward.click()
    last = detail.get_by_role('checkbox', name='Etap 20')
    expect(last).to_be_visible()
    last.check()
    expect(last).to_be_checked()
    page.keyboard.press('Escape')
    page.locator('[data-tab=history]').click()
    page.get_by_role('button',name='Archiwum Dawne prywatne wpisy').click()
    archive = page.locator('#oldDiary')
    next_page = archive.get_by_role('button', name='Następna')
    for _ in range(29):
        next_page.click()
    expect(next_page).to_be_disabled()
    archive.get_by_role('button', name='Odczytaj wpis').click()
    reader = page.locator('.chronicle-reader')
    expect(reader.locator('article')).to_contain_text('Wpis QA 29.')
    page.keyboard.press('Escape')
    expect(reader).to_have_count(0)
    print('PASS pusta Tablica, 145+ kontraktów w zapisie, długi kontrakt, strona ostatniego etapu, 30 wpisów i czytnik')
