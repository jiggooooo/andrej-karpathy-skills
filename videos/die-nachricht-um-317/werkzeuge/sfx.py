import numpy as np, wave
SR=48000; DUR=79.6; N=int(SR*DUR); t=np.arange(N)/SR; END=76.45
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.empty_like(x); s=0.0
    for i in range(len(x)): s=(1-a)*x[i]+a*s; y[i]=s
    return y
def env(pts): xs,ys=zip(*pts); return np.interp(t,xs,ys)
rng=np.random.default_rng(7)
# DRONE
dr=(np.sin(2*np.pi*55*t)+.8*np.sin(2*np.pi*55.35*t+1)+.45*np.sin(2*np.pi*82.4*t)+.25*np.sin(2*np.pi*110.2*t))
dr*=1+.25*np.sin(2*np.pi*.13*t)
noise=lp(lp(rng.standard_normal(N),220),220); noise/=np.abs(noise).max()
dr=dr/np.abs(dr).max()*.8+noise*.35
dr*=env([(0,0),(1.5,1),(30.8,1),(31.6,.25),(31.64,1.1),(59.5,1.1),(59.6,1.3),(END-.05,1.3),(END+.02,0),(DUR,0)])
drone=dr*0.05
# VIBRATION
vib=np.zeros(N)
def buzz(at):
    for k in range(2):
        s=at+k*0.5; L=int(.32*SR); i=int(s*SR); tt=np.arange(L)/SR
        w=np.sign(np.sin(2*np.pi*165*tt))*.6+np.sin(2*np.pi*330*tt)*.4
        w*=np.minimum(1,np.minimum(tt/.02,(.32-tt)/.03)); vib[i:i+L]+=w
for at in [6.2,7.85,14.5,16.0,34.8,41.2,50.55]: buzz(at)
vib=lp(lp(vib,380),380); vib=vib/np.abs(vib).max()*0.09
# FLOOR CREAKS (stick-slip impulses through wood resonances)
cr=np.zeros(N)
L=int(.5*SR); kt=np.arange(L)/SR
kern=sum(a*np.sin(2*np.pi*f*kt)*np.exp(-kt*d) for f,a,d in [(310,1,60),(540,.7,80),(890,.4,110),(1350,.2,140)])
for at,dur in [(21.0,.8),(22.6,.7),(24.36,.75),(26.8,.9)]:
    n=int(dur*SR); imp=np.zeros(n); pos=0.0
    while pos<dur:
        x=pos/dur; rate=35+70*np.sin(np.pi*x)+rng.normal(0,6)
        idx=int(pos*SR)
        if idx<n: imp[idx]=(.4+.6*np.sin(np.pi*x))*rng.uniform(.6,1)
        pos+=1/max(rate,15)
    seg=np.convolve(imp,kern)[:n+L]; i=int(at*SR); cr[i:i+len(seg)]+=seg
cr=lp(cr,2500); cr=cr/np.abs(cr).max()*0.11
# HITS
hits=np.zeros(N)
for at,g,dec in [(31.64,.45,1.1),(42.60,.45,1.1),(54.16,.5,1.2),(59.58,.55,1.3),(64.34,.6,1.3),(END,1.0,.75)]:
    L=int(2.2*SR); i=int(at*SR); tt=np.arange(L)/SR
    f=38+70*np.exp(-tt*9); ph=2*np.pi*np.cumsum(f)/SR
    b=np.sin(ph)*np.exp(-tt*(3.2/dec))
    th=lp(rng.standard_normal(L),150)*np.exp(-tt*25)*6
    w=(b+th)*np.minimum(1,tt/.004); hits[i:i+L]+=w[:max(0,min(L,N-i))]*g
hits=hits/np.abs(hits).max()*0.9*np.interp(t,[0,END+.55,END+.95,DUR],[1,1,0,0])
def save(n,x):
    x=np.clip(x,-1,1); o=wave.open(n,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((x*32767).astype(np.int16).tobytes()); o.close()
save('bed.wav',drone+vib+cr); save('hits.wav',hits)
