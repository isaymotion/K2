# Usage: python3 -I extract.py <pdf> <first page 1-based> <end page 1-based, exclusive or inclusive of next heading> <out prefix> [start heading regex] [end heading regex]
import sys, re, pymupdf
pdf, p0, p1, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
d = pymupdf.open(pdf)
parts=[]; heads=[]; imgs=[]
for pn in range(p0-1, p1):
    pg = d[pn]
    if pg.get_images(): imgs.append((pn+1, len(pg.get_images())))
    for blk in pg.get_text("dict", flags=pymupdf.TEXT_PRESERVE_WHITESPACE)["blocks"]:
        if blk.get("type")!=0: continue
        line_txt=[]
        for ln in blk["lines"]:
            s=""
            for sp in ln["spans"]:
                t=sp["text"]
                if not t.strip(): s+=t; continue
                bold = bool(sp["flags"] & 16) or "Bold" in sp["font"]
                s += ("<b>"+t+"</b>") if bold else t
                if bold and sp["size"]>=9: heads.append((pn+1, round(sp["size"],1), sp["font"][:22], t.strip()[:70]))
            line_txt.append(s)
        parts.append(" ".join(line_txt).replace("</b><b>","").replace("</b> <b>"," "))
    parts.append(f"[[page {pn+1}]]")
txt="\n".join(parts)
open(out+"-all.txt","w").write(txt)
clean=re.sub(r"</?b>|\[\[page \d+\]\]","",txt)
open(out+"-clean.txt","w").write(clean)
print("words", len(clean.split()), "image pages", imgs)
seen=set()
for h in heads:
    if h[3] not in seen and len(h[3])>2: seen.add(h[3]); print(h)
