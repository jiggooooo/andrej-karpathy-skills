# Gruselroulette-Intro (wiederverwendbar, max. 5 s, 9:16)

Markensound: Sirenen aus der Ferne + „Klick-Klick-Klick-Klick … Klick … Klick … BOOM!“. Er ist in jeder Folge identisch.

| Datei | Zweck |
|---|---|
| `timing.py` → `timing.json` | **Ein** Zeitplan für Bild und Ton: 25 Klicks (0–1 s schnell, danach immer langsamer, letzte zwei bei 2,80 und 3,00 s), Stille, Einrasten bei 3,20 s, Herzschläge, Ende 4,90 s |
| `intro.js` | Komponente: `Intro.build(svgGroup, {monster}, TIMING)` und `Intro.set(t)`. Jeder Klick = Kartengrenze am Zeiger |
| `intro_sfx.py` → `sound/intro_sfx.wav` | Markensound: dunkle Mechanik-Klicks, Herzschlag, Stille, BOOM (Sub + Obertöne für Handy-Lautsprecher + Braam + Einrast-Klack) |
| `voice/line.wav` | „Lauf! Ein Monster ist ausgebrochen!“ (Basti Boom `VBhW9TV6mNHCxbcqSl17`, eleven_v3, Tags `[shouting] [panicked]`, stability 0.0, Pausen auf max. 0,25 s gekürzt mit `trimpause.py`; Nutzerwahl B, 2026-12-03), gilt für alle Folgen. Proben in `voice/proben/` |
| `voice/name_<MONSTER>.wav` | gesprochener Name pro Monster |
| `episode.json` | `{"monster":"GHOSTFACE","display":"Ghostface."}`, **nur das ändern** |
| `mix_intro.sh` | Stimme + Sound mischen (Stimme vorne, Sound per Sidechain darunter, -14 LUFS) |
| `render_intro.js` | `node render_intro.js full` → `intro_noaudio.mp4`; `stills <t…>` für Kontrollbilder |

Neue Folge: Monster in `episode.json` setzen (PENNYWISE, JASON, FREDDY, CHUCKY oder GHOSTFACE). Falls noch nicht vorhanden, `voice/name_<MONSTER>.wav` einmal vertonen. Dann `./mix_intro.sh` und `node render_intro.js full` ausführen und beides muxen.
Den Sound **nicht** neu erzeugen, sondern `sound/intro_sfx.wav` immer gleich verwenden.
In eine Episode einbauen: Die Story startet bei `TIMING.intro` (4,90 s). Die Szene ruft für `t < 4.9` `Intro.set(t)` auf, sonst die Story mit `t − 4.9`.
