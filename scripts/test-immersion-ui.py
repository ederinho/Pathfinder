"""Exercise panorama navigation against the real www application."""
import argparse
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
parser.add_argument('--screens',type=Path)
args=parser.parse_args()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium')
    for width,height in [(640,360),(900,400),(1024,600),(360,800)]:
        context=browser.new_context(viewport={'width':width,'height':height},reduced_motion='reduce',
            has_touch=True,service_workers='block')
        page=context.new_page()
        errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.on('response',lambda response:errors.append(response.url) if response.status>=400 else None)
        page.route('**/*',lambda route:route.continue_() if route.request.url.startswith(args.url) else route.abort())
        page.goto(args.url)
        expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
        page.get_by_role('button',name='Pomiń na razie').click()
        page.locator('[data-tab=world]').tap()
        expect(page.locator('[data-dest=road]')).to_be_disabled()
        page.evaluate("""async () => {
            const {normalize}=await import('./storage-921.js');
            const {advanceCampaign,campaignMenu}=await import('./authored-campaign-921.js');
            const {queueArchive,flushArchive}=await import('./archive-921.js');
            await flushArchive();
            const data=normalize({quests:[],log:[]},{fresh:true});
            data.origins.seen=true;
            const progress=data.authoredCampaign;
            for(let i=0;i<850;i++){
                const {id,choices,scene}=campaignMenu(progress);
                if(id==='book-two-end'){await queueArchive(data);return}
                const wanted={
                    'II.01.choice':'ready','DF.01':'A','II.08':'watch',
                    'DF.02.entry':'skip','II.21.entry':'skip',
                }[id];
                const available=choices.filter(row=>!row.locked&&row.id!=='name'&&!row.serviceOutcome);
                const choice=available.find(row=>row.id===wanted) ??
                    available.find(row=>['continue','skip','none'].includes(row.id)) ?? available[0];
                const key=progress.line+1<scene.lines.length?null:choice?.id;
                if(!advanceCampaign(data,{line:progress.line,length:progress.trail.length},key))
                    throw Error(id+' '+key);
            }
            throw Error('No Book II handoff');
        }""")
        page.reload()
        expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
        def room(id):
            expect(page.locator('#world')).to_have_attribute('data-location',id)
            scene=page.locator('#world > .sanctuary-pilot')
            expect(scene).to_be_visible()
            assert scene.bounding_box()==dict(x=0,y=0,width=page.viewport_size['width'],height=page.viewport_size['height'])
            assert page.evaluate('document.documentElement.scrollHeight===innerHeight')
            canvas=scene.locator('.sanctuary-plane').bounding_box()
            assert abs(canvas['width']/canvas['height']-1672/941)<.045,(id,canvas)
            missed=scene.locator('[data-hotspot]').evaluate_all("""nodes=>nodes.filter(node=>{
              const r=node.getBoundingClientRect();
              return r.width<44||r.height<44||!node.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
            }).map(n=>n.dataset.hotspot)""")
            assert not missed,(id,missed)
        def shot(name):
            if args.screens:
                page.screenshot(path=args.screens/f'{name}-{width}x{height}.png',animations='disabled')
        def hotspot(key):
            return page.locator(f'#world [data-hotspot={key}]')
        def tap(key,label):
            hotspot(key).tap()
            context=page.locator('.scene-context[open]')
            if context.count():
                context.get_by_role('button',name=label,exact=True).tap()
        page.locator('[data-tab=world]').tap()
        page.locator('[data-dest=guild]').tap()
        page.locator('[data-dest=hall]').tap()
        room('hall')
        board=hotspot('board')
        bounds=board.bounding_box()
        assert bounds['width']>=44 and bounds['height']>=44
        board.focus()
        board.press('Enter')
        expect(page.locator('#guildBoard')).to_be_visible()
        page.get_by_role('button',name='Zamknij tablicę').tap()
        shot('gildia-punkt-i-klik')
        tap('meeting','Pogawędka z Kaelem')
        dialog=page.get_by_role('dialog',name='Rozmowa · Kael')
        expect(dialog).to_be_visible()
        expect(dialog.locator('.immersion-vn-background')).to_be_visible()
        dialog.get_by_role('button',name='Wróć do świata').tap()
        for key,label in [('market','Kram Rovana'),('archive','Archiwum Gildii'),('chamber','Kwatera Wędrowca'),('courtyard','Dziedziniec Ostatniej Latarni')]:
            tap('passages' if key in ('chamber','courtyard') else key,'Idź: '+label)
            room(key)
            shot(key)
            page.locator('[data-tab=journal]').tap()
            page.evaluate('pathfinderBack()')
            room(key)
            shot(key)
            page.get_by_role('button',name='‹ Wróć',exact=True).tap()
            room('hall')
        page.get_by_role('button',name='Atlas',exact=True).tap()
        page.get_by_role('button',name='‹ Mapa świata').tap()
        page.locator('[data-dest=road]').tap()
        room('road')
        shot('road')
        for key,label in [('workshop','Warsztat Torvena'),('herbalist','Dom Miry'),('bridge','Stary most'),
                          ('mill','Stary młyn wodny'),('stone','Kamień pod korzeniami')]:
            tap('passages' if key in ('chamber','courtyard') else key,'Idź: '+label)
            room(key)
            shot(key)
            page.get_by_role('button',name='‹ Wróć',exact=True).tap()
            room('road')
        if width==900:
            page.set_viewport_size({'width':390,'height':844})
            room('road')
            print('PASS obrót w lokacji zachował panoramę i stan')
        assert not errors,errors
        print(f'PASS {width}x{height} · dotyk, Enter, dialog, powrót, 11 panoram')
        context.close()
