"""Verify Living Books with synthetic data and the production browser entry point."""
import argparse
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
parser.add_argument('--screens',type=Path)
args=parser.parse_args()
url=args.url.rstrip('/')+'/'
if args.screens:
    args.screens.mkdir(parents=True,exist_ok=True)

def enter(page):
    page.locator('#startContinue').click()
    skip=page.get_by_role('button',name='Pomiń na razie')
    if skip.is_visible():
        skip.click()

def effect(page,kind,duration,shot=None,direction=None):
    layer=page.locator(f'.living-book-effect[data-effect={kind}]')
    expect(layer).to_have_count(1)
    assert layer.evaluate("""(node, duration)=>{
      const animation=node.firstElementChild.getAnimations()[0];
      const faces=[...node.firstElementChild.children];
      return node.inert && getComputedStyle(node).pointerEvents==='none' &&
        animation?.effect.getTiming().duration===duration &&
        animation.effect.getKeyframes().every(frame=>frame.opacity===undefined) &&
        faces.length===2 && faces.every(face=>getComputedStyle(face).backfaceVisibility==='hidden') &&
        getComputedStyle(faces[1]).backgroundColor==='rgb(212, 180, 129)' &&
        node.querySelector('.living-book-shadow').getAnimations().length===1;
    }""",duration)
    if direction=='left':
        expect(layer).to_have_attribute('data-backward','')
    elif direction=='right':
        assert layer.get_attribute('data-backward') is None
    if shot and args.screens:
        layer.evaluate("""node=>{
          const a=node.firstElementChild.getAnimations()[0];
          a.pause();a.currentTime=a.effect.getTiming().duration*.33;
        }""")
        page.screenshot(path=args.screens/shot)
        layer.evaluate("node=>node.firstElementChild.getAnimations()[0].play()")
    if shot and args.screens and kind=='turn':
        layer.evaluate('''node=>{
          const a=node.firstElementChild.getAnimations()[0];
          a.pause();a.currentTime=a.effect.getTiming().duration*.7;
        }''')
        page.screenshot(path=args.screens/'03-poza-grzbietem-869x400.png')
        layer.evaluate('node=>node.firstElementChild.getAnimations()[0].play()')
    expect(layer).to_have_count(0)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium')
    for w,h in [(640,360),(869,400),(900,400),(1024,600)]:
        context=browser.new_context(viewport=dict(width=w,height=h),reduced_motion='no-preference')
        page=context.new_page()
        errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.goto(url+'version.json')
        page.evaluate("""() => {
          const beasts=[{id:'beast-qa',name:'Cień próby',status:'active',threat:2,
            description:'Syntetyczny wpis Bestiariusza.',abilities:'',weaknesses:'',history:[]}];
          const book={version:1,started:null,chapters:[{week:'2025-01-02',title:'Rozdział QA',
            prose:'Zażółć gęślą jaźń. '.repeat(130)}]};
          localStorage.setItem('pathfinder-v01',JSON.stringify({quests:[],log:[],beasts,book}));
        }""")
        page.goto(url)
        enter(page)
        tabs=page.locator('#pathfinderHud')
        tabs.locator('[data-tab=journal]').click()
        effect(page,'open',700)
        page.locator('[data-jview=journey]').click()
        effect(page,'turn',350,direction='right')
        page.locator('[data-jview=quests]').click()
        effect(page,'turn',350,direction='left')
        tabs.locator('[data-tab=world]').click()
        effect(page,'close',450)
        tabs.locator('[data-tab=bestiary]').click()
        effect(page,'open',700,'01-otwieranie-869x400.png' if w==869 else None)
        leaf=page.locator('.monster-detail-pages')
        leaf.get_by_role('button',name='Następna').click()
        expect(leaf.locator('.view-page-controls span')).to_contain_text('Strona 2')
        effect(page,'turn',350,'02-strona-869x400.png' if w==869 else None,direction='right')
        leaf.get_by_role('button',name='Poprzednia').click()
        expect(leaf.locator('.view-page-controls span')).to_contain_text('Strona 1')
        effect(page,'turn',350,direction='left')
        tabs.locator('[data-tab=history]').click()
        effect(page,'open',700)
        page.get_by_role('button',name='Rozdział QA',exact=False).click()
        reader=page.locator('.chronicle-reader')
        reader.get_by_role('button',name='Następna rozkładówka').click()
        effect(page,'turn',350,direction='right')
        expect(reader.locator('.chronicle-progress')).to_contain_text('2 /')
        assert page.evaluate('document.scrollingElement.scrollHeight<=innerHeight+1')
        page.emulate_media(reduced_motion='reduce')
        reader.get_by_role('button',name='Poprzednia rozkładówka').click()
        expect(reader.locator('.chronicle-progress')).to_contain_text('1 /')
        expect(page.locator('.living-book-effect')).to_have_count(0)
        tabs.locator('[data-tab=bestiary]').click()
        expect(page.locator('.monster-book')).to_be_visible()
        expect(page.locator('.living-book-effect')).to_have_count(0)
        page.emulate_media(reduced_motion='no-preference')
        for mode in ('fx-off','living-battery'):
            page.evaluate('mode=>document.body.classList.add(mode)',mode)
            leaf.get_by_role('button',name='Następna').click()
            expect(page.locator('.living-book-effect')).to_have_count(0)
            leaf.get_by_role('button',name='Poprzednia').click()
            page.evaluate('mode=>document.body.classList.remove(mode)',mode)
        assert not errors,errors
        print(f'PASS {w}×{h}: wejście do trzech ksiąg, zamknięcie, obie strony i preferencje',flush=True)
        context.close()
