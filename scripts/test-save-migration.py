"""Regression test for migration using synthetic stage-0 records and local assets."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('fixtures', type=Path)
parser.add_argument('--chromium', default='/usr/bin/chromium')
args = parser.parse_args()
web = Path(__file__).resolve().parents[1] / 'www'
origin = 'http://pathfinder.test'
seed = """snapshot=>new Promise((resolve,reject)=>{
 const request=indexedDB.open('pathfinder-archive-v1',1);
 request.onupgradeneeded=()=>request.result.createObjectStore('snapshots');
 request.onerror=()=>reject(request.error);
 request.onsuccess=()=>{
  const db=request.result,tx=db.transaction('snapshots','readwrite');
  tx.objectStore('snapshots').put(snapshot,'current');
  tx.oncomplete=()=>{db.close();resolve()};
  tx.onabort=()=>reject(tx.error);
 };
})"""
read = """keys=>new Promise((resolve,reject)=>{
 const request=indexedDB.open('pathfinder-archive-v1',1);
 request.onerror=()=>reject(request.error);
 request.onsuccess=()=>{
  const db=request.result,tx=db.transaction('snapshots'),store=tx.objectStore('snapshots'),rows={};
  for(const key of keys){const r=store.get(key);r.onsuccess=()=>{rows[key]=r.result??null}}
  tx.oncomplete=()=>{db.close();resolve(rows)};
  tx.onabort=()=>reject(tx.error);
 };
})"""
ready = 'Zapis lokalny · IndexedDB'

def local_assets(route):
    path = urlsplit(route.request.url)
    resource = (web / path.path.lstrip('/')).resolve()
    if path.netloc != 'pathfinder.test' or not resource.is_relative_to(web):
        route.abort()
        return
    if resource == web:
        resource /= 'index.html'
    if resource.is_file():
        route.fulfill(path=resource)
    else:
        route.fulfill(status=404)

def seed_page(context, snapshot):
    page = context.new_page()
    page.goto(origin + '/version.json')
    page.evaluate(seed, snapshot)
    return page

def migrated_body(data):
    candidate = json.loads(json.dumps(data))
    candidate.update(saveSchema=2, narrativeGraph=2)
    candidate['economy']['version'] = 3
    for purchase in candidate['economy']['purchases']:
        assert purchase['id'] == 'traveller-cloak', purchase
        purchase['paidGold'] = 100
    return candidate

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=args.chromium)
    positives = sorted(args.fixtures.glob('indexeddb-*.json'))
    assert len(positives) >= 7
    specimens = [json.loads(file.read_text()) for file in positives]
    for file, original in zip(positives, specimens):
        context = browser.new_context(offline=True)
        context.route('**/*', local_assets)
        page = seed_page(context, original)
        key = ('before-schema-2:' if original['schema']==1 else 'before-graph-2:') + str(original['revision'])
        page.goto(origin + '/')
        expect(page.locator('#archiveStatus')).to_have_text(ready)
        rows = page.evaluate(read, ['current', key])
        assert rows[key] == original, file
        current = rows['current']
        assert (current['schema'], current['graphVersion'], current['revision']) == (2, 2, original['revision'] + 1)
        data = current['data']
        expected = migrated_body(original['data']) if original['schema']==1 else {**original['data'],'narrativeGraph':2}
        scene = data['authoredCampaign']['sceneId']
        assert scene, file
        expected['authoredCampaign'].update(sceneId=scene,graphVersion=1)
        assert data == expected, file
        page.reload()
        expect(page.locator('#archiveStatus')).to_have_text(ready)
        assert page.evaluate(read, ['current', key]) == rows, file
        context.close()
        print('PASS migracja offline, stan i rewizja', file.name, flush=True)

    legacy_file = args.fixtures / 'legacy-before-log.json'
    if legacy_file.is_file():
        context = browser.new_context(offline=True)
        context.route('**/*', local_assets)
        page = context.new_page()
        raw = legacy_file.read_text()
        page.add_init_script("localStorage.setItem('pathfinder-v01'," + json.dumps(raw) + ");")
        page.goto(origin + '/')
        expect(page.locator('#archiveStatus')).to_have_text(ready)
        record = page.evaluate(read,['current'])['current']
        assert record['schema']==2 and len(record['data']['log'])==1
        assert record['data']['log'][0]['id']=='fixture-before-log'
        assert page.evaluate("localStorage.getItem('pathfinder-v01')")==raw
        context.close()
        print('PASS localStorage sprzed dziennika rozliczeń',flush=True)

    source = specimens[0]
    key = ('before-schema-2:' if source['schema']==1 else 'before-graph-2:') + str(source['revision'])
    context = browser.new_context(offline=True)
    context.route('**/*', local_assets)
    page = seed_page(context, source)
    page.add_init_script("""(()=>{
      if(sessionStorage.getItem('tested'))return;
      sessionStorage.setItem('tested','1');
      const put=IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put=function(value,key){
        if(key==='current' && value.schema===2){this.transaction.abort();return;}
        return put.call(this,value,key);
      };
    })()""")
    page.goto(origin + '/')
    expect(page.get_by_role('heading', name='Nie można otworzyć archiwum')).to_be_visible()
    assert page.evaluate(read, ['current', key]) == {'current':source,key:None}
    page.reload()
    expect(page.locator('#archiveStatus')).to_have_text(ready)
    assert page.evaluate(read, ['current', key])[key] == source
    context.close()
    print('PASS przerwanie przed zatwierdzeniem i ponowienie', flush=True)

    context = browser.new_context(offline=True)
    context.route('**/*', local_assets)
    first = seed_page(context,source)
    second = context.new_page()
    first.goto(origin + '/',wait_until='commit')
    second.goto(origin + '/',wait_until='commit')
    for page in (first,second):
        expect(page.locator('#archiveStatus')).to_have_text(ready)
    rows = first.evaluate(read,['current',key])
    assert rows['current']['revision'] == source['revision']+1 and rows[key]==source
    save = """async data=>{
      const archive=await import('/archive-921.js');
      try{await archive.queueArchive(data);return 'saved'}
      catch(error){return error.conflict?'conflict':String(error)}
    }"""
    assert first.evaluate(save,rows['current']['data'])=='saved'
    assert second.evaluate(save,rows['current']['data'])=='conflict'
    current = first.evaluate(read,['current'])['current']
    assert current['revision']==source['revision']+2
    corrupt = {**current, 'data': {**current['data'], 'log': {}}}
    first.evaluate(seed,corrupt)
    assert first.evaluate(save,current['data']) != 'saved'
    assert first.evaluate(read,['current'])['current']==corrupt
    context.close()
    print('PASS migracja w dwóch oknach i odrzucenie nieaktualnego i uszkodzonego zapisu',flush=True)

    for file in sorted(args.fixtures.glob('rejected-*.json')):
        original = json.loads(file.read_text())
        context = browser.new_context(offline=True)
        context.route('**/*',local_assets)
        page = seed_page(context,original)
        page.goto(origin+'/')
        expect(page.get_by_role('heading',name='Nie można otworzyć archiwum')).to_be_visible()
        assert page.evaluate(read,['current'])['current']==original
        context.close()
        print('PASS odrzucenie bez zapisu',file.name,flush=True)
