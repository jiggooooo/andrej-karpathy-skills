# Pausen kürzen (0,4–0,85 s), kein atempo; Wort-Zeiten mitverschieben -> audio/align2.json
import wave, numpy as np, re, subprocess, json
src,dst='audio/voice.wav','audio/voice2.wav'
w=wave.open(src); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16); w.close()
log=subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af','silencedetect=n=-40dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
st=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',log)]; en=[float(v) for v in re.findall(r'silence_end: ([\d.]+)',log)]
d=json.load(open('audio/align.json')); ws=[w for w in d['words'] if w['text'].strip()]
LONG={'Party.':0.7,'Hart.':0.55,'nicht.“':0.6,'klickt.':0.6,'schwarz.':0.9,'verkohlt.':0.55,'lacht.':0.6,'wunderschön.“':0.8,'breit.':0.5,'zu.':0.6,'Jeff.“':0.55,'Tür.':0.6,'Gesicht.':0.6,'schlafen.“':0.9,'anderem.':0.6}
segs=[];cuts=[];pos=0.
for s,e in zip(st,en):
    mid=(s+e)/2; k=max([i for i in range(len(ws)) if ws[i]['start']<mid] or [0]); t=ws[k]['text']
    tgt=LONG.get(t, 0.45 if re.search(r'[.?!:]“?$',t) else 0.4)
    if e-s>tgt:
        a=s+tgt/2; b=e-tgt/2; segs.append(x[int(pos*sr):int(a*sr)]); cuts.append((a,b-a)); pos=b
segs.append(x[int(pos*sr):]); y=np.concatenate(segs)
o=wave.open(dst,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close()
def mp(t): return t-sum(dl for a,dl in cuts if a<t)
for w in d['words']: w['start']=round(mp(w['start']),3); w['end']=round(mp(w['end']),3)
json.dump(d,open('audio/align2.json','w'),ensure_ascii=False)
print(len(x)/sr,'->',len(y)/sr,'cuts',len(cuts))
