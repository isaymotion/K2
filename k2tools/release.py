# Usage: python3 release.py <version> "<changelog title>" <spec.json>
# spec.json: {"entries":[{"id","number","title","short","summary","after": "<id to insert after or null>"}], "items":[{type,text,ch?,href?,link?}]}
# Registers entries (manifest, sw.js), adds a changelog entry, bumps the version everywhere, adds README rows, regenerates offline-files.json.
import sys, json, re, subprocess, datetime
ver, title, spec = sys.argv[1], sys.argv[2], json.load(open(sys.argv[3])); K = '/home/claude/k2/'
FILES = ['guide','highyield','cards-diagnosis','cards-cases','cards-pharm','cards-foundations','learning']
q = lambda s: "'" + s.replace("\\", "\\\\").replace("'", "\\'") + "'"
man = open(K+'data/chapters.js').read(); sw = open(K+'sw.js').read(); rd = open(K+'README.md').read()
for e in spec.get('entries', []):
    blk = "  {\n    id: %s, number: %s, title: %s, short: %s,\n    summary: %s,\n    files: %s\n  }" % (q(e['id']), q(e['number']), q(e['title']), q(e['short']), q(e['summary']), json.dumps(FILES).replace('"', "'"))
    if "id: '%s'" % e['id'] not in man:
        a = man.index('KS.manifest = ['); b = man.index('\n];', a)
        man = man[:b].rstrip() + ',\n' + blk + man[b:]
    if "./data/%s/guide.js" % e['id'] not in sw:
        a = "  './data/chapters.js',\n"; assert a in sw
        sw = sw.replace(a, a + ''.join("  './data/%s/%s.js',\n" % (e['id'], f) for f in FILES))
    if ('| %s %s |' % (e['number'], e['title'])) in rd: continue
    st = json.loads(subprocess.run(['node', '/home/claude/k2tools/counts.js', e['id']], capture_output=True, text=True).stdout)
    rows = rd.index('| --- | --- | --- | --- |\n'); end = rd.index('\n\n', rows)
    rd = rd[:end] + '\n| %s %s | %d | %d | %d |' % (e['number'], e['title'], st['sections'], st['hy'], st['cards']) + rd[end:]
# keep the manifest in book order
open(K+'data/chapters.js', 'w').write(man)
subprocess.run(['node', '/home/claude/k2tools/sortman.js'], check=True)
old = re.search(r"const VERSION = PREFIX \+ '([^']+)'", sw).group(1)
sw = sw.replace("const VERSION = PREFIX + '%s'" % old, "const VERSION = PREFIX + '%s'" % ver); open(K+'sw.js', 'w').write(sw)
am = open(K+'data/app-meta.js').read(); am = re.sub(r"version: '[^']+'", "version: '%s'" % ver, am, 1); open(K+'data/app-meta.js', 'w').write(am)
rd = re.sub(r'Version [0-9.]+ ', 'Version %s ' % ver, rd, 1); open(K+'README.md', 'w').write(rd)
cl = open(K+'data/changelog.js').read(); a = 'window.APP_CHANGELOG = [\n'; assert a in cl
items = ',\n'.join('      { ' + ', '.join('%s: %s' % (k, q(v)) for k, v in it.items()) + ' }' for it in spec['items'])
ent = "  {\n    version: %s,\n    date: %s,\n    title: %s,\n    items: [\n%s\n    ]\n  },\n" % (q(ver), q(datetime.date.today().isoformat()), q(title), items)
if "version: '%s'" % ver not in cl: open(K+'data/changelog.js', 'w').write(cl.replace(a, a + ent))
print(subprocess.run(['node', '/home/claude/k2tools/gen-offline.js'], capture_output=True, text=True).stdout.strip())
