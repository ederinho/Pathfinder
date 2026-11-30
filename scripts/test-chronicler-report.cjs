'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {makeProvider} = require('../backend/openai-provider.cjs');
const {quota} = require('../backend/quota.cjs');

(async () => {
  const {mockReport,reportInput,reportResult,anonymize,responseVersion} = await import('../www/chronicler-report-921.mjs');
  const input = {message:'Skończyłem szkic, mimo trudności z rozpoczęciem.',continuity:'',beasts:[]};
  const report = mockReport(input);
  assert.equal(reportResult(report,input),report);
  assert.equal(reportResult({...report,deeds:[],beasts:[]},input).deeds.length,0);
  assert.throws(()=>reportInput({...input,archive:'prywatne'}));
  assert.throws(()=>reportResult({...report,story:'Kael '+report.story},input));
  assert.throws(()=>reportResult({...report,deeds:[{...report.deeds[0],xp:100}]},input));
  assert.throws(()=>reportResult({...report,deeds:[{...report.deeds[0],evidence:'Fikcja'}]},input));
  assert.throws(()=>reportResult({...report,beasts:[{...report.beasts[0],target:'world:zlotnica'}]},input));
  assert.throws(()=>reportResult({...report,beasts:[report.beasts[0],report.beasts[0]]},input));
  assert.throws(()=>reportResult({...report,beasts:[{name:'Brak pól'}]},input));
  assert.equal(anonymize('qa@example.test 123 456 789'),'[usunięto] [usunięto]');
  console.log('PASS schema, evidence, private identifiers, canonical reference, unsupported rewards and empty sections');
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'pf-report-'));
  let calls=0;
  try {
    const provider=makeProvider({
      key:'mock',file:path.join(temp,'ledger'),
      fetcher:async (_url,options)=>{
        calls++;
        const request=JSON.parse(options.body);
        assert.deepEqual(JSON.parse(request.input),input);
        assert.equal(request.text.format.strict,true);
        assert.equal(request.store,false);
        return {ok:true,json:async()=>({status:'completed',usage:{input_tokens:80,output_tokens:440},
          output:[{type:'message',content:[{type:'output_text',text:JSON.stringify(report)}]}]})};
      },
    });
    assert.equal((await provider({npc:'chronicle-report',...input})).schema,responseVersion);
    await assert.rejects(provider({npc:'chronicle-report',...input}),/chronicle_weekly_limit/);
    await assert.rejects(provider({npc:'chronicle',message:'test'}),/chronicle_weekly_limit/);
    assert.equal(calls,1);
    assert.throws(()=>quota([quota([],'chronicle')],'chronicle'),/chronicle_weekly_limit/);
    console.log('PASS one simulated provider call and shared weekly quota with legacy narrator');
  } finally { fs.rmSync(temp,{recursive:true,force:true}); }
})().catch(error=>{console.error(error);process.exitCode=1;});
