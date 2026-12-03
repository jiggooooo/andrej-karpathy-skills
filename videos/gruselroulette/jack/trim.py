# Pausen kürzen (0,4–0,85 s), kein atempo; Wort-Zeiten mitverschieben -> audio/align2.json
import wave, numpy as np, re, subprocess, json
src,dst='audio/voice.wav','audio/voice2.wav'
w=wave.open(src); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16); w.close()
log=subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af','silencedetect=n=-40dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
st=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',log)]; en=[float(v) for v in re.findall(r'silence_end: ([\d.]+)',log)]
d=json.load(open('audio/align.json')); ws=[w for w in d['words'] if w['text'].strip()]
LONG={'fand.':0.7,'Licht.':0.6,'Frau.':0.55,'Nichols.':0.6,'Chapman.':0.6,'Spur.':0.6,'steht:':0.5,'nicht.“':0.6,'Ripper.':0.6,'Angst.':0.7,'Opfer.':0.5,'Eddowes.':0.6,'weg.':0.6,'Hölle.“':0.5,'kannst.“':0.75,'Kelly.':0.55,'auf.':0.8,'Verhaftung.':0.5,'heute.':0.55,'Prinz?':0.6,'gefasst.':0.55,'Hause.':0.9}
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
