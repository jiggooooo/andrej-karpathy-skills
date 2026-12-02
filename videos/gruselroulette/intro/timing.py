# Gruselroulette-Intro: EIN Zeitplan fuer Bild UND Ton (Klicks = Karten-Durchlauf).
import json
clicks=[]; t=0.03
while t<=1.0: clicks.append(round(t,3)); t+=0.068          # 0-1 s: sehr schnell
dt=0.085
while t+dt<2.62: t+=dt; clicks.append(round(t,3)); dt*=1.2  # 1-2,6 s: immer langsamer
clicks+= [2.80, 3.00]                                      # die zwei deutlichen letzten Klicks
LOCK=3.20                                                  # kurze Stille, dann Einrasten + BOOM
INTRO=4.90
beats=[]; b=1.0; iv=.6
while b<2.75: beats.append(round(b,3)); b+=iv; iv=max(.4,iv*.88)
json.dump({'clicks':clicks,'lock':LOCK,'intro':INTRO,'target':len(clicks),'line':0.12,'name':3.36,'beats':beats,'siren':{'start':0.0,'stop':2.98,'period':1.5}},open('timing.json','w'))
print(len(clicks),clicks)
