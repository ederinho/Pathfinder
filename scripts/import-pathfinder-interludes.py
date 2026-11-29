"""Extract authored Living World passages from Definitive Narrative v1.2."""
import argparse
import json
import re
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('package', type=Path)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
source = {}
for book, pattern in [('I','01_*'),('II','02_*')]:
    full = next((args.package/'scenario').glob(pattern)).read_text()
    source[book] = full.split('# Interludium',1)[1].split('# Notatnik reżysera',1)[0]
sections = {}
for text in source.values():
    sections.update(dict(re.findall(r'^## ([\w.]+) .*?\n(.*?)(?=^## |\Z)',text,re.M|re.S)))

def split_topics(text):
    pattern = r'^\*\*WĘDROWIEC(?: — ([^*]+)\*\*|:\*\* — (.+))\n\n\*\*([A-ZĘÓŁŚŻŹĆĄŃ]+):\*\* (— .+)$'
    return [(a or b,speaker,reply) for a,b,speaker,reply in re.findall(pattern,text,re.M)]

def dialogues(body):
    return [dict(label=q,reply=reply,speaker=sp) for q,sp,reply in split_topics(body)]

def quotes(row):
    return re.findall('„([^”]+)”',row)

profiles = {}
def profile(npc):
    return profiles.setdefault(npc,dict(greetings=[],topics=[],farewells=[]))
def greeting(npc,key,text,options=()):
    profile(npc)['greetings'].append(dict(id=key,text=text,options=list(options)))
def topic(npc,key,label,lines,options=()):
    item=dict(id=key,label=label,lines=lines,options=list(options))
    profile(npc)['topics'].append(item)
def topics(npc,prefix,base,body):
    for idx,(q,sp,reply) in enumerate(split_topics(body),base):
        topic(npc,f'{prefix}.{idx:02}',q,[dict(speaker=sp,text=reply)])
def farewells(npc,prefix,lines):
    profile(npc)['farewells'] += [dict(id=f'{prefix}.F{i}',text=line) for i,line in enumerate(lines,1)]

r=sections['I.R']
for n,body in re.findall(r'^\*\*(\d\d) — [^*]+\*\*\n\n(.*?)(?=^\*\*\d\d —|^###|\Z)',r,re.M|re.S):
    greeting('rovan','I.R.'+n,re.search(r'^\*\*ROVAN:\*\* (.+)$',body,re.M)[1],dialogues(body))
for n,label,body in re.findall(r'^\*\*(\d\d)\. ([^*]+)\*\*\n\n(.*?)(?=^\*\*\d\d\.|^###|\Z)',r,re.M|re.S):
    if n=='15':
        topic('rovan','I.R.15',label,[dict(speaker='ROVAN',text=body.strip().split('**ROVAN:** ',1)[1])])
        continue
    first,*opts=split_topics(body)
    q,sp,reply=first
    lines=[dict(speaker='WĘDROWIEC',text='— '+q),dict(speaker=sp,text=reply)]
    if n=='16':
        lines.append(dict(text=re.search(r'^\*(Na chwilę.*?) Przycisk',body,re.M)[1]))
    topic('rovan','I.R.'+n,label,lines,[dict(label=a,reply=c,speaker=b) for a,b,c in opts])
farewells('rovan','I.R',re.findall(r'^\d\. \*\*ROVAN:\*\* (— .+?)(?: \[.+\])?$',r,re.M))

for npc,key,start,heading in [
    ('kael','I.K',6,'### I.K.06'),('edran','I.E',5,'### I.E.05'),
    ('silas','I.S',5,None),('morrigan','I.M',4,None),
    ('torven','II.TO',9,'### Rozmowy'),('neri','II.N',9,'### Rozmowy'),('mira','II.MI',9,'### Rozmowy'),
]:
    body=sections[key]
    head,tail=body.split(heading,1) if heading else body.split('**WĘDROWIEC:**',1)
    if not heading:
        tail='**WĘDROWIEC:**'+tail
    for n,opening,annotation,follow in re.findall(
        r'^([1-8])\. \*\*[A-Z]+:\*\* (— .+?)( \[.+\])? *$(?:\n +(.+))?',head,re.M
    ):
        opts=[]
        if follow:
            m=re.fullmatch(r'\*\*WĘDROWIEC(?: — ([^*]+)\*\* (— .+)|:\*\* — (.+?) \*\*[A-Z]+:\*\* (— .+))',follow)
            assert m,follow
            opts=[dict(label=m[1] or m[3],reply=m[2] or m[4])]
        greeting(npc,f'{key}.{int(n):02}',opening,opts)
    topics(npc,key,start,tail)
    bye=re.search(r'^\*\*Pożegnania:\*\* (.+)$',body,re.M)
    if bye:
        farewells(npc,key,quotes(bye[1]))

for n,npc in enumerate(['lita','tarek'],1):
    body=sections['I.L'].split('**TAREK:**',1)
    text=body[0] if npc=='lita' else '**TAREK:**'+body[1]
    opening=re.search(r'^\*\*'+npc.upper()+r':\*\* (— .+)$',text,re.M)[1]
    key='I.L' if npc=='lita' else 'I.T'
    greeting(npc,key+'.01',opening)
    topics(npc,key,2,text)

a=sections['II.A']
for i,line in enumerate(quotes(a.split('\n')[1]),1):
    greeting('alden',f'II.A.G{i}',line)
topics('alden','II.A',1,a)
farewells('alden','II.A',quotes(re.search(r'^\*\*Pożegnania:\*\* (.+)$',a,re.M)[1]))
r=sections['II.R']
for n,body in re.findall(r'^\*\*II\.R\.(\d+) — [^*]+\*\*\n\n(.*?)(?=^\*\*II\.R\.|\Z)',r,re.M|re.S):
    if n=='20':
        first,*opts=split_topics(body)
        q,sp,reply=first
        topic('rovan','II.R.'+n,q,[dict(speaker=sp,text=reply)], [dict(label=x,reply=z) for x,y,z in opts])
    else:
        options=dialogues(body)
        if n=='18':
            options[1]['serviceAfter']='merchantWorldEntry'
        greeting('rovan','II.R.'+n,re.search(r'^\*\*ROVAN:\*\* (.+)$',body,re.M)[1],options)
lt=sections['II.LT']
individual,ambient=lt.split('**Krótka rozmowa',1)
lita,tarek=individual.split('**TAREK:** ',1)
for npc,block in [('lita',lita.split('**LITA:** ',1)[1]),('tarek',tarek)]:
    greeting(npc,'II.LT.'+npc,block.splitlines()[0].split(' [',1)[0],dialogues(block))
overheard=[dict(speaker=sp,text=line) for sp,line in re.findall(r'^\*\*(LITA|TAREK):\*\* (— .+)$',ambient,re.M)]
assert len(overheard)==4
out=root/'www/first-journey-interludes-921.js'
out.write_text('export const interludes = '+json.dumps(profiles,ensure_ascii=False,indent=2)+';\n'
    +'export const supplyConversation = '+json.dumps(overheard,ensure_ascii=False,indent=2)+';\n')
for npc,rows in profiles.items():
    print(npc,*(len(rows[k]) for k in ('greetings','topics','farewells')))
