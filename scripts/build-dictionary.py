"""Trim the kaikki.org Thai extract of English Wiktionary to public/dictionary.json.

Source: https://kaikki.org/dictionary/Thai/kaikki.org-dictionary-Thai.jsonl (CC BY-SA 4.0)
Usage:  python -I scripts/build-dictionary.py <source.jsonl> public/dictionary.json
Each entry is [thai, romanisation, "meaning; meaning"].
"""
import json
import re
import sys

THAI = re.compile(r'^[\u0E01-\u0E4E][\u0E01-\u0E4E ]*$')
SKIP = {'obsolete', 'archaic', 'alt-of', 'misspelling'}
entries: dict[str, list] = {}

with open(sys.argv[1], encoding='utf-8') as source:
    for line in source:
        item = json.loads(line)
        word = item.get('word', '')
        if not THAI.match(word) or item.get('pos') == 'character':
            continue
        roman = next((s.get('roman') for s in item.get('sounds', []) if 'Paiboon' in s.get('raw_tags', [])), '')
        meanings = []
        for sense in item.get('senses', []):
            if SKIP & set(sense.get('tags') or []) or not sense.get('glosses'):
                continue
            # The last gloss is the specific one; earlier ones are group headings.
            gloss = sense['glosses'][-1].split(';')[0].strip().rstrip('.')
            if len(gloss) > 70:
                gloss = gloss[:70].rsplit(' ', 1)[0] + '…'
            meanings.append(gloss)
        entry = entries.setdefault(word, [word, '', []])
        entry[1] = entry[1] or roman
        entry[2] += [m for m in meanings if m and m not in entry[2]]

rows = [[w, r, '; '.join(m[:3])] for w, r, m in entries.values() if m]
with open(sys.argv[2], 'w', encoding='utf-8', newline='') as out:
    json.dump(rows, out, ensure_ascii=False, separators=(',', ':'))
print(len(rows), 'words')
