"""Build the v1.2 overlay from the two locally supplied editions of the script."""
from pathlib import Path
import argparse
from difflib import SequenceMatcher
import json
import re

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('master', type=Path)
parser.add_argument('definitive', type=Path)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]

def sections(text):
    return dict(re.findall(r'^#{3,4} ((?:I|II|AC|DF)\.[\w.]+) — .*\n([\s\S]*?)(?=^#|\Z)', text, re.M))

def line(row):
    match = re.fullmatch(r'\*\*([^*]+?):\*\* (.+)', row)
    if match:
        return dict(type='speech', speaker=match[1], text=match[2])
    match = re.fullmatch(r'\*\*([^*]+)\*\*(?: \*\([^)]+\)\*)?: (.+)', row)
    if match:
        return dict(type='speech', speaker=match[1], text=match[2])
    if row.startswith('*') and row.endswith('*') and '\n' not in row:
        return dict(type='direction', text=row[1:-1])
    raise ValueError(row)

def paragraphs(text):
    return re.split(r'\n\s*\n', text.strip()) if text.strip() else []

legacy = sections(args.master.read_text())
source = {}
for pattern in ('01_*', '02_*', '11_*'):
    source.update(sections(next((args.definitive/'scenario').glob(pattern)).read_text()))
graph = json.loads((root/'www/authored-campaign-data-921.js').read_text().split(' = ', 1)[1].strip()[:-1])
updates = {}
missing = []
for key, text in source.items():
    if key not in legacy:
        continue
    old, new = paragraphs(legacy[key]), paragraphs(text)
    for op, i, j, k, end in SequenceMatcher(None, old, new, autojunk=False).get_opcodes():
        if op == 'equal':
            continue
        try:
            before, after = list(map(line, old[i:j])), list(map(line, new[k:end]))
        except ValueError:
            missing.append(key)
            continue
        matches = 0
        for sid, scene in graph['scenes'].items():
            if not (sid == key or sid.startswith(key + '.')):
                continue
            rows = updates.get(sid, scene['lines'])
            for index in range(len(rows)-len(before)+1) if before else ():
                if rows[index:index+len(before)] == before:
                    updates[sid] = rows[:index]+after+rows[index+len(before):]
                    matches += 1
                    break
        if not matches:
            missing.append(key)

def select(key, prefix):
    return line(next(p for p in paragraphs(source[key]) if p.startswith(prefix)))

updates['I.05.end'] = graph['scenes']['I.05.end']['lines'] + [dict(type='speech',speaker='PRYWATNY PAMIĘTNIK',
    text=re.search(r'„([^”]+)”',next(row for row in paragraphs(source['I.05']) if row.startswith('**Opcjonalny wpis')))[1])]
updates['II.21.entry'] = [
    dict(type='direction',text=next(row for row in paragraphs(source['II.21']) if row.startswith('*W komnacie'))
         .split(' Nie jest to nowa waluta',1)[0][1:]+' Na kartce krótkie zaproszenie.'),
    dict(type='speech',speaker='ZAPROSZENIE',text=re.search(r'„([^”]+)”',next(row for row in paragraphs(source['II.21'])
        if row.startswith('**ZAPROSZENIE:')))[1]),
]
# Keep the line slots stable for saved positions while presenting only visible details.
updates['II.17'] = updates.get('II.17',graph['scenes']['II.17']['lines']).copy()
updates['II.17'][0] = dict(type='direction',text=updates['II.17'][0]['text'].split(' z listą',1)[0]+'.')
updates['II.21'] = updates.get('II.21',graph['scenes']['II.21']['lines']).copy()
room,cast=updates['II.21'][2]['text'].split(' Edran przynosi',1)
updates['II.21'][0] = dict(type='direction',text=room)
updates['II.21'][1] = dict(type='direction',text='Edran przynosi'+cast.split(' Nie ma tłumu',1)[0])
updates['II.21'][2] = dict(type='direction',text='To niewielkie spotkanie ludzi, którzy znają się od niedawna.')
updates['I.10.bought'] = [select('I.10','**ROVAN:** — Dziękuję. Oby')]
updates['I.10.browsed'] = [select('I.10','**ROVAN:** — Nic dzisiaj?')]
updates['I.10.insufficient'] = [select('I.10','**ROVAN:** — Na to brakuje')]
updates['II.22.answer0'] = [select('II.22', '**KAEL:** — Nie sądzę')]
updates['II.21.oath.revise'] = [select('II.21', '**EDRAN:** — Oczywiście. Księga')]
updates['II.21.oath.change'] = [select('II.21', '**ALDEN** *(jeżeli obecny)*:')]
updates['II.15.no-timber'] = [dict(type='direction',text=
    next(row for row in paragraphs(source['II.15']) if row.startswith('*Jeżeli nie ukończył,'))
    .split(', ',1)[1].split(' Nie zarzuca',1)[0])]
updates['II.22.compass'] = [dict(type='direction',text=
    next(row for row in paragraphs(source['II.22']) if 'Obie igły' in row)
    .split('może położyć go obok. ',1)[1].split(' Na egzemplarzu',1)[0])]
updates['II.16.pot'] = [select('II.16', '**KAEL:** — Lita chce')]
updates['II.13.callback'] = [select('II.13', '**SILAS:** — To bardzo mała dolina')]
updates['II.06.report'] = [dict(type='speech',speaker='RAPORT',text=
    next(row for row in paragraphs(source['II.06']) if 'Raport dla gracza' in row)
    .split('Raport dla gracza, jeśli został w Gildii: ',1)[1].split(' Żadna z relacji',1)[0]),
    dict(type='direction',text=next(row for row in paragraphs(source['DF.01']) if 'w II.06 może wspomnieć' in row)
        .split('Jeśli gracz nie wyruszył, ',1)[1].split(', bez rozgrywania',1)[0]+'.')]

updates['II.12.report.bridge'] = [select('II.07','**ALDEN:** — Belki się zgadzają')]
updates['II.12.report.moths'] = [select('II.08','**MIRA:** — Na razie wyczuwają')]
updates['II.12.report.stone'] = [select('II.09','**ALDEN:** — Igły drżą')]
pilot = {}
registry = json.loads((args.definitive/'spec/mechanics_registry.json').read_text())
for check in registry['anchor_checks']:
    key = check['id']
    if key not in source or not key.startswith(('AC.I.', 'AC.II.')):
        continue
    header, *body = paragraphs(source[key])
    label = header.split('**Wybór:** ',1)[1]
    pilot[key] = dict(stat=check['stat'], threshold=check['threshold'], label=label, lines=list(map(line, body[:-1])))

def df(key):
    text = paragraphs(source[key])
    index = next(i for i,row in enumerate(text) if row.startswith('**Wybór '))
    lines = list(map(line,text[1:index]))
    options = []
    for row in text[index+1:]:
        m = re.fullmatch(r'\*\*([A-E])\. (.+)\*\*', row)
        if m:
            options.append(dict(id=m[1],label=m[2],lines=[]))
        elif not row.startswith(('*Wspólny powrót:', '*Wynik:', '*Kael i Tarek zajmują')):
            options[-1]['lines'].append(line(row))
    if key == 'DF.01':
        common = next(row for row in text if row.startswith('*Wspólny powrót:'))
        common = common.split(': ',1)[1].split('; dalsza droga',1)[0]+'.'
        for option in options:
            option['lines'].append(dict(type='direction',text=common))
    else:
        common = next(row for row in text if row.startswith('*Kael i Tarek zajmują'))
        common = common[1:].split(' Jeżeli gracz',1)[0]
        for option in options:
            option['lines'].append(dict(type='direction',text=common))
    return dict(lines=lines, options=options)

result = dict(updates=updates, pilot=pilot, encounters={key:df(key) for key in ('DF.01','DF.02')})
(root/'www/first-journey-text-921.js').write_text('export const firstJourneyText = '+json.dumps(result,ensure_ascii=False,indent=2)+';\n')
print('Updated:',len(updates),'Pilot:',len(pilot),'Unmapped changed paragraphs:',', '.join(missing))
