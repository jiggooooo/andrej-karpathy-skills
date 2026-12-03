# Echte Geräusche für die Handlungen (ElevenLabs /v1/sound-generation). Vorhandene Dateien werden nicht neu erzeugt.
import json, os, subprocess
SFX={
 'big_ben': (5.0,'distant old London church bell tolling twice at night, foggy city ambience, wind'),
 'nebel':   (6.0,'foggy night street ambience in old Victorian London, distant horse carriage, faint wind, eerie'),
 'gaslampe':(1.5,'old gas street lamp flickering and hissing, sputtering flame'),
 'pfeife':  (2.0,'old Victorian police whistle blowing twice in the distance, foggy night'),
 'umschlag':(1.5,'old paper envelope being torn open, paper rustle, close'),
 'feder':   (5.0,'old quill pen scratching on paper, writing slowly, close up, quiet room'),
 'menge':   (3.0,'worried crowd murmuring on a Victorian street, newspaper boy shouting in the distance'),
 'paket':   (2.0,'cardboard package being unwrapped, string cut, paper and cardboard rustling'),
 'kerze':   (1.2,'candle being blown out, soft puff of breath, flame extinguished'),
 'schritte':(3.0,'slow footsteps of leather shoes on wet cobblestones walking away at night'),
}
for k,(d,p) in SFX.items():
    out=f'audio/sfx/{k}.mp3'
    if os.path.exists(out): continue
    r=subprocess.run(['curl','-s','-o',out,'-w','%{http_code}','https://api.elevenlabs.io/v1/sound-generation','-H','xi-api-key: proxy-injected','-H','Content-Type: application/json',
       '-d',json.dumps({'text':p,'duration_seconds':d,'prompt_influence':0.6})],capture_output=True,text=True)
    print(k,r.stdout,flush=True)
    if r.stdout!='200': print(open(out).read()[:300]); os.remove(out)
