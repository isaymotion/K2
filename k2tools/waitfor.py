# Usage: python3 waitfor.py <count> <max seconds> <glob> [<glob> ...]  -> waits until that many files match (files at least 5 s old), prints the count
import sys,glob,time,os
n,mx=int(sys.argv[1]),int(sys.argv[2]); t=time.time()
while True:
    f=[x for g in sys.argv[3:] for x in glob.glob(g) if time.time()-os.path.getmtime(x)>5]
    if len(f)>=n or time.time()-t>mx: break
    time.sleep(5)
print(len(f),'of',n,round(time.time()-t),'s')
