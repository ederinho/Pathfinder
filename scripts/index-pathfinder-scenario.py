"""Index the source without converting editorial notes into game events."""
import argparse
import csv
import re
from pathlib import Path


def index(lines):
    book = None
    for number, line in enumerate(lines, 1):
        book_heading = re.match(r'^## Księga ([IVX]+) — (.+)', line)
        if book_heading:
            book, title = book_heading.groups()
            yield book, number, 'book', book, title
            continue
        if not book:
            continue
        if line.startswith('# DZIEŃ '):
            yield book, number, 'day', '', line.removeprefix('# ')
            continue
        scene = re.match(r'^#{2,4} ([IVX]+\.[^ ]+) — (.+)', line)
        if scene:
            identifier, title = scene.groups()
            yield book, number, 'scene', identifier, title


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    parser.add_argument('output', type=Path)
    parser.add_argument('--book', choices=['I','II','III','IV','V','VI','VII','VIII','IX','X'])
    args = parser.parse_args()
    rows = index(args.source.read_text(encoding='utf-8').splitlines())
    with args.output.open('w',encoding='utf-8',newline='') as output:
        writer = csv.writer(output)
        writer.writerow(('book','source_line','type','id','title'))
        writer.writerows(row for row in rows if not args.book or row[0] == args.book)


if __name__ == '__main__':
    main()
