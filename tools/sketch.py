# 표지의 이름 뒤에 놓는 연필 스케치 「Marco」를 그린다: 글꼴의 윤곽을 손으로 거듭 그은 선과 빗금으로 바꾸고, 종이 결에 걸린 자리는 비운다
# python3 tools/sketch.py [낱말] [나갈 파일]   (numpy, Pillow, fontTools 가 있어야 한다)
import sys,math,os
import numpy as np
from PIL import Image
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','')
WORD=sys.argv[1] if len(sys.argv)>1 else 'Marco';OUT=sys.argv[2] if len(sys.argv)>2 else ROOT+'assets/gallery/marco.webp'
F=400;PAD=(.2,.1,.2,.1);TRACK=-.036;INK=(0x86,0x79,0x67);R=np.random.default_rng(11)   # F: 글자 크기, PAD: 왼쪽, 위, 오른쪽, 아래 여백(글자 크기의 배)
font=instantiateVariableFont(TTFont(ROOT+'assets/instrument.woff2'),{'wght':700});gs=font.getGlyphSet();cmap=font.getBestCmap();CAP=font['OS/2'].sCapHeight/1000;XH=font['OS/2'].sxHeight/1000
def curve(p):   # 2차·3차 곡선을 점으로
    t=np.linspace(0,1,26)[:,None];p=[np.array(q,float) for q in p]
    return (1-t)**2*p[0]+2*t*(1-t)*p[1]+t*t*p[2] if len(p)==3 else (1-t)**3*p[0]+3*t*(1-t)**2*p[1]+3*t*t*(1-t)*p[2]+t**3*p[3]
loops=[];x=0
for ch in WORD:
    pen=DecomposingRecordingPen(gs);g=gs[cmap[ord(ch)]];g.draw(pen);at=None;seg=[]
    for op,a in pen.value:
        if op=='moveTo':at=a[0];seg=[]
        elif op=='lineTo':
            if a[0]!=at:seg.append(np.array([at,a[0]],float));at=a[0]
        elif op=='curveTo':seg.append(curve([at,*a]));at=a[-1]
        elif op=='qCurveTo':
            q=list(a)
            for i in range(len(q)-1):
                e=q[i+1] if i==len(q)-2 else ((q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2);seg.append(curve([at,q[i],e]));at=e
        elif op in('closePath','endPath') and seg:
            if np.hypot(*(seg[0][0]-seg[-1][-1]))>.5:seg.append(np.array([seg[-1][-1],seg[0][0]]))
            loops.append([s/1000+[x,0] for s in seg])
    x+=g.width/1000+TRACK
W=x-TRACK;size=(round((W+PAD[0]+PAD[2])*F),round((CAP+PAD[1]+PAD[3])*F));pts=[]
def ang(v):return math.atan2(v[1],v[0])
def even(p,step=1/F):   # 같은 간격으로 다시 찍는다
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];n=max(3,int(d[-1]/step));s=np.linspace(0,d[-1],n);return np.c_[np.interp(s,d,p[:,0]),np.interp(s,d,p[:,1])],s,d[-1]
def stroke(p,w,force,shake,ends=(.5,.4)):   # 한 번 긋기: 손이 흔들리고, 누르는 힘은 시작과 끝에서 빠진다
    p,s,L=even(p);t=np.gradient(p,axis=0);t/=np.hypot(*t.T)[:,None]+1e-9;u=s/max(L,1e-6);ph=R.uniform(0,6.3,4)
    off=shake*(np.sin(s*9+ph[0])+.55*np.sin(s*23+ph[1])+.35*np.sin(s*51+ph[2]))+R.normal(0,shake*.9);p=p+np.c_[-t[:,1],t[:,0]]*off[:,None]
    fade=np.minimum(1,ends[0]+(1-ends[0])*u/.09)*np.minimum(1,ends[1]+(1-ends[1])*(1-u)/.14);pts.append(np.c_[p,np.full(len(p),w),force*fade*(1+.13*np.sin(s*14+ph[3]))])
lines=[]
for seg in loops:
    for s in seg:lines+=[(s[i],s[i+1]) for i in range(len(s)-1)]
A=np.array([a for a,_ in lines]);B=np.array([b for _,b in lines])
# 윤곽: 모서리에서 끊고, 끝을 조금 지나치게 긋는다
for seg in loops:
    n=len(seg);corner=[i for i in range(n) if abs((ang(seg[i][-1]-seg[i][-2])-ang(seg[(i+1)%n][1]-seg[(i+1)%n][0])+math.pi)%(2*math.pi)-math.pi)>.35]
    if corner:parts=[[seg[(a+1+k)%n] for k in range((b-a-1)%n+1)] for a,b in zip(corner,corner[1:]+corner[:1])]
    else:parts=[[*seg,*seg[:max(1,n//7)]]]
    for part in parts:
        p=np.concatenate(part)
        for k,(w,f,sh) in enumerate(((.0098,.68,.0016),(.0088,.52,.0036),(.0076,.36,.0066))):
            if k==2 and R.random()<.3:continue
            q=p.copy()
            if corner:
                a=q[0]-q[1];b=q[-1]-q[-2];q=np.r_[[q[0]+a/np.hypot(*a)*min(.02,abs(R.normal(.002,.011)))],q,[q[-1]+b/np.hypot(*b)*min(.024,abs(R.normal(.003,.013)))]]
            stroke(q,w,f*R.uniform(.9,1.08),sh)
# 빗금: 글자 안에서만, 아래에서 위로 그어 올리며 힘을 뺀다
th=math.radians(59);d=np.array([math.cos(th),math.sin(th)]);nrm=np.array([-d[1],d[0]]);c0=min(nrm@[W,0],0);c1=CAP*nrm[1]+.02;c=c0
while c<c1:
    c+=.029*R.uniform(.76,1.26);r=R.normal(0,.016);dd=np.array([math.cos(th+r),math.sin(th+r)]);nn=np.array([-dd[1],dd[0]]);o=nrm*c+d*((np.array([W/2,CAP/2])-nrm*c)@d)
    sa=(A-o)@nn;sb=(B-o)@nn;hit=(sa<0)!=(sb<0);k=sa[hit]/(sa[hit]-sb[hit]);tt=((A[hit]+(B[hit]-A[hit])*k[:,None])-o)@dd;sg=np.where(sa[hit]<0,1,-1);ix=np.argsort(tt);wind=0
    for i,j in zip(ix,ix[1:]):
        wind+=sg[i]
        if wind==0 or tt[j]-tt[i]<.012 or R.random()<.035:continue
        a,b=tt[i]+R.normal(.006,.006),tt[j]-R.normal(.006,.008)
        if b-a<.012:continue
        m=(a+b)/2;bow=R.normal(.0,.012)*(b-a);line=np.array([o+dd*a,o+dd*(a+m)/2+nn*bow*.75,o+dd*m+nn*bow,o+dd*(b+m)/2+nn*bow*.75,o+dd*b]);stroke(line,.0092*R.uniform(.85,1.2),R.uniform(.42,.7),.0011,(.75,.3))
# 잡아 둔 줄: 글자의 바닥, 소문자 높이, 대문자 높이
for y,f,a,b in((0,.5,-.15,.17),(XH,.42,-.11,.12),(CAP,.3,-.17,.05)):
    for k in range(2):stroke(np.array([[a+R.normal(0,.02),y+R.normal(0,.0025)],[W*.5,y+R.normal(0,.0035)],[W+b+R.normal(0,.03) if k==0 else W*R.uniform(.55,.9),y+R.normal(0,.003)]]),.0068,f*(1,.7)[k],.0012,(.2,.15))
P=np.concatenate(pts);X=(P[:,0]+PAD[0])*F;Y=(CAP+PAD[1]-P[:,1])*F;rad=P[:,2]*F/2;dep=np.zeros(size[0]*size[1])
for i in range(-5,6):
    for j in range(-5,6):
        gx=np.floor(X).astype(int)+i;gy=np.floor(Y).astype(int)+j;ds=np.hypot(gx+.5-X,gy+.5-Y);w=np.clip(rad+.9-ds,0,1.8)/1.8*P[:,3]/(rad*1.25);ok=(w>0)&(gx>=0)&(gy>=0)&(gx<size[0])&(gy<size[1]);dep+=np.bincount(gy[ok]*size[0]+gx[ok],w[ok],len(dep))
dep=(1-np.exp(-1.55*dep)).reshape(size[1],size[0])
# 종이 결: 굵기가 다른 잡음 둘을 섞고 고르게 편다
def noise(s):
    f=np.fft.fft2(R.normal(size=(size[1],size[0])));fy=np.fft.fftfreq(size[1])[:,None];fx=np.fft.fftfreq(size[0]);return np.fft.ifft2(f*np.exp(-2*(math.pi*s)**2*(fx*fx+fy*fy))).real
g=noise(1.05);g2=noise(2.6);g=g/g.std()+.55*g2/g2.std();rank=g.ravel().argsort().argsort().reshape(g.shape)/g.size
alpha=np.clip((dep*1.42-rank*.92)/.42,0,1)*(.62+.38*dep)
im=np.zeros((size[1],size[0],4),np.uint8);im[...,:3]=INK;im[...,3]=(alpha*255).round();Image.fromarray(im,'RGBA').save(OUT,quality=60,alpha_quality=62,method=6,exact=True)
print(size,round(W,4),'em',os.path.getsize(OUT),'B','stretch',len(P))
