# Kinderstimmen: Ben und Lina sprechen ihre Sätze selbst. Erzähler-Stelle wird stummgeschaltet, Clip eingesetzt,
# Wortzeiten per Forced Alignment neu -> audio/voice2b.wav + audio/align2b.json (Original bleibt unverändert).
import json, subprocess, wave, numpy as np
SR=44100
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float); sr=w.getframerate(); w.close(); return x,sr
v,sr=rd('audio/voice2.wav'); assert sr==SR or True
def clip(src,dst,pitch,cut,af=''):
    # cut: (start,end) im Rohclip; pitch>1 = kindlicher (Tonhöhe + Formanten)
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af',f'atrim={cut[0]}:{cut[1]},asetpts=PTS-STARTPTS,{af}rubberband=pitch={pitch}:formant=shifted,aresample={sr}','-ac','1','-c:a','pcm_s16le',dst],check=True)
    return rd(dst)[0]
# Ben (Manni, +22 %): Lachen ab 0,15 s, Satz 0,84–2,44 s
ben=clip('audio/kids/ben_raw.mp3','audio/kids/ben.wav',1.22,(0.15,2.50))
# Lina (Emilia, +8 %): Pause zwischen den Sätzen von 0,48 auf 0,30 s
lina=clip('audio/kids/lina_raw.m4a','audio/kids/lina.wav',1.08,(0.17,3.52),'aselect=\'not(between(t\\,2.20\\,2.38))\',asetpts=N/SR/TB,')
A=json.load(open('audio/align2.json')); W=A['words']
JOBS=[('ben',ben,26.80,27.20,29.15,'Nur eine Grusel-Story.'),('lina',lina,58.30,58.38,61.68,'Bin seit elf in Zimmer sechs. Wo seid ihr?')]
for name,x,at,s0,s1,text in JOBS:
    i0,i1=int(s0*sr),int(s1*sr); fade=int(.02*sr)
    v[i0:i1]*=0; j=int(at*sr); n=min(len(x),len(v)-j)
    x=x*np.sqrt((v[int(20*sr):int(40*sr)]**2).mean()/((x[np.abs(x)>500]**2).mean()+1e-9))*1.6   # gleiche Lautheit wie der Erzähler
    x[:fade]*=np.linspace(0,1,fade); x[n-fade:n]*=np.linspace(1,0,fade); v[j:j+n]+=x[:n]
    r=subprocess.run(['curl','-s','https://api.elevenlabs.io/v1/forced-alignment','-H','xi-api-key: proxy-injected','-F',f'file=@audio/kids/{name}.wav','--form-string',f'text={text}'],capture_output=True,text=True)
    fa=[w for w in json.loads(r.stdout)['words'] if w['text'].strip()]
    tgt=[w for w in W if s0<=w['start']<s1 and w['text'].strip()]
    assert len(fa)==len(tgt),(name,[w['text'] for w in fa],[w['text'] for w in tgt])
    for w,f in zip(tgt,fa): w['start']=round(at+f['start'],3); w['end']=round(at+f['end'],3)
    print(name,[(w['text'],w['start'],w['end']) for w in tgt])
v=np.clip(v,-32767,32767).astype(np.int16)
o=wave.open('audio/voice2b.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(v.tobytes()); o.close()
json.dump(A,open('audio/align2b.json','w'),ensure_ascii=False)
