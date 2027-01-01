# Usage: python3 -I render.py <pdf> <page> [<page> ...]  -> /home/claude/k2src/png/pNNNN.png (110 dpi), only pages with a sizeable image
import sys, os, pymupdf
d = pymupdf.open(sys.argv[1]); os.makedirs('/home/claude/k2src/png', exist_ok=True); out = []
for p in map(int, sys.argv[2:]):
    pg = d[p-1]; big = [i for i in pg.get_image_info() if (i['bbox'][2]-i['bbox'][0]) > 200 and (i['bbox'][3]-i['bbox'][1]) > 80]
    if big: pg.get_pixmap(dpi=110).save(f'/home/claude/k2src/png/p{p}.png'); out.append(p)
print('rendered', out)
