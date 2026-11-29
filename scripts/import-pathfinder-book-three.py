"""Build the Book III graph from the Master Pack's approved prose."""
import argparse
import json
import re
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('source', type=Path)
source = parser.parse_args().source.read_text(encoding='utf-8')
destination = Path(__file__).resolve().parents[1] / 'www/authored-campaign-data-921.js'
graph = json.loads(destination.read_text().split('export const campaignGraph = ', 1)[1].strip().removesuffix(';'))
scenes = graph['scenes']
for key in list(scenes):
    if key.startswith(('III.', 'book-three-')):
        del scenes[key]

def edge(key, label, target, **options):
    return dict(id=key, label=label, to=target, **options)

def go(target, label='Dalej'):
    return [edge('continue', label, target)]

def source_scene(identifier):
    match = re.search(r'^### '+re.escape(identifier)+r' — (.+)\n([\s\S]*?)(?=^#)', source, re.M)
    if not match:
        raise ValueError(identifier)
    return match[1], match[2].strip()

def stop(text, prefix):
    return text.split(prefix, 1)[0]

def lines(text):
    result = []
    for row in re.split(r'\n\s*\n', text.strip()):
        row = row.strip()
        if not row or row in {'---','**Koniec dnia 14.**'} or row.startswith('*['):
            continue
        if row.startswith('>'):
            result.append(dict(type='speech', speaker='DOKUMENT', text='\n'.join(x.removeprefix('>').lstrip() for x in row.splitlines())))
            continue
        if row.startswith('*') and row.endswith('*'):
            result.append(dict(type='direction', text=row[1:-1]))
            continue
        match = re.fullmatch(r'\*\*([^*]+?):\*\* (.+)', row, re.S)
        if not match:
            raise ValueError(row)
        result.append(dict(type='speech', speaker=match[1], text=match[2]))
    return result

def node(identifier, text, choices, **extra):
    match = re.match(r'^III\.(\d\d[A-D]?)', identifier)
    base = match[0] if match else None
    number = int(base[4:6]) if base else 30
    day = 8 + sum(number>=start for start in (6,10,13,16,20,24))
    title = source_scene(base)[0] if base else 'Las prób'
    theme = 'market' if number==3 else 'archive' if number>=29 else 'hall' if number<=4 or number==28 else 'road'
    scenes[identifier] = dict(day=day, title=title, theme=theme, lines=lines(text), choices=choices, **extra)

def clean(text):
    return re.sub(r'^\*\*WĘDROWIEC — wybór[^*]*\*\*\s*', '', text, flags=re.M)

def alternatives(identifier, text, keys, target, flag):
    parts = re.split(r'^\*\*[A-H]\. (.+?)\*\*[^\n]*\n', clean(text), flags=re.M)
    choices=[]
    for key,label,response in zip(keys,parts[1::2],parts[2::2],strict=True):
        child=identifier+'.'+key
        choices.append(edge(key,label,child,set={flag:key}))
        node(child,response,go(target))
    node(identifier,parts[0],choices)

def questions(identifier,text,target):
    parts=re.split(r'^\*\*WĘDROWIEC — (.+?)\*\*[^\n]*\n',text,flags=re.M)
    menu=identifier+'.menu'
    choices=[]
    for idx,(label,response) in enumerate(zip(parts[1::2],parts[2::2],strict=True)):
        key=identifier+'.question'+str(idx)
        choices.append(edge(str(idx),label,key,when={key:None},set={key:True}))
        node(key,response,go(menu))
    node(menu,'',choices+go(target))
    node(identifier,parts[0],go(menu))

def optional(identifier, target, label):
    node(identifier+'.entry','',[edge('visit',label,identifier),edge('skip','Idź dalej',target)])

def prose(identifier,target,end=None):
    text=source_scene(identifier)[1]
    questions(identifier, stop(text,end) if end else text,target)

# Day 8: distinct presence paths, and an existing shop.
raw=source_scene('III.01')[1]
alternatives('III.01',stop(raw,'*Wariant D:'),['route','ring','join','stay'],'III.02','forestExpedition')
scenes['III.01']['choices'][1]['unless']={'ringRoute':'guard'}
scenes['III.01.stay']['choices']=go('III.28.report-entry','Przejdź do powrotu wyprawy')
raw=source_scene('III.02')[1]
text,closing=raw.split('*Kael składa mapę.',1)
alternatives('III.02',text.replace(' Jeśli Wędrowiec uczestniczy w odprawie, Morrigan zwraca się do niego.',''),['trust','past','return','limits'],'III.02.finish','forestBriefing')
node('III.02.finish','*Kael składa mapę.'+closing,go('III.03'))
raw=source_scene('III.03')[1]
alternatives('III.03',stop(raw,'*Po zamknięciu sklepu'),['gear','anomaly','shop','none'],'III.04','forestGear')
scenes['III.03.shop']['service']='merchantWorldEntry'
alternatives('III.04',stop(source_scene('III.04')[1],'*Na mapie Świata'),['father','home','measure','ready'],'III.05','neriDeparture')
prose('III.05','III.06')

# Day 9: repeated attempts, with each unsuccessful route available once.
raw=source_scene('III.06')[1]
intro=raw.split('**WĘDROWIEC — wybór',1)[0]
node('III.06',intro,go('III.06.menu'))
attempts=[]
for key,label in zip('ABCD',re.findall(r'^\*\*[A-D]\. (.+?)\*\*',raw,re.M),strict=True):
    attempt='III.07'+key
    attempts.append(edge(key,label,attempt,when={attempt:None},set={attempt:True}))
    text=source_scene(attempt)[1]
    text=re.sub(r'\n\n\*[^*]*(?:III\.0[678]|Wariant|Przejście do)[^*]*\*','',text)
    questions(attempt,text,'III.06.menu' if key in 'AB' else 'III.08')
node('III.06.menu','',attempts)
prose('III.08','III.09.entry','*Drużyna nie odkryła')
optional('III.09','III.10','Usiądź przy posiłku')
alternatives('III.09',stop(source_scene('III.09')[1],'*Opcjonalny temat'),['cook','talk','rest'],'III.10','forestSupper')

# Days 10–11: observation and all four independent traces at the camp.
raw=source_scene('III.10')[1]
node('III.10',raw.split('**WĘDROWIEC — wybór',1)[0],[
    edge(key,label,'III.11'+key,set={'rootwalker':key}) for key,label in zip('ABC',re.findall(r'^\*\*[A-C]\. (.+?)\*\*',raw,re.M),strict=True)])
for key in 'ABC':
    ident='III.11'+key
    text=re.sub(r'\n\n\*[^*]*(?:Stan wpisu|Flaga:|III\.12)[^*]*\*','',source_scene(ident)[1])
    questions(ident,text,'III.12')
alternatives('III.12',stop(source_scene('III.12')[1],'*Wieczorna notatka'),['life','origin','trade','report'],'III.13','rootwalkerInterpretation')
node('III.13',stop(source_scene('III.13')[1],'*Wędrowiec może zbadać'),go('III.13.traces'))
traces=[]
for key in 'ABCD':
    ident='III.14'+key
    label,text=source_scene(ident)
    traces.append(edge(key,label,ident,when={ident:None},set={ident:True}))
    text=re.sub(r'\n\n\*[^*]*(?:Flaga:|Jeżeli gracz)[^*]*\*','',text)
    if key=='D':
        alternatives(ident,text,['unit','beren','silence'],'III.13.traces','buckleResponse')
    else:
        questions(ident,text,'III.13.traces')
traces.append(edge('continue','Omów ślady','III.15',when={'III.14'+key:True for key in 'ABCD'}))
node('III.13.traces','',traces)

raw=source_scene('III.15')[1]
# Preserve the common closing separately from the last response.
prefix, sep, common=raw.partition('**KAEL:** — Z tym wracamy.')
if not sep:
    prefix=raw
alternatives('III.15',prefix,['return','wait','help'],'III.15.finish','campDecision')
node('III.15.finish',stop(sep+common,'*Rozpoczęcie autorskiego'),go('III.16'))

# Days 12–13: voluntary personal stories and correspondence.
raw=source_scene('III.16')[1]
alternatives('III.16',stop(raw,'*Wariant D'),['ask','space','listen','rest'],'III.17','wolvesTalk')
scenes['III.16.rest']['choices']=go('III.19.entry')
prose('III.17','III.18')
alternatives('III.18',stop(source_scene('III.18')[1],'*Odblokowanie wątku'),['unknown','decision','guild','hope','noJudgment','found'],'III.19.entry','wolvesResponse')
optional('III.19','III.20','Porozmawiaj z Aldenem')
raw=source_scene('III.19')[1].replace('**WĘDROWIEC — Był twoim nauczycielem?**','**WĘDROWIEC:** — Był twoim nauczycielem?')
alternatives('III.19',stop(raw,'*Opcjonalne uczestnictwo'),['search','families','copy'],'III.20','aldenCopy')
prose('III.20','III.21')
raw=source_scene('III.21')[1]
alternatives('III.21',stop(raw,'*Wątek').replace('**WĘDROWIEC — A ty, czego byś nie chciała utracić?**','**WĘDROWIEC:** — A ty, czego byś nie chciała utracić?'),['tell','time','safe','maps','uncertain'],'III.22.entry','neriAdvice')
optional('III.22','III.23','Przeczytaj list')
alternatives('III.22',source_scene('III.22')[1],['guard','independent','cooperate','rumour'],'III.23','crownOpinion')
prose('III.23','III.24','*Jeśli Wędrowiec chce')

# Day 14: four responses to the encounter, separate spoken report and invitation.
raw=source_scene('III.24')[1]
node('III.24',stop(raw,'*Jeżeli pominięto'),[
    edge('reminder','Dalej','III.24.reminder',when={'wolvesTalk':'rest'}),
    edge('continue','Dalej','III.24.menu',unless={'wolvesTalk':'rest'}),
])
node('III.24.reminder','**KAEL:** — Był w Żelaznych Wilkach. Mojej dawnej kompanii. Zaginęli podczas Zatarcia.',go('III.24.menu'))
options=[]
for key in 'ABCD':
    ident='III.25'+key
    raw=source_scene(ident)[1]
    match=re.search(r'^\*\*WĘDROWIEC — (.+?)\*\*',raw,re.M)
    options.append(edge(key,match[1],ident,set={'passApproach':key}))
    raw=raw[:match.start()]+raw[match.end():].lstrip()
    node(ident,re.sub(r'\n\n\*Przejście do III\.26[^*]*\*','',raw),go('III.26'))
node('III.24.menu','',options)
raw=source_scene('III.26')[1]
raw=re.sub(r' \[Jeżeli Wędrowiec nie uczestniczy[^\n]+?\]', '',raw)
alternatives('III.26', stop(raw,'*Nie pokazujemy'),['return','promise','doubt','decide','follow'],'III.27','roderikReply')
prose('III.27','III.28','*Wstępny wpis')
raw=source_scene('III.28')[1]
shared,report=raw.split('*Jeżeli gracz pozostał w Gildii',1)
node('III.28',shared.split('\n\n*Jeżeli')[0].replace(' [Bez gracza w wyprawie: „Trzy osoby”.]',''),go('III.29'))
report=report.split('\n\n',1)[1].split('*W obu wariantach')[0]
node('III.28.report-entry','',[edge('report','Wysłuchaj raportu','III.28.report'),edge('later','Porozmawiamy innym razem.','III.28.deferred')])
questions('III.28.report',report,'III.29')
closing=report.split('**WĘDROWIEC — Porozmawiamy innym razem.**',1)[1]
node('III.28.deferred',closing,go('III.29'))
prose('III.29','III.30','*Jeżeli gracz nie brał')
raw=source_scene('III.30')[1]
questions('III.30',stop(raw,'*Przejście do księgi IV'), 'book-three-end')
node('book-three-end','',[])
scenes['book-two-end']['choices']=[edge('book-three','Rozpocznij Księgę III','III.01')]
destination.write_text('// Źródło: Kroniki Zapomnianych Dróg, Księgi I–III.\nexport const campaignGraph = '+json.dumps(graph,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
