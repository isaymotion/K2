# Builds the book's contents list with word counts per section (titles and sizes only; no book text).
import sys, json, re, pymupdf
d = pymupdf.open(sys.argv[1]); toc = d.get_toc()
wc = [len(d[i].get_text().split()) for i in range(d.page_count)]
cum = [0]
for w in wc: cum.append(cum[-1]+w)
ents = [(l,t.strip(),p) for l,t,p in toc if l in (2,3)]
stop = next(p for l,t,p in toc if t.startswith('Appendix A'))
chs = []
for i,(l,t,p) in enumerate(ents):
    m = re.match(r'^(\d+)\s+(.*)$', t) if l==2 else re.match(r'^(\d+\.\d+)\s+(.*)$', t)
    if not m: continue
    nxt = next((q for (ll,tt,q) in ents[i+1:] if ll<=l or (l==3 and ll==3)), stop)
    if l==2:
        endc = next((q for (ll,tt,q) in ents[i+1:] if ll==2 and re.match(r'^\d+\s',tt)), stop)
        chs.append({'n':int(m.group(1)),'title':m.group(2),'page':p,'words':cum[endc-1]-cum[p-1],'sections':[]})
    elif chs:
        nx = next((q for (ll,tt,q) in ents[i+1:] if ll in (2,3)), stop)
        chs[-1]['sections'].append({'num':m.group(1),'title':m.group(2),'page':p,'words':cum[nx-1]-cum[p-1]})
json.dump(chs, open(sys.argv[2],'w'), ensure_ascii=False)
print(len(chs),'chapters',sum(len(c['sections']) for c in chs),'sections',sum(c['words'] for c in chs),'words')
for c in chs: print(c['n'], c['words'], len(c['sections']), c['title'][:60])
