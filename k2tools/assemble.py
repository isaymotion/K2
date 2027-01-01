# Stage 1 for an entry: sources, meta, build (best seed), update boxes, dumps for the learning agents.
# Usage: python3 assemble.py <entry id> <number> "<title>" [cases per why-not agent, default 45]
import sys, json, glob, subprocess, re, os
eid, num, title = sys.argv[1:4]; per = int(sys.argv[4]) if len(sys.argv) > 4 else 45
W = f'/home/claude/k2work/{eid}/'; K = '/home/claude/k2/'; T = '/home/claude/k2tools/tools/'
run = lambda *a, **k: subprocess.run(list(a), capture_output=True, text=True, **k)
ex = json.load(open(W + 'extras.json'))
N = len(glob.glob(W + 'g[0-9]*.js'))
best = None
for seed in 'abcdefgh':
    json.dump({'intro': ex['intro'], 'objectives': ex['objectives'], 'seed': seed}, open(W + 'meta.json', 'w'), indent=1)
    o = run('node', T + 'build.js', eid, num, title, str(N)).stdout
    if 'DUP' in o or 'answer dist' not in o: print(o); sys.exit(1)
    d = json.loads(re.search(r'answer dist (\[.*\])', o).group(1).replace(' ', '')); spread = max(d) - min(d)
    if best is None or spread < best[0]: best = (spread, seed, o.strip())
json.dump({'intro': ex['intro'], 'objectives': ex['objectives'], 'seed': best[1]}, open(W + 'meta.json', 'w'), indent=1)
print(run('node', T + 'build.js', eid, num, title, str(N)).stdout.strip())
# sources
if os.path.exists(W + 'sources-add.json'):
    add = json.load(open(W + 'sources-add.json')); p = K + 'data/sources.js'; s = open(p).read(); a = '  KS.sourceLinks = [\n'; new = ''
    for e in add:
        if json.dumps(e['m']) not in s and ("m: '%s'" % e['m']) not in s: new += '    ' + json.dumps({'m': e['m'], 'label': e['label'], 'url': e['url']}, ensure_ascii=False) + ',\n'
    if new: open(p, 'w').write(s.replace(a, a + '    /* %s */\n' % eid + new, 1))
if os.path.exists(W + 'updates.js'): print(run('node', T + 'patch_updates.js', W + 'updates.js').stdout.strip() or 'patch failed')
# temporary manifest entry so dump.js works (release.py writes the final one)
man = open(K + 'data/chapters.js').read()
if "id: '%s'" % eid not in man:
    json.dump({'entries': [{'id': eid, 'number': num, 'title': title, 'short': ex['short'], 'summary': ex['summary']}]}, open(W + 'entry.json', 'w'))
    q = lambda s: "'" + s.replace("\\", "\\\\").replace("'", "\\'") + "'"
    blk = "  {\n    id: %s, number: %s, title: %s, short: %s,\n    summary: %s,\n    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']\n  }" % tuple(q(x) for x in (eid, num, title, ex['short'], ex['summary']))
    b = man.index('\n];', man.index('KS.manifest = [')); open(K + 'data/chapters.js', 'w').write(man[:b].rstrip() + ',\n' + blk + man[b:])
    run('node', '/home/claude/k2tools/sortman.js')
g = run('node', T + 'learn/dump.js', eid, 'guide', cwd=K).stdout; open(f'/tmp/{eid}-guide.txt', 'w').write(g)
c = run('node', T + 'learn/dump.js', eid, 'cases', cwd=K).stdout.strip().split('\n')
parts = [c[i:i + per] for i in range(0, len(c), per)]
if len(parts) > 1 and len(parts[-1]) < per // 3:
    last = parts.pop(); parts[-1] = parts[-1] + last
for i, p in enumerate(parts): open(f'/tmp/{eid}-cases-{i+1}.txt', 'w').write('\n'.join(p) + '\n')
print('guide lines', len(g.split('\n')), 'cases', len(c), 'why-not parts', len(parts), 'seed', best[1])
