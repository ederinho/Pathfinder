"""Exercise a populated journal with an isolated synthetic archive."""
import argparse
from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
url = parser.parse_args().url.rstrip('/') + '/'
sizes = [(640,360),(869,400),(900,400),(1024,600)]
fixture = """() => {
 const now=Date.now();
 const make=(i,deadline,steps=[])=>({id:'journal-'+i,name:'Zlecenie próbne '+i,type:'contract',
  xp:10,stat:0,extra:[],deadline,steps});
 const quests=Array.from({length:150},(_,i)=>make(i,null));
 const steps=Array.from({length:20},(_,i)=>({name:'Sprawdź drogowskaz '+(i+1),done:false}));
 quests.push(make(150,now+1e8,steps),make(151,now+9e7),make(152,now+9e7),make(153,null));
 const log=[{id:'journal-153',name:'Zlecenie próbne 153',xp:10,stat:0,extra:[],time:now-60000}];
 localStorage.setItem('pathfinder-v01',JSON.stringify({quests,log,rituals:[{id:'p005-ritual',name:'Oddech Wędrowca',stat:2,xp:8,paused:false,days:[0,1,2,3,4,5,6],extra:[]}]}));
}"""

def hit(control):
    expect(control).to_be_in_viewport(ratio=.9)
    assert control.evaluate("""e=>{
     const r=e.getBoundingClientRect();
     return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    }""")
    control.click()

def rotate(q,width,height):
    q.set_viewport_size({'width':width,'height':height})
    q.evaluate('() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))')

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium')
    for w,h in sizes:
        q=browser.new_page(viewport={'width':w,'height':h},
                           device_scale_factor=2 if w in (869,360) else 1,
                           reduced_motion='reduce',service_workers='block',has_touch=True)
        q.goto(url+'version.json')
        q.evaluate(fixture)
        q.goto(url)
        hit(q.locator('#startContinue'))
        hit(q.locator('[data-tab=journal]'))
        groups=q.locator('#quests details')
        assert groups.evaluate_all('rows=>rows.map(row=>row.dataset.group)')==[
            'Najbliższe terminy','Aktywne bez terminu','Ukończone zadania']
        timed=groups.first
        assert timed.locator('button[data-quest-id]').evaluate_all('rows=>rows.map(e=>e.dataset.questId)')==[
            'journal-151','journal-152','journal-150']
        timed.locator('button[data-quest-id]').last.scroll_into_view_if_needed()
        hit(timed.locator('button[data-quest-id]').last)
        preview=q.locator('#journalQuestPreview')
        body=preview.locator('.journal-quest-body')
        expect(body.get_by_role('checkbox')).to_have_count(20)
        body.focus()
        q.keyboard.press('End')
        last_step=body.get_by_role('checkbox').last
        if w==640:
            q.evaluate("""() => {
              const put=IDBObjectStore.prototype.put;
              IDBObjectStore.prototype.put=function(...args){
                IDBObjectStore.prototype.put=put;
                throw new Error('synthetic write failure');
              };
            }""")
        hit(last_step)
        expect(last_step).to_be_checked()
        assert body.evaluate('e=>e.scrollTop>0')
        if w==640:
            hit(q.locator('#archiveRetry'))
            expect(q.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
        rotate(q,h,w)
        expect(preview.locator('h3').first).to_have_text('Zlecenie próbne 150')
        rotate(q,w,h)
        expect(last_step).to_be_checked()
        if w<h:
            hit(q.get_by_role('button',name='Wróć do listy zleceń'))
        group=groups.nth(1)
        group.locator('summary').scroll_into_view_if_needed()
        hit(group.locator('summary'))
        expect(group.locator('button[data-quest-id]')).to_have_count(150)
        row=group.locator('button[data-quest-id]').last
        row.scroll_into_view_if_needed()
        hit(row)
        expect(preview.locator('h3').first).to_have_text('Zlecenie próbne 149')
        if w<h:
            hit(q.get_by_role('button',name='Wróć do listy zleceń'))
        assert row.evaluate("""e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}""")
        assert q.evaluate('document.documentElement.scrollHeight===innerHeight && !scrollY')
        q.reload()
        hit(q.locator('#startContinue'))
        hit(q.locator('[data-tab=journal]'))
        q.locator('[data-quest-id=journal-150]').scroll_into_view_if_needed()
        hit(q.locator('[data-quest-id=journal-150]'))
        expect(preview.get_by_role('checkbox').last).to_be_checked()
        if w==640:
            hit(q.locator('[data-jview=journey]'))
            finish=q.get_by_role('button',name='Wykonaj',exact=True)
            finish.scroll_into_view_if_needed()
            hit(finish)
            expect(q.get_by_role('button',name='✓ Wykonano',exact=True)).to_be_disabled()
        print(f'PASS {w}×{h}: 154 wpisy, sortowanie, obrót, lokalny scroll, 20 etapów, zapis i restart',flush=True)
        q.close()

    q=browser.new_page(viewport={'width':640,'height':360},reduced_motion='reduce')
    q.goto(url)
    hit(q.locator('#startContinue'))
    hit(q.get_by_role('button',name='Pomiń na razie'))
    hit(q.locator('[data-tab=journal]'))
    expect(q.locator('.journal-empty')).to_be_visible()
    expect(q.locator('#quests [data-quest-id]')).to_have_count(0)
    hit(q.locator('#newQuest'))
    expect(q.locator('#editor')).to_be_visible()
    q.close()
    print('PASS pusty Dziennik i otwarcie tworzenia wpisu',flush=True)
