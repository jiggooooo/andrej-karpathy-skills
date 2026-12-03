# Nach Jeffs „Geh … schlafen.“ 1,8 s Stille einfügen (Tod: Schwarzbild + Stille), Wort-Zeiten nachziehen (voice2b/align2b)
import wave,numpy as np,json
d=json.load(open('audio/align2b.json')); ws=[w for w in d['words'] if w['text'].strip()]
X=[w for w in ws if w['text']=='Seitdem'][0]['start']-0.02; GAP=1.8
w=wave.open('audio/voice2b.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16); w.close()
i=int(X*sr); y=np.concatenate([x[:i],np.zeros(int(GAP*sr),np.int16),x[i:]])
o=wave.open('audio/voice2b.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close()
for w in d['words']:
    if w['start']>=X: w['start']=round(w['start']+GAP,3); w['end']=round(w['end']+GAP,3)
json.dump(d,open('audio/align2b.json','w'),ensure_ascii=False); print('gap at',X,'len',len(y)/sr)
