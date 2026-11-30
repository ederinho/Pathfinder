"""Exercise the stage 01 Sanctuary in the actual www application."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
parser.add_argument('--screens',type=Path)
args=parser.parse_args()
if args.screens:
 args.screens.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium')
 for w,h in [(900,400),(640,360),(1024,600),(360,800)]:
  page=browser.new_page(viewport={'width':w,'height':h},reduced_motion='reduce')
  page.set_default_timeout(6500)
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(args.url)
  expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
  page.locator('#startContinue').click()
  page.get_by_role('button',name='Pomiń na razie').click()
  page.locator('[data-tab=world]').click()
  page.locator('[data-dest=guild]').click()
  page.locator('[data-hotspot=sanctuary]').click()
  stage=page.locator('.sanctuary-pilot:not(.guild-hall-scene)')
  expect(stage).to_be_visible()
  assert stage.bounding_box()==dict(x=0,y=0,width=w,height=h)
  def shot(label):
   if args.screens:
    page.screenshot(path=args.screens/f'{label}-{w}x{h}.png')
  shot('sanktuarium')
  assert stage.locator('.sanctuary-target').count()==3
  for key in ('oracle','books','door'):
   target=stage.locator(f'[data-hotspot={key}]')
   assert target.evaluate("""e=>{
     const {left,top,width,height}=e.getBoundingClientRect();
     return width>=44&&height>=44&&e.contains(document.elementFromPoint(left+width/2,top+height/2));
   }"""), key
  stage.get_by_role('button',name='Podświetl interakcje').click()
  expect(page.locator('.sanctuary-revealed')).to_be_visible()
  page.locator('#settingsOpen').click()
  expect(page.locator('#settingsDialog')).to_be_visible()
  page.evaluate('pathfinderBack()')
  expect(page.locator('#settingsDialog')).not_to_be_visible()
  for tab in ('journal','character','history','bestiary'):
   page.locator(f'[data-tab={tab}]').click()
   expect(stage).not_to_be_visible()
   if tab in ('character','bestiary'):
    page.get_by_role('button',name='Wstecz',exact=True).click()
   else: page.locator('[data-tab=world]').click()
   expect(stage).to_be_visible()
  stage.locator('[data-hotspot=books]').click()
  expect(page.locator('#campaigns')).to_be_visible()
  page.evaluate('pathfinderBack()')
  expect(stage).to_be_visible()
  stage.locator('[data-hotspot=oracle]').press('Enter')
  talk=page.get_by_role('dialog',name='Rozmowa · Wyrocznia')
  expect(talk.locator('.vn-line')).not_to_be_empty()
  shot('wyrocznia-rozmowa')
  consult=talk.get_by_role('button',name='Porozmawiaj z Wyrocznią')
  expect(consult).to_be_enabled()
  consult.click()
  expect(page.locator('dialog[open]')).to_have_count(2)
  shot('wyrocznia-wejscie-konsultacja')
  page.evaluate('pathfinderBack()')
  expect(talk).to_be_visible()
  page.evaluate('pathfinderBack()')
  expect(talk).not_to_be_visible()
  stage.locator('[data-hotspot=door]').click()
  expect(page.locator('#world')).to_have_attribute('data-location','hall')
  expect(page.locator('.guild-hall-scene')).to_be_visible()
  expect(page.locator('.sanctuary-pilot:not(.guild-hall-scene)')).to_have_count(0)
  page.locator('[data-hotspot=sanctuary]').click()
  expect(stage).to_be_visible()
  stage.get_by_role('button',name='Atlas').click()
  expect(page.locator('.atlas-map')).to_be_visible()
  page.evaluate('pathfinderBack()')
  expect(stage).to_be_visible()
  stage.get_by_role('button',name='Atlas').click()
  page.locator('[data-dest=guild]').click()
  page.locator('[data-hotspot=sanctuary]').click()
  expect(stage).to_be_visible()
  page.reload()
  page.locator('#startContinue').click()
  expect(page.locator('.atlas-region')).to_be_visible()
  page.locator('[data-dest=guild]').click()
  page.locator('[data-hotspot=sanctuary]').click()
  expect(stage).to_be_visible()
  assert not errors,errors
  print('PASS',w,h,'assets · target hits · keyboard · NPC paths · menus · atlas · restore',flush=True)
