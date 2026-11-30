"""Offline runtime tests of the Definitive I–II pilot in Chromium."""
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

web = Path(__file__).resolve().parents[1] / 'www'
origin = 'http://pathfinder.test'
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium')
    for width, height in [(844,390), (390,844)]:
        context = browser.new_context(offline=True,reduced_motion='reduce',viewport={'width':width,'height':height})
        def assets(route):
            target = urlsplit(route.request.url)
            if target.netloc != urlsplit(origin).netloc:
                route.abort()
                return
            path = (web / (target.path.strip('/') or 'index.html')).resolve()
            route.fulfill(path=path) if path.is_relative_to(web) and path.is_file() else route.abort()
        context.route('**/*', assets)
        page = context.new_page()
        page.goto(origin)
        expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
        page.locator('#startContinue').click()
        page.get_by_role('button',name='Pomiń na razie').click()
        page.locator('[data-tab=world]').click()
        page.locator('[data-dest=guild]').click()
        page.get_by_role('button',name='Spotkania w Gildii').click()
        page.get_by_role('button', name='Rozpocznij kampanię').click()
        dialogue=page.locator('dialog.authored-scene')
        expect(dialogue).to_have_attribute('data-scene','I.00')
        dialogue.get_by_role('button',name='Dalej',exact=True).click()
        expect(dialogue).to_have_attribute('data-position','0:1')
        page.reload()
        expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
        page.locator('#startContinue').click()
        page.locator('[data-tab=world]').click()
        page.locator('[data-dest=guild]').click()
        page.get_by_role('button',name='Spotkania w Gildii').click()
        page.get_by_role('button',name='Wznów kampanię').click()
        expect(dialogue).to_have_attribute('data-position','0:1')
        result = page.evaluate("""async () => {
          const {normalize,validateBackup}=await import('/storage-921.js');
          const {advanceCampaign,campaignMenu,acceptBrzezinyOffer}=await import('/authored-campaign-921.js');
          const {firstJourneyGraph}=await import('/first-journey-921.js');
          const {wallet}=await import('/economy-921.js');
          const {brzezinyOfferStates,zlotnicaKnowledge}=await import('/brzeziny-921.js');
          const {conversationAvailable,conversationOptions,rememberConversation,availableOverheard,canMeet}=await import('/living-world-921.js');
          const {interludes,supplyConversation}=await import('/first-journey-interludes-921.js');
          const assert=(ok,what)=>{if(!ok)throw Error(what)};
          const allChecks=new Set();
          let boardFixture;
          assert(Object.keys(interludes).length===11&&supplyConversation.length===4,'source library');
          assert(interludes.tarek.greetings.find(row=>row.id==='II.LT.tarek').options.length===1,'Tarek reply');
          for (const run of ['threshold-2','threshold-3','A','B','C','D','E','report-skip','report-join','report-ignore']) {
            const level=run.startsWith('threshold')?Number(run.at(-1)):'BCD'.includes(run)?4:1;
            const data=normalize({quests:[],log:[]},{fresh:true});
            for(const stat of [0,2,7])
              if(level>1)data.log.push({id:'xp'+stat,name:'Próba',time:1,stat,extra:[],xp:(level-1)*100});
            assert(!conversationAvailable(data,'rovan','I.R.02',{hour:8}),'market before introduction');
            assert(!canMeet(data,'lita') && !canMeet(data,'neri'),'pre-introduction access');
            const before=JSON.stringify(wallet(data));
            const progress=data.authoredCampaign;
            const days=new Set();
            let decided=false;
            for(let i=0;i<900;i++){
              const state=campaignMenu(progress);
              const {id,scene}=state;
              days.add(scene.day);
              if(id==='I.11.start'){
                assert(conversationAvailable(data,'rovan','I.R.02',{hour:8}),'morning');
                assert(!conversationAvailable(data,'rovan','I.R.02',{hour:17}),'morning gate');
                assert(!conversationAvailable(data,'rovan','I.R.05'),'purchase gate');
                assert(conversationOptions(data,'rovan').topics.some(row=>row.id==='I.R.16'),'Rovan topic');
                assert(rememberConversation(data,'rovan','I.R.11'),'saved topic');
                assert(!rememberConversation(data,'rovan','I.R.11'),'topic dedup');
                assert(conversationAvailable(data,'rovan','I.R.F5'),'conditional farewell');
                assert(rememberConversation(data,'rovan','I.R.F5')&&!rememberConversation(data,'rovan','I.R.F5'),'farewell dedup');
                assert(canMeet(data,'lita')&&canMeet(data,'tarek'),'guild interludes');
                assert(!conversationAvailable(data,'rovan','II.R.19'),'future supplies');
              }
              if(id==='II.10.menu'&&!progress.brzezinyOffers){
                if(run==='A')boardFixture=structuredClone(data);
                assert(brzezinyOfferStates(progress,state).filter(x=>x.status==='available').length===3,'three board offers');
                for(const offer of ['brzeziny-route','brzeziny-timber','brzeziny-moths']){
                  assert(acceptBrzezinyOffer(data,offer),'accept '+offer);
                  assert(!acceptBrzezinyOffer(data,offer),'duplicate '+offer);
                }
                assert(brzezinyOfferStates(progress,state).every(x=>x.status==='active'),'journal active');
              }
              if(id==='II.08.watch')assert(zlotnicaKnowledge(state)==='none','observation not finished');
              if(id==='II.09'&&!run.startsWith('report'))assert(zlotnicaKnowledge(state)==='observed','field observation');
              if(id==='II.12.report.moths')assert(zlotnicaKnowledge(state)==='none','report not finished');
              if(id==='II.13.entry'&&run==='report-skip')assert(zlotnicaKnowledge(state)==='hearsay','hearsay only');
              if(id==='II.12' && run==='A'){
                assert(zlotnicaKnowledge(state)==='documented','completed sketch');
                const offers=brzezinyOfferStates(progress,state);
                assert(offers.some(x=>x.id==='brzeziny-moths'&&x.status==='completed'),'moths in completed journal');
                assert(offers.some(x=>x.id==='brzeziny-route'&&x.status==='withdrawn'),'unplayed work withdrawn');
                assert(!acceptBrzezinyOffer(data,'brzeziny-route'),'closed board');
              }
              if(id==='II.21.oath.change-kael')assert(state.facts.get('II.21.alden')==='absent','confirmed absence');
              if(id==='book-two-end'){
                const noWagon=run==='report-skip';
                assert(conversationAvailable(data,'tarek','DF.02.report')===noWagon,'report only for absence');
                if(noWagon){
                  assert(conversationOptions(data,'tarek').topics.find(x=>x.id==='DF.02.report').lines[0].text.includes('dziś'),'today');
                }

                assert(availableOverheard(data)==='II.LT.ambient','supplies overheard');
                assert(rememberConversation(data,'ambient','II.LT.ambient'),'read complete');
                assert(!rememberConversation(data,'ambient','II.LT.ambient'),'overheard dedup');
                assert(conversationAvailable(data,'rovan','II.R.19'),'after supplies');
                assert(state.world.get('compass')==='belonging',run+' compass');
                assert(JSON.stringify(wallet(data))===before,run+' wallet');
                assert(days.size===7,run+' days '+[...days]);
                if(run.startsWith('report')){
                  assert(state.presence.get('DF.01')==='absent',run+' presence');
                  assert(!state.decisions.has('DF.01'),run+' decision');
                  assert(state.playerKnowledge.get('DF.01') === (run==='report-ignore'?undefined:'report_only'),run+' knowledge');
                  assert(state.reactions.has('II.06.report') === (run!=='report-ignore'),run+' reaction');
                  assert(!state.visited.has('II.02'),run+' leaked scene');
                } else {
                  assert(state.decisions.get('DF.01')===(run.startsWith('threshold')?'A':run),run+' decision');
                  assert(state.presence.get('DF.01')==='present',run+' presence');
                }
                assert(state.presence.get('DF.02')===(run==='report-skip'?'absent':'present'),run+' return');
                const oath=({A:'courage',B:'refuse',C:'defer',D:'silent',E:'change','report-skip':undefined})[run] ?? (run==='report-skip'?undefined:'refuse');
                assert(state.decisions.get('oath')===oath,run+' oath decision');
                assert(state.presence.get('oath')===(run==='report-skip'?'absent':'present'),run+' oath presence');
                assert(advanceCampaign(data,{length:progress.trail.length,line:0},'book-three'),run+' handoff');
                assert(progress.sceneId==='III.01',run+' third book');
                if(noWagon){
                  assert(conversationOptions(data,'tarek').topics.find(x=>x.id==='DF.02.report').lines[0].text.includes('wczoraj'),'yesterday');
                  assert(rememberConversation(data,'tarek','DF.02.report'),'read report once');
                  assert(!rememberConversation(data,'tarek','DF.02.report'),'no repeat');
                  assert(!campaignMenu(progress).decisions.has('DF.02'),'no participation from report');
                }
                decided=true;
                break;
              }
              if(id==='II.01.choice' && run==='B'){
                assert(!state.choices.some(x=>x.id==='ring'),'ring knowledge gate');
                assert(!advanceCampaign(data,{length:progress.trail.length,line:progress.line},'ring'),'ring knowledge bypass');
              }
              let key=null;
              if(progress.line+1>=scene.lines.length){
                const byNode = {
                  'I.01':'window','I.08':'questions','I.19.menu':run==='B'?'q2':'continue',
                  'II.07':run==='C'?'AC.II.07.B':'AC.II.07.A',
                  'I.17':'independent','II.01.choice':run.startsWith('report')?'report':'ready',
                  'II.06.report.entry':run==='report-ignore'?'skip':'visit',
                  'II.06.report':run==='report-skip'?'stay':'day-five',
                  'DF.01':run.startsWith('threshold')?'A':run,'DF.02.entry':run==='report-skip'?'skip':'visit',
                  'II.08':'watch','II.12.report':run==='report-skip'&&!state.facts.has('II.12.report.moths')?'moths':'continue',
                  'DF.02':({A:'A',B:'B',C:'C',D:'D'})[run]||'D',
                  'II.21.entry':run==='report-skip'?'skip':'visit-cast',
                  'II.21.oath':({A:'courage',B:'refuse',C:'defer',D:'silent',E:'change-kael'})[run]||'refuse',
                  'II.11':run==='A'&&state.facts.get('workB')==='completed'&&state.facts.get('workC')!=='completed'?'C':'B','II.11B.menu':'AC.II.11B.A',
                };
                for(const choice of state.choices.filter(x=>x.check)) {
                  allChecks.add(choice.id);
                  assert(choice.locked === (level<choice.check.threshold),id+' locked '+choice.id);
                  if(choice.locked)
                    assert(!advanceCampaign(data,{length:progress.trail.length,line:progress.line},choice.id),id+' rejected');
                }
                const allowed=state.choices.filter(x=>!x.locked);
                if(id==='II.11' && !allowed.some(x=>x.id===byNode[id])) delete byNode[id];
                key=allowed.find(x=>x.id===byNode[id])?.id ??
                    allowed.find(x=>x.id.startsWith('AC.'))?.id ??
                    allowed.find(x=>['continue','continue-report','skip','skip-report','guest'].includes(x.id))?.id ??
                    allowed.find(x=>x.id!=='name')?.id;
              }
              assert(advanceCampaign(data,{length:progress.trail.length,line:progress.line},key),id+' '+key);
              if(id==='DF.01' || id==='DF.02'){
                const replay=normalize(structuredClone(data));
                assert(replay.authoredCampaign.sceneId===progress.sceneId && replay.authoredCampaign.line===progress.line,'resume');
              }
            }
            assert(decided,run+' ended');
          }
          assert(Object.keys(firstJourneyGraph.scenes).filter(x=>x.startsWith('AC.')).length===11,'pilot count');
          assert(allChecks.size===14,'unvisited trial choices: '+[...allChecks]);
          return {checks:[...allChecks],boardFixture};
        }""")
        if width==844:
            # Exercise the real merchant service and callback from the new campaign.
            for _ in range(160):
                paging=dialogue.get_by_role('button',name='Następna strona',exact=True)
                while paging.is_visible() and paging.is_enabled():
                    paging.click()
                scene=dialogue.get_attribute('data-scene')
                if scene=='I.10.shop':
                    dialogue.get_by_role('button',name='Otwórz sklep').click()
                    page.locator('#guildMerchant').get_by_role('button',name='Zamknij',exact=True).click()
                    expect(dialogue).to_have_attribute('data-scene','I.10.insufficient')
                    dialogue.get_by_role('button',name='Wróć do świata').click()
                    page.locator('[data-tab=world]').click()
                    page.locator('[data-hotspot=market]').click()
                    page.locator('#world [data-hotspot=rovan]').click()
                    def local_action(label):
                        text_next=dialogue.get_by_role('button',name='Następna strona',exact=True)
                        while text_next.is_visible() and text_next.is_enabled():
                            text_next.click()
                        target=dialogue.get_by_role('button',name=label,exact=True)
                        choices_next=dialogue.get_by_role('button',name='Następna',exact=True)
                        while not target.is_visible() and choices_next.is_visible() and choices_next.is_enabled():
                            choices_next.click()
                        target.click()
                    local_action('Przejdź do rozmowy')
                    local_action('Cisza')
                    local_action('Dalej')
                    expect(dialogue.locator('.vn-line')).to_contain_text('Krzesło przy oknie jest chwiejne')
                    local_action('Dalej')
                    expect(dialogue.locator('.vn-line')).to_contain_text('muzyka kramu')
                    break
                actions=dialogue.locator('.vn-choices button:visible:enabled')
                target=dialogue.get_by_role('button',name='Dalej',exact=True)
                if not target.count() and scene=='I.02':
                    target=dialogue.get_by_role('button',name='Pozostać bezimiennym')
                if not target.count() and scene=='I.09':
                    target=dialogue.get_by_role('button',name='Nie chcę teraz żadnego zadania.')
                if scene=='I.05.end' and not target.count():
                    target=dialogue.get_by_role('button',name='Zakończ dzień pierwszy')
                if scene=='I.10.menu':
                    target=dialogue.get_by_role('button',name='Pokaż towary')
                if not target.count():
                    target=actions.first
                position=dialogue.get_attribute('data-position')
                target.click()
                expect(dialogue).not_to_have_attribute('data-position',position)
            else:
                raise AssertionError('Brak dojścia do kramu')
        page.evaluate('''async fixture=>{
          const archive=await import('/archive-921.js');
          fixture.origins.seen=true;
          await archive.queueArchive(fixture);
        }''',result['boardFixture'])
        page.reload()
        expect(page.locator('#archiveStatus')).to_have_text('Zapis lokalny · IndexedDB')
        page.locator('#startContinue').click()
        page.locator('[data-tab=bestiary]').click()
        expect(page.locator('#beasts [data-knowledge=observed]')).to_contain_text('Złotnica')
        page.locator('[data-tab=world]').click()
        atlas=page.locator('#world').get_by_role('button',name='Atlas',exact=True)
        if atlas.is_visible():
            atlas.click()
        if page.locator('[data-dest=guild]').is_visible():
            page.locator('[data-dest=guild]').click()
        page.get_by_role('button',name='Spotkania w Gildii').click()
        page.get_by_role('button',name='Wznów kampanię').click()
        dialogue.get_by_role('button',name='Otwórz Tablicę Gildii').click()
        board=page.locator('#guildBoard')
        expect(board.locator('[data-story-offer=brzeziny-route]')).to_be_visible()
        board.locator('[data-story-offer=brzeziny-route]').click()
        page.get_by_role('dialog',name='Droga na nowo').get_by_role('button',name='Przyjmij zlecenie fabularne').click()
        expect(board.locator('[data-story-offer=brzeziny-route]')).to_have_count(0)
        board.get_by_role('button',name='Zamknij tablicę').click()
        dialogue.get_by_role('button',name='Wróć do świata').click()
        page.locator('[data-tab=journal]').click()
        entry=page.locator('#quests [data-story-quest=brzeziny-route]')
        expect(entry).to_contain_text('Aktywne')
        entry.get_by_role('button',name='Wznów kampanię').click()
        expect(dialogue).to_have_attribute('data-scene','II.10.menu')
        print(f"PASS {width}×{height} · DF, raport, przysięga, zapis, saldo, Księga III · {len(result['checks'])} wyborów z progiem · Tablica, Dziennik i Bestiariusz")
        context.close()
