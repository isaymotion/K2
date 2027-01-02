import json, subprocess, glob
K='/home/claude/k2/'; b=json.load(open('boxes.json')); s=json.load(open('sources.json'))
for e,l in b.items():
    f=f'upd-{e}.js'; open(f,'w').write('('+json.dumps({'chapter':e,'guide':l},ensure_ascii=False,indent=1)+')')
    print(subprocess.run(['node','/home/claude/k2tools/tools/patch_updates.js',f],capture_output=True,text=True).stdout.strip())
p=K+'data/sources.js'; t=open(p).read(); a='  KS.sourceLinks = [\n'; new=''
for e in s:
    if json.dumps(e['m'],ensure_ascii=False) not in t and json.dumps(e['m']) not in t: new+='    '+json.dumps(e,ensure_ascii=False)+',\n'
assert a in t
open(p,'w').write(t.replace(a,a+'    /* quality pass 9.0.0 */\n'+new,1)); print('sources added',new.count('\n'))
