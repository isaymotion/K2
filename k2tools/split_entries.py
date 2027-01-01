# Usage: python3 split_entries.py <chunked id> <entry id>:<n chunks> <entry id>:<n chunks> ...
# Moves the chunks of /home/claude/k2work/<id>/src into lettered entries and writes each entry's clean overlap source.
import sys, os, re, shutil
sid = sys.argv[1]; d = f'/home/claude/k2work/{sid}/src'; i = 1
for spec in sys.argv[2:]:
    eid, n = spec.split(':'); n = int(n); od = f'/home/claude/k2work/{eid}/src'; os.makedirs(od, exist_ok=True); txt = []
    for k in range(1, n + 1):
        t = open(f'{d}/s{i}.txt').read(); open(f'{od}/s{k}.txt', 'w').write(t); txt.append(t); i += 1
    clean = re.sub(r'</?b>|\[\[page \d+\]\]', '', '\n'.join(txt)); open(f'/home/claude/k2src/{eid}-clean.txt', 'w').write(clean)
    print(eid, n, 'chunks', len(clean.split()), 'words')
shutil.rmtree(f'/home/claude/k2work/{sid}')
