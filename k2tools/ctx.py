# Usage: python3 ctx.py <entry id> <width> <regex> [<regex> ...]  -> context around matches in the built data files (app text only)
import sys, re, glob, os
eid, w = sys.argv[1], int(sys.argv[2])
import os as _o
FILT=_o.environ.get('F','');MAX=int(_o.environ.get('MAX','3'))
for rx in sys.argv[3:]:
    print('##', rx)
    for f in sorted(glob.glob(f'/home/claude/k2/data/{eid}/*.js')):
        if FILT and not re.search(FILT,f): continue
        t = open(f).read(); t=re.sub(r'\s+',' ',t); k=0
        for m in re.finditer(rx, t, flags=re.I):
            k+=1
            if k>MAX: break
            a, b = max(0, m.start()-w), min(len(t), m.end()+w)
            idm = None
            for x in re.finditer(r'"id":"([^"]+)"', t[:m.start()]): idm = x.group(1)
            print(f'  [{os.path.basename(f)[:-3]} {idm}] …{t[a:b]}…'.replace('\n',' '))
