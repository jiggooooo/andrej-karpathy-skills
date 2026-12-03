# Ton für „Schlafsaal 4“ (Story-Teil nach dem Intro). Zeiten in Stimm-Zeit v; Story-Zeit = v - SKIP + OFF
import numpy as np, wave
SR=48000; OFF=0.4; SKIP=2.2; VEND=112.6; DEATH=98.2; MORN=101.17; DUR=VEND-SKIP+OFF+2.7
S=lambda v: v-SKIP+OFF
N=int(SR*DUR); t=np.arange(N)/SR; rng=np.random.default_rng(7)
def lpf(x,fc,order=2):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X/=(1+(f/fc)**(2*order))**.5; return np.fft.irfft(X,len(x))
def bpf(x,lo,hi): return lpf(x,hi)-lpf(x,lo)
def env(pts): xs,ys=zip(*[(S(a),b) for a,b in pts]); return np.interp(t,xs,ys)
def save(n,x):
    x=np.clip(x,-1,1); o=wave.open(n,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((x*32767).astype(np.int16).tobytes()); o.close()
silent=np.where((t>=S(DEATH))&(t<S(MORN)),0.,1.)
# Drone: vor dem ersten Hit leiser, nach dem Tod Stille, Morgen ohne Drone, Aufruf wieder leise, Endkarte still
dr=(np.sin(2*np.pi*55*t)+.8*np.sin(2*np.pi*55.35*t+1)+.45*np.sin(2*np.pi*82.4*t)+.25*np.sin(2*np.pi*110.2*t))*(1+.25*np.sin(2*np.pi*.13*t))
nz=lpf(rng.standard_normal(N),220,3); nz/=np.abs(nz).max(); dr=dr/np.abs(dr).max()*.8+nz*.35
dr*=env([(SKIP-OFF,0),(SKIP,.7),(34.6,.8),(35.2,.25),(35.38,1),(83.0,1.25),(DEATH-.05,1.3),(DEATH,0),(106.6,0),(106.71,.0),(108,.5),(109.8,.9),(VEND-.1,.9),(VEND+.05,0),(VEND+5,0)])
save('audio/bed.wav',dr*.05)
HITS=[(35.38,.45),(40.05,.55),(43.70,.6),(61.70,.65),(76.40,.6),(81.55,.65),(83.11,.75),(88.41,.85),(92.14,.6),(DEATH,1.0)]
hits=np.zeros(N)
for at,g in HITS:
    L=int(2.4*SR); i=int(S(at)*SR); tt=np.arange(L)/SR; dec=1.1+.5*g
    f=38+70*np.exp(-tt*9); ph=2*np.pi*np.cumsum(f)/SR
    w=(np.sin(ph)*np.exp(-tt*(3.2/dec))+lpf(rng.standard_normal(L),150)*np.exp(-tt*25)*6)*np.minimum(1,tt/.004)
    if at==DEATH: w*=np.clip((S(MORN)-.3-S(at)-tt)/.5,0,1)   # Tod: Schlag, dann ausklingen in Stille
    n=min(L,N-i); hits[i:i+n]+=w[:n]*g
save('audio/hits.wav',hits/np.abs(hits).max()*.9)
fx=np.zeros(N)
def add(at,seg,g=1.):
    i=int(S(at)*SR); n=min(len(seg),N-i); fx[i:i+n]+=seg[:n]*g
def noise(dur,lo,hi,shape=1.):
    L=int(dur*SR); tt=np.arange(L)/SR; s=bpf(rng.standard_normal(L),lo,hi)*np.sin(np.pi*tt/dur)**shape; return s/np.abs(s).max()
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
    s=lpf(np.convolve(imp,kern)[:n+L],2500); return s/np.abs(s).max()*g
def click(g,lo=1500,hi=6000):
    L=int(.05*SR); tt=np.arange(L)/SR; s=bpf(rng.standard_normal(L),lo,hi)*np.exp(-tt*120); return s/np.abs(s).max()*g
def thud(g,f=70):
    L=int(.3*SR); tt=np.arange(L)/SR; s=np.sin(2*np.pi*f*tt)*np.exp(-tt*25)+lpf(rng.standard_normal(L),400)*np.exp(-tt*40)*3; return s/np.abs(s).max()*g
def vib(dur,g):
    L=int(dur*SR); out=np.zeros(L); at=0
    while at<dur-.05:
        M=int(min(.32,dur-at)*SR); i=int(at*SR); tt=np.arange(M)/SR
        w=np.sign(np.sin(2*np.pi*165*tt))*.6+np.sin(2*np.pi*330*tt)*.4; w*=np.minimum(1,np.minimum(tt/.02,(tt[-1]-tt+1e-3)/.03)); out[i:i+M]+=w; at+=.5
    o=lpf(out,320,2); return o/np.abs(o).max()*g
def pling(g):
    L=int(.35*SR); tt=np.arange(L)/SR; s=(np.sin(2*np.pi*1318*tt)+.5*np.sin(2*np.pi*1760*tt))*np.exp(-tt*14); return lpf(s,3000)*g
def heart(g):
    L=int(.35*SR); tt=np.arange(L)/SR
    s=np.sin(2*np.pi*50*tt)*np.exp(-tt*22)+.6*np.sin(2*np.pi*46*np.maximum(0,tt-.17))*np.exp(-np.maximum(0,tt-.17)*26)*(tt>.17)
    return s/np.abs(s).max()*g
def breath(dur,g,lo=350,hi=1500): return noise(dur,lo,hi,1.5)*g
# Regen: draußen laut, drinnen leise, bei offenem Fenster lauter; Morgen: Vögel
rn=bpf(rng.standard_normal(N),800,7000); drops=(rng.random(N)<.0009)*rng.uniform(.5,1,N); rn+=bpf(drops,1500,6000)*6
rn=rn/np.abs(rn).max()*env([(SKIP,.0),(2.6,.55),(7.3,.55),(7.5,.12),(29.0,.12),(30.89,.12),(31.4,.3),(DEATH-.05,.3),(DEATH,0),(VEND+5,0)])
fx+=rn*.5
bird=np.zeros(N)
for k in range(40):
    at=MORN+rng.uniform(0,8.5); L=int(.18*SR); tt=np.arange(L)/SR; f0=rng.uniform(2600,4200)
    w=np.sin(2*np.pi*np.cumsum(f0+900*np.sin(2*np.pi*14*tt))/SR)*np.sin(np.pi*tt/.18)**2; i=int(S(at)*SR); bird[i:i+L]+=w*rng.uniform(.3,.7)
fx+=bird*.25
L=int(5.4*SR); tt=np.arange(L)/SR; bus=(np.sign(np.sin(2*np.pi*31*tt))*.5+np.sin(2*np.pi*62*tt))*(1+.3*np.sin(2*np.pi*4*tt)); bus=lpf(bus,300)*np.minimum(1,np.minimum(tt/.3,(5.4-tt)/.5)); add(MORN,bus/np.abs(bus).max()*.25)
# Zettel, Licht aus, Fenster/Wind
add(11.93,rustle(.6,.4)); add(29.1,click(.7,800,4000))
add(30.85,creak(.8,.55,420)); add(31.0,noise(2.5,150,900,1)*.35)
# nasse, barfüßige Schritte
for k in range(8):
    a=33.75+k*.45; add(a,(bpf(rng.standard_normal(int(.12*SR)),250,2500)*np.exp(-np.arange(int(.12*SR))/SR*35))/3*.5)
# Bett knarrt (oben), Decke, Kratzen mit Messer
add(43.5,creak(1.0,.6,260)); add(46.02,rustle(.9,.45))
L=int(4.7*SR); tt=np.arange(L)/SR; strokes=np.clip(np.sin(2*np.pi*1.6*tt),0,1)**2
scr=bpf(rng.standard_normal(L),1800,6500)*strokes*(1+.5*np.sin(2*np.pi*80*tt)); add(48.6,scr/np.abs(scr).max()*.35)
# Handy
add(55.62,vib(1.4,.13)); add(58.42,pling(.25)); add(60.5,pling(.25))
# Atmen von oben
b=63.3
while b<68.3: add(b,breath(.7,.4,300,1200)); add(b+.8,breath(.8,.45,250,1000)); b+=1.9
# Herzschlag beim Zählen, schneller werdend
b=70.5
while b<83.0:
    x=(b-70.5)/12.5; add(b,heart(.45+.4*x)); b+=60/(70+80*x)
# Schlafsack bewegt sich + Bettknarren
add(80.92,rustle(1.8,.5)); add(81.4,creak(1.2,.6,240))
# Rennen, Türklinke rüttelt, Schloss klackt
for k in range(3): add(90.6+k*.22,thud(.35,90))
for k in range(9): add(91.05+k*.25,click(.55,600,3000)); add(91.1+k*.25,thud(.2,140))
add(92.14,thud(.6,60)); add(92.14,click(.8,400,2500))
# Flüstern / Atem direkt hinter dir
add(95.1,breath(1.0,.5,400,2500)); add(96.2,breath(1.2,.35,500,3000))
fx*=silent
fx/=np.abs(fx).max(); save('audio/fx.wav',fx)
print('ok',DUR)
