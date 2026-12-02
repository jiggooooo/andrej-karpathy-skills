import numpy as np, wave
SR=48000; DUR=79.6; N=int(SR*DUR); fx=np.zeros(N); rng=np.random.default_rng(3)
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.empty_like(x); s=0.0
    for i in range(len(x)): s=(1-a)*x[i]+a*s; y[i]=s
    return y
def bp(x,lo,hi): return lp(x,hi)-lp(x,lo)
def add(at,seg,g=1.0):
    i=int(at*SR); fx[i:i+len(seg)]+=seg[:max(0,N-i)]*g
# HEARTBEAT: "Dein Herz schlägt schneller" -> lub-dub, getting faster, stops at the first hit
def thump(g):
    L=int(.22*SR); tt=np.arange(L)/SR
    f=62-18*tt/.22; ph=2*np.pi*np.cumsum(f)/SR
    body=np.sin(ph)*np.exp(-tt*22)+.5*np.sin(2*ph)*np.exp(-tt*30)
    knock=lp(rng.standard_normal(L),260)*np.exp(-tt*60)*3
    return (body+knock)*np.minimum(1,tt/.003)*g
beats=[27.96,28.40,28.84,29.28]; t=29.28; iv=.44
while True:
    iv=max(.33,iv*.97); t+=iv
    if t>31.45: break
    beats.append(t)
for k,b in enumerate(beats):
    g=.7+.3*min(1,k/6)
    add(b,thump(g)); add(b+.15,thump(g*.6))
# BLANKET RUSTLE: "Du ziehst die Decke hoch"
L=int(1.3*SR); tt=np.arange(L)/SR
grain=np.abs(lp(rng.standard_normal(L),25))*8
rus=bp(rng.standard_normal(L),700,3800)*grain*np.sin(np.pi*tt/1.3)**.7
add(18.1,rus/np.abs(rus).max()*1.5)
# BREATHING behind you: synced to the visual breathing (period 2.42 s from 45.8)
P=2*np.pi/2.6
for k in range(2):
    start=45.8+k*P
    for seg_at,dur,lo,hi,g in [(start+.15,.95,400,1600,.9),(start+1.2,1.1,250,1100,1.2)]:
        L=int(dur*SR); tt=np.arange(L)/SR
        e=np.sin(np.pi*tt/dur)**1.5
        add(seg_at,bp(rng.standard_normal(L),lo,hi)*e*g)
# a last, closer breath before the photo arrives
L=int(1.2*SR); tt=np.arange(L)/SR; add(49.55, bp(rng.standard_normal(L),250,1100)*np.sin(np.pi*tt/1.2)**1.5*1.4)
fx/=np.abs(fx).max()
o=wave.open('fx.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(fx,-1,1)*32767).astype(np.int16).tobytes()); o.close()
print('beats',len(beats),[round(b,2) for b in beats])
