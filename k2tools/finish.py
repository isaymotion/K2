# Stage 2 for an entry: merge learning files, apply, glossary and look-alike, validate, overlap.
# Usage: python3 finish.py <entry id>
import sys, json, glob, subprocess, re, os
eid = sys.argv[1]; W = f'/home/claude/k2work/{eid}/'; K = '/home/claude/k2/'; T = '/home/claude/k2tools/tools/'; U = '/home/claude/k2updwork/'
run = lambda *a, **k: subprocess.run(list(a), capture_output=True, text=True, **k)
ex = json.load(open(W + 'extras.json'))
js = "const fs=require('fs'),ev=f=>eval(fs.readFileSync(f,'utf8'));const U='%s',id='%s';let w={};for(const f of fs.readdirSync(U).filter(f=>f.startsWith('learn-'+id+'-whynot-')).sort())Object.assign(w,ev(U+f));fs.writeFileSync(U+'learn-'+id+'-whynot.js','('+JSON.stringify(w,null,1)+')\\n');const ex=JSON.parse(fs.readFileSync('%sextras.json','utf8'));const rest={domains:{},pretest:ex.pretest||[],checks:ev(U+'learn-'+id+'-checks.js'),visuals:ex.visual?[ex.visual]:[]};fs.writeFileSync(U+'learn-'+id+'-rest.js','('+JSON.stringify(rest,null,1)+')\\n');console.log('whynot',Object.keys(w).length,'checks',Object.keys(rest.checks).length);" % (U, eid, W)
print(run('node', '-e', js).stdout.strip())
o = run('node', T + 'learn/apply.js', eid); print((o.stdout + o.stderr).strip()[:1500])
if 'ok:' not in o.stdout: sys.exit(1)
# glossary
p = K + 'data/glossary/g5-chapter-terms.js'; s = open(p).read()
allg = run('node', '-e', "global.window=global;global.KS={};const fs=require('fs');for(const f of ['g1','g2','g3','g4','g5-chapter-terms'])eval(fs.readFileSync('%sdata/glossary/'+f+'.js','utf8'));console.log(JSON.stringify([KS.glossary.map(x=>x[0].toLowerCase()),Object.keys(KS.glossaryAliases||{})]))" % K).stdout
have, al = json.loads(allg); have = set(have) | set(al)
new = [t for t in ex.get('glossary', []) if t[0].lower() not in have and len(t) == 3]
if new:
    a = '\n]);'; i = s.index(a, s.index('KS.glossary = (KS.glossary || []).concat(['))
    s = s[:i].rstrip() + ',\n' + ',\n'.join('  ' + json.dumps(t, ensure_ascii=False) for t in new) + s[i:]; open(p, 'w').write(s)
# look-alike
la = ex.get('lookalike'); p = K + 'data/lookalikes.js'; s = open(p).read()
if la and ('"id": "%s"' % la['id']) not in s and all(len(r) == len(la['items']) + 1 for r in la['rows']):
    i = s.rindex('];'); s = s[:i].rstrip() + ',\n' + json.dumps(la, indent=2, ensure_ascii=False) + '\n' + s[i:]; open(p, 'w').write(s)
elif la: print('LOOKALIKE SKIPPED (exists or bad row length)')
print('glossary added', len(new), 'skipped', len(ex.get('glossary', [])) - len(new))
print(run('node', 'tools/validate-learning.js', '--strict', eid, cwd=K).stdout.strip().split('\n')[-1])
if os.path.exists('/tmp/ov-fin.tsv'): os.remove('/tmp/ov-fin.tsv')
ov = subprocess.run('N=7 DETAIL=/tmp/ov-fin.tsv python3 %soverlap.py /home/claude/k2src/%s-clean.txt %sdata/%s/*.js' % (T, eid, K, eid), shell=True, capture_output=True, text=True).stdout
print('overlap:', [l for l in ov.split('\n') if l and 'runs>=7: 0' not in l] or 'all 0')
print(run('node', T + 'checks/ckchk.js', eid, cwd=K).stdout.strip()[-300:])
print(run('node', '/home/claude/k2tools/counts.js', eid).stdout.strip())
