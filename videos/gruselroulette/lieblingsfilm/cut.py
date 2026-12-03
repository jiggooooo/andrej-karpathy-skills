# Schneidet die frühere Zeile „Eine ruhige Stimme fragt / Der Unbekannte fragt“ heraus:
# alte Stimm-Zeit v -> neue Zeit u = v (v < CUT) bzw. v - D. Bild (scene.html) und sfx.py nutzen dieselbe Abbildung.
import wave,numpy as np
CUT,D=14.2,1.65
w=wave.open('audio/voice3.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16); w.close()
y=np.concatenate([x[:int(CUT*sr)],x[int((CUT+D)*sr):]])
o=wave.open('audio/voice4.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close()
print(len(x)/sr,'->',len(y)/sr)
