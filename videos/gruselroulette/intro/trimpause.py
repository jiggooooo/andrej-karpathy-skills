# kürzt Pausen in einer kurzen Intro-Zeile auf max. 0,25 s
import wave,numpy as np,re,subprocess,sys
src,dst=sys.argv[1],sys.argv[2]; w=wave.open(src); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16); w.close()
log=subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af','silencedetect=n=-38dB:d=0.15','-f','null','-'],capture_output=True,text=True).stderr
st=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',log)]; en=[float(v) for v in re.findall(r'silence_end: ([\d.]+)',log)]
segs=[];pos=0.
for s,e in zip(st,en):
    if e-s>.25: segs.append(x[int(pos*sr):int((s+.125)*sr)]); pos=e-.125
segs.append(x[int(pos*sr):]); y=np.concatenate(segs)
o=wave.open(dst,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close(); print(round(len(y)/sr,2))
