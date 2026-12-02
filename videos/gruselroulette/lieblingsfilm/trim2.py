import wave, numpy as np, re, subprocess, json, sys
src,dst='audio/voice.wav','audio/voice2.wav'
w=wave.open(src); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16); w.close()
log=subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af','silencedetect=n=-40dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
st=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',log)]; en=[float(v) for v in re.findall(r'silence_end: ([\d.]+)',log)]
# text structure: for each word, kind of break after it
lines=open('audio/plain.txt').read().strip().split('\n'); brk=[]
for i,l in enumerate(lines):
    toks=l.split()
    for j,tk in enumerate(toks):
        if j<len(toks)-1: brk.append('word')
        else: brk.append('para' if (i+1<len(lines) and lines[i+1].strip()=='') else 'line')
d=json.load(open('audio/align.json')); ws=[w for w in d['words'] if w['text'].strip()]
assert len(ws)==len(brk),(len(ws),len(brk))
T={'para':0.65,'line':0.45,'word':0.4}
segs=[];pos=0;n=0
for s,e in zip(st,en):
    mid=(s+e)/2
    # word whose end is before mid and next start after mid
    k=max([i for i in range(len(ws)) if ws[i]['start']<mid] or [0])
    tgt=T[brk[k]]
    if e-s>tgt:
        a=s+tgt/2; b=e-tgt/2; segs.append(x[int(pos*sr):int(a*sr)]); pos=b; n+=1
segs.append(x[int(pos*sr):]); y=np.concatenate(segs)
o=wave.open(dst,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close()
print(len(x)/sr,'->',len(y)/sr,'cuts',n)
