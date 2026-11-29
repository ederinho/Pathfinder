from pathlib import Path
import argparse,json,re
parser=argparse.ArgumentParser(description='Import the reviewed Book II scene mapping from the Master Pack Markdown.')
parser.add_argument('source',type=Path)
source=parser.parse_args().source.read_text(encoding='utf-8')
dest=Path(__file__).resolve().parents[1]/'www/authored-campaign-data-921.js'
g=json.loads(dest.read_text().split('export const campaignGraph = ',1)[1].strip().removesuffix(';'))
sc=g['scenes']
for generated in list(sc):
 if generated.startswith(('II.','book-two-')):del sc[generated]
def section(id):
 m=re.search(r'^### '+re.escape(id)+r' — (.+)\n([\s\S]*?)(?=^#)',source,re.M)
 return m[1],m[2].strip()
def lines(text):
 out=[]
 for row in re.split(r'\n\s*\n',text.strip()):
  row=row.strip()
  if not row:continue
  if row.startswith('*') and row.endswith('*'):out.append(dict(type='direction',text=row[1:-1]));continue
  match=re.fullmatch(r'\*\*([^*]+?):\*\* (.+)',row)
  if not match:raise ValueError(row)
  out.append(dict(type='speech',speaker=match[1],text=match[2]))
 return out
def edge(id,label,to,**kw):return dict(id=id,label=label,to=to,**kw)
def go(to,label='Dalej'):return [edge('continue',label,to)]
def node(id,text,choices):
 base=id[:5]
 title=section(base)[0] if re.match(r'II\.\d\d',base) else 'Księga II'
 sc[id]=dict(day=4,title=title,theme={'II.01':'hall','II.02':'road','II.06':'village'}.get(base,'village'),lines=lines(text),choices=choices,record=True)
def questions(id,text,next,closing=''):
 parts=re.split(r'\*\*WĘDROWIEC — ([^\n]+)\*\*\n',text)
 menu=id+'.menu'
 if closing:
  close=id+'.closing';node(close,closing,go(next));next=close
 choices=[]
 for i,(q,a) in enumerate(zip(parts[1::2],parts[2::2],strict=True)):
  target=id+'.answer'+str(i)
  choices.append(edge('q'+str(i),q,target,when={target:None},set={target:True}))
  node(target,a,go(menu))
 node(menu,'',choices+go(next))
 node(id,parts[0],go(menu))
def alternatives(id,text,ids,next,flag):
 text=re.sub(r'\n\n\*\*(?:Wybór[^*]*|Tematy opcjonalne):\*\*','',text)
 parts=re.split(r'\*\*[A-Z]\. ([^\n]+)\*\*(?: \[[^\n]+\])?\n',text)
 choices=[]
 for key,label,response in zip(ids,parts[1::2],parts[2::2],strict=True):
  target=id+'.'+key
  choices.append(edge(key,label,target,set={flag:key}))
  node(target,response,go(next))
 node(id,parts[0],choices)
_,text=section('II.01')
main,compass=text.split('*Jeśli kompas',1)
compass,choices=compass.split('**Wybór przed wyjściem:**')
compass=compass.split('\n\n',1)[1].split('*Kompas pozostaje')[0]
questions('II.01.compass',compass,'II.01.choice')
sc['II.01.compass.menu']['choices'][0]['set']['compass']='received'
node('II.01',main,[edge('compass','Dalej','II.01.compass',when={'compass':None}),edge('deferred','Dalej','II.01.compass',when={'compass':'available'}),edge('ready','Dalej','II.01.choice',when={'compass':'received'})])
alternatives('II.01.choice',choices.split('*Wariant D')[0],['ask','ring','ready','report'],'II.02','expedition')
sc['II.01.choice']['choices'][1]['when']={'ringRoute':None}
sc['II.01.choice.report']['choices'][0]['to']='II.06.report'
_,text=section('II.02')
main,close=text.split('*Dalszy odcinek',1)
questions('II.02',main,'II.03','*Dalszy odcinek'+close)
_,text=section('II.03')
main,close=text.split('*Po każdej odpowiedzi',1)
alternatives('II.03',main,['search','work','boundaries','injured'],'II.03.closing','torvenReply')
node('II.03.closing','**TORVEN:**'+close.split('**TORVEN:**',1)[1],go('II.04'))
_,text=section('II.04')
alternatives('II.04',text.split('*Nie ustawiamy')[0],['maps','father','guide','mira'],'II.05','neriReply')
_,text=section('II.05')
questions('II.05',text.replace('**Tematy opcjonalne:**','').split('*Żadna odpowiedź')[0],'II.06')
_,text=section('II.06')
main,end=text.split('*Przed wieczorem',1)
alternatives('II.06',main,['repeat','forgot','bell','uncertain'],'II.06.return','bellObservation')
node('II.06.return','*Przed wieczorem'+end.split('Raport dla gracza')[0].rstrip()+'*',go('book-two-day-four-end','Zakończ dzień czwarty'))
report=end.split('Morrigan mówi',1)[1].split(' Żadna z relacji')[0]
node('II.06.report','**RAPORT:** Morrigan mówi'+report,go('book-two-rejoin','Dołącz do następnego wyjścia'))
node('book-two-day-four-end','',[])
node('book-two-rejoin','',[])
for ending in ['I.19.finish','I.19.guard']:
 sc[ending]['choices']=[edge('expedition','Rozpocznij Księgę II','II.01'),edge('continue','Zakończ Księgę I','book-one-end',legacy=True)]


def optional(id,target,label,next):
 node(id,'',[edge('visit',label,target),edge('skip','Idź dalej',next)])

for id in ('II.06.return','II.06.report'):
 previous=sc[id]['choices'][0]
 previous['legacy']=True
 label='Dołącz do następnego wyjścia' if id=='II.06.report' else 'Przejdź do dnia piątego'
 sc[id]['choices'].insert(0,edge('day-five',label,'II.07'))

alternatives('II.07',section('II.07')[1].split('*Każda ścieżka')[0],['records','route','scope','observe'],'II.08','bridgeMethod')
alternatives('II.08',section('II.08')[1].split('*Odkrycie gatunku')[0],['watch','origin','risk','leave'],'II.09','mothKnowledge')
questions('II.09',section('II.09')[1].split('*Na potrzeby fabuły')[0],'II.10')
text=section('II.10')[1].split('*Przyjęcie z tablicy')[0]
text=re.sub(r"^(\*\*OGŁOSZENIE [ABC][^*]+)\*\* ",r"\1:** ",text,flags=re.M)
questions('II.10',text,'II.11')
node('II.11','',[edge(key,label,'II.11'+key,when={'work'+key:None},set={'work'+key:'accepted'}) for key,label in [('A','Droga na nowo'),('B','Ręce do pracy'),('C','Złote skrzydła')]]+go('II.12','Zakończ dzień piąty'))
for key in 'ABC':
 id='II.11'+key
 raw=re.search(r'^#### '+re.escape(id)+r' — .+\n([\s\S]*?)(?=^#)',source,re.M)[1].strip()
 raw=re.sub(r'^\*Warunek:[^.]+\. ','*',raw)
 marker={'A':'*Wspólnie nanoszą','B':'*Praca kończy','C':'*Wspólny zapis'}[key]
 body,closing=raw.split(marker,1)
 questions(id,body,id+'.finish')
 if key=='A': closing=closing.split(' Wędrowiec może')[0]+'*'
 node(id+'.finish',marker+closing,[edge('complete','Zakończ pracę','II.11',set={'work'+key:'completed'})])
text=section('II.12')[1]
text=re.sub(r'\n\n\*Jeżeli gracz nie brał udziału.*?\*','',text)
node('II.12',text,go('II.13.entry','Zakończ dzień piąty'))
optional('II.13.entry','II.13','Usiądź przy stole','II.14')
text=section('II.13')[1].split('*Scena jest dobrowolna')[0]
text=text.replace(' Jeśli gracz słyszał żart o pieprzu w dniu drugim, Silas wzdycha:','')
text=text.replace('\n\n**SILAS:** — To bardzo mała dolina. Nie sposób w niej zbudować porządnej legendy handlowej.','')
questions('II.13',text,'II.14')
text=section('II.14')[1]
main,closing=text.split('*Zbieżność.',1)
alternatives('II.14',main,['repeat','compass','return','uncertain'],'II.14.finish','loopAnalysis')
node('II.14.finish','**MORRIGAN:**'+closing.split('**MORRIGAN:**',1)[1],go('II.15'))
text=section('II.15')[1]
main,additional=text.split('*Jeżeli ukończono Droga na nowo:*')
done,additional=additional.split('*Jeżeli nie ukończono:*')
not_done,tail=additional.split('**Wybór Wędrowca:**')
variants,end=tail.split('*Torven przychodzi',1)
common,completed=end.split('*Jeżeli gracz ukończył Ręce do pracy, Torven dodaje:*')
completed=completed.split('*Jeżeli nie ukończył')[0]
node('II.15',main,[edge('route','Dalej','II.15.route',when={'workA':'completed'}),edge('none','Dalej','II.15.no-route',when={'workA':None})])
node('II.15.route',done,go('II.15.choice'))
node('II.15.no-route',not_done,go('II.15.choice'))
alternatives('II.15.choice',variants,['credit','caution','supply','plate'],'II.15.finish','passageResponse')
node('II.15.finish','*Torven przychodzi'+common,[edge('timber','Dalej','II.15.timber',when={'workB':'completed'}),edge('none','Dalej','II.16.entry',when={'workB':None})])
node('II.15.timber',completed,go('II.16.entry'))
optional('II.16.entry','II.16','Porozmawiaj przy ogniu','II.17.entry')
text=section('II.16')[1].split('**Jeśli gracz pyta')[0]
text=re.sub(r'\n\n\*Jeżeli istnieje potwierdzony.*?\*','',text)
alternatives('II.16',text,['fits','hard','none','sit'],'II.17.entry','ritualTalk')
optional('II.17.entry','II.17','Odwiedź Archiwum','II.18')
questions('II.17',section('II.17')[1].split('*W tym momencie')[0],'II.18')
alternatives('II.18',section('II.18')[1].split('*W Brzezinach wraca')[0],['cause','safe','bell','bridge'],'II.19','dawnResponse')
text=section('II.19')[1]
main,tail=text.split('*Jeśli gracz pomógł',1)
helped,tail=tail.split('*Jeśli gracz nie wykonał zleceń, Torven mówi do grupy:*')
helped='**TORVEN:**'+helped.split('**TORVEN:**',1)[1]
unassisted,tail=tail.split('**NERI:**',1)
questions('II.19.conversation','**NERI:**'+tail.split('*Nie wybieramy')[0],'II.20')
node('II.19.helped',helped,go('II.19.conversation'))
node('II.19.unassisted',unassisted,go('II.19.conversation'))
node('II.19',main,[
 edge('help-a','Dalej','II.19.helped',when={'workA':'completed'}),
 edge('help-b','Dalej','II.19.helped',when={'workA':None,'workB':'completed'}),
 edge('help-c','Dalej','II.19.helped',when={'workA':None,'workB':None,'workC':'completed'}),
 edge('alone','Dalej','II.19.unassisted',when={'workA':None,'workB':None,'workC':None}),
])
text=section('II.20')[1]
main,tail=text.split('*Jeżeli gracz był na wyprawie',1)
variants,tail=tail.split('*Jeżeli gracz nie był na wyprawie',1)
variants=variants.split('\n\n',1)[1]
alternatives('II.20',main+variants,['bridge','people','passage','none'],'II.20.finish','archivalResponse')
node('II.20.finish','**KAEL:**'+tail.split('**KAEL:**',1)[1],go('II.21.entry'))
optional('II.21.entry','II.21','Przyjmij zaproszenie','II.22')
text=section('II.21')[1]
main,tail=text.split('*Jeśli w dniu 3',1)
replies,tail=tail.split('**Wybór deklaracji:**')
segments=re.findall(r'\*\*KAEL:\*\*[^\n]+',replies)
intentions=['join','independent','undecided']
node('II.21',main,[edge(key,'Dalej','II.21.intention-'+key,when={'guildIntention':key}) for key in intentions])
for key,line in zip(intentions,segments,strict=True):
 node('II.21.intention-'+key,line,go('II.21.oath'))
pledges,tail=tail.split('**Osobny wybór stosunku do Gildii:**')
pledges=pledges.split('*Wariant H prowadzi')[0]
pledges=pledges.replace('**ALDEN** *(jeżeli obecny)*:', '**ALDEN:**').split('**KAEL** *(jeśli Alden nieobecny)*:')[0]+pledges[pledges.index('**D. Nie chcę definiować'):]
pledges=re.sub(r'\n\n\*Pole tekstowe lokalne[^*]+\*','',pledges)
custom,ending=pledges.split('**WĘDROWIEC — Tak.**',1)
defer=ending[ending.index('**G. Nie jestem'):]

alternatives('II.21.oath',custom+'\n\n'+defer,['courage','pace','change','failures','knowledge','custom','defer','question'],'II.21.membership','oath')
question=sc['II.21.oath']['choices'][-1]
question.update(when={'askedOath':None},set={'askedOath':True})
sc['II.21.oath.question']['choices']=go('II.21.oath')
sc['II.21.oath.custom']['choices']=[edge('save','Tak.','II.21.oath.save',set={'oath':'custom'}),edge('omit','Nie chcę jednak tego zapisywać.','II.21.oath.omit',set={'oath':'defer'})]
node('II.21.oath.save','**EDRAN:** — Dobrze.',go('II.21.membership'))
node('II.21.oath.omit','**EDRAN:** — W takim razie zostawię miejsce puste.',go('II.21.membership'))
variants,closing=tail.split('*Po spotkaniu',1)
variants=re.sub(r'\*\*([1-3])\. ',lambda m:'**'+chr(64+int(m[1]))+'. ',variants)
alternatives('II.21.membership',variants,['member','guest','later'],'II.21.finish','membership')
node('II.21.finish','**KAEL:**'+closing.split('**KAEL:**',1)[1],go('II.22'))
text=section('II.22')[1].split('*Pierwszy z siedmiu')[0]
text=text.replace(' Jeżeli Wędrowiec odebrał własny, może położyć go obok. Obie igły reagują na zmianę położenia w sali. Na egzemplarzu Wędrowca jeden z drobnych znaków może stać się widoczniejszy — efekt graficzny postępu, nie dowód reakcji na przysięgę.','')
text=re.sub(r'\*\* \[Tylko przy braku deklaracji\.\]','**',text)
questions('II.22',text,'book-two-end')
sc['II.22.menu']['choices'][1]['when']['oath']='defer'
extra=dict(sc['II.22.menu']['choices'][1])
extra.update(id='q1-skipped',when={'oath':None,'II.22.answer1':None})
sc['II.22.menu']['choices'].insert(-1,extra)
node('book-two-end','',[])
for id,scene in sc.items():
 match=re.match(r'^II\.(\d\d)',id)
 if match:
  num=int(match[1])
  if num>=7: scene['day']=5 if num<=12 else 6 if num<=17 else 7
  if num in (10,12,13,16,17,20,21,22):scene['theme']='archive' if num in (12,17,20) else 'hall'
sc['book-two-end']['day']=7
dest.write_text('// Źródło: Kroniki Zapomnianych Dróg, Księgi I–II.\nexport const campaignGraph = '+json.dumps(g,ensure_ascii=False,indent=2)+';\n')
