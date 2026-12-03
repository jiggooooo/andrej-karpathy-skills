# Figurenstimmen: Randy und die Mutter sprechen selbst (Erzähler-Stelle stumm, Clip eingesetzt, Wortzeiten per
# Forced Alignment) -> audio/voice2b.wav + audio/align2b.json. Jeffs Sätze verzerrt danach jeffvoice.py.
import json, subprocess, wave, numpy as np
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float); sr=w.getframerate(); w.close(); return x,sr
v,sr=rd('audio/voice2.wav')
def clip(src,dst,af):
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af',f'{af}aresample={sr}','-ac','1','-c:a','pcm_s16le',dst],check=True); return rd(dst)[0]
# Randy: Pause zwischen „Kleiner?“ und „Diesmal“ von 0,41 auf 0,25 s
randy=clip('audio/chars/randy_raw.mp3','audio/chars/randy.wav',"aselect='not(between(t\\,1.16\\,1.32))',asetpts=N/SR/TB,")
mutter=clip('audio/chars/mutter_raw.mp3','audio/chars/mutter.wav','')
A=json.load(open('audio/align2.json')); W=A['words']
ref=np.sqrt((v[int(5*sr):int(20*sr)][np.abs(v[int(5*sr):int(20*sr)])>500]**2).mean())
JOBS=[('randy',randy,25.95,25.95,29.22,'Na, Kleiner? Diesmal entkommst du nicht.'),('mutter',mutter,59.55,59.40,61.75,'Das ist nicht mehr unser Jeff.')]
for name,x,at,s0,s1,text in JOBS:
    i0,i1=int(s0*sr),int(s1*sr); fade=int(.02*sr)
    v[i0:i1]*=0; j=int(at*sr); n=min(len(x),len(v)-j); assert at+len(x)/sr<=s1+.05,(name,at+len(x)/sr,s1)
    x=x*ref/np.sqrt((x[np.abs(x)>500]**2).mean())
    x[:fade]*=np.linspace(0,1,fade); x[n-fade:n]*=np.linspace(1,0,fade); v[j:j+n]+=x[:n]
    r=subprocess.run(['curl','-s','https://api.elevenlabs.io/v1/forced-alignment','-H','xi-api-key: proxy-injected','-F',f'file=@audio/chars/{name}.wav','--form-string',f'text={text}'],capture_output=True,text=True)
    fa=[w for w in json.loads(r.stdout)['words'] if w['text'].strip()]
    tgt=[w for w in W if s0<=w['start']<s1 and w['text'].strip()]
    assert len(fa)==len(tgt),(name,[w['text'] for w in fa],[w['text'] for w in tgt])
    for w,f in zip(tgt,fa): w['start']=round(at+f['start'],3); w['end']=round(at+f['end'],3)
    print(name,[(w['text'],w['start'],w['end']) for w in tgt])
v=np.clip(v,-32767,32767).astype(np.int16)
o=wave.open('audio/voice2b.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(v.tobytes()); o.close()
json.dump(A,open('audio/align2b.json','w'),ensure_ascii=False)
