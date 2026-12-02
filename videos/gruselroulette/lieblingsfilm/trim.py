# Pausen kürzen (0,4–0,85 s), kein atempo; Wort-Zeiten mitverschieben -> align2.json
import wave, numpy as np, re, subprocess, json
src,dst='audio/voice.wav','audio/voice2.wav'
w=wave.open(src); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16); w.close()
log=subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af','silencedetect=n=-40dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
st=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',log)]; en=[float(v) for v in re.findall(r'silence_end: ([\d.]+)',log)]
lines=open('audio/plain.txt').read().strip().split('\n'); brk=[]
for l in lines:
    toks=l.split(); brk+=['word']*(len(toks)-1)+['line']
d=json.load(open('audio/align.json')); ws=[w for w in d['words'] if w['text'].strip()]
assert len(ws)==len(brk),(len(ws),len(brk))
# längere Pause (Spannung) nach diesen Wörtern
LONG={'Maske.':0.8,'Antwort.“':0.7,'Hauptdarsteller.“':0.85,'Fenster.':0.55,'weg.':0.6,'Maske.#2':0.85}
T={'line':0.45,'word':0.4}
segs=[];cuts=[];pos=0.
seen={}
for s,e in zip(st,en):
    mid=(s+e)/2; k=max([i for i in range(len(ws)) if ws[i]['start']<mid] or [0])
    tgt=T[brk[k]]
    if brk[k]=='line':
        key=ws[k]['text']; seen[key]=seen.get(key,0)+1
        tgt=LONG.get(key+('#2' if seen[key]==2 and key+'#2' in LONG else ''),tgt) if not (key=='Fenster.' and seen[key]==2) else tgt
    if e-s>tgt:
        a=s+tgt/2; b=e-tgt/2; segs.append(x[int(pos*sr):int(a*sr)]); cuts.append((a,b-a)); pos=b
segs.append(x[int(pos*sr):]); y=np.concatenate(segs)
o=wave.open(dst,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close()
def mp(t): return t-sum(dl for a,dl in cuts if a<t)
for w in d['words']: w['start']=round(mp(w['start']),3); w['end']=round(mp(w['end']),3)
json.dump(d,open('audio/align2.json','w'),ensure_ascii=False)
print(len(x)/sr,'->',len(y)/sr,'cuts',len(cuts))
