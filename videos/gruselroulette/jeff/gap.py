# Nach Jeffs „Geh … schlafen.“ 2,2 s Stille einfügen (Tod: Schwarzbild + Stille), Wort-Zeiten nachziehen
import wave,numpy as np,json
d=json.load(open('audio/align2.json')); ws=[w for w in d['words'] if w['text'].strip()]
X=[w for w in ws if w['text']=='Am'][-1]['start']-0.43; GAP=2.2   # Mitte der Pause nach „schlafen.“
w=wave.open('audio/voice2.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16); w.close()
i=int(X*sr); y=np.concatenate([x[:i],np.zeros(int(GAP*sr),np.int16),x[i:]])
o=wave.open('audio/voice2.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close()
for w in d['words']:
    if w['start']>=X: w['start']=round(w['start']+GAP,3); w['end']=round(w['end']+GAP,3)
json.dump(d,open('audio/align2.json','w'),ensure_ascii=False); print('gap at',X,'len',len(y)/sr)
