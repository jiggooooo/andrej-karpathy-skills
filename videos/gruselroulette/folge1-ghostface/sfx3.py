import numpy as np, wave
SR=48000; END=115.6; DUR=118.6; N=int(SR*DUR); t=np.arange(N)/SR; rng=np.random.default_rng(11)
def lpf(x,fc,order=2):  # fast FFT low-pass
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X/= (1+(f/fc)**(2*order))**.5; return np.fft.irfft(X,len(x))
def bpf(x,lo,hi): return lpf(x,hi)-lpf(x,lo)
def env(pts): xs,ys=zip(*pts); return np.interp(t,xs,ys)
def save(n,x):
    x=np.clip(x,-1,1); o=wave.open(n,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((x*32767).astype(np.int16).tobytes()); o.close()

# BED: drone + Vibrieren
dr=(np.sin(2*np.pi*55*t)+.8*np.sin(2*np.pi*55.35*t+1)+.45*np.sin(2*np.pi*82.4*t)+.25*np.sin(2*np.pi*110.2*t))*(1+.25*np.sin(2*np.pi*.13*t))
nz=lpf(rng.standard_normal(N),220,3); nz/=np.abs(nz).max()
dr=dr/np.abs(dr).max()*.8+nz*.35
dr*=env([(0,0),(.8,1),(2.3,1),(3.0,.25),(3.08,1.1),(95.2,1.1),(95.5,.12),(96.4,.12),(96.6,1.1),(108.2,1.1),(108.3,1.3),(END-.05,1.3),(END+.02,0),(DUR,0)])
vib=np.zeros(N)
for a0,a1 in [(19.44,21.9),(25.34,27.0)]:
    at=a0
    while at<a1:
        L=int(.32*SR); i=int(at*SR); tt=np.arange(L)/SR
        w=np.sign(np.sin(2*np.pi*165*tt))*.6+np.sin(2*np.pi*330*tt)*.4; w*=np.minimum(1,np.minimum(tt/.02,(.32-tt)/.03)); vib[i:i+L]+=w; at+=.5
vib=lpf(vib,380,2); vib=vib/np.abs(vib).max()*.09
save('audio/bed.wav',dr*.05+vib)
# HITS
hits=np.zeros(N)
for at,g,dec in [(3.08,.5,1.1),(27.06,.45,1.0),(48.58,.55,1.2),(57.14,.5,1.0),(64.38,.4,1.0),(73.44,.5,1.0),(94.26,.45,1.1),(108.26,.65,1.3),(END,1.0,.75)]:
    L=int(2.2*SR); i=int(at*SR); tt=np.arange(L)/SR
    f=38+70*np.exp(-tt*9); ph=2*np.pi*np.cumsum(f)/SR
    bb=np.sin(ph)*np.exp(-tt*(3.2/dec)); th=lpf(rng.standard_normal(L),150)*np.exp(-tt*25)*6
    w=(bb+th)*np.minimum(1,tt/.004); hits[i:i+L]+=w[:max(0,min(L,N-i))]*g
hits=hits/np.abs(hits).max()*.9*np.interp(t,[0,END+.55,END+.95,DUR],[1,1,0,0])
save('audio/hits.wav',hits)
# FX
fx=np.zeros(N)
def add(at,seg,g=1.):
    i=int(at*SR); n=min(len(seg),N-i); fx[i:i+n]+=seg[:n]*g
def rustle(dur,g):
    L=int(dur*SR); tt=np.arange(L)/SR; grain=np.abs(lpf(rng.standard_normal(L),25))*8
    s=bpf(rng.standard_normal(L),700,3800)*grain*np.sin(np.pi*tt/dur)**.7; return s/np.abs(s).max()*g
def creak(dur,g,base=310):
    n=int(dur*SR); imp=np.zeros(n); pos=0.
    while pos<dur:
        x=pos/dur; rate=35+70*np.sin(np.pi*x)+rng.normal(0,6); idx=int(pos*SR)
        if idx<n: imp[idx]=(.4+.6*np.sin(np.pi*x))*rng.uniform(.6,1)
        pos+=1/max(rate,15)
    L=int(.5*SR); kt=np.arange(L)/SR
    kern=sum(a*np.sin(2*np.pi*f*kt)*np.exp(-kt*d) for f,a,d in [(base,1,60),(base*1.75,.7,80),(base*2.9,.4,110)])
    s=np.convolve(imp,kern)[:n+L]; s=lpf(s,2500); return s/np.abs(s).max()*g
def step(g,low=80):
    L=int(.18*SR); tt=np.arange(L)/SR
    s=np.sin(2*np.pi*low*tt)*np.exp(-tt*35)+lpf(rng.standard_normal(L),400)*np.exp(-tt*60)*4
    return s/np.abs(s).max()*g
def click(g):
    L=int(.05*SR); tt=np.arange(L)/SR; s=bpf(rng.standard_normal(L),1500,6000)*np.exp(-tt*120); return s/np.abs(s).max()*g
def breath(dur,g,lo,hi):
    L=int(dur*SR); tt=np.arange(L)/SR; s=bpf(rng.standard_normal(L),lo,hi)*np.sin(np.pi*tt/dur)**1.5; return s/np.abs(s).max()*g

def ring(dur,g):  # weicher Klingelton, tiefpass
    L=int(dur*SR); tt=np.arange(L)/SR; s=np.zeros(L)
    for k,f in enumerate([659,880,784,988]*3):
        st=k*.18
        if st>dur: break
        i=int(st*SR); m=L-i; u=np.arange(m)/SR; s[i:]+=np.sin(2*np.pi*f*u)*np.exp(-u*9)
    return lpf(s,1800)/max(1e-9,np.abs(s).max())*g
def tone(f,dur,g):
    L=int(dur*SR); tt=np.arange(L)/SR; s=np.sin(2*np.pi*f*tt)*np.minimum(1,np.minimum(tt/.01,(dur-tt)/.01)); return s*g
def heart(g):
    L=int(.35*SR); tt=np.arange(L)/SR
    s=np.sin(2*np.pi*50*tt)*np.exp(-tt*22)+.6*np.sin(2*np.pi*46*np.maximum(0,tt-.17))*np.exp(-np.maximum(0,tt-.17)*26)*(tt>.17)
    return s/np.abs(s).max()*g
def giggle(g):
    L=int(.9*SR); tt=np.arange(L)/SR
    f0=360+40*np.sin(2*np.pi*1.5*tt); ph=2*np.pi*np.cumsum(f0)/SR
    src=np.sign(np.sin(ph))*.5+rng.standard_normal(L)*.2
    am=(np.sin(2*np.pi*7*tt)>0.1)*np.sin(np.pi*tt/.9)
    s=bpf(src,600,1500)*am; s=lpf(s,1400)
    return s/np.abs(s).max()*g
def swell(dur,g):
    L=int(dur*SR); tt=np.arange(L)/SR; s=lpf(rng.standard_normal(L),300)*(tt/dur)**2; return s/np.abs(s).max()*g
# Roulette-Ticks
for k in range(14):
    lo,hi=0,2.85
    for _ in range(40):
        m=(lo+hi)/2; p=14*(1-(1-m/2.85)**3)
        if p<k+.5: lo=m
        else: hi=m
    add(lo,bpf(click(1),700,3000),.45)
add(2.88,click(.8))
# Haus: Wind
w=bpf(rng.standard_normal(int(3.5*SR)),250,900); w*=np.sin(np.pi*np.arange(len(w))/len(w)); add(5.6,w/np.abs(w).max()*.25)
# Klingeln
add(19.44,ring(2.4,.35)); add(25.34,ring(1.7,.35))
# Auflegen: zwei kurze Töne
add(24.66,lpf(tone(425,.12,.25),1200)); add(24.88,lpf(tone(425,.12,.25),1200))
# Regel-Karten
for at in [37.70,41.0,46.22,87.36]: add(at,step(.55,70))
# Er taucht hinter dir auf
add(47.6,swell(1.0,.6))
# Atmen hinter dir
P=1/1.0; b=47.5
while b<49.8: add(b,breath(P*.45,.4,400,1600)); add(b+P*.45,breath(P*.5,.45,300,1200)); b+=P
# Flur: Lampensummen, dann Schalter + aus
hum=np.sin(2*np.pi*100*t)*.6+np.sin(2*np.pi*200*t)*.3; hum=hum*env([(0,0),(55.1,0),(55.5,1),(60.1,1),(60.12,0),(DUR,0)]); fx+=hum*.08
add(60.08,click(.8))
# Tür unter der Treppe
add(62.2,creak(.6,.75,360))
# Rennen ins Kinderzimmer
for k in range(5): add(67.98+k*.3,step(.6))
# Kichern im Schrank, Rütteln, Türen auf
add(71.78,giggle(.55)); add(72.25,giggle(.4))
for k in range(6): add(71.8+k*.15,click(.35))
add(73.0,creak(.45,.6,300)); add(73.42,step(.9,90))
# Lichtschalter
for at in [89.42,89.86,90.12]: add(at,click(.8))
# Taschenlampe: Rascheln, Klick an
add(91.5,rustle(.6,.4)); add(92.88,click(.7))
# Haustür: Klinke, Knarren, Schritte der Eltern
add(96.55,click(.7)); add(96.65,creak(.8,.7,330))
for k in range(4): add(98.2+k*.38,step(.55,75))
# Taschenlampe aus
add(109.5,click(.9))
# Herzschlag wird schneller (ab dem Zeigen)
b=104.4
while b<END-.2:
    x=(b-104.4)/(END-104.4); add(b,heart(.5+.4*x)); b+=60/(70+70*x)
fx/=np.abs(fx).max(); save('audio/fx.wav',fx)
print('ok')
