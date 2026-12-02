"""Test the production Bestiary using synthetic local saves."""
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
sizes = [(640, 360), (869, 400), (900, 400), (1024, 600)]

def enter(page):
    page.locator('#startContinue').click()
    skip = page.get_by_role('button', name='Pomiń na razie')
    if skip.is_visible():
        skip.click()

def archive(page):
    page.locator('[data-tab=world]').click()
    page.locator('[data-dest=guild]').click()
    page.locator('[data-hotspot=archive]').click()
    page.locator('[data-hotspot=edran]').click()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    for w,h in sizes:
        page = browser.new_page(viewport=dict(width=w,height=h),reduced_motion='reduce')
        errors=[]
        page.on('pageerror',lambda error: errors.append(str(error)))
        page.goto(url+'version.json')
        page.evaluate('''async () => {
          const {storyNodes}=await import('./story-921.js');
          localStorage.setItem('pathfinder-v01',JSON.stringify({quests:[],log:[],
            storyWorld:{version:1,narrative:2,node:'epilogue',line:storyNodes.epilogue.lines.length-1,
              finished:true,flags:[],encounters:{kael:0,merchant:0,oracle:0}},
            beasts:[
              {id:'world:korzeniowiec',name:'Korzeniowiec',knowledge:'observed',
                status:'active',threat:2,description:'Rycina odnotowana w zapisie testowym.',abilities:'',weaknesses:'',history:[]},
              {id:'ai-23456789-1234-4567-8123-abcdefabcdef-0',name:'Cień próby',
                status:'defeated',threat:3,description:'Odkładanie decyzji.',abilities:'',weaknesses:'',
                history:[{time:1000,note:'Powrócił przy pierwszym kroku.',status:'defeated'}]}
            ]
          }));
        }''')
        page.goto(url)
        enter(page)
        page.locator('[data-tab=bestiary]').click()
        if w==640:
            assert page.evaluate('''async () => {
              const {beastCandidates,needsPrivacyReview}=await import('./chronicler-review-921.js');
              const {parseReport}=await import('./reports-921.js');
              const cases=['Anna Kowalska','ul. Przykładowa 22','nr sprawy: AB-123','@testkonto','00-123'];
              const candidates=beastCandidates({name:'Cień',behavior:'Odkłada pierwszy krok.'},
                [{id:'old',name:'Mgła',abilities:'Ciągle zwleka.'}]);
              const old=parseReport(JSON.stringify({schema:'pathfinder-report-v1',id:'legacy-beast-test',
                story:'Tekst.',activities:[],beasts:[{id:'old'}]}),{log:[]});
              return cases.every(needsPrivacyReview) && !needsPrivacyReview('Mgła w symbolicznym lesie.') &&
                candidates.length===1 && candidates[0].reason==='podobny opis trudności' &&
                !Object.hasOwn(old,'beasts');
            }''')
        book=page.locator('.monster-book')
        expect(book).to_be_visible()
        expect(page.locator('.monster-picture')).to_have_attribute('src','./bestiary-art/korzeniowiec.webp')
        assert abs(book.bounding_box()['width']/book.bounding_box()['height']-1.5)<.01
        expect(book.get_by_role('heading',name='Spis stworzeń')).to_be_visible()
        expect(page.locator('.monster-filters button')).to_have_count(3)
        expect(page.locator('#bestiaryCampaigns')).to_have_count(0)
        assert page.locator('.monster-filters button').evaluate_all(
            'buttons=>buttons.every(e=>getComputedStyle(e).backgroundImage==="none" && getComputedStyle(e).backgroundColor==="rgba(0, 0, 0, 0)")')
        if h>=390:
            expect(book.locator('.monster-plate-caption')).to_be_visible()
        controls=book.locator('.monster-detail-pages > .view-page-controls')
        number=controls.locator('span')
        initial_number=number.bounding_box()
        forward=controls.get_by_role('button',name='Następna')
        assert forward.bounding_box()['width']>=44 and forward.bounding_box()['height']>=44
        expect(forward).to_be_in_viewport(ratio=1)
        assert forward.evaluate('''button=>{
          const rect=button.getBoundingClientRect();
          return button.contains(document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2));
        }''')
        forward.click()
        if args.screens and w==869:
            page.screenshot(path=args.screens/'04-stronicowanie-869x400.png')
        expect(number).to_have_text('Strona 2 / 7')
        assert number.bounding_box()==initial_number
        controls.get_by_role('button',name='Poprzednia').click()
        expect(book).not_to_contain_text('Pokonane')
        expect(book).not_to_contain_text('Aktywne')
        assert page.evaluate('document.scrollingElement.scrollHeight<=innerHeight+1')
        if args.screens and w==869:
            page.screenshot(path=args.screens/'01-bestiariusz-869x400.png')
        page.get_by_role('button',name='Osobiste stworzenia').click()
        expect(book.get_by_role('heading',name='Cień próby')).to_be_visible()
        expect(book.locator('.monster-ink-note')).to_have_text('Nie znam jeszcze prawdziwego oblicza tej istoty. Być może kolejne spotkania pozwolą mi je nakreślić.')
        expect(book.locator('.monster-fallback')).to_have_count(0)
        if args.screens and w==869:
            page.screenshot(path=args.screens/'02-osobiste-869x400.png')
        page.get_by_role('button',name='Schowaj menu').click()
        expect(page.locator('#hudGold')).to_be_visible()
        expect(page.locator('#hudDay')).to_be_visible()
        page.get_by_role('button',name='Pokaż menu').click()
        if w==869:
            archive(page)
            dialog=page.get_by_role('dialog',name='Rozmowa · Edran')
            finish=dialog.get_by_role('button',name='Przyjmij Bestiariusz')
            for _ in range(160):
                if finish.is_visible() and finish.is_enabled():
                    break
                after=dialog.get_by_role('button',name='Dalej',exact=True)
                if after.is_visible() and after.is_enabled():after.click()
                else:dialog.locator('.vn-line').click()
            expect(finish).to_be_visible()
            page.evaluate('''() => {
              const put=IDBObjectStore.prototype.put;
              IDBObjectStore.prototype.put=function(...args){
                IDBObjectStore.prototype.put=put;
                throw new DOMException('synthetic write failure','QuotaExceededError');
              };
            }''')
            finish.click()
            expect(dialog.get_by_role('status')).to_contain_text('Nie zapisano wręczenia')
            expect(dialog.get_by_role('button',name='Otwórz Bestiariusz')).to_have_count(0)
            finish.click()
            expect(dialog).to_contain_text('Nie każda droga prowadzi przez te same ciemności.')
            expect(dialog.get_by_text('Otrzymano przedmiot')).to_be_visible()
            expect(dialog.get_by_role('heading',name='Bestiariusz Wędrowca')).to_be_visible()
            expect(dialog.locator('.vn-panel')).to_have_count(0)
            expect(dialog.locator('.vn-stage')).to_have_count(0)
            frame=dialog.get_by_role('img',name='Edran podaje Wędrowcowi zamknięty Bestiariusz')
            expect(frame).to_be_visible()
            assert frame.evaluate("e=>e.decode().then(()=>e.currentSrc.endsWith('/bestiary-art/edran_handover.webp') && e.naturalWidth===1671)")
            assert frame.evaluate('''e=>{
              const r=e.getBoundingClientRect();
              return document.elementFromPoint(r.x+r.width/2,r.y+r.height*.28)===e.closest('dialog');
            }''')
            assert dialog.locator('.bestiary-reward').evaluate(
                'e=>getComputedStyle(e).backgroundImage==="none" && getComputedStyle(e).borderTopWidth==="0px"')
            if args.screens:
                page.screenshot(path=args.screens/'03-wreczenie-869x400.png')
            dialog.get_by_role('button',name='Otwórz Bestiariusz').click()
            expect(book).to_be_visible()
            page.goto(url)
            enter(page)
            archive(page)
            expect(page.get_by_role('dialog',name='Rozmowa · Edran')).not_to_contain_text('Zatarciem')
        assert not errors,errors
        print(f'PASS {w}×{h}: produkcyjna księga, rycina, dawny zapis, grupy i HUD',flush=True)
        page.close()
