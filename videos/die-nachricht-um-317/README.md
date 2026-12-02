# Die Nachricht um 3:17 – POV-Horror-Serie (TikTok)

Bauteile, damit jeder neue Teil genauso aussieht und klingt.

- `teil1/` – Teil 1 (A/B-Ende, Zuschauer wählten **B**): Szene (`scene.html`), Untertitel-Timing (`chunks.json`),
  Sprechtext und Forced-Alignment (`audio/`), fertiges Video (komprimiert, 41 MB).
- `werkzeuge/` – `render.js` (Playwright → MP4, 30 fps), `trim2.py` (Pausen 0,4–0,85 s nach Textaufbau),
  `sfx.py` (Drone, Vibrieren, Bodenknarren, Bass-Hits), `fx.py` (Herzschlag, Rascheln, Atmen), `sheet.py` (Standbild-Übersicht).
- `fonts/` – Montserrat ExtraBold.

Stimme: Niander Wallace (`bAFkvitDGeDMmqo9gJzO`, eleven_v3, stability 0.5, similarity 0.8), ein Durchgang.
Mix: Stimme vorne, Bett per Sidechain, Effekte leicht geduckt, Bass-Hits ansteigend, lautester auf der Endkarte, danach Stille, -14 LUFS.

Ablauf: `scene.html` und `render.js` liegen im selben Ordner wie `chunks.json` und `fonts/`;
`node render.js stills <Zeiten…>` für Standbilder, `node render.js full <Dauer>` für das Video (ohne Ton),
danach Ton mit ffmpeg drauflegen.
