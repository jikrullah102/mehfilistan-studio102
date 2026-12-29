"""Mehfilistan theme: synthesized voices + duff only. No instruments, no samples, no jingles."""
import numpy as np, sys
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
SR=44100; BPM=88; BEAT=60/BPM; BAR=4*BEAT
rng=np.random.default_rng(7)
# vowels: (freq, bandwidth, gain)
V={'a':[(700,110,1),(1150,130,.55),(2600,200,.22),(3300,250,.14)],
   'o':[(430,90,1),(800,110,.45),(2500,200,.09),(3200,250,.05)],
   'u':[(330,80,1),(700,100,.22),(2300,200,.04),(3100,250,.02)],
   'm':[(250,80,1),(1000,200,.06),(2200,250,.02),(3000,300,.01)]}
def env(f,v): return sum(g/(1+((f-c)/b)**2) for c,b,g in V[v])
def smooth(x,sec):
    n=max(1,int(sec*SR)); k=np.hanning(n+2); k/=k.sum()
    return fftconvolve(np.pad(x,(n,n),mode='edge'),k,mode='same')[n:-n]
def voice(notes,total,glide=.09,vib=.006,det=0,late=0,breath=.02):
    """notes: (start_beat,len_beat,midi,vowel,amp)"""
    N=int(total*SR); f=np.zeros(N); a=np.zeros(N); w={k:np.zeros(N) for k in V}
    last=0; notes=sorted(notes); prev=notes[0]
    f[:]=440*2**((notes[0][2]-69)/12); w[notes[0][3]][:]=1
    for s,l,m,v,g in notes:
        i=int((s*BEAT+late)*SR); j=min(N,int(((s+l)*BEAT+late)*SR)); i=max(i,0)
        if i>=N: continue
        f[i:]=440*2**((m-69)/12); a[i:j]=g
        for k in V: w[k][i:]=(k==v)
    f=smooth(f,glide); a=smooth(a,.16)
    for k in V: w[k]=smooth(w[k],.14)
    t=np.arange(N)/SR
    rate=5.1+rng.uniform(-.4,.4)
    drift=smooth(np.repeat(rng.normal(0,.0025,N//8000+1),8000)[:N],.35)
    f=f*(1+det+drift+vib*np.sin(2*np.pi*rate*t+rng.uniform(0,6.28))*np.clip(a*1.5,0,1))
    ph=2*np.pi*np.cumsum(f)/SR; out=np.zeros(N)
    on=a>1e-4
    for h in range(1,33):
        fh=f*h
        if fh[on].min()>7500: break
        e=sum(w[k]*env(fh,k) for k in V if w[k].any())
        out[on]+=(np.sin(h*ph+rng.uniform(0,6.28))*e*(fh<8000)/h**.75)[on]
    b=sosfilt(butter(2,[900,5000],'band',fs=SR,output='sos'),rng.normal(0,1,N))
    return (out+breath*b)*a
def hit(kind,vel):
    n=int(.9*SR); t=np.arange(n)/SR
    if kind=='D': base,dec,ns,modes=78,.30,.10,[(1,1),(1.59,.45),(2.14,.25),(2.65,.12)]
    elif kind=='T': base,dec,ns,modes=235,.085,.45,[(1,.6),(1.59,.7),(2.3,.5),(2.92,.4),(3.6,.25)]
    else: base,dec,ns,modes=300,.05,.3,[(1,.4),(1.6,.5),(2.4,.3)]
    base*=1+rng.normal(0,.008); x=np.zeros(n)
    for r,g in modes:
        fr=base*r*(1+.35*np.exp(-t/.018)); x+=g*np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t/(dec/r**.5))
    z=sosfilt(butter(2,[500,4200],'band',fs=SR,output='sos'),rng.normal(0,1,n))*np.exp(-t/.02)
    return vel*(x+ns*z)*np.minimum(1,t/.0015)
def duff(bars,total,offset):
    L=np.zeros(int(total*SR)+SR)
    for b,lev in bars:
        pat=[(0,'D',1),(.5,'T',.6),(1.5,'T',.65),(2,'D',.85),(3,'T',.7)]      # maqsum
        if lev>=2: pat+=[(1,'k',.25),(2.5,'k',.3),(3.5,'k',.3),(3.75,'k',.2)]
        if lev==3: pat=[p for p in pat if p[0]<3]+[(3,'T',.7),(3.25,'T',.45),(3.5,'T',.75),(3.75,'T',.55)]
        if lev==0: pat=[(0,'D',.7),(2.5,'T',.3)]
        for p,k,v in pat:
            i=int(((b*4+p)*BEAT+offset+abs(rng.normal(0,.006)))*SR); h=hit(k,v*rng.uniform(.88,1.05))
            if i+len(h)<len(L): L[i:i+len(h)]+=h
    return L[:int(total*SR)]
# Hijaz on D: D Eb F# G A Bb C
D,Eb,Fs,G,A,Bb,C,D2,Cl=62,63,66,67,69,70,72,74,60
A1=[(0,1.5,A,'a'),(1.5,.5,Bb,'a'),(2,1,A,'a'),(3,1,G,'a'),(4,1,Fs,'o'),(5,.5,G,'o'),(5.5,.5,Fs,'o'),(6,1.7,Eb,'o'),
    (8,1,D,'a'),(9,1,Fs,'a'),(10,1,G,'a'),(11,1,A,'a'),(12,.5,Bb,'o'),(12.5,.5,A,'o'),(13,2.6,G,'o')]
A2=[(0,1.5,A,'a'),(1.5,.5,Bb,'a'),(2,1,C,'a'),(3,1,Bb,'a'),(4,1.5,A,'o'),(5.5,.5,G,'o'),(6,1.7,Fs,'o'),
    (8,1,G,'a'),(9,.5,A,'a'),(9.5,.5,G,'a'),(10,1,Fs,'a'),(11,1,Eb,'a'),(12,3.4,D,'o')]
B1=[(0,2,D2,'a'),(2,.5,C,'a'),(2.5,.5,Bb,'a'),(3,1,A,'a'),(4,1,Bb,'a'),(5,1,C,'a'),(6,1.7,A,'a'),
    (8,1.5,Bb,'o'),(9.5,.5,A,'o'),(10,1,G,'o'),(11,1,Fs,'o'),(12,1,G,'o'),(13,2.6,A,'o')]
def sh(ph,bar,g=1,tr=0,v=None): return [(s+bar*4,l,m+tr,v or w,g) for s,l,m,w in ph]
def build(sections,name):
    nb=sum(n for _,n in sections); total=nb*BAR+3.0; N=int(total*SR)
    lead=[];cho=[];dr=[];bars=[];b=0
    for kind,n in sections:
        for k in range(0,n,4):
            q=b+k; root=[(0,8,D),(8,4,G),(12,3.7,D)] if kind!='B' else [(0,8,D),(8,4,G),(12,3.7,A)]
            dr+=[(s+q*4,l-.15,m-12,'m' if kind in('I','O') else 'o',.8) for s,l,m in root]
            if kind=='I': lead+=sh(A2,q,.75)
            if kind=='A': (lead if k%8==0 else cho).extend(sh(A1 if k%8==0 else A2,q,.9))
            if kind=='F': lead+=sh(A1 if k%8==0 else A2,q,.7); cho+=sh(A1 if k%8==0 else A2,q,1)
            if kind=='B': (lead if k%8==0 else cho).extend(sh(B1 if k%8==0 else A2,q,.95))
            if kind=='K': cho+=sh(A2,q,.6,v='u')
            if kind=='O': lead+=sh(A2,q,.7,v='u')
        lv={'I':None,'A':1,'B':2,'F':2,'K':0,'O':0}[kind]
        if lv is not None: bars+=[(b+i,3 if lv==2 and i%4==3 else lv) for i in range(n)]
        b+=n
    mix=np.zeros((2,N))
    def add(x,g,p): mix[0]+=g*x*np.cos((p+1)*np.pi/4); mix[1]+=g*x*np.sin((p+1)*np.pi/4)
    add(voice(lead,total,vib=.009,breath=.03),.30,0)
    if cho:
        for i in range(8):
            tr=-12 if i%2 else 0
            add(voice([(s,l,m+tr,v,g) for s,l,m,v,g in cho],total,det=rng.normal(0,.003),late=rng.uniform(0,.035)),.085,np.linspace(-.8,.8,8)[i])
    for i in range(6):
        up=7 if i%3==2 else 0
        add(voice([(s,l,m+(0 if up==0 else (7 if m!=Fs-12 else 0)),v,g) for s,l,m,v,g in dr],total,glide=.3,vib=.004,det=rng.normal(0,.003),late=rng.uniform(0,.06)),.05,np.linspace(-.9,.9,6)[i])
    # hall reverb
    n=int(2.4*SR); t=np.arange(n)/SR; wet=np.zeros_like(mix)
    d=duff(bars,total,0); d2=duff(bars,total,.012); 
    for c in(0,1):
        ir=rng.normal(0,1,n)*np.exp(-t/.55); ir=sosfilt(butter(2,[180,4500],'band',fs=SR,output='sos'),ir); ir/=np.sqrt((ir**2).sum())
        wet[c]=fftconvolve(mix[c]+.10*d,ir)[:N]
    out=mix+.38*wet; out[0]+=.30*d+.09*d2; out[1]+=.30*d+.09*np.roll(d2,200)
    out=sosfilt(butter(2,45,'high',fs=SR,output='sos'),out)
    f=int(2.5*SR); out[:,-f:]*=np.linspace(1,0,f)**1.5; out[:,:2000]*=np.linspace(0,1,2000)
    out=np.tanh(out/np.abs(out).max()*1.5); out*=.89/np.abs(out).max()
    wavfile.write(name+'.wav',SR,(out.T*32767).astype(np.int16)); print(name,round(total,1),'s')
build([('I',4),('A',8),('B',8),('K',4),('F',8),('B',4),('O',4)],'mehfilistan_theme_full')
build([('A',4),('B',4),('F',4)],'mehfilistan_theme_reel')
