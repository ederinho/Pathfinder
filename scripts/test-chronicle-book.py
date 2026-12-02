"""Exercise the production Chronicle with a synthetic older save."""
import argparse
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
parser.add_argument('--screens', type=Path)
args = parser.parse_args()
url = args.url.rstrip('/') + '/'
if args.screens:
    args.screens.mkdir(parents=True, exist_ok=True)
prose = ('Zażółć gęślą jaźń. Żółć, źdźbło i <b>tekst</b>.\n\n' * 24
         + 'Bezspacji' * 47 + ' Końcowy znak: 🙂.')
sizes = [(640, 360), (869, 400), (900, 400), (1024, 600)]

def enter(page):
    page.locator('#startContinue').click()
    skip = page.get_by_role('button', name='Pomiń na razie')
    if skip.is_visible():
        skip.click()
    page.locator('#pathfinderHud [data-tab=history]').click()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    for w, h in sizes:
        page = browser.new_page(viewport=dict(width=w, height=h))
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(url + 'version.json')
        page.evaluate('''prose=>localStorage.setItem('pathfinder-v01',JSON.stringify({
          quests:[],log:[],diary:[],book:{version:1,started:null,chapters:[
            {week:'2025-01-02',title:'Rozdział QA',prose}
          ]}
        }))''', prose)
        page.goto(url)
        enter(page)
        books = page.locator('.chronicle-shelves > button')
        expect(books).to_have_count(4)
        for book in books.all():
            expect(book).to_be_in_viewport(ratio=.95)
        page.locator('[data-book=archive]').click()
        expect(page.get_by_text('Archiwum jest puste.')).to_be_visible()
        page.locator('[data-book=personal]').click()
        expect(page.get_by_text('Eksport TXT', exact=True)).to_have_count(0)
        expect(page.get_by_text('Eksport HTML', exact=True)).to_have_count(0)
        expect(page.get_by_role('heading', name='Księga Wędrowca', exact=True)).to_be_visible()
        assert page.locator('#history').evaluate('e=>e.scrollHeight<=e.clientHeight+1')
        assert 'guild-hall.webp' in page.locator('main').evaluate('e=>getComputedStyle(e).backgroundImage')
        expect(page.locator('.hud-back')).to_be_hidden()
        expect(page.locator('#pathfinderHud .chronicle-hud-icon:visible')).to_have_count(6)
        assert page.locator('.chronicle-shelf-pane, .book-volume, .book-chapter').evaluate_all('''nodes=>nodes.every(e=>{
          const style=getComputedStyle(e);
          return style.backgroundImage==='none' && style.boxShadow==='none' &&
            style.backgroundColor==='rgba(0, 0, 0, 0)' &&
            getComputedStyle(e,'::before').content==='none';
        })''')
        if args.screens and w == 869:
            page.screenshot(path=args.screens / '01-spis-869x400.png')
        chapter = page.get_by_role('button', name='Rozdział QA', exact=False)
        chapter.click()
        reader = page.locator('.chronicle-reader')
        expect(reader).to_be_visible()
        expect(page.locator('dialog[open]')).to_have_count(0)
        pages = reader.locator('.chronicle-leaf-text')
        next_button = reader.get_by_role('button', name='Następna rozkładówka')
        prev_button = reader.get_by_role('button', name='Poprzednia rozkładówka')
        for control in (prev_button, next_button):
            expect(control).to_be_in_viewport(ratio=1)
            assert control.bounding_box()['width'] >= 44 and control.bounding_box()['height'] >= 44
        chunks = []
        while True:
            chunks.extend(pages.all_text_contents())
            assert pages.evaluate_all('nodes=>nodes.every(e=>e.scrollHeight<=e.clientHeight)'), pages.evaluate_all('nodes=>nodes.map(e=>[e.clientWidth,e.clientHeight,e.scrollHeight,e.textContent.length])')
            if next_button.is_disabled():
                break
            next_button.click()
        assert ''.join(chunks) == prose
        current = reader.locator('.chronicle-progress').inner_text()
        assert current != '1 / 1'
        page.reload()
        enter(page)
        page.get_by_role('button', name='Rozdział QA', exact=False).click()
        expect(reader.locator('.chronicle-progress')).to_have_text(current)
        while prev_button.is_enabled():
            prev_button.click()
        if args.screens and w == 869:
            page.screenshot(path=args.screens / '02-rozdzial-869x400.png')
        page.set_viewport_size(dict(width=360, height=800))
        expect(page.get_by_text('Obróć ekran')).to_be_visible()
        expect(page.locator('main')).to_be_hidden()
        page.set_viewport_size(dict(width=w, height=h))
        expect(reader).to_be_visible()
        reader.get_by_role('button', name='Spis tomów').click()
        expect(books.first).to_be_visible()
        assert not errors, errors
        print(f'PASS {w}×{h}: cztery tomy, puste archiwum, pełny tekst, stronicowanie, restart i blokada pionu', flush=True)
        page.close()
