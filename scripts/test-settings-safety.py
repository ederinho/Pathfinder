"""Verify settings recovery and token deletion with isolated synthetic data."""
import argparse
import json
from playwright.sync_api import expect, sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('url')
url=parser.parse_args().url.rstrip('/')+'/'
password='Synthetic-P008-backup'

def start(page):
    page.goto(url)
    page.locator('#startContinue').click()
    skip=page.get_by_role('button',name='Pomiń na razie')
    if skip.is_visible():
        skip.click()
    page.locator('#settingsOpen').click()

def memory_form(page):
    page.locator('[data-settings-open=ai]').click()
    for _ in range(2):
        page.locator('[data-settings-next]').click()
    return page.locator('[data-memory-field=profile]')

def write_memory(form,value):
    form.locator('textarea').fill(value)
    form.get_by_role('button',name='Zapisz lokalnie').click()
    expect(form.get_by_role('status')).to_have_text('Pamięć zapisana na urządzeniu.')

read_profile="""()=>new Promise((resolve,reject)=>{
 const request=indexedDB.open('pathfinder-archive-v1',1);
 request.onerror=()=>reject(request.error);
 request.onsuccess=()=>{
  const db=request.result;
  const read=db.transaction('snapshots').objectStore('snapshots').get('current');
  read.onsuccess=()=>{resolve(read.result.data.kaelMemory.profile);db.close()};
  read.onerror=()=>reject(read.error);
 };
})"""

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium')
    context=browser.new_context(viewport=dict(width=640,height=360),accept_downloads=True)
    context.route('**/*',lambda route:route.continue_() if route.request.url.startswith(url) else route.abort())
    page=context.new_page()
    start(page)
    write_memory(memory_form(page),'Syntetyczna zawartość kopii')
    page.locator('[data-settings-open=backup]').click()
    page.locator('#export').click()
    form=page.locator('.settings-backup-password')
    page.set_viewport_size(dict(width=640,height=240))
    for control in form.locator('input').all():
        control.fill(password)
        expect(control).to_be_in_viewport(ratio=1)
    assert page.evaluate('document.scrollingElement.scrollHeight<=innerHeight+1')
    page.set_viewport_size(dict(width=640,height=360))
    with page.expect_download() as downloaded:
        form.get_by_role('button',name='Zatwierdź').click()
    path=downloaded.value.path()
    assert json.loads(path.read_text())['schema']=='pathfinder-encrypted-v1'
    write_memory(memory_form(page),'Syntetyczna bieżąca pamięć')
    page.locator('#settings-memory-profile').fill('Niezapisany szkic syntetyczny')
    page.locator('[data-settings-open=backup]').click()
    page.locator('[data-settings-next]').click()
    file=page.locator('#import')

    def attempt(secret,accept,write_error=False):
        file.set_input_files(path)
        form.locator('input').fill(secret)
        messages=[]
        def answer(dialog):
            messages.append(dialog.type)
            (dialog.accept if accept else dialog.dismiss)()
        page.on('dialog',answer)
        if write_error:
            page.evaluate("""() => {
              const put=IDBObjectStore.prototype.put;
              IDBObjectStore.prototype.put=function(...args){
                IDBObjectStore.prototype.put=put;
                throw new DOMException('synthetic write failure','QuotaExceededError');
              };
            }""")
        try:
            form.get_by_role('button',name='Zatwierdź').click()
            expect(file).to_be_enabled()
        finally:
            page.remove_listener('dialog',answer)
        return messages

    assert attempt('Synthetic-bad-password',True)==['alert']
    assert page.evaluate(read_profile)=='Syntetyczna bieżąca pamięć'
    assert attempt(password,False)==['confirm']
    assert page.evaluate(read_profile)=='Syntetyczna bieżąca pamięć'
    expect(memory_form(page).locator('textarea')).to_have_value('Niezapisany szkic syntetyczny')
    page.locator('[data-settings-open=backup]').click()
    page.locator('[data-settings-next]').click()
    assert attempt(password,True,write_error=True)==['confirm','alert']
    assert page.evaluate(read_profile)=='Syntetyczna bieżąca pamięć'
    assert attempt(password,True)==['confirm']
    assert page.evaluate(read_profile)=='Syntetyczna zawartość kopii'
    expect(memory_form(page).locator('textarea')).to_have_value('Syntetyczna zawartość kopii')
    context.close()
    print('PASS kopia szyfrowana, klawiatura, błędne hasło, anulowanie, błąd zapisu, ponowienie i odrzucenie starego szkicu',flush=True)

    context=browser.new_context(viewport=dict(width=640,height=360))
    context.route('**/*',lambda route:route.continue_() if route.request.url.startswith(url) else route.abort())
    context.add_init_script("""window.forgetCalls=0;
      window.Capacitor={isNativePlatform:()=>true,getPlatform:()=> 'android',Plugins:{
        PathfinderDevToken:{forgetToken:async()=>{forgetCalls++}}
      }};""")
    page=context.new_page()
    start(page)
    page.locator('[data-settings-open=ai]').click()
    page.locator('[data-settings-next]').click()
    page.get_by_role('button',name='Autoryzacja',exact=True).click()
    forget=page.get_by_role('button',name='Usuń zapisany token',exact=True)
    page.once('dialog',lambda dialog:dialog.dismiss())
    forget.click()
    assert page.evaluate('forgetCalls')==0
    page.once('dialog',lambda dialog:dialog.accept())
    forget.click()
    expect(page.get_by_text('Token usunięty.',exact=True)).to_be_visible()
    assert page.evaluate('forgetCalls')==1
    context.close()
    print('PASS usunięcie tokenu Dev wymaga potwierdzenia, atrapa magazynu lokalnego',flush=True)
