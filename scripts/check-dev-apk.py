"""Verify the exact web build and Android identity before handing an APK to signing."""
import argparse
import json
import re
from pathlib import Path
from zipfile import ZipFile

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('apk', type=Path)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
www = root / 'www'
version = json.loads((www / 'version.json').read_text(encoding='utf-8'))
gradle = (root / 'android/app/build.gradle').read_text(encoding='utf-8')
build_code = re.search(r'^\s*versionCode\s+(\d+)\s*$', gradle, re.M)
build_name = re.search(r'^\s*versionName\s+"([^"]+)"\s*$', gradle, re.M)
if not build_code or not build_name or version != {
    'version': build_name[1], 'build': int(build_code[1])
}:
    parser.exit(1, 'WWW and Android version metadata do not match.\n')

required = (
    'immersion-world-921.js', 'immersion-art-921.js', 'immersion-v1.css',
    'immersion-art/locations/01_sala_gildii.webp', 'offline-inventory.js',
)
missing = [name for name in required if not (www / name).is_file()]
if missing:
    parser.exit(1, f'Missing Immersion assets: {missing}\n')

with ZipFile(args.apk) as apk:
    error = apk.testzip()
    if error:
        parser.exit(1, f'Corrupt APK ZIP entry: {error}\n')
    config = json.loads(apk.read('assets/capacitor.config.json'))
    if config.get('appId') != 'com.ederinho.pathfinder.dev' or config.get('appName') != 'Pathfinder Dev':
        parser.exit(1, 'Unexpected Dev Capacitor identity.\n')
    files = [path for path in www.rglob('*') if path.is_file()]
    for path in files:
        name = 'assets/public/' + path.relative_to(www).as_posix()
        if apk.read(name) != path.read_bytes():
            parser.exit(1, f'APK does not contain the current source file: {name}\n')

print(f"Pathfinder Dev {version['version']} ({version['build']}), {len(files)} matching web files")
