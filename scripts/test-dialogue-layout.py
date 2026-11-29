"""Verify dialogue pagination and capture real campaign and NPC screens."""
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
        page=browser.new_page(viewport={'width':width,'height':height},reduced_motion='reduce')
        errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.goto(args.url)
        page.get_by_role('button',name='Pomiń na razie').click()
        page.locator('[data-tab=world]').click()
        page.locator('[data-dest=guild]').click()
        page.get_by_role('button',name='Rozpocznij kampanię').click()
        story=page.get_by_role('dialog',name='Kroniki Zapomnianych Dróg')
        expect(story.locator('.vn-line')).not_to_be_empty()
        expect(story.locator('.narrator-panel')).to_be_visible()
        expect(story.locator('.awakening-portrait')).to_have_count(0)
        if args.screens:
            page.screenshot(path=args.screens/f'narrator-{width}x{height}.png')
        story.get_by_role('button',name='Wróć do świata').click()
        page.locator('[data-dest=sanctuary]').click()
        page.locator('[data-hotspot=oracle]').click()
        page.locator('.scene-context').get_by_role('button',name='Pogawędka z Wyrocznią').click()
        npc=page.get_by_role('dialog',name='Rozmowa · Wyrocznia')
        npc.get_by_role('button',name='Wysłuchaj powitania').click()
        expect(npc.locator('.immersion-silhouette')).to_have_attribute('src','./living-locations-v1/characters/oracle.webp')
        expect(npc.locator('.immersion-vn-background')).to_have_attribute('src','./living-locations-v1/scenes/oracle-sanctuary.webp')
        if args.screens:
            page.screenshot(path=args.screens/f'npc-wyrocznia-{width}x{height}.png')
        assert page.evaluate("""async()=>{
          const {fitDialogue}=await import('./dialogue-layout-921.js');
          const line=document.querySelector('dialog[open] .vn-line');
          const text='Żółć i wróbel. '.repeat(45)+'ą'.repeat(800)+'\\nKoniec.';
          const pages=fitDialogue(text,line);
          return pages.length>2&&pages.map(page=>page.text).join('')===text;
        }""")
        page.evaluate('pathfinderBack()')
        expect(npc).not_to_be_visible()
        expect(page.locator('.sanctuary-pilot')).to_be_visible()
        assert not errors,errors
        print(f'PASS {width}×{height} · narrator, NPC, sztuka Living World, powrót, polskie znaki i długie słowo',flush=True)
