# Echte Geräusche für die Handlungen (ElevenLabs /v1/sound-generation). Vorhandene Dateien werden nicht neu erzeugt.
import json, os, subprocess
SFX={
 'zettel':  (1.2,'close-up of a paper note being peeled off a wooden door, tape ripping, paper rustle, quiet room'),
 'schalter':(0.6,'single old plastic light switch click off in a quiet room'),
 'fenster': (2.5,'old wooden window slowly creaking open at night, cold wind gusting in, light rain outside'),
 'schritte':(3.5,'slow wet bare feet footsteps on an old wooden floor, squelching, quiet dark room'),
 'bett':    (1.5,'old wooden bunk bed creaking under someone shifting their weight'),
 'decke':   (1.0,'blanket rustling as a scared person pulls it up, close'),
 'messer':  (4.8,'a knife blade slowly scraping across wood, sharp metal scratching a wooden bed frame, slow creepy strokes, horror'),
 'handy':   (1.5,'smartphone vibrating on a wooden surface, two buzzes'),
 'ping':    (0.8,'soft short smartphone message notification sound'),
 'atmen':   (5.0,'slow heavy creepy breathing of someone lying in the bunk above, close, horror, no voice'),
 'herz':    (12.5,'heartbeat getting faster and faster, deep thumping heartbeat, tension, horror'),
 'schlafsack':(2.0,'nylon sleeping bag rustling as something slowly moves inside it, creepy'),
 'messerzieh':(1.2,'knife being drawn, sharp metallic blade shing, horror'),
 'rennen':  (1.0,'three fast panicked footsteps running on a wooden floor'),
 'klinke':  (2.4,'locked door handle rattled frantically, door shaking but locked, panic'),
 'fluestern':(1.6,'loud raspy creepy exhale breath close to the microphone, someone breathing right behind you, horror'),
 'stich':   (1.0,'fast knife swoosh slash through the air, horror stinger'),
}
for k,(d,p) in SFX.items():
    out=f'audio/sfx/{k}.mp3'
    if os.path.exists(out): continue
    r=subprocess.run(['curl','-s','-o',out,'-w','%{http_code}','https://api.elevenlabs.io/v1/sound-generation','-H','xi-api-key: proxy-injected','-H','Content-Type: application/json',
       '-d',json.dumps({'text':p,'duration_seconds':d,'prompt_influence':0.6})],capture_output=True,text=True)
    print(k,r.stdout,flush=True)
    if r.stdout!='200': print(open(out).read()[:300]); os.remove(out)
