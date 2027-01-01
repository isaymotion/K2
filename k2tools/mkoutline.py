# Usage: python3 mkoutline.py <entry id> <number> "<title>" "<one-line scope>" [png notes]
import sys, os, re, glob
eid, num, title, scope = sys.argv[1:5]; notes = sys.argv[5] if len(sys.argv) > 5 else ''
ee = eid.replace('ch', '').replace('-', '')
d = f'/home/claude/k2work/{eid}'; chunks = sorted(glob.glob(d + '/src/s*.txt'), key=lambda f: int(re.search(r's(\d+)\.txt', f).group(1)))
L = [f'# Section {num}, {title}: outline\n', f'App entry: {eid} (number {num}). Entry code {ee}. {scope}',
     'Source text marks bold with <b>...</b>, so headings are visible; `[[page N]]` marks PDF pages. Ignore the author line, drop-cap fragments, credit lines and image markers. Tables that extracted as text are in your chunk (rows may be run together: use only what is clearly legible).',
     notes, f'Overlap source for every job: /home/claude/k2src/{eid}-clean.txt', 'Each job writes ONE part: `({title, sections})` in its g file and `({hy, dx, cs, ph, fd})` in its c file. Choose a short part title that names the topic.', '']
for i, f in enumerate(chunks, 1):
    j = 'abcdefghij'[i-1]; w = len(re.sub(r'</?b>|\[\[page \d+\]\]', '', open(f).read()).split())
    heads = [re.sub(r'</?b>', '', l).strip() for l in open(f).read().split('\n') if re.fullmatch(r'(<b>[^<]{3,90}</b>\s*)+', l.strip())]
    L += [f'## JOB {j.upper()}: source {f} (about {w} words)', f'Write {d}/g{i}.js + {d}/c{i}.js',
          f'  Section ids: s{ee}-{j}1, s{ee}-{j}2, ... (you decide how many, following the headings: {" | ".join(heads)[:700]})',
          f'  Card ids: d{ee}-{j}{j}NN, c{ee}-{j}{j}NN, p{ee}-{j}{j}NN, f{ee}-{j}{j}NN (NN from 01, no gaps); hy ids hy{ee}-{j}1, hy{ee}-{j}2, ... (one hy topic per guide section)',
          '  Tags: use your guide section titles (shortened to 2 to 4 words) as the card tags.', '']
open(d + '/OUTLINE.md', 'w').write('\n'.join(L)); print(eid, len(chunks), 'jobs')
