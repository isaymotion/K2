# Usage: python3 halve.py <chunked id> <chunk no> [parts=2]  -> splits an oversized chunk at the bold-leading line nearest to each cut point and renumbers the chunks. Prints sizes and the first words of the heading at each cut.
import sys,re,os,glob
sid,k,parts=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]) if len(sys.argv)>3 else 2
d=f'/home/claude/k2work/{sid}/src'; fs=sorted(glob.glob(d+'/s*.txt'),key=lambda f:int(re.search(r's(\d+)\.txt',f).group(1)))
T=[open(f).read() for f in fs]; L=T[k-1].split('\n'); n=[0]
for l in L: n.append(n[-1]+len(re.sub(r'</?b>','',l).split()))
cand=[i for i,l in enumerate(L) if re.match(r'\s*<b>[^<]{4,}</b>',l) and not re.match(r'\s*<b>\s*(Table|TABLE|FIGURE|Figure)',l)]
cuts=[0]+[min(cand,key=lambda i:abs(n[i]-n[-1]*p/parts)) for p in range(1,parts)]+[len(L)]
new=['\n'.join(L[a:b]) for a,b in zip(cuts,cuts[1:])]
T=T[:k-1]+new+T[k:]
for f in fs: os.remove(f)
for i,t in enumerate(T,1): open(f'{d}/s{i}.txt','w').write(t)
print(sid,[len(re.sub(r'</?b>','',t).split()) for t in T],[re.sub(r'</?b>','',L[c]).strip()[:50] for c in cuts[1:-1]])
