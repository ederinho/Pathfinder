from pathlib import Path
import argparse,json,re
parser=argparse.ArgumentParser(description='Import the reviewed Book I scene mapping from the Master Pack Markdown.')
parser.add_argument('source',type=Path)
source=parser.parse_args().source.read_text(encoding='utf-8')
dest=Path(__file__).resolve().parents[1]/'www/authored-campaign-data-921.js'
graph=json.loads(dest.read_text().split('export const campaignGraph = ',1)[1].strip().removesuffix(';'))
scenes=graph['scenes']
def section(id):
 m=re.search(r'^### '+re.escape(id)+r' — (.+)\n([\s\S]*?)(?=^#)',source,re.M)
 return m[1],m[2].strip().removesuffix('---').strip()
def lines(text):
 result=[]
 for row in re.split(r'\n\s*\n',text.strip()):
  row=row.strip()
  if not row: continue
  if row.startswith('*') and row.endswith('*'):result.append(dict(type='direction',text=row[1:-1]));continue
  match=re.fullmatch(r'\*\*([^*]+?):\*\* (.+)',row)
  if not match:raise ValueError(row)
  result.append(dict(type='speech',speaker=match[1],text=match[2]))
 return result
def edge(id,label,to,**options):return dict(id=id,label=label,to=to,**options)
def go(to,label='Dalej'):return [edge('continue',label,to)]
def node(id,text,choices,service=None):
 base=id[:4]
 title=section(base)[0] if re.match(r'I\.\d\d',base) else 'Księga I'
 day=3 if base in ['I.13','I.14','I.15','I.16','I.17','I.19'] or id=='book-one-end' else 2
 scenes[id]=dict(day=day,title=title,theme={'I.10':'market','I.15':'chamber','I.19':'guild'}.get(base,'hall'),lines=lines(text),choices=choices,record=True)
 if service:scenes[id]['service']=service
def questions(id,text,next,closing='',label='Dalej'):
 parts=re.split(r'\*\*WĘDROWIEC — ([^\n]+)\*\*\n',text)
 menu=id+'.menu'
 if closing:
  close=id+'.closing';node(close,closing,go(next));next=close
 choices=[]
 for i,(q,a) in enumerate(zip(parts[1::2],parts[2::2])):
  target=id+'.answer'+str(i)
  choices.append(edge('q'+str(i),q,target,when={target:None},set={target:True}))
  node(target,a,go(menu))
 node(menu,'',choices+go(next,label))
 node(id,parts[0],go(menu))
def alternatives(id,text,ids,next,flag):
 parts=re.split(r'\*\*([A-Z])\. ([^\n]+)\*\*\n',text)
 start=re.split(r'\n\n\*\*Wybór [^*]+\*\*',parts[0])[0]
 choices=[]
 for key,label,response in zip(ids,parts[2::3],parts[3::3],strict=True):
  target=id+'.'+key
  choices.append(edge(key,label,target,set={flag:key}))
  node(target,response,go(next))
 node(id,start,choices)

# I.09 combines script lines with a live, transactionally published board offer.
_,text=section('I.09')
text=text.split('*Po wystawieniu Kael wskazuje tablicę.*')[0]
text=re.sub(r'\n\n\*(?:Przykładowa oferta|Opcjonalna AI).*?\*','',text)
alternatives('I.09',text,['learn','move','order','own','refuse'],'I.10','firstPlan')
for plan in ['learn','move','order']:scenes['I.09.'+plan]['choices']=go('I.09.published')
scenes['I.09.own']['service']='newQuest'
_,raw=section('I.09')
published=raw.split('*Po wystawieniu Kael wskazuje tablicę.*')[1].split('**TABLICA GILDII')[0]
node('I.09.published',published,go('I.09.status','Wróć do rozmowy'),service='toggleOffers')
node('I.09.status','',[edge('accepted','Przyjąłem ofertę','I.09.accepted'),edge('pending','Odłóż ofertę','I.09.pending'),edge('completed','Opowiedz o wykonaniu','I.09.completed'),edge('continue','Idź dalej','I.09.unfinished')])
node('I.09.accepted',raw.split('**Po przyjęciu:**')[1].split('**Po odłożeniu:**')[0],go('I.09.unfinished'))
node('I.09.pending',raw.split('**Po odłożeniu:**')[1].split('**Po faktycznym wykonaniu')[0],go('I.10'))
complete=raw.split('**Po faktycznym wykonaniu i samozgłoszeniu:**')[1].split('**Jeżeli zadanie')[0]
questions('I.09.completed',complete,'I.10')
node('I.09.unfinished',raw.split('**Jeżeli zadanie pozostało niewykonane:**')[1].split('*Scena fabularna')[0],go('I.10'))

# I.10 trade remains accessible from the scene; market transaction state remains in the existing shop.
_,raw=section('I.10')
questions('I.10',raw.split('**WĘDROWIEC — Pokaż towary.**')[0],'I.11.start')
scenes['I.10.menu']['choices'].insert(0,edge('shop','Pokaż towary.','I.10.shop',when={'I.10.shop':None},set={'I.10.shop':True}))
node('I.10.shop',raw.split('**WĘDROWIEC — Pokaż towary.**')[1].split('*Otwórz istniejący')[0],go('I.10.menu'),service='merchantWorldEntry')
node('I.11.start','',[edge('join','Usiądź przy wspólnej ławie','I.11'),edge('skip','Idź dalej','I.12')])
questions('I.11',section('I.11')[1].split('*Rozmowa kończy się')[0],'I.12')
_,raw=section('I.12')
questions('I.12',raw.replace('*Jeśli Wędrowiec pozostaje przy stole, Alden zauważa go.*','*Alden zauważa Wędrowca.*').split('*Kael pozostaje nad mapą.')[0],'I.13','*Kael pozostaje nad mapą. Ogień przygasa. Dzień drugi się kończy.*',label='Zakończ dzień drugi')
_,raw=section('I.13')
main,end=raw.split('**KAEL:** — Brzeziny były dla nas ważne',1)
main=main.replace('**WĘDROWIEC — Nie mam takiego faktu.**','**WĘDROWIEC:** — Nie mam takiego faktu.')
alternatives('I.13',main,['measurement','anomaly','space','unknown'],'I.13.closing','mapHypothesis')
node('I.13.closing','**KAEL:** — Brzeziny były dla nas ważne'+end.split('*Hipoteza')[0],go('I.14'))
questions('I.14',section('I.14')[1],'I.15')
_,raw=section('I.15')
main,reaction=raw.split('*Igła odchyla się.',1)
questions('I.15',main.split('*Kompas zapisuje się')[0],'I.15.reaction')
for option in scenes['I.15.menu']['choices']:
 if option['id']=='q3':option['set']['compass']='available'
scenes['I.15.menu']['choices'].insert(-1,edge('take','Weź kompas','I.15.reaction',set={'compass':'received'}))
questions('I.15.reaction','*Igła odchyla się.'+reaction,'I.16')
alternatives('I.16',section('I.16')[1].split('*Warianty A/B')[0],['goal','ritual','explore','expedition'],'I.17','personalDirection')
scenes['I.16.goal']['service']='newQuest'
scenes['I.16.ritual']['service']='ritualAdd'
alternatives('I.17',section('I.17')[1].split('*W każdym wariancie')[0],['join','independent','undecided'],'I.19','guildIntention')
_,raw=section('I.19')
main,tail=raw.split('*Nieznajomy podaje lub pozostawia',1)
questions('I.19',main,'I.19.receive')
menu=scenes['I.19.menu']['choices']
menu[2]['set']['ringRoute']='guard'
scenes['I.19.answer2']['choices']=go('I.19.guard')
package='*Nieznajomy podaje lub pozostawia'+tail.split('*Jeżeli gracz')[0]
player=tail.split('**KAEL:**',1)[1]
player,end=player.split('*Kael chowa sygnet.',1)
questions('I.19.receive',package+'\n\n**KAEL:**'+player.replace('**WĘDROWIEC — Przy bramie.**','**WĘDROWIEC:** — Przy bramie.'),'I.19.finish')
node('I.19.guard','*Nieznajomy zostawia pakunek strażnikowi.*\n\n*Wędrowiec wraca do komnaty. W oknie widać światło latarni.*',go('book-one-end','Zakończ Księgę I'))
node('I.19.finish','*Kael chowa sygnet.'+end.split('*Wędrowiec wraca')[0]+'\n\n*Wędrowiec wraca do komnaty. W oknie widać światło latarni.*',go('book-one-end','Zakończ Księgę I'))
node('book-one-end','',[])
# Preserve traces already completed on the previous build, but use the longer path for new saves.
scenes['I.08.closing']['choices']=[edge('book-one','Dalej','I.09'),edge('continue','Dalej','day-two-handoff',legacy=True)]
dest.write_text('// Źródło: Kroniki Zapomnianych Dróg, Księga I.\nexport const campaignGraph = '+json.dumps(graph,ensure_ascii=False,indent=2)+';\n')
