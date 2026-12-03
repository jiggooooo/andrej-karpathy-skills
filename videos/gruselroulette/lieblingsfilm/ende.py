# Neues Ende (Charakter stirbt): Pausen kürzen und nach „Hauptdarsteller.“ an voice2 anhängen; Alignment mitführen
import wave,numpy as np,re,subprocess,json
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16); sr=w.getframerate(); w.close(); return x,sr
def wr(p,y,sr):
    o=wave.open(p,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.astype(np.int16).tobytes()); o.close()
src='audio/ende/voice.wav'; x,sr=rd(src)
log=subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af','silencedetect=n=-40dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
st=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',log)]; en=[float(v) for v in re.findall(r'silence_end: ([\d.]+)',log)]
lines=open('audio/ende/plain.txt').read().strip().split('\n'); brk=[]
for l in lines: toks=l.split(); brk+=['word']*(len(toks)-1)+['line']
d=json.load(open('audio/ende/align.json')); ws=[w for w in d['words'] if w['text'].strip()]; assert len(ws)==len(brk)
LONG={'Szene.“':0.7,'Stille.':0.85,'aus.':0.6}
cuts=[];segs=[];pos=0.
for s,e in zip(st,en):
    mid=(s+e)/2; k=max([i for i in range(len(ws)) if ws[i]['start']<mid] or [0])
    tgt=LONG.get(ws[k]['text'],0.45 if brk[k]=='line' else 0.4)
    if e-s>tgt: a=s+tgt/2; b=e-tgt/2; segs.append(x[int(pos*sr):int(a*sr)]); cuts.append((a,b-a)); pos=b
segs.append(x[int(pos*sr):]); y=np.concatenate(segs)
mp=lambda t:t-sum(dl for a,dl in cuts if a<t)
# an Hauptstimme anhängen (Original v2 bis Ende „Hauptdarsteller.“ + 0,9 s)
v,_=rd('audio/voice2_orig.wav'); A=json.load(open('audio/align2_orig.json'))
hd=[w for w in A['words'] if w['text']=='Hauptdarsteller.“'][0]; E0=round(hd['end']+0.9,3)
out=np.concatenate([v[:int(hd['end']*sr)+int(.05*sr)],np.zeros(int(E0*sr)-int(hd['end']*sr)-int(.05*sr),np.int16),y]); wr('audio/voice2.wav',out,sr)
keep=[w for w in A['words'] if w['start']<hd['end']+0.01]
new=[{'text':w['text'],'start':round(mp(w['start'])+E0,3),'end':round(mp(w['end'])+E0,3)} for w in d['words'] if w['text'].strip()]
A['words']=keep+new; json.dump(A,open('audio/align2.json','w'),ensure_ascii=False)
print('E0',E0,'neu',round(len(y)/sr,2),'gesamt',round(len(out)/sr,2)); print(' '.join(f"{w['text']}@{w['start']:.2f}" for w in new))
