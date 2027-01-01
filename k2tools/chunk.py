# Usage: python3 -I chunk.py <src id e.g. ch07-01> <next section heading regex> <target words per chunk> [outdir name] [start regex] [stop regex]
# Cuts /home/claude/k2src/<id>-all.txt at the next section heading and at its references, splits at bold headings into
# chunks, writes /home/claude/k2work/<outdir>/src/sN.txt and /home/claude/k2src/<outdir>-clean.txt. Prints heading map (no body text).
import sys, re, os
sid, nxt, target = sys.argv[1], sys.argv[2], int(sys.argv[3])
out = sys.argv[4] if len(sys.argv) > 4 else sid
start_re = sys.argv[5] if len(sys.argv) > 5 and sys.argv[5] != '-' else None
stop_re = sys.argv[6] if len(sys.argv) > 6 else None
t = open(f'/home/claude/k2src/{sid}-all.txt').read()
m = re.search(nxt, t)
if m: t = t[:t.rfind('\n', 0, m.start())]
refs = [x.start() for x in re.finditer(r'<b>R</b>|<b>REFERENCES</b>|EFERENCES|<b>F</b>|URTHER', t)]
refs = [r for r in refs if r > len(t) * 0.8]
if refs: t = t[:t.rfind('\n', 0, refs[0])]
if start_re:
    m = re.search(start_re, t); t = t[t.rfind('\n', 0, m.start()) + 1:]
if stop_re:
    m = re.search(stop_re, t); t = t[:t.rfind('\n', 0, m.start())]
lines = t.split('\n')
def is_head(l):
    s = l.strip()
    return bool(re.fullmatch(r'(<b>[^<]{3,90}</b>\s*)+', s)) and not re.search(r'Table|Figure|FIGURE|TABLE', s)
chunks, cur, n = [], [], 0
for l in lines:
    w = len(re.sub(r'</?b>', '', l).split())
    if is_head(l) and n >= target * 0.8 and cur:
        chunks.append(cur); cur, n = [], 0
    cur.append(l); n += w
if cur: chunks.append(cur)
if len(chunks) > 1 and sum(len(re.sub(r'</?b>','',l).split()) for l in chunks[-1]) < target * 0.35:
    chunks[-2] += chunks[-1]; chunks.pop()
d = f'/home/claude/k2work/{out}/src'; os.makedirs(d, exist_ok=True)
for f in os.listdir(d): os.remove(os.path.join(d, f))
clean = re.sub(r'</?b>|\[\[page \d+\]\]', '', t)
open(f'/home/claude/k2src/{out}-clean.txt', 'w').write(clean)
print(out, 'body words', len(clean.split()), 'chunks', len(chunks))
caps = sorted(set(re.findall(r'(?:Table|TABLE|Figure|FIGURE)\s+\d+\.\d+[-–]\d+', clean)))
print('tables/figures:', caps)
for i, c in enumerate(chunks, 1):
    body = '\n'.join(c); open(f'{d}/s{i}.txt', 'w').write(body)
    pages = re.findall(r'\[\[page (\d+)\]\]', body)
    heads = [re.sub(r'</?b>', '', l).strip()[:60] for l in c if is_head(l)]
    print(f' s{i}: {len(re.sub(r"</?b>|\[\[page \d+\]\]","",body).split())} words, pages {pages[0] if pages else "?"}-{pages[-1] if pages else "?"}')
    print('    heads:', ' | '.join(heads)[:900])
