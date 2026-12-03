# Ghostface-Sätze: Stimme wie Telefon-Stimmverzerrer (tiefer + Telefonklang); Rest bleibt Niander
import wave,numpy as np,json
import subprocess
subprocess.run(['ffmpeg','-v','error','-y','-i','audio/voice2.wav','-filter_complex','[0]asplit=2[a][b];[a]rubberband=pitch=0.79:formant=shifted[a1];[b]rubberband=pitch=0.6:formant=shifted,volume=0.45[b1];[a1][b1]amix=inputs=2:normalize=0,highpass=f=300,lowpass=f=3300,volume=2.2,asoftclip=type=tanh,equalizer=f=1200:t=q:w=1:g=4,aecho=0.6:0.3:18:0.18','-ar','48000','-ac','1','audio/ghostfx.wav'],check=True)
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float); sr=w.getframerate(); w.close(); return x,sr
v,sr=rd('audio/voice2.wav'); g,_=rd('audio/ghostfx.wav'); n=min(len(v),len(g)); v=v[:n]; g=g[:n]
C=json.load(open('chunks.json')); G=[]
for c in C:
    if c['g']:
        if G and c['s']-G[-1][1]<0.8: G[-1][1]=c['e']
        else: G.append([c['s'],c['e']])
m=np.zeros(n)
for a,b in G:
    i=int((a-.06)*sr); j=int((b+.25)*sr); m[i:j]=1
k=int(.03*sr); m=np.convolve(m,np.ones(k)/k,'same')
# Lautheit der Ghost-Spur an Original angleichen (RMS in den Abschnitten)
sel=m>.5; g*=np.sqrt((v[sel]**2).mean()/((g[sel]**2).mean()+1e-9))*1.05
L=32767*.89; g=L*np.tanh(g/L)
y=np.clip(v*(1-m)+g*m,-32767,32767).astype(np.int16)
o=wave.open('audio/voice3.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close(); print(G)
