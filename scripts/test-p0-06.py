"""Verify the encyclopedia filters and settings layout with synthetic data."""
import argparse
import json
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
parser.add_argument('--screens',type=Path)
args=parser.parse_args()
url=args.url.rstrip('/')+'/'
if args.screens:
    args.screens.mkdir(parents=True,exist_ok=True)
sizes=[(640,360),(869,400),(900,400),(1024,600)]

fixture="""() => {
 const beast=(id,name,status)=>({id,name,status,threat:2,description:'Syntetyczny wpis QA.',
   abilities:'',weaknesses:'',history:[]});
 const beasts=[beast('world:qa','Strażnik prób','retreat'),
  beast('ai-23456789-1234-4567-8123-abcdefabcdef-0','Cień próby','defeated'),
  beast('old-ambiguous','Złotnica','active')];
 for(let i=0;i<36;i++)beasts.push(beast('legacy-'+i,'Wpis archiwalny '+i,'active'));
 const book={version:1,started:null,chapters:[{week:'2025-01-02',title:'Rozdział QA',
  prose:'Zatwierdzony tekst QA <b>znacznik</b>. '+'Próbna opowieść. '.repeat(130)}]};
 const diary=[{id:'p006-private',text:'PRYWATNY-MARKER-TESTOWY',time:Date.now()-1}];
 localStorage.setItem('pathfinder-v01',JSON.stringify({quests:[],log:[],beasts,book,diary}));
}"""

def hit(control):
    control.scroll_into_view_if_needed()
    expect(control).to_be_in_viewport(ratio=.9)
    assert control.evaluate("""e=>{const r=e.getBoundingClientRect();
      return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));}""")
    control.click()

def open_tab(page,tab):
    hit(page.locator(f'#pathfinderHud [data-tab={tab}]'))

def open_group(page, group):
    hit(page.locator(f'[data-beast-group={group}]'))

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium')
    for w,h in sizes:
        page=browser.new_page(viewport={'width':w,'height':h},
            device_scale_factor=2 if w in (869,360) else 1,
            reduced_motion='reduce',service_workers='block')
        errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.goto(url+'version.json')
        page.evaluate(fixture)
        page.goto(url)
        hit(page.locator('#startContinue'))
        skip=page.get_by_role('button',name='Pomiń na razie')
        if skip.is_visible():hit(skip)
        open_tab(page,'bestiary')
        index=page.locator('.monster-index')
        assert page.locator('.monster-filters button').all_inner_texts()==[
            'Wszystkie','Stworzenia świata','Osobiste stworzenia']
        seen=set()
        forward=index.get_by_role('button',name='Następna',exact=True)
        for _ in range(45):
            seen.update(index.locator('.monster-index-entry strong').all_inner_texts())
            if not forward.is_visible() or forward.is_disabled():break
            hit(forward)
        assert len(seen)==39 and 'Złotnica' in seen
        for group,name in [('personal','Cień próby'),('world','Strażnik prób')]:
            open_group(page,group)
            expect(index.locator('.monster-index-entry')).to_have_count(1)
            hit(index.get_by_role('button',name=name,exact=False))
            expect(page.locator('.monster-leaf-status')).to_have_count(0)
            expect(page.locator('.monster-ink-note')).to_be_visible()
            if h>w:hit(page.get_by_role('button',name='Wróć do listy stworzeń'))
        open_tab(page,'history')
        entry=page.locator('.chronicle-entry')
        expect(entry).to_have_attribute('data-chronicle-volume','personal')
        links=entry.get_by_role('navigation',name='Księgi Kroniki')
        expect(links.locator(':scope > button')).to_have_count(4)
        for link in links.locator(':scope > button').all():
            expect(link).to_be_in_viewport(ratio=.95)
        assert page.locator('#history').evaluate('e=>e.scrollHeight<=e.clientHeight+1')
        if args.screens and w==869:
            page.screenshot(path=args.screens/f'kronika-{w}x{h}.png')
        hit(page.locator('[data-book=deeds]'))
        expect(entry.get_by_role('button',name='Rozliczenia')).to_be_visible()
        open_tab(page,'bestiary')
        open_tab(page,'history')
        expect(entry).to_have_attribute('data-chronicle-volume','personal')
        assert page.evaluate('window.pathfinderBack()')
        expect(page.locator('#bestiary')).to_be_visible()
        open_tab(page,'history')
        hit(page.locator('[data-book=archive]'))
        hit(page.get_by_role('button',name='Odczytaj wpis',exact=False))
        reader=page.locator('.chronicle-reader')
        expect(reader).to_contain_text('PRYWATNY-MARKER-TESTOWY')
        assert page.evaluate('window.pathfinderBack()')
        hit(page.locator('[data-book=world]'))
        expect(page.locator('.chronicle-shelf-content')).not_to_contain_text('Rozdział QA')
        hit(page.locator('[data-book=personal]'))
        hit(page.get_by_role('button',name='Rozdział QA',exact=False))
        expect(reader).to_contain_text('Zatwierdzony tekst QA')
        expect(reader).not_to_contain_text('PRYWATNY-MARKER-TESTOWY')
        hit(reader.get_by_role('button',name='Spis tomów'))
        expect(page.get_by_role('button',name='Eksport TXT')).to_have_count(0)
        expect(page.get_by_role('button',name='Eksport HTML')).to_have_count(0)
        open_tab(page,'settingsDialog')
        settings=page.locator('#settingsDialog')
        assert settings.locator('[data-settings-open]').count()==7
        hit(settings.locator('[data-settings-open=audio]'))
        expect(settings.locator('#livingMusicVolume')).to_be_visible()
        if w==640:
            hit(settings.locator('[data-settings-open=ai]'))
            for _ in range(2):hit(settings.locator('[data-settings-next]'))
            field=settings.locator('#settings-memory-profile')
            field.fill('Pamięć syntetyczna P0-06.')
            page.evaluate("""() => {
                const put=IDBObjectStore.prototype.put;
                IDBObjectStore.prototype.put=function(...args){
                  IDBObjectStore.prototype.put=put;
                  throw Error('synthetic write failure');
                };
            }""")
            save=settings.get_by_role('button',name='Zapisz lokalnie').filter(visible=True)
            hit(save)
            expect(settings.get_by_text('Nie udało się zapisać pamięci.',exact=True).filter(visible=True)).to_be_visible()
            expect(field).to_have_value('Pamięć syntetyczna P0-06.')
            hit(save)
            expect(settings.get_by_text('Pamięć zapisana na urządzeniu.',exact=True).filter(visible=True)).to_be_visible()
            hit(settings.locator('[data-settings-open=backup]'))
            hit(settings.locator('#export'))
            password=page.locator('dialog[open] input[type=password]')
            for control in password.all():control.fill('Synthetic-P006-backup')
            with page.expect_download() as backup:
                hit(page.get_by_role('button',name='Zatwierdź',exact=True))
            path=backup.value.path()
            assert json.loads(path.read_text())['schema']=='pathfinder-encrypted-v1'
            hit(settings.locator('[data-settings-next]'))
            import_file=settings.locator('#import')
            page.once('dialog',lambda dialog:dialog.accept())
            import_file.set_input_files({'name':'invalid.json','mimeType':'application/json','buffer':b'invalid'})
            expect(import_file).to_be_enabled()
            for confirm in (False,True):
                import_file.set_input_files(path)
                password.fill('Synthetic-P006-backup')
                page.once('dialog',lambda dialog:dialog.accept() if confirm else dialog.dismiss())
                hit(page.get_by_role('button',name='Zatwierdź',exact=True))
                expect(import_file).to_be_enabled()
            hit(settings.locator('[data-settings-open=audio]'))
        page.set_viewport_size({'width':h,'height':w})
        expect(page.locator('#landscape-required')).to_be_visible()
        page.set_viewport_size({'width':w,'height':h})
        expect(settings.locator('#livingMusicVolume')).to_be_visible()
        assert page.evaluate('document.scrollingElement.scrollHeight===innerHeight && !scrollY')
        assert not errors,errors
        page.reload()
        hit(page.locator('#startContinue'))
        open_tab(page,'bestiary')
        open_group(page,'personal')
        expect(index.locator('.monster-index-entry')).to_have_count(1)
        page.close()
        print(f'PASS {w}×{h}: 39 stworzeń, pochodzenie i brak statusów, restart, Kronika i Ustawienia',flush=True)

    page=browser.new_page(viewport={'width':640,'height':360},
                          service_workers='block',reduced_motion='reduce')
    page.route('**/version.json',lambda route:route.fulfill(status=503,body=''))
    page.goto(url)
    hit(page.locator('#startContinue'))
    hit(page.get_by_role('button',name='Pomiń na razie'))
    open_tab(page,'bestiary')
    for group in ('all','world','personal'):
        open_group(page,group)
        expect(page.locator('.monster-empty')).to_be_visible()
        expect(page.locator('.monster-index-entry')).to_have_count(0)
    open_tab(page,'history')
    expect(page.get_by_text('Brak rozdziałów w tej księdze.')).to_be_visible()
    expect(page.get_by_role('button',name='Eksport TXT')).to_have_count(0)
    open_tab(page,'settingsDialog')
    hit(page.locator('[data-settings-open=updates]'))
    expect(page.locator('#checkUpdate')).to_be_disabled()
    expect(page.locator('#settingsDialog [data-app-version]')).to_have_text('Wersja niedostępna')
    page.close()
    print('PASS puste grupy i księga, kontrolowany brak metadanych aktualizacji',flush=True)
