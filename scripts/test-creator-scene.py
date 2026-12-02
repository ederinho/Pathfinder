"""Exercise the production WI-03A scene. Pass the running WWW URL and screenshot directory."""
import re
import sys
from pathlib import Path
from statistics import median
from playwright.sync_api import expect, sync_playwright

url, destination = sys.argv[1:]
shots = Path(destination)
shots.mkdir(parents=True, exist_ok=True)

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    for width, height in [(640, 360), (869, 400), (1024, 600)]:
        page = browser.new_page(viewport={'width': width, 'height': height}, has_touch=True, service_workers='block')
        page.goto(url)
        page.locator('#startContinue').tap()
        ui = page.locator('#characterCreator')
        ui.get_by_role('button', name='Stwórz postać').tap()
        ui.get_by_role('button', name='Lustro Wędrowca').tap()
        expect(ui.get_by_role('group', name='Diagnostyka kadru')).to_have_count(0)
        scene = ui.locator('.creator-scene')
        for body in ('M02','F01'):
            if body=='F01':
                ui.get_by_role('button', name='Sylwetka — następny wariant').tap()
            await_figure = scene.locator('canvas[data-layers]')
            expect(await_figure).to_have_attribute('data-hybrid-body', body)
            expect(scene).to_have_attribute('data-camera','FULL_BODY')
            expect(ui.locator('.creator-scene-controls')).to_be_hidden()
            ui.locator('.creator-mirror-world').evaluate('node => Promise.all(node.getAnimations().map(anim => anim.finished))')
            page.screenshot(path=shots/f'{width}x{height}-{body}-FULL_BODY.png')
            ui.get_by_role('button',name='Wygląd',exact=True).tap()
            expect(scene).to_have_attribute('data-camera','FACE_DETAIL')
            ui.locator('.creator-mirror-world').evaluate('node => Promise.all(node.getAnimations().map(anim => anim.finished))')
            categories = ui.get_by_role('group',name='Kategorie wyglądu')
            expected = [('Twarz',3),('Fryzura',4),('Zarost',4)] if body=='M02' else [('Twarz',2),('Fryzura',4)]
            expect(categories.get_by_role('button')).to_have_count(len(expected))

            def fingerprint():
                canvas = scene.locator('canvas[data-layers]:not([aria-busy])')
                expect(scene.locator('canvas')).to_have_count(1)
                return canvas.evaluate('''canvas => {
                    const {width,height} = canvas;
                    const pixels = canvas.getContext('2d').getImageData(0,0,width,height).data;
                    let hash=0;
                    for(let i=0;i<pixels.length;i+=37) hash=Math.imul(hash^pixels[i],16777619);
                    return hash;
                }''')

            for name,count in expected:
                categories.get_by_role('button',name=name,exact=True).tap()
                next_variant = ui.get_by_role('button',name=f'{name} — następny wariant')
                previous_variant = ui.get_by_role('button',name=f'{name} — poprzedni wariant')
                value = ui.locator('.creator-scene-options .creator-scene-selector').first.locator('output')
                initial = fingerprint()
                labels,images = {value.text_content()},{initial}
                for _ in range(count-1):
                    next_variant.tap()
                    labels.add(value.text_content())
                    images.add(fingerprint())
                assert len(labels)==len(images)==count, (body,name,labels,len(images))
                assert all(label and 'Wariant' not in label for label in labels)
                next_variant.tap()
                assert fingerprint()==initial
                ui.get_by_role('button',name='Cofnij zmianę').tap()
                assert fingerprint()!=initial
                next_variant.tap()
                assert fingerprint()==initial
                previous_variant.tap()
                assert fingerprint()!=initial
                next_variant.tap()
                assert fingerprint()==initial
                expect(scene).to_have_attribute('data-camera','FACE_DETAIL' if name=='Twarz' else 'PORTRAIT')
            categories.get_by_role('button',name='Twarz',exact=True).tap()
            ui.get_by_role('button',name='Twarz — następny wariant').tap()
            fingerprint()
            await_camera = ui.locator('.creator-mirror-world')
            await_camera.evaluate('node => Promise.all(node.getAnimations().map(anim => anim.finished))')
            page.screenshot(path=shots/f'{width}x{height}-{body}-TWARZ.png')
            categories.get_by_role('button',name='Fryzura',exact=True).tap()
            original = fingerprint()
            color = ui.locator('.creator-scene-options .creator-scene-selector').last.locator('output')
            color_name = 'Kolor włosów i zarostu' if body=='M02' else 'Kolor włosów'
            next_color = ui.get_by_role('button',name=f'{color_name} — następny wariant',exact=True)
            if body=='F01':
                expect(ui.get_by_role('button',name='Kolor włosów i zarostu — następny wariant')).to_have_count(0)
            for label in ['Czarny','Ciemnobrązowy','Jasnobrązowy','Blond','Rudy','Siwy']:
                next_color.tap()
                expect(color).to_have_text(label)
                assert fingerprint()!=original
            await_camera.evaluate('node => Promise.all(node.getAnimations().map(anim => anim.finished))')
            page.screenshot(path=shots/f'{width}x{height}-{body}-FRYZURA.png')
            ui.get_by_role('button',name='Cofnij zmianę').tap()
            expect(color).to_have_text('Rudy')
            next_color.tap()
            next_color.tap()
            expect(color).to_have_text('Oryginalny')
            assert fingerprint()==original
            original = fingerprint()
            ui.get_by_role('button',name='Ubiór',exact=True).tap()
            expect(scene).to_have_attribute('data-camera','FULL_BODY')
            expect(ui.locator('.creator-scene-options output')).to_have_text('Lniany strój')
            await_camera = ui.locator('.creator-mirror-world')
            await_camera.evaluate('node => Promise.all(node.getAnimations().map(anim => anim.finished))')
            page.screenshot(path=shots/f'{width}x{height}-{body}-UBIOR-LNIANY.png')
            outfit = ui.get_by_role('button',name='Strój — następny wariant')
            outfit.tap()
            expect(ui.locator('.creator-scene-options output')).to_have_text('Strój na szlak')
            expect(scene.locator('canvas[data-layers]:not([aria-busy])')).to_have_attribute('data-layers','base face boots hair')
            page.screenshot(path=shots/f'{width}x{height}-{body}-UBIOR-SZLAK.png')
            outfit.tap()
            expect(ui.locator('.creator-scene-options output')).to_have_text('Strój z kamizelką')
            expect(scene.locator('canvas[data-layers]:not([aria-busy])')).to_have_attribute('data-layers','base face vest boots hair')
            dressed = fingerprint()
            page.screenshot(path=shots/f'{width}x{height}-{body}-UBIOR-KAMIZELKA.png')
            ui.get_by_role('button',name='Poprzedni etap').tap()
            expect(scene).to_have_attribute('data-camera','PORTRAIT')
            assert fingerprint()==dressed
            ui.get_by_role('button',name='Dalej').tap()
            expect(scene).to_have_attribute('data-camera','FULL_BODY')
            expect(ui.locator('.creator-scene-options output')).to_have_text('Strój z kamizelką')
            outfit.tap()
            assert fingerprint()==original
            ui.get_by_role('button',name='Strój — poprzedni wariant').tap()
            expect(ui.locator('.creator-scene-options output')).to_have_text('Strój z kamizelką')
            ui.get_by_role('button',name='Tożsamość',exact=True).tap()
            expect(scene).to_have_attribute('data-camera','FULL_BODY')
            assert fingerprint()==dressed, (body, 'Ubiór → Tożsamość')
            name = ui.get_by_role('textbox',name='Imię Wędrowca')
            name.fill('Aldara' if body=='F01' else 'Żagiew')
            await_camera.evaluate('node => Promise.all(node.getAnimations().map(anim => anim.finished))')
            page.screenshot(path=shots/f'{width}x{height}-{body}-TOZSAMOSC.png')
            name.focus()
            page.set_viewport_size({'width':width,'height':205})
            expect(ui).to_have_class(re.compile('creator-keyboard'))
            submit = ui.get_by_role('button',name='Zatwierdź tożsamość')
            for control in (name,submit,ui.get_by_role('button',name='Zapisz szkic i wyjdź')):
                rect=control.bounding_box()
                assert rect and rect['height']>=44 and rect['y']+rect['height']<=205, (body,rect)
            assert ui.evaluate('d=>d.scrollHeight<=d.clientHeight')
            name.fill('Żagiew z Północy')
            page.set_viewport_size({'width':width,'height':height})
            expect(name).to_have_value('Żagiew z Północy')
            assert scene.evaluate('''scene => {
                const world = scene.querySelector('.creator-mirror-world');
                const [panorama,reflection,frame] = world.children;
                const rect = node => JSON.stringify(node.getBoundingClientRect().toJSON());
                return rect(panorama)===rect(reflection) && rect(frame)===rect(reflection) &&
                       getComputedStyle(reflection).maskImage.includes('wanderer-mirror-mask.png') &&
                       reflection.contains(scene.querySelector('canvas'));
            }''')
            ui.get_by_role('button',name='Poprzedni etap').tap()
            outfit.tap()
            expect(ui.locator('.creator-scene-options output')).to_have_text('Lniany strój')
            ui.get_by_role('button',name='Sylwetka',exact=True).tap()
        ui.get_by_role('button',name='Ubiór',exact=True).tap()
        ui.get_by_role('button',name='Strój — następny wariant').tap()
        ui.get_by_role('button',name='Zapisz szkic i wyjdź',exact=True).tap()
        page.reload()
        page.locator('#startContinue').tap()
        ui.get_by_role('button',name='Lustro Wędrowca').tap()
        expect(ui.locator('.creator-scene-options output')).to_have_text('Strój na szlak')
        expect(scene.locator('canvas[data-layers]')).to_have_attribute('data-hybrid-body','F01')
        expect(scene.locator('canvas[data-layers]')).to_have_attribute('data-layers','base face boots hair')
        page.close()
        page = browser.new_page(viewport={'width': width, 'height': height}, has_touch=True, service_workers='block')
        page.goto(url+'?creator-debug=1')
        page.locator('#startContinue').tap()
        ui = page.locator('#characterCreator')
        ui.get_by_role('button', name='Stwórz postać').tap()
        ui.get_by_role('button', name='Lustro Wędrowca').tap()
        expect(ui.locator('select')).to_have_count(0)
        scene = ui.locator('.creator-scene')
        actor = ui.locator('.creator-mirror-world')
        page.evaluate("""() => {
            window.motionFrames = () => new Promise(resolve => {
                const times = [];
                function sample(time) {
                    times.push(time);
                    if (times.length < 45) requestAnimationFrame(sample);
                    else resolve(times.slice(1).map((now, i) => now-times[i]));
                }
                requestAnimationFrame(sample);
            });
        }""")
        for body, label in [('M02', 'Mężczyzna'), ('F01', 'Kobieta')]:
            if body == 'F01':
                ui.get_by_role('button', name='Sylwetka — następny wariant').tap()
            expect(ui.get_by_text(label, exact=True)).to_be_visible()
            figure = ui.locator('canvas[data-layers]')
            expect(figure).to_have_attribute('data-hybrid-body', body)
            assert figure.get_attribute('data-layers') == 'base hair'
            page.evaluate("window.original = document.querySelector('.creator-scene-canvas')")
            for caption, mode in [('Cała postać', 'FULL_BODY'), ('Portret', 'PORTRAIT'), ('Górna część', 'UPPER_BODY')]:
                ui.get_by_role('button', name=caption, exact=True).tap()
                expect(scene).to_have_attribute('data-camera', mode)
                actor.evaluate('node => Promise.all(node.getAnimations().map(anim => anim.finished))')
                result = ui.evaluate("""d => {
                    const invalid = [...d.querySelectorAll('button')].map(button => {
                        const r = button.getBoundingClientRect();
                        const target = document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
                        return r.left>=0 && r.right<=innerWidth+.5 && r.top>=0 && r.bottom<=innerHeight+.5 &&
                          r.width>=44 && r.height>=44 && button.contains(target) ? null : [button.textContent,r.width,r.height,target?.outerHTML.slice(0,120)];
                    }).filter(Boolean);
                    return [invalid, d.scrollTop, d.scrollLeft, document.documentElement.scrollTop,
                      d.scrollWidth-d.clientWidth, d.scrollHeight-d.clientHeight,
                      d.querySelector('.creator-scene-canvas')===original];
                }""")
                assert result == [[], 0, 0, 0, 0, 0, True], (width, body, mode, result)
                if mode == 'UPPER_BODY' and width == 869:
                    page.screenshot(path=shots/f'{width}x{height}-{body}-{mode}.png')
            ui.get_by_role('button', name='Cała postać', exact=True).tap()
        ui.get_by_role('button', name='Portret', exact=True).tap()
        frames = page.evaluate('motionFrames()')
        print(f'PASS {width}×{height}: both silhouettes, three frames, touch and no global scroll. '
              f'rAF median {median(frames):.1f} ms, max {max(frames):.1f} ms (44 samples).', flush=True)
        ui.get_by_role('button', name='Animacje', exact=True).tap()
        layer = ui.locator('.creator-scene-figure')
        assert layer.evaluate("el=>getComputedStyle(el).animationName") == 'none'
        ui.get_by_role('button', name='Animacje', exact=True).tap()
        assert layer.evaluate("el=>getComputedStyle(el).animationName") == 'creator-breath'
        page.emulate_media(reduced_motion='reduce')
        assert layer.evaluate("el=>getComputedStyle(el).animationName") == 'none'
        assert actor.evaluate("el=>getComputedStyle(el).transitionDuration") == '0s'
        page.close()
