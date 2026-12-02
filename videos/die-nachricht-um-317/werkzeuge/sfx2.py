import numpy as np, wave
SR=48000; END=79.0; DUR=81.6; N=int(SR*DUR); t=np.arange(N)/SR; rng=np.random.default_rng(11)
def lpf(x,fc,order=2):  # fast FFT low-pass
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X/= (1+(f/fc)**(2*order))**.5; return np.fft.irfft(X,len(x))
def bpf(x,lo,hi): return lpf(x,hi)-lpf(x,lo)
def env(pts): xs,ys=zip(*pts); return np.interp(t,xs,ys)
def save(n,x):
    x=np.clip(x,-1,1); o=wave.open(n,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((x*32767).astype(np.int16).tobytes()); o.close()
# BED: drone + vibration
dr=(np.sin(2*np.pi*55*t)+.8*np.sin(2*np.pi*55.35*t+1)+.45*np.sin(2*np.pi*82.4*t)+.25*np.sin(2*np.pi*110.2*t))*(1+.25*np.sin(2*np.pi*.13*t))
nz=lpf(rng.standard_normal(N),220,3); nz/=np.abs(nz).max()
dr=dr/np.abs(dr).max()*.8+nz*.35
dr*=env([(0,0),(1.0,1),(20.8,1),(21.6,.25),(21.64,1.1),(53.7,1.1),(53.8,1.3),(END-.05,1.3),(END+.02,0),(DUR,0)])
vib=np.zeros(N)
for at in [19.34,41.34,61.0]:
    for k in range(2):
        L=int(.32*SR); i=int((at+k*.5)*SR); tt=np.arange(L)/SR
        w=np.sign(np.sin(2*np.pi*165*tt))*.6+np.sin(2*np.pi*330*tt)*.4; w*=np.minimum(1,np.minimum(tt/.02,(.32-tt)/.03)); vib[i:i+L]+=w
vib=lpf(vib,380,2); vib=vib/np.abs(vib).max()*.09
save('bed.wav',dr*.05+vib)
# HITS
hits=np.zeros(N)
for at,g,dec in [(21.64,.45,1.1),(28.36,.45,1.1),(53.78,.5,1.2),(60.0,.55,1.3),(65.78,.6,1.3),(END,1.0,.75)]:
    L=int(2.2*SR); i=int(at*SR); tt=np.arange(L)/SR
    f=38+70*np.exp(-tt*9); ph=2*np.pi*np.cumsum(f)/SR
    b=np.sin(ph)*np.exp(-tt*(3.2/dec)); th=lpf(rng.standard_normal(L),150)*np.exp(-tt*25)*6
    w=(b+th)*np.minimum(1,tt/.004); hits[i:i+L]+=w[:max(0,min(L,N-i))]*g
hits=hits/np.abs(hits).max()*.9*np.interp(t,[0,END+.55,END+.95,DUR],[1,1,0,0])
save('hits.wav',hits)
# FX: what the voice describes, quiet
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
# jump out of bed
add(8.46,rustle(.9,.7)); add(9.30,step(.8)); add(9.55,step(.7))
# mattress creaks, something sits up
add(10.5,creak(.9,.8,280)); add(11.75,rustle(1.3,.5)); add(12.2,creak(.7,.5,240))
# door yanked open: handle click + creak swing
add(13.9,click(.7)); add(14.0,creak(.5,.7,420))
# few hurried steps at the start + at the door
for k in range(4): add(2.5+k*.36,step(.55))
for k in range(3): add(14.4+k*.33,step(.6))
# running in the hallway: own steps, then other (heavier) steps right behind
k=0; tt=23.1
while tt<35.45:
    add(tt,step(.6 if k%2 else .55)); 
    if tt>=26.42: add(tt+.17,step(.8,58))
    tt+=1/3; k+=1
# stumble in, door shut, lock turned
add(35.6,step(.9,70)); add(35.75,rustle(.4,.4)); add(36.3,step(.7,60)); add(37.15,click(.8)); add(37.32,click(.6))
# loud breathing (synced to the visual heave, 1.1 Hz)
P=1/1.1; b=38.2
while b<41.2:
    add(b,breath(P*.45,.55,400,1800)); add(b+P*.45,breath(P*.5,.65,300,1400)); b+=P
fx/=np.abs(fx).max(); save('fx.wav',fx)
print('ok')
