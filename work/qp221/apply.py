import json, subprocess, re, glob, os
K='/home/claude/k2/'; b=json.load(open('boxes.json')); s=json.load(open('sources.json'))
s.append({"m":"DSM-5-TR (American Psychiatric Association, 2022)","label":"DSM-5-TR, American Psychiatric Association (2022)","url":"https://www.psychiatry.org/psychiatrists/practice/dsm"})
for e,l in b.items():
    f=f'upd-{e}.js'; open(f,'w').write('('+json.dumps({'chapter':e,'guide':l},ensure_ascii=False,indent=1)+')')
    print(subprocess.run(['node','/home/claude/k2tools/tools/patch_updates.js',f],capture_output=True,text=True).stdout.strip())
p=K+'data/sources.js'; t=open(p).read(); a='  KS.sourceLinks = [\n'; new=''
for e in s:
    if json.dumps(e['m'],ensure_ascii=False) not in t and json.dumps(e['m']) not in t: new+='    '+json.dumps(e,ensure_ascii=False)+',\n'
open(p,'w').write(t.replace(a,a+'    /* quality pass 2.2.1 */\n'+new,1)); print('sources added',new.count('\n'))
# text fixes: (glob, old, new) applied to built files and work/updwork copies
FIX=[
 ('ch12-17b','One long-term study found transition in as many as **65 to 79 percent**.','A 2021 meta-analysis of 130 studies put transition at **25 percent** by 3 years and **35 percent** by 10 years; one older long-term study reported 65 to 79 percent, which is not typical (see the update).'),
 ('ch12-17b','It **stays raised**. One long-term study found a risk as high as **65% to 79%**.','It **keeps accumulating**: about **25%** at 3 years and **35%** at 10 years in a 2021 meta-analysis. One older long-term study reported 65% to 79%, which is not typical (see the update).'),
 ('ch12-17b','The name folie à deux came from **Lasègue and Falret** in 1877.','The name folie à deux came from **Lasègue and Jules Falret** in 1877 (not his father Jean-Pierre Falret; see the correction).'),
 ('ch12-17b','"a":"**Lasègue and Falret**, in **1877**."','"a":"**Charles Lasègue and Jules Falret**, in **1877**. Jules was the son of Jean-Pierre Falret."'),
 ('ch13-05','Attempts exceed the roughly **800,000** yearly deaths','Attempts exceed the yearly deaths (about 800,000 in older estimates; **727,000** in 2021 by the WHO figure in the update)'),
 ('ch13-06c','"a": "Aim for **0.8 to 1.2 mEq/L**. Protection is poorer at **0.6 mEq/L or lower**."','"a": "The printed target is 0.8 to 1.2 mEq/L, with poorer protection at **0.6 mEq/L or lower**. Current consensus (see the update) sets the standard level at **0.60 to 0.80 mmol/L**, raised to 0.80 to 1.00 only when response is insufficient and tolerance good."'),
 ('ch13-06c','Maintenance tables rank it third-line. What is a reasonable plan?','Maintenance data for ziprasidone alone are lacking. What is a reasonable plan?'),
 ('ch13-06c','Ziprasidone is third-line only because maintenance data for it alone are missing. In patients whose mania responded, continuing is appropriate (Table 13.6-8).','Continuing a drug that ended the mania counts as a first-line step, even though maintenance data for ziprasidone alone are missing (Table 13.6-8).'),
 ('ch13-03c','Low cholesterol is left out because findings about it are inconsistent.','A low cholesterol level is not on that list.'),
 ('ch13-03a','"choices":["Cyclothymic","Hyperthymic","Depressive","Irritable","Explosive"]','"choices":["Cyclothymic","Hyperthymic","Depressive","Irritable-explosive","Worrying"]'),
 ('ch13-03a','"choices":["Worrying","Placid","Cyclothymic","Depressive","Hyperthymic"]','"choices":["Worrying","Irritable-explosive","Cyclothymic","Depressive","Hyperthymic"]'),
]
for e,old,new in FIX:
    n=0
    for f in glob.glob(K+f'data/{e}/*.js')+glob.glob(f'/home/claude/k2work/{e}/c*.js')+glob.glob(f'/home/claude/k2updwork/learn-{e}-*.js'):
        t=open(f).read()
        for o,nw in [(old,new),(old.replace('":"','": "'),new.replace('":"','": "'))]:
            if o in t: t=t.replace(o,nw); n+=1; open(f,'w').write(t); break
    print(n,e,old[:50])
