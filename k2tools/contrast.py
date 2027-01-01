import re
css=open('/home/claude/k2/css/app.css').read().split('\n')[:25]
def tok(l): return dict(re.findall(r'--([\w-]+):(#[0-9A-Fa-f]{6})',l))
light=tok('\n'.join(css[:12])); dark=tok([l for l in css if l.startswith(':root[data-theme="dark"]')][0])
def L(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]
    c=[x/12.92 if x<=0.03928 else ((x+.055)/1.055)**2.4 for x in c]
    return .2126*c[0]+.7152*c[1]+.0722*c[2]
def cr(a,b):
    x,y=sorted([L(a),L(b)],reverse=True); return (x+.05)/(y+.05)
for name,t in (('light',light),('dark',dark)):
    pairs=[('ink','paper'),('ink','surface'),('ink-2','paper'),('ink-2','tint'),('ink-3','paper'),('ink-3','side'),('accent','paper'),('accent','surface'),('accent','tint'),('accent-ink','accent'),('night-ink','night'),('night-ink-2','night'),('leaf-ink','paper'),('ink','mark')]
    if name=='light': pairs+=[('paper','ink')]
    print(name, ', '.join('%s/%s %.2f%s'%(a,b,cr(t[a],t[b]),'' if cr(t[a],t[b])>=4.5 else ' LOW') for a,b in pairs))
