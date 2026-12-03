# Ton für „Jack the Ripper“ (Story nach dem Intro). Zeiten in Stimm-Zeit v; Story-Zeit = v + OFF
import numpy as np, wave, subprocess
SR=48000; OFF=0.4; VEND=85.6; DUR=VEND+OFF+2.7
S=lambda v: v+OFF
N=int(SR*DUR); t=np.arange(N)/SR; rng=np.random.default_rng(7)
def lpf(x,fc,order=2):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X/=(1+(f/fc)**(2*order))**.5; return np.fft.irfft(X,len(x))
def env(pts): xs,ys=zip(*[(S(a),b) for a,b in pts]); return np.interp(t,xs,ys)
def save(n,x):
    x=np.clip(x,-1,1); o=wave.open(n,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((x*32767).astype(np.int16).tobytes()); o.close()
# Drone: dicht im Nebel, dünner bei den Gedenkkarten, still bei „hört es einfach auf“, Endkarte still
dr=(np.sin(2*np.pi*55*t)+.8*np.sin(2*np.pi*55.35*t+1)+.45*np.sin(2*np.pi*82.4*t)+.25*np.sin(2*np.pi*110.2*t))*(1+.25*np.sin(2*np.pi*.13*t))
nz=lpf(rng.standard_normal(N),220,3); nz/=np.abs(nz).max(); dr=dr/np.abs(dr).max()*.8+nz*.35
dr*=env([(-OFF,0),(0,.7),(12.9,.8),(16.8,.4),(22.4,.7),(35.0,1.0),(46.4,1.0),(53.0,1.2),(57.2,.6),(62.0,.6),(62.3,0),(65.0,0),(65.4,.6),(76.9,1.0),(VEND,.9),(VEND+.1,0),(VEND+5,0)])
save('audio/bed.wav',dr*.05)
HITS=[(3.35,.8),(14.72,.7),(17.79,.5),(26.69,.6),(35.05,1.0),(41.88,.8),(47.0,.7),(53.05,1.0),(54.4,.8),(60.77,.8),(69.08,.6),(76.96,1.0),(80.74,.9)]
hits=np.zeros(N)
for a,g in HITS:
    L=int(2.4*SR); i=int(S(a)*SR); tt=np.arange(L)/SR; dec=1.1+.5*g
    f=38+70*np.exp(-tt*9); ph=2*np.pi*np.cumsum(f)/SR
    w=(np.sin(ph)*np.exp(-tt*(3.2/dec))+lpf(rng.standard_normal(L),150)*np.exp(-tt*25)*6)*np.minimum(1,tt/.004)
    n=min(L,N-i); hits[i:i+n]+=w[:n]*g
save('audio/hits.wav',hits/np.abs(hits).max()*.9)
# Echte Geräusche (gen_sfx.py) genau auf die beschriebene Handlung
fx=np.zeros(N)
def add(a,seg,g=1.):
    i=int(S(a)*SR); n=min(len(seg),N-i); fx[i:i+n]+=seg[:n]*g
def load(k):
    r=subprocess.run(['ffmpeg','-v','error','-i',f'audio/sfx/{k}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True)
    x=np.frombuffer(r.stdout,np.float32).astype(float); x=x-x.mean()
    fr=np.sqrt(np.convolve(x**2,np.ones(2400)/2400,'same')); act=np.sort(fr)[int(len(fr)*.8):].mean(); x=x/max(act,1e-6)*.25
    L=len(x); x*=np.minimum(1,(L-np.arange(L))/(.05*SR)); return x
FX=[(0.0,'big_ben',.45),(5.9,'nebel',.4),(11.58,'gaslampe',.5),(14.6,'pfeife',.4),(22.4,'pfeife',.3),(25.1,'umschlag',.6),(28.6,'feder',.45),
    (34.9,'feder',.35),(36.45,'menge',.45),(47.0,'schritte',.35),(50.57,'paket',.6),(53.05,'fluestern',.45),(60.77,'kerze',.7),(62.3,'nebel',.3),
    (69.08,'herz',.35),(79.14,'schritte',.5),(80.74,'tuer',.6),(82.3,'fluestern',.4)]
for a,k,g in FX: add(a,load(k),g)
fx*=np.where(t<S(VEND)+.2,1.,0.)
fx/=np.abs(fx).max(); save('audio/fx.wav',fx); print('ok',DUR)
