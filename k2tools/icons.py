from PIL import Image, ImageFilter
D='/home/claude/k2/icons/'
A=Image.open('/home/claude/k2icons/A-midnight.png').convert('RGBA')
NAVY=(11,15,61,255)
def r(n): return A.resize((n,n),Image.LANCZOS)
for f,n in [('icon-512.png',512),('icon-192.png',192),('favicon-64.png',64),('favicon-32.png',32),('home-brain.png',320)]:
    r(n).save(D+f,optimize=True)
r(48).save(D+'favicon.ico',sizes=[(16,16),(32,32),(48,48)])
def full(n):   # full-bleed background, the rounded icon at 91% with a soft shadow, as in the source maskable icons
    base=Image.new('RGBA',(512,512),NAVY)
    ic=r(466); pos=(23,19)
    sh=Image.new('RGBA',(512,512),(0,0,0,0))
    sh.paste((0,0,0,130),(pos[0],pos[1]+8),ic.getchannel('A'))
    base.alpha_composite(sh.filter(ImageFilter.GaussianBlur(10)))
    base.alpha_composite(ic,pos)
    return base.resize((n,n),Image.LANCZOS).convert('RGB')
for f,n in [('icon-maskable-512.png',512),('icon-maskable-192.png',192),('apple-touch-icon.png',180)]:
    full(n).save(D+f,optimize=True)
