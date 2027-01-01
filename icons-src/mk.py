import numpy as np, colorsys, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
src = Image.open('/home/claude/kaplanstudy/icons/icon-512.png').convert('RGBA')
a = np.asarray(src).astype(float)/255
rgb, alpha = a[...,:3], a[...,3]
mx, mn = rgb.max(-1), rgb.min(-1); V = mx; S = np.where(mx>0,(mx-mn)/np.maximum(mx,1e-6),0)
r,g,b = rgb[...,0],rgb[...,1],rgb[...,2]
d = np.maximum(mx-mn,1e-6)
H = np.where(mx==r,((g-b)/d)%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))*60
lum = 0.299*r+0.587*g+0.114*b
cool = (H>120)&(H<265)&(S>0.06)          # border, sky, waves
rays = (H>40)&(H<70)&(S>0.3)
brain = ~cool & ~rays
yy, xx = np.mgrid[0:512,0:512]
border = cool & (lum>0.6) & (((H>125)&(H<172)) | ((g-b)*255>=8))
R8,G8,B8=r*255,g*255,b*255
sky = cool & ~border & (lum>0.70) & (R8<188) & ((B8-G8)<5)
sky = sky | (cool & ~border & (yy<215))
def ramp(stops):
    xs=[s[0] for s in stops]; cs=np.array([[int(s[1][i:i+2],16)/255 for i in (1,3,5)] for s in stops])
    return lambda t: np.stack([np.interp(t,xs,cs[:,k]) for k in range(3)],-1)
def build(name, wave, skyr, rayc=None, brainshift=None, stars=False, bord='#ffffff'):
    out = rgb.copy()
    out[cool] = ramp(wave)(lum)[cool]
    out[border] = np.array([int(bord[i:i+2],16)/255 for i in (1,3,5)])
    if skyr:
        t = (yy/330.0)
        out[sky] = ramp(skyr)(t)[sky]
    if rayc:
        c=np.array([int(rayc[i:i+2],16)/255 for i in (1,3,5)]); k=(lum/ max(lum[rays].max(),1e-6))[...,None]
        out[rays] = (c*np.clip(k,0.75,1.05))[rays]
    if brainshift:
        hsv = np.vectorize(colorsys.rgb_to_hsv)(r,g,b); h,s,v = hsv
        h2=(h+brainshift[0])%1; s2=np.clip(s*brainshift[1],0,1); v2=np.clip(v*brainshift[2],0,1)
        nr=np.stack(np.vectorize(colorsys.hsv_to_rgb)(h2,s2,v2),-1); out[brain]=nr[brain]
    im = Image.fromarray((np.dstack([out,alpha])*255).round().astype('uint8'),'RGBA')
    if stars:
        random.seed(7); dr=ImageDraw.Draw(im); n=0
        while n<26:
            x=random.randint(45,467); y=random.randint(45,250)
            box=sky[max(y-9,0):y+10,max(x-9,0):x+10]
            if box.all():
                rr=random.choice([1.6,2.2,3]); dr.ellipse([x-rr,y-rr,x+rr,y+rr],fill=(255,244,200,235)); n+=1
    im.save(name+'.png'); return im
V_ = {}
V_['A  Midnight & gold'] = build('A-midnight',[(0,'#070a2c'),(.35,'#1a2470'),(.6,'#3b55c4'),(.8,'#8fb0ff'),(1,'#f3d27a')],[(0,'#0b0f3d'),(1,'#27307f')],'#ffd76a',stars=True,bord='#e9c46a')
V_['B  Sunset'] = build('B-sunset',[(0,'#2a0f45'),(.35,'#5a2380'),(.6,'#9a4bb5'),(.8,'#e7a6d8'),(1,'#ffe2b8')],[(0,'#ffb15e'),(1,'#ffd9c2')],'#fff2a8',bord='#ffe3c4')
V_['C  Emerald'] = build('C-emerald',[(0,'#04332d'),(.35,'#0c6b5a'),(.6,'#1fa587'),(.8,'#8fe3c6'),(1,'#f1e6b2')],[(0,'#bfeedd'),(1,'#e9fbf2')],'#ffd95e',bord='#d8f5e6')
V_['D  Royal violet, gold brain'] = build('D-violet',[(0,'#1b0b45'),(.35,'#3f1f96'),(.6,'#6f4fd6'),(.8,'#b9a8ff'),(1,'#efe9ff')],[(0,'#d9d0ff'),(1,'#f3efff')],'#ffd76a',brainshift=(0.09,0.95,1.05),bord='#e6dcff')
V_['Current KaplanStudy'] = src
W=5*300+40; sheet=Image.new('RGB',(W,430),'#f4f4f7'); dr=ImageDraw.Draw(sheet)
try: f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',17); f2=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',13)
except: f=f2=ImageFont.load_default()
order=['Current KaplanStudy']+[k for k in V_ if k!='Current KaplanStudy']
for i,k in enumerate(order):
    x=30+i*300; big=V_[k].resize((250,250),Image.LANCZOS); sheet.paste(big,(x,30),big)
    dr.text((x,292),k,fill='#1a1a2e',font=f)
    sm=V_[k].resize((60,60),Image.LANCZOS); sheet.paste(sm,(x,330),sm); tiny=V_[k].resize((32,32),Image.LANCZOS); sheet.paste(tiny,(x+75,358),tiny)
    dr.text((x+120,366),'home screen / tab size',fill='#666',font=f2)
sheet.save('K2-icon-mockups.png'); print('ok', sky.sum(), rays.sum(), brain.sum())
