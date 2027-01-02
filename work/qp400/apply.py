import json, subprocess, glob
K='/home/claude/k2/'; b=json.load(open('boxes.json')); s=json.load(open('sources.json'))
for e,l in b.items():
    f=f'upd-{e}.js'; open(f,'w').write('('+json.dumps({'chapter':e,'guide':l},ensure_ascii=False,indent=1)+')')
    print(subprocess.run(['node','/home/claude/k2tools/tools/patch_updates.js',f],capture_output=True,text=True).stdout.strip())
p=K+'data/sources.js'; t=open(p).read(); a='  KS.sourceLinks = [\n'; new=''
for e in s:
    if json.dumps(e['m'],ensure_ascii=False) not in t and json.dumps(e['m']) not in t: new+='    '+json.dumps(e,ensure_ascii=False)+',\n'
assert a in t
open(p,'w').write(t.replace(a,a+'    /* quality pass 4.0.0 */\n'+new,1)); print('sources added',new.count('\n'))
FIX=[('ch13-06b','for the **International Society for Bipolar Disorders (ISBD)** task force on suicide.','for an **ISBD** task force on suicide (the International Society for Bipolar Disorders).')]
for e,old,new in FIX:
    n=0
    for f in glob.glob(K+f'data/{e}/*.js')+glob.glob(f'/home/claude/k2work/{e}/g*.js'):
        t=open(f).read()
        if old in t: open(f,'w').write(t.replace(old,new)); n+=1
    print(n,e,old[:50])
