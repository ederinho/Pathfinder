"""Exercise the shared HUD and start gate in a fresh Chromium save."""
import argparse
from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
url = parser.parse_args().url.rstrip('/') + '/'
sizes = [(640,360),(869,400),(900,400),(1024,600)]
tabs = ['Dziennik','Postać','Świat','Kronika','Bestiariusz','Ustawienia']

def hit(control):
    expect(control).to_be_in_viewport()
    assert control.evaluate("""e=>{
      const r=e.getBoundingClientRect();
      return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    }""")
    control.tap()

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium')
    for w,h in sizes:
        q=browser.new_page(viewport={'width':w,'height':h},has_touch=True,
                           device_scale_factor=2 if w in (869,360) else 1,
                           reduced_motion='reduce',service_workers='block')
        errors=[]
        q.on('pageerror',lambda e:errors.append(str(e)))
        q.goto(url)
        expect(q.locator('#startContinue')).to_be_visible()
        expect(q.locator('#hudStatus')).to_be_hidden()
        if w==640:
            q.keyboard.press('Enter')
        else:
            q.locator('#splash').tap(position={'x':12,'y':12})
            q.touchscreen.tap(12,12)
        expect(q.locator('#characterCreator')).to_have_count(1)
        hit(q.get_by_role('button',name='Pomiń na razie'))
        nav=q.locator('#pathfinderHud')
        status=q.locator('#hudStatus')
        expect(status).to_contain_text('Dzień 1')
        expect(status).to_contain_text('Złoto 0')
        assert nav.locator('[data-tab]').all_inner_texts()==tabs
        for label in tabs:
            control=nav.get_by_role('button',name=label,exact=True)
            hit(control)
            expect(control).to_have_attribute('aria-current','page')
        hit(q.get_by_role('button',name='Schowaj menu'))
        expect(nav).to_be_hidden()
        expect(status).to_be_in_viewport()
        q.set_viewport_size({'width':h,'height':w})
        expect(q.locator('#landscape-required')).to_be_visible()
        q.set_viewport_size({'width':w,'height':h})
        hit(q.get_by_role('button',name='Pokaż menu'))
        hit(nav.get_by_role('button',name='Świat',exact=True))
        hit(q.locator('[data-dest=guild]'))
        hit(q.locator('[data-hotspot=board]'))
        board=q.locator('#guildBoard')
        hit(board.locator('.noticeboard-slip').first)
        hit(q.locator('#contractDetail').get_by_role('button',name='Przyjmij kontrakt'))
        hit(board.get_by_role('button',name='Zamknij tablicę'))
        hit(nav.get_by_role('button',name='Dziennik',exact=True))
        hit(q.locator('.journal-contract-row').first)
        hit(q.get_by_role('button',name='Odbierz nagrodę'))
        expect(q.locator('#hudGold')).not_to_have_text('0')
        saved=q.locator('#hudGold').inner_text()
        q.reload()
        hit(q.locator('#startContinue'))
        expect(q.locator('#hudGold')).to_have_text(saved)
        assert not errors,errors
        print(f'PASS {w}×{h}: start, sześć sekcji, HUD zwinięty, obrót, usługa, zapis i restart',flush=True)
        q.close()

    q=browser.new_page(service_workers='block')
    routes=[]
    q.route('**/app-921.js',lambda route:routes.append(route))
    q.goto(url,wait_until='commit')
    expect(q.locator('#startLoading')).to_be_visible()
    q.locator('#splash').click(position={'x':8,'y':8})
    expect(q.locator('#startContinue')).to_be_hidden()
    assert q.locator('main').get_attribute('inert') is not None
    routes[0].continue_()
    expect(q.locator('#startContinue')).to_be_visible()
    q.close()

    q=browser.new_page(service_workers='block')
    q.add_init_script("""if(!sessionStorage.qaFailed){
      sessionStorage.qaFailed='1';
      indexedDB.open=()=>{throw new Error('synthetic archive failure')};
    }""")
    q.goto(url)
    expect(q.get_by_role('heading',name='Nie można otworzyć archiwum')).to_be_visible()
    expect(q.locator('#hudStatus')).to_be_hidden()
    q.get_by_role('button',name='Spróbuj ponownie').click()
    expect(q.locator('#startContinue')).to_be_visible()
    q.close()
    print('PASS powolny start, blokada przed wczytaniem, awaria archiwum i ponowienie',flush=True)

    q=browser.new_page(viewport={'width':640,'height':360},service_workers='block',has_touch=True)
    q.goto(url+'version.json')
    q.evaluate("""() => {
      const log=Array.from({length:400},(_,i)=>({id:'hud-'+i,name:'Zlecenie syntetyczne',
        xp:1000,stat:0,extra:[],guildGold:30,time:Date.now()-i}));
      localStorage.setItem('pathfinder-v01',JSON.stringify({log,quests:[],storyWorld:{
        version:1,narrative:2,node:'silas',line:0,finished:false,flags:[],
        encounters:{kael:0,merchant:0,oracle:0}
      }}));
    }""")
    q.goto(url)
    hit(q.locator('#startContinue'))
    expect(q.locator('#hudGold')).to_have_text('12000')
    expect(q.locator('#hudDay')).to_have_text('2')
    hit(q.get_by_role('button',name='Schowaj menu'))
    q.evaluate("""async () => {
      const {readStory,advanceStory}=await import('/app-921.js');
      const {storyNodes}=await import('/story-921.js');
      for(let i=0;i<30&&readStory().node!=='morrigan';i++){
        const s=readStory(),n=storyNodes[s.node];
        await advanceStory(s,s.line<n.lines.length-1?null:0);
      }
    }""")
    expect(q.locator('#hudDay')).to_have_text('3')
    expect(q.locator('#hudGold')).to_have_text('12000')
    expect(q.locator('#hudStatus')).to_be_in_viewport(ratio=1)
    q.reload()
    hit(q.locator('#startContinue'))
    expect(q.locator('#hudDay')).to_have_text('3')
    expect(q.locator('#hudGold')).to_have_text('12000')
    q.close()
    print('PASS migracja, duże saldo i zmiana autorskiego dnia przy zwiniętym HUD',flush=True)
