"""Exercise the new form stages, lifted contracts and native UI with a synthetic AI transport."""
import argparse
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
parser.add_argument('--screens', type=Path)
args=parser.parse_args()
if args.screens:
    args.screens.mkdir(parents=True,exist_ok=True)

mock="""() => {
 const token = 'a'.repeat(64);
 window.qaRequests = [];
 window.Capacitor = {isNativePlatform:()=>true,getPlatform:()=> 'android',Plugins:{
  PathfinderDevToken:{
   readToken:async()=>({token}), saveToken:async()=>({}), forgetToken:async()=>({}),
  },
  CapacitorHttp:{request:async req=>{
   window.qaRequests.push({path:new URL(req.url).pathname, data:req.data??null});
   if(window.qaFail && req.url.endsWith('/consult'))throw Error('synthetic offline');
   const dialogue='To próbna odpowiedź narracyjna. '.repeat(22).trim();
   if(req.url.endsWith('/v1/guild/consult'))return {status:200,data:{
    schema:'pathfinder-guild-response-v1', mode:'mock', npc:'kael', dialogue,contracts:[],usage:{apiCost:0,remainingAttempts:99},
   }};
   if(req.url.endsWith('/v1/oracle/consult'))return {status:200,data:{
    schema:'pathfinder-oracle-response-v1',mode:'mock',npc:'oracle',dialogue,campaign:null,memory:'',usage:{apiCost:0},
   }};
   if(req.url.endsWith('/v1/dev/status'))return {status:200,data:{ok:true,service:'pathfinder',mode:'mock'}};
   return {status:429,data:{}};
  }},
 }};
}"""

def visible_dialog(page):
    return page.locator('dialog[open]').last

with sync_playwright() as runner:
    browser=runner.chromium.launch(executable_path='/usr/bin/chromium')
    for width,height in [(640,360),(869,400),(900,400),(360,800),(1024,600)]:
        context=browser.new_context(viewport={'width':width,'height':height},
            service_workers='block',reduced_motion='reduce')
        page=context.new_page()
        page.add_init_script('('+mock+')()')
        errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.set_default_timeout(8500)
        page.goto(args.url)
        expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
        page.locator('#startContinue').click()
        page.get_by_role('button',name='Pomiń na razie').click()

        def shot(name):
            if args.screens:
                page.screenshot(path=args.screens/f'{name}-{width}x{height}.png',animations='disabled')

        page.locator('[data-tab=journal]').click()
        page.locator('#newQuest').click()
        editor=page.locator('#editor')
        editor.locator('#name').fill('Oficjalne testowe zlecenie z długim tytułem ' + 'X'*68)
        for _ in range(3):
            editor.get_by_role('button',name='Dalej',exact=True).click()
        editor.locator('#steps').fill('Pierwszy etap\nDrugi etap')
        shot('formularz-zlecenia')
        editor.locator('#submit').click()
        expect(editor).not_to_be_visible()

        page.evaluate("document.getElementById('toggleOffers').click()")
        board=page.locator('#guildBoard')
        card=board.locator('.noticeboard-slip').first
        expect(card).to_be_visible()
        card.click()
        sheet=visible_dialog(page)
        expect(sheet).to_have_class('board-reading guild-contract-dialog')
        shot('podniesione-ogloszenie')
        sheet.get_by_role('button',name='Odłóż',exact=True).click()
        expect(card).to_be_visible()
        shot('tablica')
        if width==640:
            card.click()
            sheet=page.locator('#contractDetail')
            page.evaluate('''() => {
              window.qaOriginalPut=IDBObjectStore.prototype.put;
              IDBObjectStore.prototype.put=function(){throw Error('synthetic failure')};
            }''')
            page.once('dialog',lambda dialog:dialog.accept())
            sheet.get_by_role('button',name='Przyjmij kontrakt').click()
            expect(sheet).to_be_visible()
            expect(card).to_be_visible()
            page.evaluate('() => { IDBObjectStore.prototype.put=window.qaOriginalPut; }')
            page.evaluate("document.getElementById('contractDetail').close()")
            page.evaluate("() => document.querySelector('#archiveRetry').click()")
            expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
            card.click()
            sheet.get_by_role('button',name='Przyjmij kontrakt').click()
            expect(sheet).not_to_be_visible()
        board.get_by_role('button',name='Zamknij tablicę').click()

        page.evaluate("document.querySelector('[data-jview=journey]').click()")
        page.get_by_role('button',name='Dodaj rytuał').click()
        shot('formularz-rytualu')
        page.keyboard.press('Escape')
        page.locator('[data-tab=character]').click()
        page.get_by_role('button',name='Ustawienia postaci i portretu').click()
        page.get_by_role('button',name='Otwórz Kuźnię bohaterów').click()
        forge=page.locator('#forgeDialog')
        forge.locator('#heroName').fill('Wędrowiec QA')
        forge.get_by_role('button',name='Dalej',exact=True).click()
        expect(forge.locator('#heroDescription')).to_be_visible()
        shot('kuznia')
        page.keyboard.press('Escape')
        page.evaluate("document.getElementById('merchantWorldEntry').click()")
        merchant=page.locator('#guildMerchant')
        expect(merchant.locator('.guild-merchant-item').first).to_be_visible()
        shot('kupiec')
        merchant.get_by_role('button',name='Zamknij',exact=True).click()

        page.locator('#settingsOpen').click()
        settings=page.locator('#settingsDialog')
        settings.locator('[data-settings-open=ai]').click()
        settings.locator('[data-settings-next]').click()
        dev=settings.locator('#cinematicAISettings')
        dev.get_by_role('button',name='Autoryzacja',exact=True).click()
        expect(dev.locator('input[type=password]')).to_be_visible()
        shot('ustawienia-dev')
        if height>width:page.locator('.hud-back').click()
        page.locator('.hud-back').click()
        for npc,service,title in [
            ('kael','kaelWorldEntry','Twoja odpowiedź dla Kaela'),
            ('oracle','oracleWorldEntry','Twoja odpowiedź dla Wyroczni'),
        ]:
            page.evaluate('(id)=>document.getElementById(id).click()',service)
            dialogue=page.get_by_role('dialog',name='Konsultacja z Kaelem' if npc=='kael' else 'Wyrocznia',exact=True)
            expect(dialogue).to_be_visible()
            assert dialogue.locator('input[type=password]').count()==0
            if npc=='oracle':
                dialogue.get_by_role('button',name='Rozpocznij nową konsultację').click()
            edit=dialogue.get_by_role('button',name='Odpowiedz własnymi słowami')
            edit.click()
            reply=page.get_by_role('dialog',name=title)
            reply.locator('textarea').fill('To syntetyczny szkic do weryfikacji.')
            shot('edytor-'+npc)
            reply.get_by_role('button',name='Wróć do rozmowy').click()
            edit.click()
            expect(reply.locator('textarea')).to_have_value('To syntetyczny szkic do weryfikacji.')
            if width==640 and npc=='kael':
                page.evaluate('window.qaFail=true')
                reply.get_by_role('button',name='Poproś o kontrakty · AI',exact=True).evaluate(
                    'button => {button.click();button.click()}')
                expect(dialogue.get_by_text('Nie udało się połączyć.',exact=False)).to_be_visible()
                assert len(page.evaluate('qaRequests'))==1
                page.evaluate('window.qaFail=false')
                edit.click()
                expect(reply.locator('textarea')).to_have_value('To syntetyczny szkic do weryfikacji.')
                print('PASS błąd połączenia i podwójne kliknięcie wysyłki',flush=True)
            if width==640:
                page.evaluate("""() => {
                  window.qaOriginalPut=IDBObjectStore.prototype.put;
                  IDBObjectStore.prototype.put=function(){throw Error('synthetic dialogue write failure')};
                }""")
            reply.get_by_role('button',name='Poproś o kontrakty · AI' if npc=='kael' else 'Porozmawiaj',exact=True).click()
            if width==640:
                retry=dialogue.get_by_role('button',name='Ponów zapis odpowiedzi bez API')
                expect(retry).to_be_visible()
                count=len(page.evaluate('qaRequests'))
                page.evaluate('() => { IDBObjectStore.prototype.put=window.qaOriginalPut; }')
                retry.click()
                assert len(page.evaluate('qaRequests'))==count
                print('PASS zapis odpowiedzi '+npc+' po błędzie IndexedDB, bez ponownego żądania',flush=True)
            expect(dialogue.locator('.lc-line').filter(has_text='To próbna odpowiedź narracyjna.').first).to_be_visible()
            response = dialogue.locator('.lc-line').filter(has_text='To próbna odpowiedź narracyjna.').first
            pager = response.locator('..').locator('.dialogue-pages')
            forward = pager.get_by_role('button', name='Dalej ›', exact=True)
            expect(forward).to_be_visible()
            old_page = pager.locator('[aria-live]').inner_text()
            forward.click()
            expect(pager.locator('[aria-live]')).not_to_have_text(old_page)
            expect(response).to_be_visible()
            shot('rozmowa-'+npc)
            if npc=='oracle':
                dialogue.get_by_role('button',name='Historia',exact=True).click()
                dialogue.get_by_role('button',name='Czytaj całą rozmowę').click()
                reader=page.get_by_role('dialog',name='Historia rozmowy z Wyrocznią')
                expect(reader.locator('article')).to_contain_text('To próbna odpowiedź narracyjna')
                shot('historia-wyroczni')
                reader.get_by_role('button',name='Zamknij czytnik').click()
            page.keyboard.press('Escape')
            expect(dialogue).not_to_be_visible()
        requests=page.evaluate('qaRequests')[1 if width==640 else 0:]
        assert len(requests)==2, requests
        assert not requests[0]['data']['context'].get('memory')
        assert requests[1]['data']['memory'] is None
        assert not errors,errors
        print(f'PASS {width}×{height} · wizard, paper, Dev, both NPCs, draft, pages and privacy',flush=True)
        context.close()
