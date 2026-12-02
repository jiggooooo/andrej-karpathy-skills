# Gruselroulette-Markensound: "Klick-Klick-Klick … Klick … Klick … BOOM!"
# Liest timing.json (dieselbe Datei steuert das Bild) -> jeder Klick sitzt exakt auf einem Kartendurchlauf.
# Ergebnis: sound/intro_sfx.wav (48 kHz, Stereo) – identisch fuer jede Episode.
import numpy as np, wave, json, os
T=json.load(open('timing.json')); SR=48000; DUR=T['intro']+.1; N=int(SR*DUR); t=np.arange(N)/SR
rng=np.random.default_rng(317)
def lpf(x,fc,o=2): X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X/=(1+(f/fc)**(2*o))**.5; return np.fft.irfft(X,len(x))
def hpf(x,fc,o=2): return x-lpf(x,fc,o)
def bpf(x,lo,hi): return lpf(hpf(x,lo),hi)
def room(x,dur=.35,lo=2500,mix=.18):
    L=int(dur*SR); ir=lpf(rng.standard_normal(L),lo)*np.exp(-np.arange(L)/SR*(7/dur)); ir/=np.abs(ir).sum()**.5*8
    y=np.convolve(x,ir)[:len(x)]; return x+mix*y/np.abs(y).max()*np.abs(x).max()
L_ = np.zeros((N,2))
def add(at,seg,g=1.,pan=0.):
    i=int(round(at*SR)); n=min(len(seg),N-i)
    if n<=0: return
    L_[i:i+n,0]+=seg[:n]*g*(1-max(0,pan)); L_[i:i+n,1]+=seg[:n]*g*(1+min(0,pan))

# --- Klick: dunkle, schwere Mechanik (Sperrklinke in Metallgehaeuse), kein Casino-Ding ---
def click(weight=0., pitch=1.):
    L=int(.22*SR); u=np.arange(L)/SR
    tr=hpf(rng.standard_normal(L),2200)*np.exp(-u*520)                      # Anschlag
    modes=sum(a*np.sin(2*np.pi*f*pitch*rng.uniform(.98,1.02)*u+rng.uniform(0,6))*np.exp(-u*d)
              for f,a,d in [(1180,1,95),(2130,.6,120),(3370,.35,160),(740,.5,70)])   # Metallkoerper
    thunk=np.sin(2*np.pi*(150*pitch)*u)*np.exp(-u*45)*(.6+1.2*weight)          # Gewicht
    s=tr*1.1+modes*.55+thunk
    s=np.tanh(s*1.6)/np.tanh(1.6)
    s=lpf(s,6500-2500*weight)
    s=room(s,.25+.5*weight,2200,.15+.35*weight)
    return s/np.abs(s).max()

# --- Herzschlag: tief + Obertoene (hoerbar auch auf Handy-Lautsprechern) ---
def heart(g):
    L=int(.45*SR); u=np.arange(L)/SR
    def beat(u0,a):
        v=np.maximum(0,u-u0); e=np.exp(-v*24)*(u>=u0)
        return a*(np.sin(2*np.pi*52*v)+.55*np.sin(2*np.pi*104*v)+.25*np.sin(2*np.pi*156*v))*e
    s=beat(0,1)+beat(.16,.7); s=np.tanh(s*3.2); s=lpf(s,950); return s/np.abs(s).max()*g

# --- BOOM: Sub-Sweep + gesaettigter Koerper + "Braam" + Knall + Hallfahne ---
def boom():
    L=int(1.75*SR); u=np.arange(L)/SR
    f=40+55*np.exp(-u*7); sub=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-u*1.6)
    body=sum(a*np.sin(2*np.pi*fr*u)*np.exp(-u*d) for fr,a,d in [(82,1,3.2),(123,.7,4),(164,.55,5),(246,.35,6.5)])
    body=np.tanh(body*2.5)                                                   # Obertoene -> Handy
    braam=sum(((u*fr+ph)%1*2-1) for fr,ph in [(55,0),(55.6,.3),(110.4,.6),(82.5,.2)])
    braam=lpf(braam,1100,3)*np.minimum(1,u/.012)*np.exp(-u*2.2)*.7
    crack=lpf(rng.standard_normal(L),3200)*np.exp(-u*55)*1.4
    latch=np.zeros(L); c=click(1,.7); latch[:len(c)]=c*.9                     # Einrasten
    exc=bpf(np.tanh(sub*6),140,700)*1.6                                       # Obertoene des Subs -> Handy hoert den Bass
    punch=np.sin(2*np.pi*(180+120*np.exp(-u*30))*u)*np.exp(-u*9)*.9           # Mitten-Schlag
    s=sub*.9+body*1.2+braam+crack+latch+exc+punch
    s=room(s,1.6,1800,.4)
    s=np.tanh(s*1.3)/np.tanh(1.3)
    return s/np.abs(s).max()

# --- Unterbau: dunkles Brummen, das bis zur Stille steigt, dann kurze Stille ---
dr=(np.sin(2*np.pi*41*t)+.7*np.sin(2*np.pi*61.5*t+1)+.4*np.sin(2*np.pi*82.3*t))
nz=bpf(rng.standard_normal(N),60,420); dr=dr/np.abs(dr).max()*.7+nz/np.abs(nz).max()*.5
rise=np.interp(t,[0,.05,2.9,2.98,3.0,DUR],[0,.35,1,1,0,0])
riser=bpf(rng.standard_normal(N),300,2400)*np.interp(t,[0,1.2,2.96,3.0,DUR],[0,0,1,0,0])**2
L_[:,0]+=dr*rise*.09+riser*.035; L_[:,1]+=dr*rise*.09+riser*.035

# --- Sirenen (weit weg, verhallt) waehrend das Roulette laeuft, harter Schnitt in die Stille ---
S=T['siren']
def siren(P,ph,lo,hi):
    c=(.5-.5*np.cos(2*np.pi*(t/P+ph)))**.8; f=lo+(hi-lo)*c
    phase=2*np.pi*np.cumsum(f)/SR
    w=sum(a*np.sin(k*phase) for k,a in [(1,1),(2,.45),(3,.3),(4,.15),(5,.1)])
    return lpf(w,1700)
env_s=np.interp(t,[0,S['start']+.12,S['stop']-.03,S['stop'],DUR],[0,1,1,0,0])
s1=siren(S['period'],0,300,640); s2=siren(S['period']*1.13,.35,280,600)
for ch,(a,b) in enumerate([(1,.55),(.6,1)]):
    sig=(s1*a+s2*b*.7)*env_s
    sig=room(sig,1.3,1500,.6)
    L_[:,ch]+=sig/np.abs(sig).max()*.34

# --- Klicks exakt auf den Kartendurchlaeufen ---
C=T['clicks']
for k,c in enumerate(C):
    last=k>=len(C)-2
    w=1. if last else (.15 if c<1 else .15+.4*(c-1)/1.6)
    g=(1. if last else .55+.2*min(1,c/2.5))
    add(c,click(w,.82 if last else 1.),g*.5,pan=(.12 if k%2 else -.12)*(0 if last else 1))
# --- Herzschlag baut sich auf ---
for i,b in enumerate(T['beats']): add(b,heart(.28+.14*i))
# --- Einrasten + BOOM ---
add(T['lock'],boom(),1.0)

L_=np.stack([hpf(L_[:,0],28),hpf(L_[:,1],28)],1)
L_/=np.abs(L_).max(); L_*=.95
os.makedirs('sound',exist_ok=True)
o=wave.open('sound/intro_sfx.wav','wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes((L_*32767).astype(np.int16).tobytes()); o.close()
print('ok',len(C),'Klicks')
