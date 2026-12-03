# Jeff-Sätze: eigene, verzerrte Stimme (tiefer + hoher Flüster-Layer + Hall); Erzähler bleibt Niander
import wave,numpy as np,json,subprocess
subprocess.run(['ffmpeg','-v','error','-y','-i','audio/voice2b.wav','-filter_complex','[0]asplit=3[a][b][c];[a]rubberband=pitch=0.8:formant=shifted[a1];[b]rubberband=pitch=0.62:formant=shifted,volume=0.5[b1];[c]rubberband=pitch=1.35:formant=shifted,highpass=f=2500,volume=0.35[c1];[a1][b1][c1]amix=inputs=3:normalize=0,equalizer=f=180:t=q:w=1:g=4,volume=1.8,asoftclip=type=tanh,aecho=0.7:0.5:45|90:0.25|0.15','-ar','48000','-ac','1','audio/jefffx.wav'],check=True)
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float); sr=w.getframerate(); w.close(); return x,sr
v,sr=rd('audio/voice2b.wav'); g,_=rd('audio/jefffx.wav'); n=min(len(v),len(g)); v=v[:n]; g=g[:n]
C=json.load(open('chunks.json')); G=[]
for c in C:
    if c['g']:
        if G and c['s']-G[-1][1]<0.8: G[-1][1]=c['e']
        else: G.append([c['s'],c['e']])
m=np.zeros(n)
for a,b in G: m[int((a-.06)*sr):int((b+.35)*sr)]=1
k=int(.03*sr); m=np.convolve(m,np.ones(k)/k,'same')
sel=m>.5; g*=np.sqrt((v[sel]**2).mean()/((g[sel]**2).mean()+1e-9))*1.1
L=32767*.89; g=L*np.tanh(g/L)
y=np.clip(v*(1-m)+g*m,-32767,32767).astype(np.int16)
o=wave.open('audio/voice3.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close(); print(G)
