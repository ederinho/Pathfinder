import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
parser=argparse.ArgumentParser(description='Verify version, settings, Chronicle reader and Guild board in Chromium.')
parser.add_argument('url')
parser.add_argument('--screens',type=Path)
args=parser.parse_args()
out=args.screens
if out:
 out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium')
 for w,h in [(640,360),(900,400),(360,800)]:
  c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce')
  q=c.new_page()
  errors=[]
  q.on('pageerror',lambda e:errors.append(str(e)))
  q.goto(args.url)
  expect(q.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
  expect(q.locator('#splash')).to_have_count(0)
  q.get_by_role('button',name='Pomiń na razie').click()
  q.locator('#settingsOpen').click()
  settings=q.locator('#settingsDialog')
  for id in ['sound','music','ambient','effects','privacy','ai','backup','updates','general']:
   settings.locator('[data-settings-open='+id+']').click()
   expect(settings.locator('[data-settings-page='+id+']')).to_be_visible()
   if id=='updates':expect(settings.locator('[data-app-version]')).to_have_text('v0.25.8 · Build 2508')
   settings.get_by_role('button',name='‹ Kategorie').click()
  if out:q.screenshot(path=out/f'ustawienia-{w}x{h}.png')
  settings.locator('#settingsClose').click()
  q.locator('[data-tab=world]').click()
  q.locator('[data-dest=guild]').click()
  q.get_by_role('button',name='Rozpocznij kampanię').click()
  dialogue=q.locator('dialog.authored-scene[open]')
  dialogue.get_by_role('button',name='Dalej',exact=True).click()
  expect(dialogue).to_have_attribute('data-position','0:1')
  for _ in range(25):
   if dialogue.get_attribute('data-scene')=='I.02':break
   buttons=dialogue.locator('.vn-choices button:visible:enabled')
   target=dialogue.get_by_role('button',name='Następna strona',exact=True)
   if target.count() and target.is_enabled():
    target.click()
   else:
    position=dialogue.get_attribute('data-position')
    buttons.first.click()
    expect(dialogue).not_to_have_attribute('data-position',position)
  dialogue.get_by_role('button',name='Wróć do świata').click()
  q.locator('[data-tab=history]').click()
  q.get_by_role('button',name='Kronika świata Poznana fabuła i wybory').click()
  world=q.locator('.book-volume').first
  world.get_by_role('button',name='Dzień 1',exact=True).click()
  reader=q.locator('.chronicle-reader')
  expect(reader).to_be_visible()
  expect(reader.locator('article p').first).not_to_be_empty()
  if out:q.screenshot(path=out/f'czytnik-{w}x{h}.png')
  reader.get_by_role('button',name='Zamknij czytnik').click()
  expect(world).to_have_attribute('open','')
  q.locator('[data-tab=world]').click()
  q.locator('[data-dest=guild]').click()
  q.locator('[data-dest=hall]').click()
  q.get_by_role('button',name='Tablica Gildii',exact=True).click()
  board=q.locator('#guildBoard')
  expect(board.locator('.noticeboard-slip').first).to_be_visible()
  pager=board.locator('.view-page-controls')
  expect(pager).to_be_visible()
  pager.get_by_role('button',name='Następna').click()
  expect(pager.locator('[aria-live]')).to_contain_text('Strona 2')
  if out:q.screenshot(path=out/f'tablica-{w}x{h}.png')
  assert not errors,errors
  print(f'PASS {w}x{h} settings, version, reader, board',flush=True)
  c.close()
