"""mod_icon.py : the mod icon, same badge as the other kolmipilot mods (template from kolmi-icons/compose.py)

python tools/icons/mod_icon.py <output.png>      needs numpy and Pillow
"""
import math,os,sys
import numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageFont
H=os.path.dirname(os.path.abspath(__file__)); S=2; Z=1024*S; K=Z/1254            # all places below are in the 1254 px of the example
NAVY=(2,9,33); YEL=(250,176,8); BLUE=(6,33,98); WHITE=(232,232,234)
def font(sz,wd=100,wt=700):
    f=ImageFont.truetype('C:/Windows/Fonts/bahnschrift.ttf',int(sz*K)); f.set_variation_by_axes([wt,wd]); return f
def bez(p,q,r,s,n=60): return [tuple((1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d for a,b,c,d in zip(p,q,r,s)) for t in [i/n for i in range(n+1)]]
CX,CY=626,606
def shield(R,tip):     # circle above, below it runs into a point
    up=[(CX+R*math.cos(a),CY-R*math.sin(a)) for a in [math.pi*i/90 for i in range(91)]]; k=R/547
    left=bez((CX-R,CY),(CX-R,CY+318*k),(CX-330*k,tip-80*k),(CX,tip)); return up+left+[(2*CX-x,y) for x,y in left[::-1]]
def poly(img,pts,fill): ImageDraw.Draw(img).polygon([(x*K,y*K) for x,y in pts],fill=fill)
def layer(): return Image.new('RGBA',(Z,Z),(0,0,0,0))
def ring(base,o,i,to,ti,col,clip=None):
    m=Image.new('L',(Z,Z),0); poly(m,shield(o,to),255); poly(m,shield(i,ti),0)
    if clip: ImageDraw.Draw(m).rectangle((0,clip*K,Z,Z),fill=0)
    base.paste(Image.new('RGB',(Z,Z),col),(0,0),m)
def soldier(n,h,flip=False,dim=1):     # cutouts of in-game pictures
    im=Image.open(f'{H}/soldiers/{n}.png').convert('RGBA'); a=np.asarray(im).astype(float)/255; c=a[...,:3]; L=c.mean(-1,keepdims=True)
    c=np.clip((L+(c-L)*.85-.34)*1.15+.31,0,1)*dim; im=Image.fromarray((np.dstack([c,a[...,3]])*255).astype('uint8'),'RGBA')
    if flip: im=im.transpose(Image.FLIP_LEFT_RIGHT)
    f=h*K/im.height; return im.resize((round(im.width*f),round(h*K)),Image.LANCZOS)
def sticker(base,im,x,y,line=5.5,shadow=True):     # x: middle, y: bottom, with the light outline of the example
    L=layer(); L.paste(im,(round(x*K-im.width/2),round(y*K-im.height)),im); al=L.getchannel('A').point(lambda v:min(255,v*2)); r=line*K
    if shadow:
        sh=Image.new('L',(Z,Z),0); ImageDraw.Draw(sh).ellipse((x*K-im.width*.50,(y-60)*K,x*K+im.width*.50,(y+16)*K),fill=170); base.paste(Image.new('RGB',(Z,Z),(0,2,10)),(0,0),sh.filter(ImageFilter.GaussianBlur(12*K)))
    o=al.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(5))      # whip antennas stay thin lines
    n=max(1,round(r/3)); 
    for _ in range(n): o=o.filter(ImageFilter.MaxFilter(7) if _%2 else ImageFilter.MaxFilter(5))
    o=o.filter(ImageFilter.GaussianBlur(2.2)).point(lambda v:max(0,min(255,(v-90)*4)))
    base.paste(Image.new('RGB',(Z,Z),(226,228,232)),(0,0),o); base.paste(L,(0,0),L)
def text(base,s,y,size,wd,wt=700,track=0,fill=WHITE,maxw=None):
    f=font(size,wd,wt); d=ImageDraw.Draw(base); ws=[f.getlength(c)+track*K for c in s]; W=sum(ws)-track*K
    if maxw and W>maxw*K: return text(base,s,y,size*maxw*K/W,wd,wt,track*maxw*K/W,fill)
    m=Image.new('L',(Z,Z),0); dm=ImageDraw.Draw(m); x=CX*K-W/2
    for c,w in zip(s,ws): dm.text((x,y*K),c,font=f,fill=255,anchor='ls'); x+=w
    sh=m.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(3)); base.paste(Image.new('RGB',(Z,Z),NAVY),(0,0),sh); base.paste(Image.new('RGB',(Z,Z),fill),(0,0),m); return W/K
def badge(lines,veh):
    b=Image.new('RGB',(Z,Z),NAVY); ring(b,547,525,1133,1108,YEL); ring(b,507,488,1090,1066,BLUE,clip=930)
    for r,a0,a1,w in ((436,30,147,5),(386,40,146,6),(326,98,150,5),(326,10,40,5),(386,166,184,4),(326,160,186,4),(272,160,186,4)):
        yy,xx=np.mgrid[0:Z,0:Z]/K; rr=np.hypot(xx-CX,yy-CY); an=np.degrees(np.arctan2(CY-yy,xx-CX))%360; t=np.clip((an-a0)/(a1-a0),0,1)
        A=Image.fromarray((np.clip((w/2-np.abs(rr-r))*K+.5,0,1)*np.minimum(1,np.minimum(4*t,4*(1-t)))*190).astype('uint8'))
        b.paste(Image.new('RGB',(Z,Z),(205,146,20)),(0,0),A)
    # chevrons
    poly(b,[(372,995),(455,995),(626,1052),(797,995),(880,995),(626,1089)],WHITE); poly(b,[(494,1003),(626,1017),(758,1003),(626,1046)],YEL)
    for a in veh: sticker(b,*a)
    w=text(b,"kolmipilot’s",821,56,100,600,track=5)
    d=ImageDraw.Draw(b)
    for s in (-1,1): d.rectangle([round(q*K) for q in sorted((CX+s*(w/2+28),CX+s*387))[:1]]+[round(801*K)]+[round(q*K) for q in sorted((CX+s*(w/2+28),CX+s*387))[1:]]+[round(808*K)],fill=YEL)
    text(b,lines[0],906,98,100,700,track=7,maxw=640); text(b,lines[1],976,82,100,700,track=4,maxw=690)
    # light paper grain and darker corners, as in the example
    rng=np.random.default_rng(3); a=np.asarray(b.resize((1024,1024),Image.LANCZOS)).astype(float); g=Image.fromarray((rng.random((1024,1024))*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.1)); g=(np.asarray(g).astype(float)-127)/127
    a=a*(1+g[...,None]*.10); yy,xx=np.mgrid[0:1024,0:1024]; r=np.hypot(xx-512,yy-495)/700; a*=np.clip(1.06-.28*np.clip(r-.55,0,1),0,1.06)[...,None]
    out=Image.fromarray(a.clip(0,255).astype('uint8')); return out

badge(('HAND','SIGNALS'),[
    (soldier('point',560,dim=.93),880,742),
    (soldier('kneel',360,flip=True),352,768),
    (soldier('freeze',655),640,772),
]).save(sys.argv[1],optimize=True)
