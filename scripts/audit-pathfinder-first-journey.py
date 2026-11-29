"""Index the source passages and compare them with the current runtime text."""
import argparse
import csv
import json
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import unicodedata

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('package',type=Path)
parser.add_argument('destination',type=Path)
args = parser.parse_args()
web = Path(__file__).resolve().parents[1]/'www'

def key(value):
    value=unicodedata.normalize('NFC',value).strip()
    value=re.sub(r'^—\s*','',value)
    return ' '.join(value.split()).rstrip('.!?…')

with tempfile.TemporaryDirectory() as temp:
    temp=Path(temp)
    (temp/'package.json').write_text('{"type":"module"}')
    for basename in ('authored-campaign-data','first-journey','first-journey-text','first-journey-interludes'):
        shutil.copyfile(web/(basename+'-921.js'),temp/(basename+'-921.js'))
    game=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {firstJourneyGraph as graph} from './first-journey-921.js';
import {interludes,supplyConversation} from './first-journey-interludes-921.js';
console.log(JSON.stringify({graph,interludes,supplyConversation}));
"""],cwd=temp,text=True))

index={}
def add(id,text):
    index.setdefault(key(text),set()).add(id)
for id,scene in game['graph']['scenes'].items():
    if id.startswith(('I.','II.','DF.')):
        for line in scene['lines']:
            add(id,line['text'])
        for choice in scene['choices']:
            add(id+'/'+choice['id'],choice['label'])
for npc,profile in game['interludes'].items():
    for group,entries in profile.items():
        for row in entries:
            for field in ('text','label'):
                if field in row:
                    add(row['id'],row[field])
            for child in row.get('options',[])+row.get('lines',[]):
                for field in ('text','label','reply'):
                    if field in child:
                        add(row['id'],child[field])
for line in game['supplyConversation']:
    add('II.LT.ambient',line['text'])

with args.destination.open('w',encoding='utf-8',newline='') as output:
    writer=csv.writer(output)
    writer.writerow(['file','line','section','kind','status','runtime','source'])
    for glob in ('01_*','02_*'):
        file=next((args.package/'scenario').glob(glob))
        section=''
        for n,line in enumerate(file.read_text().splitlines(),1):
            stripped=line.strip()
            header=re.match(r'^#{2,4}\s+((?:I|II|DF)\.[\w.]+)',stripped)
            if header:
                section=header[1]
            if stripped.startswith('# Notatnik reżysera'):
                break
            choices=re.fullmatch(r'\*\*(?:[A-H1-3]\. |WĘDROWIEC — )(.+?)\*\*(.*)',stripped)
            speech=re.match(r'^(?:\d+\. )?\*\*([A-ZĘÓŁŚŻŹĆĄŃ]+)(?:\*\* \*\(([^)]+)\)\*|)?:\*?\*? +— (.+)',stripped)
            direction=re.fullmatch(r'\*([^*].*)\*',stripped)
            contextual=re.fullmatch(r'\*\*([A-ZĘÓŁŚŻŹĆĄŃ]+) — [^*]+:\*\* (— .+)',stripped)
            records=[]
            if contextual:
                records.append(('speech',contextual[2]))
            elif choices:
                records.append(('choice',choices[1]))
                if choices[2].strip().startswith('— '):
                    records.append(('speech',choices[2].strip()))
            elif speech:
                parts=re.split(r'\*\*[A-ZĘÓŁŚŻŹĆĄŃ]+:\*\* — ',speech[3])
                records += [('speech',text) for text in parts]
            elif direction:
                records.append(('direction',direction[1]))
            elif '„' in stripped and '”' in stripped and stripped.startswith('**'):
                records += [('quoted',text) for text in re.findall('„([^”]+)”',stripped)]
            elif stripped:
                records.append(('editorial',stripped))
            for kind,body in records:
                text=re.sub(r' \[[^\]]+\]$','',body.strip())
                if ' **' in text and kind=='speech':
                    text=text.split(' **',1)[0].strip()
                hits=index.get(key(text),set())
                if not hits and kind=='quoted':
                    hits=set().union(*(ids for value,ids in index.items() if key('„'+text+'”')==value or key(text) in value))
                if kind in ('speech','choice','direction') and re.fullmatch(r'(?:I|II|DF)\.\d\d\w?',section):
                    hits={hit for hit in hits if hit.startswith((section, 'AC.'+section))}

                partial=not hits and any(len(k)>18 and k in key(text) for k in index)
                status='matched' if hits else 'partial' if partial else 'verify'
                if kind=='editorial':
                    status='metadata'
                if section in {'I.06','I.18','II.23'}:
                    status='director-only'
                writer.writerow([file.name,n,section,kind,status,' '.join(sorted(hits)),text])
