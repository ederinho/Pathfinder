import argparse
import re
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser(description='Verify the settings tab and persistent preferences.')
parser.add_argument('url')
parser.add_argument('--screens', type=Path)
args = parser.parse_args()
if args.screens:
    args.screens.mkdir(parents=True, exist_ok=True)

categories = ('general', 'display', 'audio', 'ai', 'privacy', 'backup', 'updates')
channels = {
    'livingMusic': ('livingMusicVolume', 'music', 'musicVolume'),
    'livingAmbient': ('livingAmbientVolume', 'ambient', 'ambientVolume'),
    'livingVoice': ('livingVoiceVolume', 'voice', 'voiceVolume'),
    'sound': ('livingEffectVolume', None, 'effectVolume'),
}

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path='/usr/bin/chromium')
    for width, height in [(640, 360), (869, 400), (900, 400), (1024, 600)]:
        page = browser.new_page(viewport={'width': width, 'height': height}, service_workers='block')
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(args.url + 'version.json')
        page.evaluate("localStorage.setItem('pathfinder-fx','0')")
        page.goto(args.url)
        page.locator('#startContinue').click()
        page.get_by_role('button', name='Pomiń na razie').click()
        page.locator('#settingsOpen').click()
        settings = page.locator('#settingsDialog')
        expect(settings).to_be_visible()
        expect(page.locator('#settingsOpen')).to_have_class(re.compile(r'\bactive\b'))
        assert settings.evaluate("(node) => node.tagName === 'SECTION'")
        for key in categories:
            category=settings.locator(f'[data-settings-open={key}]')
            category.scroll_into_view_if_needed()
            assert category.evaluate("""e=>{
              const r=e.getBoundingClientRect();
              return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
            }""")
            category.click()
            panel = settings.locator(f'[data-settings-page={key}]')
            expect(panel).to_be_visible()
            for i in range(panel.locator('.settings-leaf').count()):
                rects = settings.evaluate("""node => {
                  const viewport = node.getBoundingClientRect();
                  return [...node.querySelectorAll('button, input, p, h3, label')].filter(el =>
                    el.getClientRects().length && el.offsetWidth > 1).filter(el => {
                    const box = el.getBoundingClientRect();
                    const local=el.closest('.settings-categories,.settings-pages');
                    const mayScroll=local&&getComputedStyle(local).overflowY==='auto';
                    return (!mayScroll && box.bottom > viewport.bottom + 1) || box.right > viewport.right + 1;
                  }).map(el => el.id || el.textContent.trim());
                }""")
                assert not rects, (width, height, key, i, rects)
                assert settings.evaluate(
                    'el => el.scrollHeight <= el.clientHeight + 1 && el.scrollWidth <= el.clientWidth + 1'
                ), (width, height, key, i, 'settings scroll')
                assert page.evaluate(
                    'document.scrollingElement.scrollHeight <= window.innerHeight + 1'
                ), (width, height, key, i, 'document scroll')
                assert settings.locator('.settings-categories').evaluate('e=>e.scrollHeight<=e.clientHeight+1')
                assert category.bounding_box()['height']>=44
                if args.screens and width in (640,869) and i==0:
                    page.screenshot(path=args.screens / f'{key}-{width}x{height}-{i+1}.png')
                if i + 1 < panel.locator('.settings-leaf').count():
                    settings.locator('[data-settings-next]').click()
            while settings.locator('[data-settings-prev]:visible:enabled').count():
                settings.locator('[data-settings-prev]').click()
        expect(settings.locator('[data-app-version]')).to_have_text('v0.27.0 · Build 2700', use_inner_text=False)
        settings.locator('[data-settings-open=ai]').click()
        for _ in range(2):
            settings.locator('[data-settings-next]').click()
        profile = settings.locator('#settings-memory-profile')
        profile.fill('Syntetyczna pamięć Kaela')
        if width==640:
            page.set_viewport_size({'width':640,'height':240})
            expect(settings).to_have_class(re.compile(r'\bsettings-editing-compact\b'))
            expect(profile).to_be_in_viewport(ratio=1)
            assert page.evaluate('document.scrollingElement.scrollHeight<=innerHeight+1')
            if args.screens:
                page.screenshot(path=args.screens/'formularz-640x240.png')
            page.set_viewport_size({'width':width,'height':height})
        settings.locator('[data-settings-next]').click()
        settings.locator('[data-settings-prev]').click()
        expect(profile).to_have_value('Syntetyczna pamięć Kaela')
        page.locator('.hud-back').click()
        page.locator('#settingsOpen').click()
        expect(profile).to_have_value('Syntetyczna pamięć Kaela')
        settings.get_by_role('button', name='Zapisz lokalnie').filter(visible=True).click()
        expect(settings.get_by_text('Pamięć zapisana na urządzeniu.').filter(visible=True)).to_be_visible()
        if width==640:
            profile.fill('')
            page.once('dialog',lambda dialog:dialog.dismiss())
            settings.get_by_role('button',name='Zapisz lokalnie').filter(visible=True).click()
            expect(profile).to_have_value('')
            assert page.evaluate("import('./app-921.js').then(app=>app.readKaelMemory().profile)")=='Syntetyczna pamięć Kaela'
            page.once('dialog',lambda dialog:dialog.accept())
            settings.get_by_role('button',name='Zapisz lokalnie').filter(visible=True).click()
            expect(settings.get_by_text('Pamięć zapisana na urządzeniu.').filter(visible=True)).to_be_visible()
            assert page.evaluate("import('./app-921.js').then(app=>app.readKaelMemory().profile)")==''
            profile.fill('Syntetyczna pamięć Kaela')
            settings.get_by_role('button',name='Zapisz lokalnie').filter(visible=True).click()
            expect(settings.get_by_text('Pamięć zapisana na urządzeniu.').filter(visible=True)).to_be_visible()
        for _ in range(3):
            settings.locator('[data-settings-next]').click()
        oracle = settings.locator('#settings-memory-oracle')
        oracle.fill('Syntetyczna pamięć Wyroczni')
        settings.get_by_role('button', name='Zapisz lokalnie').filter(visible=True).click()
        expect(settings.get_by_text('Pamięć zapisana na urządzeniu.').filter(visible=True)).to_be_visible()
        settings.locator('[data-settings-open=general]').click()
        page.locator('#livingHaptic').check()
        settings.locator('[data-settings-open=display]').click()
        expect(page.locator('#livingTextFx')).not_to_be_checked()
        page.locator('#livingFx').check()
        expect(page.locator('#livingTextFx')).not_to_be_checked()
        page.locator('#livingTextFx').check()
        page.locator('#livingBattery').check()
        settings.locator('[data-settings-open=audio]').click()
        for n, (control, (slider, toggle_key, volume_key)) in enumerate(channels.items(), 1):
            checkbox = page.locator(f'#{control}')
            checkbox.check()
            checkbox.uncheck()
            page.locator(f'#{slider}').fill(str(n * 16))
            assert page.evaluate("""([toggle, volume, value]) => {
              const audio = JSON.parse(localStorage.getItem('pathfinder-living-audio-v1'));
              return audio[volume] === value && (toggle ? audio[toggle] === false :
                localStorage.getItem('pathfinder-sound') === '0');
            }""", [toggle_key, volume_key, n * 16])
        page.set_viewport_size({'width': height, 'height': width})
        expect(page.locator('#landscape-required')).to_be_visible()
        page.set_viewport_size({'width': width, 'height': height})
        expect(settings.locator('[data-settings-page=audio]')).to_be_visible()
        page.locator('.hud-back').click()
        expect(page.locator('#world')).to_be_visible()
        page.reload()
        page.locator('#startContinue').click()
        if page.get_by_role('button', name='Pomiń na razie').is_visible():
            page.get_by_role('button', name='Pomiń na razie').click()
        page.locator('#settingsOpen').click()
        settings.locator('[data-settings-open=audio]').click()
        for n, (control, (slider, _, _)) in enumerate(channels.items(), 1):
            expect(page.locator(f'#{control}')).not_to_be_checked()
            expect(page.locator(f'#{slider}')).to_have_value(str(n * 16))
        assert page.evaluate("""['pathfinder-haptic','pathfinder-text-fx','pathfinder-fx']
          .every(key => localStorage.getItem(key) === '1') &&
          JSON.parse(localStorage.getItem('pathfinder-living-audio-v1')).battery === true""")
        settings.locator('[data-settings-open=ai]').click()
        for _ in range(2):
            settings.locator('[data-settings-next]').click()
        expect(settings.locator('#settings-memory-profile')).to_have_value('Syntetyczna pamięć Kaela')
        for _ in range(3):
            settings.locator('[data-settings-next]').click()
        expect(settings.locator('#settings-memory-oracle')).to_have_value('Syntetyczna pamięć Wyroczni')
        assert not errors, errors
        print(f'PASS {width}×{height}: layout, seven categories, all switches/sliders, rotation, back and restart', flush=True)
        page.close()
