"""Click through the real dialogue UI with isolated Chromium saves and no AI network."""
import argparse
from urllib.parse import urlsplit
from playwright.sync_api import TimeoutError, expect, sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
url = parser.parse_args().url.rstrip('/') + '/'
sizes = [(640, 360), (869, 400), (900, 400), (1024, 600)]


def click(control):
    expect(control).to_be_in_viewport(ratio=.9)
    control.click()


def button(dialog, label):
    return dialog.get_by_role('button', name=label, exact=True)


def last_page(dialog):
    next_page = button(dialog, 'Następna strona')
    while next_page.is_visible() and next_page.is_enabled():
        next_page.click()


def finish_text(dialog):
    reveal = button(dialog, 'Pokaż całą wypowiedź')
    while True:
        if reveal.is_visible():
            try:
                reveal.click(timeout=1000)
            except TimeoutError:
                # The typewriter can finish while Chromium waits for a stable target.
                if reveal.is_visible():
                    raise
        next_page = button(dialog, 'Następna strona')
        if not (next_page.is_visible() and next_page.is_enabled()):
            return
        next_page.click()


def reply(dialog, label):
    target = button(dialog, label)
    next_choices = button(dialog, 'Następna')
    while not target.is_visible() and next_choices.is_visible() and next_choices.is_enabled():
        click(next_choices)
    click(target)


def rotate(page, width, height):
    page.set_viewport_size({'width': width, 'height': height})
    page.evaluate('() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))')


def campaign(page, action):
    page.get_by_role('button', name='Spotkania w Gildii').click()
    page.get_by_role('button', name=action).click()
    return page.get_by_role('dialog', name='Kroniki Zapomnianych Dróg')


def until_choice(story):
    for _ in range(50):
        last_page(story)
        following = button(story, 'Dalej')
        if not following.is_visible():
            return
        position = story.get_attribute('data-position')
        click(following)
        expect(story).not_to_have_attribute('data-position', position)
    raise AssertionError('Nie znaleziono wyboru w prologu')


fail_write = """() => {
 const put=IDBObjectStore.prototype.put;
 IDBObjectStore.prototype.put=function(value,key){
   if(this.name==='snapshots'&&key==='current'){
     IDBObjectStore.prototype.put=put;
     const request=put.call(this,value,key);
     this.transaction.abort();
     return request;
   }
   return put.apply(this,arguments);
 };
}"""

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium')
    for width, height in sizes:
        context = browser.new_context(viewport={'width': width, 'height': height}, has_touch=True)
        origin = urlsplit(url).netloc
        context.route('**/*', lambda route: route.continue_()
                      if urlsplit(route.request.url).netloc == origin else route.abort())
        errors = []
        page = context.new_page()
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(url)
        click(page.locator('#startContinue'))
        click(page.get_by_role('button', name='Pomiń na razie'))
        page.locator('[data-dest=guild]').click()
        story = campaign(page, 'Rozpocznij kampanię')
        line = story.locator('.vn-line')
        expect(button(story, 'Pokaż całą wypowiedź')).to_be_visible()
        line.tap()
        assert line.inner_text() == line.get_attribute('aria-label')
        expect(story).to_have_attribute('data-position', '0:0')
        line.tap()
        expect(story).to_have_attribute('data-position', '0:1')
        finish_text(story)
        page.emulate_media(reduced_motion='reduce')
        page.wait_for_timeout(310)

        # Abort the real IndexedDB transaction. The exact same line can be retried.
        page.evaluate(fail_write)
        click(button(story, 'Dalej'))
        expect(story.get_by_role('status').last).to_contain_text('Nie udało się zapisać')
        expect(story).to_have_attribute('data-position', '0:1')
        page.wait_for_timeout(310)
        expect(button(story, 'Dalej')).to_be_enabled()
        click(button(story, 'Dalej'))
        expect(story).to_have_attribute('data-position', '0:2')
        page.wait_for_timeout(310)
        line.dblclick()
        expect(story).to_have_attribute('data-position', '0:3')

        click(button(story, 'Wróć do świata'))
        expect(story).to_be_hidden()
        story = campaign(page, 'Wznów kampanię')
        expect(story).to_have_attribute('data-position', '0:3')
        rotate(page, height, width)
        expect(page.locator('#landscape-required')).to_be_visible()
        rotate(page, width, height)
        expect(story).to_have_attribute('data-position', '0:3')
        until_choice(story)
        position = story.get_attribute('data-position')
        options = story.locator('.vn-choices button.vn-choice:visible:enabled')
        assert options.count() > 0
        click(options.first)
        expect(story).not_to_have_attribute('data-position', position)
        click(button(story, 'Wróć do świata'))

        # The real Rovan hotspot opens local dialogue. Shop return preserves that dialogue.
        page.locator('[data-hotspot=market]').click()
        page.locator('[data-hotspot=rovan]').click()
        npc = page.get_by_role('dialog', name='Rozmowa · Rovan')
        last_page(npc)
        before = npc.locator('.vn-line').inner_text()
        reply(npc, 'Otwórz sklep')
        shop = page.locator('#guildMerchant')
        expect(shop).to_be_visible()
        click(button(shop, 'Zamknij'))
        assert npc.locator('.vn-line').inner_text() == before
        reply(npc, 'Przejdź do rozmowy')
        click(button(npc, 'Dobra rzecz i ładna rzecz'))
        last_page(npc)
        before_topic = npc.locator('.vn-line').inner_text()
        click(button(npc, 'Dalej'))
        last_page(npc)
        assert npc.locator('.vn-line').inner_text() != before_topic
        for _ in range(10):
            forward = button(npc, 'Dalej')
            if not forward.is_visible():
                break
            click(forward)
            last_page(npc)
        click(button(npc, 'A gdyby chodziło tylko o wygląd?'))
        last_page(npc)
        expect(npc.locator('.vn-line')).to_contain_text('Wtedy ładniejszą')
        click(button(npc, 'Dalej'))
        reply(npc, 'Pożegnaj się')
        last_page(npc)
        expect(npc.locator('.vn-line')).not_to_have_text(before)
        click(npc.locator('.vn-choices').get_by_role('button', name='Wróć do świata'))
        expect(npc).to_be_hidden()
        expect(page.locator('#world')).to_have_attribute('data-location','market')

        # Legacy VN, through the same exported entry point used by World.
        page.evaluate("""async () => {
          const {openScene}=await import('/vn-921.js');
          openScene('kaelWorldEntry');
        }""")
        vn = page.locator('#pfVisualNovel')
        click(button(vn, 'Pomiń wprowadzenie'))
        first = vn.locator('.vn-line').inner_text()
        click(button(vn, 'Dalej'))
        last_page(vn)
        assert vn.locator('.vn-line').inner_text() != first
        click(button(vn, 'Jak działa Gildia?'))
        expect(vn.locator('.vn-line')).to_contain_text('Zlecenia są sposobem')
        click(button(vn, 'Dalej'))
        expect(vn.locator('.vn-line')).to_contain_text('Nie musisz wykonywać')
        if width == 640:
            # The legacy VN cursor is persisted and the terminal action is retryable.
            click(button(vn, 'Opuść rozmowę i wróć do świata'))
            page.evaluate("""async () => {
              const {openScene}=await import('/vn-921.js');
              openScene('kaelWorldEntry');
            }""")
            expect(vn.locator('.vn-line')).to_contain_text('Nie musisz wykonywać')
            page.evaluate(fail_write)
            click(button(vn, 'Zakończ rozmowę'))
            expect(vn.get_by_role('status').last).to_contain_text('Nie udało się zapisać')
        click(button(vn, 'Zakończ rozmowę'))
        expect(vn).to_be_hidden()
        assert not errors, errors
        print(f'PASS {width}×{height}: kampania, dotyk, zapis, NPC, sklep, starsze VN', flush=True)
        context.close()

    # Cold navigation in a fresh tab, served by the installed worker with no network.
    context = browser.new_context(viewport={'width': 640, 'height': 360}, reduced_motion='reduce')
    page = context.new_page()
    page.goto(url)
    page.evaluate('navigator.serviceWorker.ready')
    expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
    page.evaluate("""async () => {
      const fixture=await new Promise((resolve,reject)=>{
        const request=indexedDB.open('pathfinder-archive-v1');
        request.onerror=()=>reject(request.error);
        request.onsuccess=()=>{
          const db=request.result,read=db.transaction('snapshots').objectStore('snapshots').get('current');
          read.onerror=()=>reject(read.error);
          read.onsuccess=()=>{db.close();resolve(read.result.data);};
        };
      });
      delete fixture.authoredCampaign;
      fixture.storyWorld.line=1;
      fixture.origins.seen=true;
      const {queueArchive}=await import('/archive-921.js');
      await queueArchive(fixture);
    }""")
    context.set_offline(True)
    page.close()
    page = context.new_page()
    assert page.goto(url).from_service_worker
    click(page.locator('#startContinue'))
    page.locator('[data-dest=guild]').click()
    campaign(page, 'Wznów kampanię')
    legacy = page.get_by_role('dialog', name='Kampania autorska')
    last_page(legacy)
    first = legacy.locator('.vn-line').inner_text()
    click(button(legacy, 'Dalej'))
    expect(legacy.locator('.vn-line')).not_to_have_text(first)
    click(button(legacy, 'Wróć do świata'))
    expect(legacy).to_be_hidden()
    page.emulate_media(reduced_motion='no-preference')
    for preference in ('text-fx-off', 'living-battery'):
        page.evaluate('preference => document.body.classList.add(preference)', preference)
        campaign(page, 'Wznów kampanię')
        line = legacy.locator('.vn-line')
        expect(line).not_to_be_empty()
        assert line.inner_text() == line.get_attribute('aria-label')
        expect(button(legacy, 'Pokaż całą wypowiedź')).to_be_hidden()
        click(button(legacy, 'Wróć do świata'))
        page.evaluate('preference => document.body.classList.remove(preference)', preference)
    print('PASS cold start z precache, starszy prolog, zapis offline, wyłączona animacja i tryb baterii', flush=True)
    context.close()
