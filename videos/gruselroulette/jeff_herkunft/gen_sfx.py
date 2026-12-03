# Echte Geräusche für die Herkunftsfolge (ElevenLabs /v1/sound-generation). Vorhandene Dateien werden nicht neu erzeugt.
import json, os, subprocess
SFX={
 'umzug':   (1.6,'moving truck rear door slams shut, cardboard boxes put down, quiet suburban street with birds'),
 'glocke':  (2.5,'old school bell ringing in a schoolyard, kids chatter in the background'),
 'muenze':  (0.8,'a few coins jingling in a hand'),
 'schlag':  (0.8,'heavy punch impact with a whoosh, cartoon fight hit'),
 'sirene':  (1.6,'short police siren wail and a car door closing'),
 'party':   (3.0,'muffled backyard birthday party at night, kids laughing, distant pop music'),
 'tor':     (1.2,'old wooden garden gate creaking open slowly'),
 'bleiche': (1.5,'plastic bottle cap unscrewed, liquid sloshing inside the bottle'),
 'feuerzeug':(1.2,'lighter flick click and flame igniting'),
 'feuer':   (1.2,'sudden fire burst whoosh, then silence'),
 'monitor': (3.5,'hospital heart monitor beeping steadily in a quiet room'),
 'verband': (1.2,'gauze bandage being unwrapped, soft fabric rustling'),
 'schrei':  (1.0,'a woman screams in shock, short scream'),
 'kichern': (0.9,'creepy quiet teenage boy giggle, horror, close'),
 'bad':     (2.0,'water dripping in a dark bathroom at night, faint metal scraping, eerie'),
 'tuer':    (1.5,'bedroom door creaking open slowly at night'),
 'grillen': (4.0,'night crickets and soft wind in an empty suburban street'),
}
for k,(d,p) in SFX.items():
    out=f'audio/sfx/{k}.mp3'
    if os.path.exists(out): continue
    r=subprocess.run(['curl','-s','-o',out,'-w','%{http_code}','https://api.elevenlabs.io/v1/sound-generation','-H','xi-api-key: proxy-injected','-H','Content-Type: application/json',
       '-d',json.dumps({'text':p,'duration_seconds':d,'prompt_influence':0.6})],capture_output=True,text=True)
    print(k,r.stdout,flush=True)
    if r.stdout!='200': print(open(out).read()[:300]); os.remove(out)
