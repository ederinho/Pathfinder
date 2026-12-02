"""Verify P0-02 with real clicks, hit tests and isolated saves in Chromium."""
import argparse
from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
args = parser.parse_args()
url = args.url.rstrip('/') + '/'
sizes = [(640, 360), (869, 400), (900, 400), (1024, 600)]

hit = """element => {
 const r=element.getBoundingClientRect(),v=visualViewport;
 return r.width>0 && r.height>0 && r.left>=v.offsetLeft && r.top>=v.offsetTop &&
  r.right<=v.offsetLeft+v.width+1 && r.bottom<=v.offsetTop+v.height+1 &&
  element.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
}"""

def tap(target):
    expect(target).to_be_in_viewport(ratio=.95)
    assert target.evaluate(hit), target.inner_text()
    target.click()

def role(root, label):
    return root.get_by_role('button', name=label, exact=True)

def shell(page):
    assert page.evaluate("""() => {
      const root=document.documentElement;
      return root.scrollWidth===root.clientWidth && root.scrollHeight===root.clientHeight &&
       !scrollX && !scrollY;
    }""")

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium')
    for w,h in sizes:
        dpr=1 if w==869 else 2
        q=browser.new_page(viewport={'width':w,'height':h},device_scale_factor=dpr,
                           reduced_motion='reduce',service_workers='block',has_touch=True)
        q.set_default_timeout(6500)
        errors=[]
        q.on('pageerror',lambda error:errors.append(str(error)))
        q.goto(url)
        tap(q.locator('#startContinue'))
        tap(role(q,'Pomiń na razie'))
        tap(q.locator('[data-dest=guild]'))
        tap(q.locator('[data-hotspot=board]'))
        board=q.locator('#guildBoard')
        tap(board.locator('.noticeboard-slip').first)
        contract=q.locator('#contractDetail')
        body=contract.locator('.guild-contract-body')
        expect(body).to_contain_text('Termin:')
        expect(body).to_contain_text('Nagroda:')
        assert body.evaluate('e=>e.scrollHeight<=e.clientHeight+1')
        tap(role(contract,'Przyjmij kontrakt'))
        expect(contract).to_be_hidden()
        tap(role(board,'Zamknij tablicę'))
        tap(q.locator('[data-tab=journal]'))
        tap(q.locator('#journal .journal-contract-row').first)
        quest=q.locator('.journal-quest-body')
        expect(quest).to_contain_text('Nagroda gildii')
        expect(quest.locator('.countdown')).to_be_visible()
        tap(role(q.locator('#journalQuestPreview'),'Odbierz nagrodę'))
        for view in ('journey','campaigns'):
            tap(q.locator(f'[data-jview={view}]'))
            expect(q.locator('#'+view)).to_be_visible()
            shell(q)
        tap(q.locator('[data-tab=character]'))
        tap(q.locator('.character-nav [data-cview=stats]'))
        rows=q.locator('.wanderer-attributes [data-attribute]')
        expect(rows).to_have_count(12 if w>h else 4)
        assert all(rows.nth(i).evaluate(hit) for i in range(rows.count())), (w,h,rows.evaluate_all("""rows=>rows.map(e=>{const r=e.getBoundingClientRect();return [e.innerText,r.x,r.y,r.width,r.height,document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.outerHTML.slice(0,100)]})"""))
        tap(rows.last)
        expect(role(q,'Wróć do atrybutów')).to_be_visible()
        tap(role(q,'Wróć do atrybutów'))
        for tab in ('history','bestiary'):
            tap(q.locator(f'[data-tab={tab}]'))
            expect(q.locator('#'+tab)).to_be_visible()
            shell(q)
        tap(q.locator('#settingsOpen'))
        tap(q.locator('[data-settings-open=general]'))
        expect(q.locator('#livingHaptic')).to_be_visible()
        tap(q.locator('[data-tab=journal]'))
        tap(q.locator('[data-jview=quests]'))
        tap(q.locator('#newQuest'))
        editor=q.locator('#editor')
        title='Ścieżka wędrowca pośród rozdroży i zapomnianych drogowskazów'
        editor.locator('#name').fill(title)
        if w==640:
            # Resize usable space while the field is active, as with a software keyboard.
            editor.locator('#name').focus()
            q.set_viewport_size({'width':w,'height':240})
            q.evaluate('() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))')
            expect(editor.locator('#name')).to_be_visible()
            assert editor.locator('#name').evaluate(hit)
            q.set_viewport_size({'width':w,'height':h})
        expect(editor.locator('#name')).to_have_value(title)
        if w==640:
            for _ in range(3):
                role(editor,'Dalej').scroll_into_view_if_needed()
                tap(role(editor,'Dalej'))
            editor.locator('#steps').fill('\n'.join(
                f'Etap {i} — sprawdź drogowskaz i wróć bezpiecznie do Ostatniej Latarni.'
                for i in range(1,11)))
            editor.locator('#submit').scroll_into_view_if_needed()
            tap(editor.locator('#submit'))
            expect(editor).to_be_hidden()
            group=q.locator('#quests details[data-group="Aktywne bez terminu"]')
            if group.get_attribute('open') is None:
                group.locator('summary').click()
            group.get_by_role('button').filter(has_text=title[:35]).click()
            expect(q.locator('.journal-quest-body h3')).to_have_text(title)
            quest=q.locator('.journal-quest-body')
            assert quest.evaluate('e=>e.scrollHeight>e.clientHeight')
            quest.focus()
            q.keyboard.press('End')
            last_step=quest.get_by_role('checkbox').last
            tap(last_step)
            expect(last_step).to_be_checked()
            assert quest.evaluate('e=>e.scrollTop>0')
        else:
            q.keyboard.press('Escape')
        expect(editor).to_be_hidden()
        shell(q)
        assert not errors,errors
        print(f'PASS {w}×{h}, DPR {dpr}: hit-test, HUD, mapa, tablica, Dziennik, atrybuty, Kronika, Bestiariusz, ustawienia i formularz',flush=True)
        q.close()
