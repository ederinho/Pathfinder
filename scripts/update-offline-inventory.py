"""Update or verify the precache manifest for the static www application."""
import argparse
import hashlib
import json
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--check',action='store_true')
args = parser.parse_args()
web = Path(__file__).resolve().parents[1]/'www'
inventory = web/'offline-inventory.js'
allowed = {'.css','.html','.js','.mjs','.json','.png','.svg','.webp','.jpg','.jpeg','.webmanifest','.mp3','.ogg','.woff2'}
assets = sorted(path for path in web.rglob('*') if path.is_file() and
    path.suffix.lower() in allowed and path != inventory)
digest = hashlib.sha256()
files=[]
for file in assets:
    name=file.relative_to(web).as_posix()
    files.append(name)
    digest.update(name.encode()+b'\0'+hashlib.sha256(file.read_bytes()).digest())
result='self.PATHFINDER_OFFLINE = '+json.dumps({'revision':digest.hexdigest()[:20],'files':files},ensure_ascii=False,indent=2)+';\n'
if args.check:
    if not inventory.is_file() or inventory.read_text()!=result:
        parser.exit(1,'Offline inventory requires refresh.\n')
else:
    inventory.write_text(result)
print(len(files),'resources,',sum(file.stat().st_size for file in assets),'bytes, revision',digest.hexdigest()[:20])
