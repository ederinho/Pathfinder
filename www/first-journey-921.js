import {campaignGraph as original} from './authored-campaign-data-921.js';
import {firstJourneyText as text} from './first-journey-text-921.js';

const graph = structuredClone(original);
const scenes = graph.scenes;
const edge = (id,label,to,extra={}) => ({id,label,to,...extra});
const next = to => edge('continue','Dalej',to);
function add(id,anchor,lines,choices,options={}) {
  const {day,theme,title} = scenes[anchor];
  scenes[id] = {day,theme,title,lines,choices,...options};
}
function redirect(source,key,to) {
  const option = scenes[source].choices.find(choice => choice.id===key);
  if (!option) throw Error(source+': '+key);
  option.to = to;
}

for (const [id,lines] of Object.entries(text.updates)) if (scenes[id]) scenes[id].lines = lines;
scenes['I.05.end'].service = 'privateDiary';
for (const id of ['II.10.menu','II.11']) scenes[id].service = 'toggleOffers';
const ringQuestion = scenes['II.01.choice'].choices.find(option=>option.id==='ring');
ringQuestion.when = {ringRoute:null, ringSeen:true};
const ringShown = scenes['I.19.receive'].choices[0];
ringShown.set = {...ringShown.set,ringSeen:true};
const pepperHeard = scenes['I.11'].choices[0];
pepperHeard.set = {...pepperHeard.set,pepperHeard:true};
const pepperReturn = scenes['II.13'].choices[0];
pepperReturn.when = {pepperHeard:null};
scenes['II.13'].choices.push(edge('callback','Dalej','II.13.callback',{when:{pepperHeard:true}}));
add('II.13.callback','II.13',text.updates['II.13.callback'],[next('II.13.menu')]);
for (const outcome of ['bought','browsed','insufficient']) {
  const id = 'I.10.'+outcome;
  add(id,'I.10.shop',text.updates[id],[next('I.10.menu')]);
  scenes['I.10.shop'].choices.push(edge(outcome,'Dalej',id,{serviceOutcome:true}));
}
const anchors = {
  'AC.I.01.A':['I.01.C','I.02'],
  'AC.I.04.A':['I.04.questions','I.04.questions'],
  'AC.I.08.A':['I.08.questions','I.08.closing'],
  'AC.I.10.A':['I.10.menu','I.10.menu'],
  'AC.I.10.B':['I.10.menu','I.10.menu'],
  'AC.I.13.A':['I.13','I.13.closing'],
  'AC.I.17.A':['I.17.independent','I.19'],
  'AC.II.07.A':['II.07','II.07'],
  'AC.II.07.B':['II.07','II.07.records'],
  'AC.II.11B.A':['II.11B.menu','II.11B.finish'],
  'AC.II.15.A':['II.15.finish','II.15.after-check'],
};
add('II.15.after-check','II.15.finish',[],scenes['II.15.finish'].choices.slice(),{archive:false});
// The bridge response returns to the menu without replaying its opening dialogue.
add('II.07.after-check','II.07',[],scenes['II.07'].choices.slice(),{archive:false});

for (const [id,[anchor,target]] of Object.entries(anchors)) {
  const {stat,threshold,label,lines} = text.pilot[id];
  const requirement = {stat,threshold};
  const option = edge(id,label,id,{check:requirement,when:{[id]:null},set:{[id]:true}});
  const extras = [anchor,...(anchor==='II.07'?['II.07.after-check']:[])];
  for (const menu of extras) scenes[menu].choices.push(option);
  add(id,anchor,lines,[next(target==='II.07'?'II.07.after-check':target)]);
}

add('II.15.no-timber','II.15.finish',text.updates['II.15.no-timber'],[next('II.16.entry')]);
for (const id of ['II.15.finish','II.15.after-check']) {
  const choices=scenes[id].choices;
  const old=choices.find(option=>option.id==='none');
  old.legacy=true;
  choices.push({...old,id:'no-timber',legacy:false,to:'II.15.no-timber'});
}
add('II.22.compass','II.22',text.updates['II.22.compass'],[next('II.22.menu')]);
scenes['II.22.menu'].choices.unshift(edge('show-compass','Połóż własny kompas obok','II.22.compass',{
  when:{compass:'received',compassCompared:null},set:{compassCompared:true},
}));

const outcomes = ['partial_loss','recovered_force','recovered_partial','recovered_talk','npc_resolved'];
const dfChecks = {B:'S',C:'W',D:'K'};
for (const [id,anchor,target] of [['DF.01','II.02','II.02'],['DF.02','II.20','II.21.entry']]) {
  const {lines,options} = text.encounters[id];
  const first = id==='DF.01';
  const choices = options.map(({id:key,label,lines},index) => {
    const result = id+'.'+key;
    add(result,anchor,lines,[next(target)]);
    const event = first
      ? {fact:outcomes[index],presence:'present',choice:key,knowledge:'witnessed',witnesses:['morrigan','alden','df01.carrier']}
      : {fact:'occurred',presence:'present',choice:['help','family','route','leave'][index],knowledge:'witnessed',witnesses:['tarek','kael','lita','df02.carrier']};
    const check = first && dfChecks[key] ? {stat:dfChecks[key],threshold:3} : undefined;
    return edge(key,label,result,{check,event:{[id]:event}});
  });
  add(id,anchor,lines,choices);
}
for (const key of ['ask','ring','ready']) redirect('II.01.choice.'+key,'continue','DF.01');
scenes['II.01.choice.report'].choices[0].event = {
  'DF.01':{fact:'npc_resolved',presence:'absent',witnesses:['morrigan','alden','df01.carrier']},
};
redirect('II.01.choice.report','continue','II.06.report.entry');
add('II.06.report.entry','II.06.report',[],[
  edge('visit','Wysłuchaj raportu','II.06.report'),
  edge('skip','Pomiń raport','II.12',{set:{brzezinyLater:'absent'}}),
],{archive:false});
const reportMenu = scenes['II.06.report'].choices;
const report = reportMenu.find(choice => choice.id==='day-five');
report.event = {'DF.01':{knowledge:'report_only',reaction:'II.06.report'}};
report.set = {brzezinyLater:'present'};
reportMenu.unshift(edge('stay','Zostań w Latarni i wysłuchaj raportu','II.12',{
  set:{brzezinyLater:'absent'},event:{'DF.01':{knowledge:'report_only',reaction:'II.06.report'}},
}));
scenes['II.12'].choices[0].unless = {brzezinyLater:'absent'};
scenes['II.12'].choices.push(edge('continue-report','Odczytaj relację','II.12.report',{
  when:{brzezinyLater:'absent'},
}));
add('II.12.report','II.12',[],[
  ...[['bridge','Pomiary mostu'],['moths','Ćmy przy głazie'],['stone','Odrys płyty']].map(([key,label])=>{
    const id='II.12.report.'+key;
    add(id,'II.12',text.updates[id],[next('II.12.report')]);
    return edge(key,label,id,{when:{[id]:null},set:{[id]:true},event:{[id]:{knowledge:'report_only'}}});
  }),
  edge('continue','Zakończ dzień piąty','II.13.entry'),
],{archive:false});
for (const option of scenes['II.13.entry'].choices) {
  if(option.id==='skip') option.unless={brzezinyLater:'absent'};
}
scenes['II.13.entry'].choices.push(edge('skip-report','Idź dalej','II.16.entry',{
  when:{brzezinyLater:'absent'},
}));
const breakfast = scenes['II.13.menu'].choices.find(option=>option.id==='continue');
breakfast.unless={brzezinyLater:'absent'};
scenes['II.13.menu'].choices.push(edge('continue-report','Dalej','II.16.entry',{when:{brzezinyLater:'absent'}}));
const afterRest = ['II.17.entry','II.17.menu'].filter(id=>scenes[id]);
for(const id of afterRest) {
  for (const option of [...scenes[id].choices].filter(option=>option.to==='II.18')) {
    option.unless={brzezinyLater:'absent'};
    scenes[id].choices.push({...option,id:option.id+'-report',to:'II.20',unless:undefined,when:{brzezinyLater:'absent'}});
  }
}
for (const option of scenes['II.20'].choices.filter(option=>option.id!=='none')) option.unless={brzezinyLater:'absent'};
scenes['II.20'].choices.push(edge('report','Zapisz zasłyszany raport','II.20.finish',{
  when:{brzezinyLater:'absent'},set:{archivalResponse:'report'},
}));

add('DF.02.entry','II.20',[],[
  edge('visit','Sprawdź, co dzieje się na dziedzińcu','DF.02'),
  edge('skip','Idź dalej','II.21.entry',{
    event:{'DF.02':{fact:'occurred',presence:'absent',witnesses:['tarek','kael','lita','df02.carrier']}},
  }),
],{archive:false});
redirect('II.20.finish','continue','DF.02.entry');

add('II.16.pot','II.16',text.updates['II.16.pot'],[next('II.16')]);
scenes['II.16'].choices.push(edge('pot','Zapytaj o doniczkę','II.16.pot',{when:{potAsked:null},set:{potAsked:true}}));
const oath = scenes['II.21.oath'].choices;
add('II.21.oath.revise','II.21.oath.custom',text.updates['II.21.oath.revise'],[next('II.21.oath.custom')]);
scenes['II.21.oath.custom'].choices.splice(1,0,edge('revise','Jeszcze poprawię.','II.21.oath.revise'));
const invitation = scenes['II.21.entry'].choices.find(option=>option.id==='visit');
invitation.event = {oath:{presence:'present'}};
invitation.legacy = true;
// The intimate ceremony uses the assembled cast in the opening stage directions.
scenes['II.21.entry'].choices.unshift({...invitation,id:'visit-cast',legacy:false,
  set:{'II.21.alden':'absent'}});
const change = oath.find(option=>option.id==='change');
change.legacy = true;
oath.push({...change,id:'change-confirmed',legacy:false,unless:{'II.21.alden':'absent'}});
oath.push({...change,id:'change-kael',legacy:false,to:'II.21.oath.change-kael',when:{'II.21.alden':'absent'}});
add('II.21.oath.change-kael','II.21.oath.change',[
  {type:'speech',speaker:'KAEL',text:'— Sam byłem kiedyś pewien, że znam swoją drogę. Dobrze. Edranie?'},
],[next('II.21.membership')]);
scenes['II.21.entry'].choices.find(option=>option.id==='skip').event = {oath:{presence:'absent'}};
add('II.21.oath.refuse','II.21.oath.defer',scenes['II.21.oath.defer'].lines,[next('II.21.membership')]);
oath.find(choice => choice.id==='defer').to = 'II.21.oath.refuse';
Object.assign(oath.find(choice => choice.id==='defer'),{id:'refuse',set:{oath:'refuse'}});
oath.push(edge('defer','Odłóż decyzję','II.21.membership',{set:{oath:'defer'}}));
oath.push(edge('silent','[Zachowaj milczenie.]','II.21.membership'));
for (const option of oath.filter(option=>option.id!=='question' && option.id!=='custom'))
  option.event={oath:{choice:option.id.startsWith('change')?'change':option.id}};
for(const option of scenes['II.21.oath.custom'].choices.filter(option=>option.id!=='revise'))
  option.event={oath:{choice:option.id==='save'?'custom':'omit'}};
const question = scenes['II.22.menu'].choices.find(choice=>choice.id==='q1-skipped');
scenes['II.22.menu'].choices.unshift({...question,id:'q1-refuse',when:{'II.22.answer1':null,oath:'refuse'}});
scenes['II.22.menu'].choices.find(choice=>choice.to==='book-two-end').event = {
  compass:{fact:'belonging'},
};

export const firstJourneyGraph = graph;
