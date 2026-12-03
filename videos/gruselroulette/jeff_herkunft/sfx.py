# Ton für „Wie Jeff zum Killer wurde“ (Story nach dem Intro). Zeiten in Stimm-Zeit v; Story-Zeit = v + OFF
import numpy as np, wave, subprocess
SR=48000; OFF=0.4; VEND=84.0; DEATH=73.70; BACK=75.52; DUR=VEND+OFF+2.7
S=lambda v: v+OFF
N=int(SR*DUR); t=np.arange(N)/SR; rng=np.random.default_rng(7)
def lpf(x,fc,order=2):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X/=(1+(f/fc)**(2*order))**.5; return np.fft.irfft(X,len(x))
def env(pts): xs,ys=zip(*[(S(a),b) for a,b in pts]); return np.interp(t,xs,ys)
def save(n,x):
    x=np.clip(x,-1,1); o=wave.open(n,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((x*32767).astype(np.int16).tobytes()); o.close()
# Drone: Tag leise, ab der Party dichter, Stille beim Tod, Endkarte still
dr=(np.sin(2*np.pi*55*t)+.8*np.sin(2*np.pi*55.35*t+1)+.45*np.sin(2*np.pi*82.4*t)+.25*np.sin(2*np.pi*110.2*t))*(1+.25*np.sin(2*np.pi*.13*t))
nz=lpf(rng.standard_normal(N),220,3); nz/=np.abs(nz).max(); dr=dr/np.abs(dr).max()*.8+nz*.35
dr*=env([(-OFF,0),(0,.6),(3.4,.6),(4.0,.25),(20.7,.3),(21.25,.7),(33.7,1.1),(34.0,0),(35.6,.6),(48.2,.9),(DEATH-.05,1.3),(DEATH,0),(BACK,0),(BACK+.3,.6),(VEND,.8),(VEND+.1,0),(VEND+5,0)])
save('audio/bed.wav',dr*.05)
HITS=[(2.2,.9),(12.53,.6),(18.47,1.0),(24.35,.8),(31.83,.6),(33.74,1.2),(40.2,.9),(41.16,.8),(48.24,1.0),(53.23,.9),(56.89,.9),(61.8,1.1),(67.78,1.2),(DEATH,1.0)]
hits=np.zeros(N)
for a,g in HITS:
    L=int(2.4*SR); i=int(S(a)*SR); tt=np.arange(L)/SR; dec=1.1+.5*g
    f=38+70*np.exp(-tt*9); ph=2*np.pi*np.cumsum(f)/SR
    w=(np.sin(ph)*np.exp(-tt*(3.2/dec))+lpf(rng.standard_normal(L),150)*np.exp(-tt*25)*6)*np.minimum(1,tt/.004)
    if a==DEATH: w*=np.clip((S(BACK)-.3-S(a)-tt)/.5,0,1)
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
FX=[(4.0,'umzug',.45),(10.0,'glocke',.4),(14.5,'muenze',.5),(18.4,'schlag',.8),(19.4,'sirene',.45),(21.2,'party',.4),(24.3,'tor',.55),
    (29.3,'bleiche',.6),(31.8,'feuerzeug',.7),(33.7,'feuer',.9),(35.6,'monitor',.35),(39.0,'verband',.6),(40.2,'schrei',.6),(47.7,'kichern',.5),
    (50.9,'bad',.6),(61.75,'tuer',.6),(62.3,'messerzieh',.7),(64.4,'tuer',.5),(66.4,'herz',.55),(70.4,'fluestern',.5),(75.5,'grillen',.4)]
for a,k,g in FX: add(a,load(k),g)
fx*=np.where((t>=S(DEATH))&(t<S(BACK)),0.,1.)
add(DEATH-.25,load('stich'),.9)   # Messerhieb klingt in die Stille hinein aus
fx/=np.abs(fx).max(); save('audio/fx.wav',fx); print('ok',DUR)
