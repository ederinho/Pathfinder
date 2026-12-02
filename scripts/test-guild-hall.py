"""Check the first Living World room in the real www application."""
import argparse
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
parser.add_argument('--screens',type=Path)
args=parser.parse_args()

with sync_playwright() as playwright:
    browser=playwright.chromium.launch(executable_path='/usr/bin/chromium')
    for width,height in [(640,360),(900,400),(1024,600),(360,800)]:
        page=browser.new_page(viewport={'width':width,'height':height},reduced_motion='reduce',has_touch=True)
        errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.goto(args.url)
        expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
        page.locator('#startContinue').click()
        page.get_by_role('button',name='Pomiń na razie').click()
        page.locator('[data-tab=world]').tap()
        page.locator('[data-dest=guild]').tap()
        expect(page.locator('[data-dest=road]')).to_have_count(0)
        hall=page.locator('.guild-hall-scene')
        expect(hall).to_be_visible()

        def shot(label):
            if args.screens:
                page.screenshot(path=args.screens/f'{label}-{width}x{height}.png')

        assert hall.bounding_box()==dict(x=0,y=0,width=width,height=height)
        assert page.evaluate('document.documentElement.scrollHeight===innerHeight')
        misses=hall.locator('[data-hotspot]').evaluate_all("""nodes=>nodes.filter(node=>{
          const r=node.getBoundingClientRect();
          return r.width<44||r.height<44||!node.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
        }).map(node=>node.dataset.hotspot)""")
        assert not misses,misses
        shot('sala-gildii')
        hall.get_by_role('button',name='Tablica Gildii').press('Enter')
        expect(page.locator('#guildBoard')).to_be_visible()
        shot('tablica-z-sali')
        page.evaluate('pathfinderBack()')
        page.locator('[data-tab=journal]').tap()
        expect(page.get_by_role('button',name='Wstecz',exact=True)).to_be_visible()
        page.evaluate('pathfinderBack()')
        expect(hall).to_be_visible()
        hall.get_by_role('button',name='Spotkania w Gildii').tap()
        meeting=page.get_by_role('dialog',name='Spotkania w Gildii')
        expect(hall.get_by_role('button',name='Kael',exact=True)).to_be_visible()
        expect(meeting.get_by_role('button',name='Znajomości w Gildii')).to_be_visible()
        shot('spotkania')
        page.evaluate('pathfinderBack()')
        for marker,room in [('market','market'),('archive','archive')]:
            hall.locator(f'[data-hotspot={marker}]').tap()
            expect(page.locator('#world')).to_have_attribute('data-location',room)
            page.evaluate('pathfinderBack()')
            expect(hall).to_be_visible()
        for label,room in [('Idź: Kwatera Wędrowca','chamber'),('Idź: Dziedziniec Ostatniej Latarni','courtyard')]:
            hall.get_by_role('button',name='Przejścia').tap()
            page.get_by_role('dialog',name='Przejścia').get_by_role('button',name=label,exact=True).tap()
            expect(page.locator('#world')).to_have_attribute('data-location',room)
            page.evaluate('pathfinderBack()')
            expect(hall).to_be_visible()
        hall.get_by_role('button',name='Sanktuarium').tap()
        expect(page.locator('#world')).to_have_attribute('data-location','sanctuary')
        page.evaluate('pathfinderBack()')
        expect(hall).to_be_visible()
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
        page.locator('#startContinue').click()
        expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
        page.locator('[data-tab=world]').tap()
        page.locator('[data-dest=guild]').tap()
        expect(hall).to_be_visible()
        for id in ('silas','morrigan','lita','tarek'):
            expect(hall.locator(f'[data-hotspot={id}]')).to_be_visible()
        actors=hall.locator('.hall-actor').evaluate_all("""nodes=>nodes.filter(node=>{
          const r=node.getBoundingClientRect();
          return !node.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
        }).map(node=>node.dataset.hotspot)""")
        assert not actors,actors
        shot('sala-gildii-po-odblokowaniu')
        page.locator('[data-tab=world]').tap()
        expect(page.locator('[data-dest=road]')).to_be_enabled()
        page.locator('[data-dest=road]').tap()
        expect(page.locator('#world')).to_have_attribute('data-location','road')
        expect(page.locator('.atlas-region')).to_have_count(0)
        assert not errors,errors
        print(f'PASS {width}×{height} · hotspoty, Tablica, Dziennik, spotkania, przejścia, atlas i brak scrolla',flush=True)
