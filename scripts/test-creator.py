"""Acceptance test for the offline creator and Origins."""
import argparse
import base64
import re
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
mock = json.loads(subprocess.check_output(['node','-e',"""
import('./www/chronicler-report-921.mjs').then(m=>console.log(JSON.stringify(
 m.mockReport({message:'Syntetyczny profil',beasts:[]}))));
"""]))
read = """() => new Promise((resolve,reject)=>{
 const r=indexedDB.open('pathfinder-archive-v1');r.onerror=()=>reject(r.error);
 r.onsuccess=()=>{const db=r.result;const req=db.transaction('snapshots').objectStore('snapshots').get('current');
 req.onsuccess=()=>{db.close();resolve(req.result.data)};};
})"""
sizes = [(640,360),(869,400),(900,400),(1024,600)]

def start(page):
    page.locator('#startContinue').click()
    return page.locator('#characterCreator')

def shot(ui, name, w, h):
    assert ui.evaluate("""node=>{
       const boundary=node.getBoundingClientRect();
       const inside=[...node.querySelectorAll('button,select,textarea,input,li')].filter(e=>e.getClientRects().length);
       return inside.every(e=>{const r=e.getBoundingClientRect();
         return r.right<=boundary.right+1 && r.bottom<=boundary.bottom+1 && (e.tagName!=='TEXTAREA'||r.height>34);});
    }"""), (w,h,name)
    if args.screens:
        ui.page.screenshot(path=args.screens / f'{w}x{h}-{name}.png')

def write_identity(ui, name):
    ui.get_by_label('Imię lub pseudonim').fill(name)
    ui.get_by_label('Krótka charakterystyka').fill('Syntetyczny profil ' + 'długi opis. '*84)
    ui.get_by_role('button',name='Wybierz portret').click()
    ui.get_by_role('combobox',name='Portret',exact=True).select_option('scholar')
    expect(ui.get_by_alt_text('Portret Wędrowca')).to_have_attribute('src',re.compile('^data:image/svg'))
    ui.get_by_role('button',name='Dalej').click()

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium')
    for w,h in sizes:
        c = browser.new_context(viewport={'width':w,'height':h},reduced_motion='reduce',service_workers='block')
        page = c.new_page()
        errors = []
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.route('**/*',lambda route:route.continue_() if route.request.url.startswith(args.url) else route.abort())
        page.goto(args.url)
        ui = start(page)
        expect(ui.get_by_role('heading',name='Przed wyruszeniem')).to_be_visible()
        before = page.evaluate(read)
        shot(ui,'01-wprowadzenie',w,h)
        ui.get_by_role('button',name='Stwórz postać').click()
        shot(ui,'02-tozsamosc',w,h)
        ui.get_by_label('Imię lub pseudonim').fill('Próbny Wędrowiec')
        ui.get_by_role('button',name='Wybierz portret').click()
        if w==640:
            pixel=base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aDwoAAAAASUVORK5CYII=')
            ui.locator('input[type=file]').set_input_files({'name':'fixture.png','mimeType':'image/png','buffer':pixel})
            expect(ui.get_by_alt_text('Portret Wędrowca')).to_have_attribute('src',re.compile('^data:image/jpeg'))
        ui.get_by_role('combobox',name='Portret',exact=True).select_option('guardian')
        shot(ui,'03-portret',w,h)
        ui.get_by_role('button',name='Poprzedni etap').click()
        write_identity(ui,'Próbny Wędrowiec')
        shot(ui,'04-pochodzenie',w,h)
        if w!=869:
            ui.get_by_label('Moja dotychczasowa droga').fill('Syntetyczny szlak przed grą.')
            ui.get_by_role('checkbox').check()
        if w==640:
            ui.get_by_role('button',name='Zapisz szkic i wyjdź').click()
            page.reload()
            ui=start(page)
            expect(ui.get_by_label('Moja dotychczasowa droga')).to_have_value('Syntetyczny szlak przed grą.')
            page.set_viewport_size({'width':h,'height':w})
            expect(ui.get_by_label('Moja dotychczasowa droga')).to_have_value('Syntetyczny szlak przed grą.')
            page.set_viewport_size({'width':w,'height':h})
        ui.get_by_role('button',name='Pomiń etap' if w==869 else 'Dalej').click()
        shot(ui,'05-kierunek',w,h)
        if w==640:
            page.set_viewport_size({'width':360,'height':320})
            shot(ui,'viewport-zmniejszony',360,320)
            page.set_viewport_size({'width':w,'height':h})
        if w!=869:
            ui.get_by_label('Cele, umiejętności lub nawyki').fill('Syntetyczny cel')
            ui.get_by_label('Preferencje i ograniczenia').fill('Syntetyczna preferencja')
        ui.get_by_role('button',name='Pomiń etap' if w==869 else 'Dalej').click()
        shot(ui,'06-karta',w,h)
        expect(ui.get_by_text('Nowicjusz · Poziom 1 · 0 EXP')).to_be_visible()
        ui.get_by_role('button',name='Atrybuty').click()
        expect(ui.locator('.creator-stats li')).to_have_count(12)
        shot(ui,'07-atrybuty',w,h)
        c.set_offline(True)
        if w==640:
            page.evaluate("""()=>{
              const put=IDBObjectStore.prototype.put;
              IDBObjectStore.prototype.put=function(...args){
                IDBObjectStore.prototype.put=put;
                throw new DOMException('synthetic error','QuotaExceededError');
              };
            }""")
            ui.get_by_role('button',name='Przybądź do Ostatniej Latarni').click()
            expect(ui.get_by_role('status')).to_contain_text('Nie zapisano postaci')
            assert page.evaluate(read)==before
        ui.get_by_role('button',name='Przybądź do Ostatniej Latarni').evaluate('b=>{b.click();b.click()}')
        expect(ui).to_have_count(0)
        expect(page.locator('#world')).to_have_attribute('data-location','hall')
        expect(page.locator('dialog.authored-scene[open]')).to_have_attribute('data-scene','I.00')
        after = page.evaluate(read)
        assert after['profile']['archetype']=='scholar' and after['profile']['name']=='Próbny Wędrowiec'
        for key in ['log','economy','quests']:
            assert after[key]==before[key],key
        assert after['origins']['creatorPending'] is False
        assert after['origins']['reward'] is None
        if w==869:
            assert not after['origins']['context'] and not after['origins']['currentGoals']
        assert not errors,errors
        c.close()
        print(f'PASS {w}x{h}: layout, stages, portrait, 12 attributes, offline IndexedDB, hall then existing I.00',flush=True)

    c = browser.new_context(viewport={'width':900,'height':400},reduced_motion='reduce',
        service_workers='block',accept_downloads=True)
    c.add_init_script('window.testReport='+json.dumps(mock)+''';
     window.calls=[];
     window.Capacitor={isNativePlatform:()=>true,getPlatform:()=> 'android',Plugins:{
      PathfinderDevToken:{readToken:async()=>({token:'a'.repeat(64)})},
      CapacitorHttp:{request:async ({url,data})=>{
       if(!url.endsWith('/v1/chronicle/report'))throw Error('unexpected endpoint');
       calls.push(data);
       return {status:200,data:{schema:'pathfinder-personal-report-v1',mode:'mock',report:testReport}};
      }}
     }};
    ''')
    page=c.new_page()
    page.route('**/*',lambda route:route.continue_() if route.request.url.startswith(args.url) else route.abort())
    page.on('dialog',lambda dialog:dialog.accept())
    page.goto(args.url+'version.json')
    page.evaluate("""()=>{
     const time=Date.now();
     localStorage.setItem('pathfinder-v01',JSON.stringify({
       profile:{name:'Powracający wędrowiec'},quests:[],
       log:[{id:'origins-award:0',name:'Dawna nagroda QA',stat:0,extra:[],xp:100,time}],
       origins:{version:1,seen:true,story:'Wcześniejszy wpis QA',achievements:'',goals:'',reward:500,updated:time},
       kaelMemory:{profile:'OSOBNE-QA',goals:'',preferences:''},
       diary:[{id:'qa-secret',text:'PRYWATNY-QA',time}],
     }));
    }""")
    page.goto(args.url)
    expect(start(page)).to_have_count(0)
    before=page.evaluate(read)
    page.locator('nav [data-tab=character]').click()
    page.locator('[data-cview=story]').click()
    page.get_by_role('button',name='Edytuj Kartę Wędrowca').click()
    ui=page.locator('#characterCreator')
    write_identity(ui,'Powracający wędrowiec')
    ui.get_by_label('Moja dotychczasowa droga').fill('Prywatny szkic QA.')
    ui.get_by_role('button',name='Dalej').click()
    ui.get_by_role('button',name='Pomiń etap').click()
    ui.get_by_role('button',name='Biografia',exact=True).click()
    ui.get_by_label('Biografia zatwierdzana przy zapisie').fill('Ręcznie zapisana biografia QA.')
    ui.get_by_role('button',name='Zapisz Kartę Wędrowca').click()
    expect(ui).to_have_count(0)
    expect(page.locator('dialog.authored-scene[open]')).to_have_count(0)
    after=page.evaluate(read)
    for key in ['log','economy','authoredCampaign','storyWorld','kaelMemory','diary']:
        assert after.get(key)==before.get(key),key
    assert after['origins']['reward']==500
    page.get_by_role('button',name='Przygotuj biografię z Kronikarzem').click()
    workspace=page.locator('.chronicler-workspace')
    expect(workspace.locator('textarea')).to_have_value('')
    workspace.get_by_role('button',name='Wczytaj lokalne Origins').click()
    assert page.evaluate('calls.length')==0
    workspace.locator('textarea').fill('Syntetyczny profil')
    def send():
        workspace.get_by_role('button',name='Dalej',exact=True).click()
        workspace.get_by_role('button',name='Sprawdź dane').click()
        wire=json.loads(workspace.locator('textarea').input_value())
        assert wire=={'message':'Syntetyczny profil','continuity':'','beasts':[]}
        workspace.get_by_role('button',name='Zatwierdź dane i wyślij').click()
        expect(workspace.get_by_text('Opowieść 1/3 · MOCK')).to_be_visible()
    send()
    if args.screens:
        page.screenshot(path=args.screens/'900x400-biografia-mock.png')
    workspace.get_by_role('button',name='Odrzuć raport').click()
    assert page.evaluate(read)['origins']['narrative']=='Ręcznie zapisana biografia QA.'
    send()
    change='Zatwierdzona fikcja. '+mock['story']
    workspace.locator('textarea').fill(change)
    workspace.get_by_role('checkbox').check()
    workspace.get_by_role('button',name='Zapisz wybrane').click()
    expect(workspace.get_by_role('status')).to_contain_text('Wybrane elementy zapisano')
    result=page.evaluate(read)
    assert result['origins']['narrative']==change
    assert result['log']==before['log'] and not result.get('beasts')
    workspace.get_by_role('button',name='Wróć do rozmowy').click()
    page.locator('nav [data-tab=history]').click()
    expect(page.locator('.book-chapter').filter(has_text='Pochodzenie')).to_be_visible()
    page.locator('.book-chapter').filter(has_text='Pochodzenie').click()
    reader=page.locator('.chronicle-reader')
    pieces=[]
    forward=reader.get_by_role('button',name='Następna rozkładówka')
    while True:
        pieces.extend(reader.locator('.chronicle-leaf-text').all_text_contents())
        if forward.is_disabled():
            break
        forward.click()
    assert ''.join(pieces)==change
    assert 'PRYWATNY-QA' not in ''.join(pieces)
    assert 'Prywatny szkic QA' not in ''.join(pieces)
    print('PASS legacy save, authored progress, explicit AI input and approved biography in the Chronicle',flush=True)
