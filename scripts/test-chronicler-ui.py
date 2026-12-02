"""Browser and Capacitor mock acceptance for the integrated Chronicler."""
import argparse
import json
from pathlib import Path
import subprocess

from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
parser.add_argument('--screens', type=Path)
args = parser.parse_args()
if args.screens:
    args.screens.mkdir(parents=True, exist_ok=True)

report = json.loads(subprocess.check_output(['node', '-e', '''
import('./www/chronicler-report-921.mjs').then(module=>{
 console.log(JSON.stringify(module.mockReport({message:'Syntetyczny szkic',beasts:[]})));
});
''']))
wire = """() => {
 window.testCalls=[];
 window.mode='valid';
 window.Capacitor={isNativePlatform:()=>true,getPlatform:()=> 'android',Plugins:{
  PathfinderDevToken:{readToken:async()=>({token:'a'.repeat(64)})},
  CapacitorHttp:{request:async ({url,data})=>{
   if(!url.endsWith('/v1/chronicle/report'))throw Error('unexpected request');
   testCalls.push(data);
   if(mode==='quota')return {status:429,data:{}};
   if(mode==='missing')return {status:404,data:{}};
   if(mode==='timeout')throw Error('timeout');
   if(mode==='hold'){await new Promise(resolve=>{window.resolveHold=resolve;});}
   if(mode==='json')return {status:200,data:'{'};
   const response=structuredClone(window.testReport);
   if(mode==='canon'){response.story='Kael '+response.story;}
   if(mode==='world'){response.beasts[0].target='world:zlotnica';}
   if(mode==='reward'){response.deeds[0].xp=100;}
   if(mode==='empty'){response.beasts=[];response.deeds=[];}
   if(mode==='update'){response.beasts[0].target=data.beasts[0].ref;response.beasts[0].status='retreat';}
   return {status:200,data:{schema:'pathfinder-personal-report-v1',mode:'mock',report:response}};
  }}
 }};
}"""
read = """() => new Promise((resolve,reject)=>{
 const r=indexedDB.open('pathfinder-archive-v1');
 r.onerror=()=>reject(r.error);r.onsuccess=()=>{const db=r.result;
 const req=db.transaction('snapshots').objectStore('snapshots').get('current');
 req.onsuccess=()=>{db.close();resolve(req.result.data)};};
})"""
resume = """() => { const key='pathfinder-chronicler-draft-v1';
 const draft=JSON.parse(localStorage.getItem(key));return draft; }"""

def visit(page):
    page.locator('#startContinue').click()
    skip = page.get_by_role('button', name='Pomiń na razie')
    if skip.is_visible():
        skip.click()
    edran = page.locator('[data-hotspot=edran]')
    if not edran.is_visible():
        page.locator('#pathfinderHud [data-tab=world]').click()
        page.locator('[data-dest=guild]').click()
        page.locator('[data-hotspot=archive]').click()
    edran.click()
    page.get_by_role('button', name='Opowiedz o swojej drodze').click()
    return page.locator('.chronicler-workspace')

def shot(page, stage, size):
    stage_ui = page.locator('.chronicler-workspace')
    assert stage_ui.evaluate("""node => {
      const rect=node.getBoundingClientRect();
      return [...node.querySelectorAll('button,textarea,select,p,input')].filter(el=>el.getClientRects().length)
        .every(el=>{const r=el.getBoundingClientRect();return r.right<=rect.right+1 && r.bottom<=rect.bottom+1});
    }"""), (stage, size)
    for editor in stage_ui.locator('textarea:visible').all():
        assert editor.evaluate('el=>el.clientHeight>=56'), (stage,size,'editor height')
    if args.screens:
        page.screenshot(path=args.screens / f'{size}-{stage}.png')

def draft(ui, text='Syntetyczny szkic', with_beast=False):
    ui.locator('textarea').fill(text)
    ui.get_by_role('button', name='Dalej', exact=True).click()
    if with_beast:
        ui.get_by_label('Kontekst Bestiariusza').select_option(index=1)
    ui.get_by_role('button', name='Sprawdź dane').click()

def send(ui):
    ui.get_by_role('button', name='Zatwierdź dane i wyślij').click()

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path='/usr/bin/chromium')
    for w,h in [(640,360),(869,400),(900,400),(1024,600)]:
        size = f'{w}x{h}'
        context = browser.new_context(viewport={'width':w,'height':h}, reduced_motion='reduce', service_workers='block',accept_downloads=True)
        context.add_init_script('window.testReport='+json.dumps(report)+';('+wire+')();')
        context.route('**/*', lambda route: route.continue_() if route.request.url.startswith(args.url) else route.abort())
        page = context.new_page()
        errors = []
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.on('dialog',lambda dialog:dialog.accept())
        if w==640:
            page.goto(args.url+'version.json')
            page.evaluate('''() => {
              const time=Date.now();
              const quest={id:'synthetic-completed',name:'Syntetyczny szkic',type:'contract',stat:2,xp:20,extra:[],steps:[]};
              localStorage.setItem('pathfinder-v01',JSON.stringify({
                quests:[quest],log:[{...quest,time}],reports:[{id:'old-test-report',story:'Starsza opowieść QA.',time}],
                diary:[{id:'qa-private',text:'PRYWATNY-NIE-EKSPORTUJ',time}],
              }));
            }''')
        page.goto(args.url)
        ui = visit(page)
        before = page.evaluate(read)
        if w==640:
            draft(ui,'Anna Testowska, ul. Fikcyjna 42, nr sprawy: FIK-123')
            send(ui)
            expect(ui.get_by_role('status')).to_contain_text('Usuń rozpoznane dane')
            assert page.evaluate('testCalls.length')==0
            ui.get_by_role('button',name='Wróć do edycji').click()
            ui.get_by_role('button',name='Szkic',exact=True).click()
        ui.locator('textarea').fill('Syntetyczny szkic qa@example.test')
        ui.get_by_role('button',name='Usuń rozpoznane dane').click()
        expect(ui.locator('textarea')).to_have_value('Syntetyczny szkic [usunięto]')
        shot(page,'01-szkic',size)
        ui.get_by_role('button',name='Dalej',exact=True).click()
        shot(page,'02-kontekst',size)
        ui.get_by_role('button',name='Sprawdź dane').click()
        shot(page,'03-zgoda',size)
        assert json.loads(ui.locator('textarea').input_value())=={
            'message':'Syntetyczny szkic [usunięto]','continuity':'','beasts':[],
        }
        send(ui)
        expect(ui.get_by_text('Opowieść 1/3 · MOCK')).to_be_visible()
        assert page.evaluate("testCalls.length")==1
        assert page.evaluate(read).get('reports',[])==before.get('reports',[])
        shot(page,'04-opowiesc',size)
        ui.get_by_label('Opowieść 1/3 · MOCK').select_option('title')
        ui.locator('textarea').fill('Edytowany szlak')
        ui.get_by_role('checkbox').check()
        ui.get_by_role('button',name='Następna propozycja').click()
        shot(page,'05-dokonanie',size)
        # Partial approval skips the achievement on one viewport.
        if w!=869:
            ui.get_by_role('checkbox').check()
        ui.get_by_role('button',name='Następna propozycja').click()
        shot(page,'06-bestiariusz',size)
        ui.get_by_role('checkbox').check()
        if w==640:
            ui.locator('select').first.select_option('encounter')
            encounter=ui.locator('textarea').input_value()
            ui.locator('textarea').fill('Ulica Fikcyjna 42, nr sprawy: FIK-123.')
            ui.get_by_role('button',name='Zapisz wybrane').click()
            expect(ui.get_by_role('status')).to_contain_text('dane identyfikujące')
            assert page.evaluate(read).get('reports',[])==before.get('reports',[])
            ui.locator('textarea').fill(encounter)
            page.evaluate("""() => {
             const put=IDBObjectStore.prototype.put;
             IDBObjectStore.prototype.put=function(...args){
              IDBObjectStore.prototype.put=put;
              throw new DOMException('synthetic write failure','QuotaExceededError');
             };
            }""")
            ui.get_by_role('button',name='Zapisz wybrane').click()
            expect(ui.get_by_role('status')).to_contain_text('Nie zapisano raportu')
            assert page.evaluate(read).get('reports',[])==before.get('reports',[])
        ui.get_by_role('button',name='Zapisz wybrane').evaluate('b=>{b.click();b.click();}')
        expect(ui.get_by_role('status')).to_contain_text('Wybrane elementy zapisano')
        shot(page,'07-zapis',size)
        after=page.evaluate(read)
        assert after['log']==before['log'] and after['economy']==before['economy']
        assert after['reports'][:-1]==before.get('reports',[])
        if w==640:
            assert after['log'][0]['xp']==20 and after['reports'][0]['id']=='old-test-report'
        saved=after['reports'][-1]
        assert saved['title']=='Edytowany szlak' and len(after['reports'])==len(before.get('reports',[]))+1
        assert len(saved['notes'])==(0 if w==869 else 1)
        assert len(after['beasts'])==len(before.get('beasts',[]))+1
        if w==640:
            old_beast=after['beasts'][-1]
            draft(ui,with_beast=True)
            page.evaluate("mode='update'")
            send(ui)
            expect(ui.get_by_text('Opowieść 1/3 · MOCK')).to_be_visible()
            for _ in range(2):
                ui.get_by_role('button',name='Następna propozycja').click()
            ui.get_by_role('checkbox').check()
            ui.get_by_role('button',name='Zapisz wybrane').click()
            expect(ui.get_by_role('status')).to_contain_text('rozstrzygnij')
            ui.get_by_label('Możliwe powtórne spotkanie').select_option(old_beast['id'])
            ui.get_by_role('button',name='Zapisz wybrane').click()
            expect(ui.get_by_role('status')).to_contain_text('Wybrane elementy zapisano')
            updated=page.evaluate(read)['beasts'][-1]
            assert updated['id']==old_beast['id'] and len(updated['history'])==2 and updated['status']==old_beast['status']
            draft(ui)
            page.evaluate("mode='valid'")
            send(ui)
            expect(ui.get_by_text('Opowieść 1/3 · MOCK')).to_be_visible()
            ui.get_by_role('button',name='Następna propozycja').click()
            ui.get_by_role('button',name='Następna propozycja').click()
            ui.get_by_role('checkbox').check()
            ui.get_by_role('button',name='Zapisz wybrane').click()
            expect(ui.get_by_role('status')).to_contain_text('rozstrzygnij')
            ui.get_by_label('Możliwe powtórne spotkanie').select_option(old_beast['id'])
            ui.get_by_role('button',name='Zapisz wybrane').click()
            expect(ui.get_by_role('status')).to_contain_text('Wybrane elementy zapisano')
            dedup=page.evaluate(read)
            assert len(dedup['beasts'])==1 and len(dedup['beasts'][0]['history'])==3
            assert dedup['log']==before['log']
            draft(ui)
            for mode in ['json','quota','timeout','missing','canon','world','reward']:
                page.evaluate('(modeName)=>{mode=modeName}',mode)
                send(ui)
                expect(ui.get_by_role('button',name='Zatwierdź dane i wyślij')).to_be_enabled()
                assert ui.get_by_role('status').text_content()
                assert page.evaluate(resume)['review'] is None
            page.evaluate("mode='hold'")
            send(ui)
            page.wait_for_function('() => Boolean(window.resolveHold)')
            ui.get_by_role('button',name='Anuluj oczekiwanie').click()
            page.evaluate('resolveHold()')
            expect(ui.get_by_role('button',name='Zatwierdź dane i wyślij')).to_be_enabled()
            assert page.evaluate(resume)['review'] is None
            previous_calls=page.evaluate('testCalls.length')
            context.set_offline(True)
            send(ui)
            expect(ui.get_by_role('status')).to_contain_text('Brak połączenia')
            context.set_offline(False)
            assert page.evaluate('testCalls.length')==previous_calls
            page.evaluate("mode='empty'")
            send(ui)
            expect(ui.get_by_text('Opowieść 1/1 · MOCK')).to_be_visible()
            ui.get_by_role('button',name='Odrzuć raport').click()
            assert page.evaluate(resume)['message']=='Syntetyczny szkic'
        if w==640:
            ui.get_by_role('button',name='Wróć do rozmowy').click()
            page.get_by_role('button',name='Zajrzyj do Kroniki').click()
            expect(page.locator('.book-chapter').filter(has_text='Edytowany szlak')).to_be_visible()
            page.locator('.book-chapter').filter(has_text='Edytowany szlak').click()
            reader=page.locator('.chronicle-reader')
            expect(reader).to_contain_text('Edytowany szlak')
            expect(reader).not_to_contain_text('PRYWATNY-NIE-EKSPORTUJ')
            expect(reader).not_to_contain_text('Syntetyczny szkic')
            reader.get_by_role('button',name='Spis tomów').click()
            assert page.evaluate('window.pathfinderBack()')
            page.locator('[data-hotspot=edran]').click()
            page.get_by_role('button',name='Opowiedz o swojej drodze').click()
        ui.locator('textarea').fill('Szkic zachowany po restarcie')
        page.set_viewport_size({'width':h,'height':w})
        expect(page.locator('#landscape-required')).to_be_visible()
        page.set_viewport_size({'width':w,'height':h})
        expect(ui.locator('textarea')).to_have_value('Szkic zachowany po restarcie')
        page.reload()
        ui=visit(page)
        expect(ui.locator('textarea')).to_have_value('Szkic zachowany po restarcie')
        assert not errors,errors
        print(f'PASS {size}: one VN, exact preview, edited and partial approval, persistence and rotate',flush=True)
        context.close()
