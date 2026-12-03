# Ton für „Der Lieblingsfilm“ (Story-Teil nach dem Intro). Zeiten in Stimm-Zeit v; Story-Zeit = v + OFF
import numpy as np, wave
SR=48000; OFF=0.4; VEND=106.0; CUT,D=14.2,1.65; DUR=VEND+OFF+2.7-D;
S=lambda v: OFF+(v if v<CUT else v-D)   # alte Stimm-Zeit -> Story-Zeit (siehe cut.py)
N=int(SR*DUR); t=np.arange(N)/SR; rng=np.random.default_rng(5)
def lpf(x,fc,order=2):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X/=(1+(f/fc)**(2*order))**.5; return np.fft.irfft(X,len(x))
def bpf(x,lo,hi): return lpf(x,hi)-lpf(x,lo)
def env(pts): xs,ys=zip(*[(S(a) if a>=0 else a+OFF,b) for a,b in pts]); return np.interp(t,xs,ys)
def save(n,x):
    x=np.clip(x,-1,1); o=wave.open(n,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((x*32767).astype(np.int16).tobytes()); o.close()
# Drone durchgehend, vor dem ersten Hit leiser, Endkarte still
dr=(np.sin(2*np.pi*55*t)+.8*np.sin(2*np.pi*55.35*t+1)+.45*np.sin(2*np.pi*82.4*t)+.25*np.sin(2*np.pi*110.2*t))*(1+.25*np.sin(2*np.pi*.13*t))
nz=lpf(rng.standard_normal(N),220,3); nz/=np.abs(nz).max(); dr=dr/np.abs(dr).max()*.8+nz*.35
dr*=env([(-OFF,0),(0,1),(40.4,1),(41.6,.25),(41.77,1.15),(81.45,1.2),(81.5,.6),(85.6,.6),(87.5,.3),(87.58,1.3),(89.25,1.3),(89.3,0),(91.3,0),(91.6,.8),(VEND-.1,.9),(VEND+.05,0),(DUR+D,0)])
save('audio/bed.wav',dr*.05)
# Bass-Hits: Maske im Garten, Maske weg, Maske im TV, Hauptdarsteller (lautester)
hits=np.zeros(N)
for at,g,dec in [(41.77,.5,1.1),(57.93,.55,1.1),(70.70,.6,1.2),(77.96,.8,1.3),(87.58,1.0,1.5)]:
    L=int(2.4*SR); i=int(S(at)*SR); tt=np.arange(L)/SR
    f=38+70*np.exp(-tt*9); ph=2*np.pi*np.cumsum(f)/SR
    bb=np.sin(ph)*np.exp(-tt*(3.2/dec)); th=lpf(rng.standard_normal(L),150)*np.exp(-tt*25)*6
    w=(bb+th)*np.minimum(1,tt/.004); n=min(L,N-i); hits[i:i+n]+=w[:n]*g
hits=hits/np.abs(hits).max()*.9*np.where((t>S(89.3))&(t<S(91.3)),0,1)  # „Dann Stille“
save('audio/hits.wav',hits)
fx=np.zeros(N)
def add(at,seg,g=1.):
    i=int(S(at)*SR); n=min(len(seg),N-i); fx[i:i+n]+=seg[:n]*g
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
def click(g):
    L=int(.05*SR); tt=np.arange(L)/SR; s=bpf(rng.standard_normal(L),1500,6000)*np.exp(-tt*120); return s/np.abs(s).max()*g
def ring(dur,g):  # gedämpfter Klingelton
    L=int(dur*SR); s=np.zeros(L)
    for k,f in enumerate([659,880,784,988]*6):
        st=k*.18
        if st>dur-.1: break
        i=int(st*SR); u=np.arange(L-i)/SR; s[i:]+=np.sin(2*np.pi*f*u)*np.exp(-u*9)
    s*=np.minimum(1,(dur-np.arange(L)/SR)/.08).clip(0,1); return lpf(s,1500)/max(1e-9,np.abs(s).max())*g
def vib(dur,g):
    L=int(dur*SR); out=np.zeros(L); at=0
    while at<dur-.05:
        M=int(min(.32,dur-at)*SR); i=int(at*SR); tt=np.arange(M)/SR
        w=np.sign(np.sin(2*np.pi*165*tt))*.6+np.sin(2*np.pi*330*tt)*.4; w*=np.minimum(1,np.minimum(tt/.02,(tt[-1]-tt+1e-3)/.03)); out[i:i+M]+=w; at+=.5
    return lpf(out,320,2)/max(1e-9,np.abs(lpf(out,320,2)).max())*g
def tone(f,dur,g):
    L=int(dur*SR); tt=np.arange(L)/SR; return np.sin(2*np.pi*f*tt)*np.minimum(1,np.minimum(tt/.01,(dur-tt)/.01))*g
def heart(g):
    L=int(.35*SR); tt=np.arange(L)/SR
    s=np.sin(2*np.pi*50*tt)*np.exp(-tt*22)+.6*np.sin(2*np.pi*46*np.maximum(0,tt-.17))*np.exp(-np.maximum(0,tt-.17)*26)*(tt>.17)
    return s/np.abs(s).max()*g
# Popcorn-Rascheln
add(1.3,rustle(.9,.35)); add(4.9,rustle(1.1,.4))
# Klingeln (gedämpft) + Vibrieren
add(8.42,ring(3.0,.3)); add(8.42,vib(3.0,.12)); add(11.75,click(.4))
# Auflegen: Piepen
add(22.75,lpf(tone(425,.13,.22),1200)); add(22.97,lpf(tone(425,.13,.22),1200)); add(22.4,click(.35))
add(23.4,ring(2.0,.3)); add(23.4,vib(2.0,.12))
# Herzschlag, schneller werdend, endet vor dem ersten Hit
b=28.62
while b<40.9:
    x=(b-28.62)/(41.5-28.62); add(b,heart(.45+.35*x)); b+=60/(62+63*x)
# Wind / Nebel am Fenster
L=int(23.5*SR); w=bpf(rng.standard_normal(L),200,800); w*=(1+.5*np.sin(2*np.pi*.23*np.arange(L)/SR)); w*=np.minimum(1,np.minimum(np.arange(L)/SR/1.2,(L/SR-np.arange(L)/SR)/1.5))
add(36.3,w/np.abs(w).max()*.22)
# Knarren
add(59.95,creak(.9,.7,300))
# TV einschalten: kurzes Rauschen
L=int(.5*SR); st=lpf(rng.standard_normal(L),4000)*np.minimum(1,np.minimum(np.arange(L)/SR/.02,(L/SR-np.arange(L)/SR)/.1)); add(62.3,st/np.abs(st).max()*.18)
# Handy vibriert (leise, tiefpass)
add(73.85,vib(1.25,.13))
# Ende: Licht-Klick, Atmen am Ohr, Schrei (hart abgeschnitten), TV-Brummen der Überwachungskamera
add(81.45,click(.8))
def breath(dur,g,lo,hi):
    L=int(dur*SR); tt=np.arange(L)/SR; s=bpf(rng.standard_normal(L),lo,hi)*np.sin(np.pi*tt/dur)**1.5; return s/np.abs(s).max()*g
b=82.3
while b<85.5: add(b,breath(.55,.45,350,1500)); add(b+.6,breath(.6,.5,300,1200)); b+=1.35
import wave as _w
_s=_w.open('audio/ende/scream.wav'); sc=np.frombuffer(_s.readframes(_s.getnframes()),np.int16).astype(float)/32767; _s.close()
sc=sc[:int(.95*SR)]; sc[-int(.02*SR):]*=np.linspace(1,0,int(.02*SR)); scr=np.zeros(N); i0=int(S(88.3)*SR); scr[i0:i0+len(sc)]=sc/np.abs(sc).max()*.8; save('audio/scream_track.wav',scr)
L=int(8.8*SR); tt=np.arange(L)/SR; hum=(np.sin(2*np.pi*60*tt)*.6+np.sin(2*np.pi*120*tt)*.3)*np.minimum(1,np.minimum(tt/.3,(8.8-tt)/.3)); add(91.38,hum*.1)
# „bevor er anruft“: gedämpftes Klingeln
add(104.55,ring(1.3,.22))
fx/=np.abs(fx).max(); save('audio/fx.wav',fx)
print('ok')
