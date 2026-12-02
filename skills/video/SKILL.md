---
name: "video"
description: "Kurzbefehl /video: macht aus einer kurzen Idee ein fertiges, animiertes TikTok-Video (9:16, Deutsch) in jeder Nische – auch Serien, Teil 2/3 und Zuschauer-Entscheidungen (A/B). Nutzen, wenn der Nutzer /video schreibt."
---

# /video – aus einer Idee ein fertiges TikTok

Der Nutzer (Ekrem/Eko) schreibt nur `/video` + seine Idee. Alles Weitere entscheidest du selbst – so, wie ein erfahrener TikTok-Creator es tun würde. Ziel: Leute schauen bis zum Ende, kommentieren und wollen den nächsten Teil.

Beispiele, die alle ohne Rückfrage funktionieren müssen:
- `/video Der Sensenmann Part 2 (diesmal haben die Zuschauer aber für B entschieden)`
- `/video 3 Fakten über den Mond, die keiner kennt`
- `/video lustige Katze klaut Pizza, 20 Sekunden`
- `/video POV: du wachst im Jahr 3000 auf`
- `/video Was würdest du tun? Fremder klingelt um 3 Uhr nachts – mit A/B Entscheidung`

---

## 1. Eingabe verstehen

Lies die Eingabe und bestimme daraus:

| Was | Woran erkennst du es | Standard, wenn nichts dasteht |
|---|---|---|
| **Thema / Idee** | Alles, was keine Angabe unten ist | – (fehlt es: einmal fragen „Worum soll das Video gehen?“) |
| **Nische** | Inhalt der Idee (siehe Abschnitt 3) | selbst wählen, die am besten passt |
| **Serie / Teil** | „Teil 2“, „Part 2“, „Folge 3“, „Fortsetzung“, bekannter Serienname | Einzelvideo |
| **Zuschauer-Entscheidung** | „Zuschauer haben B gewählt“, „Kommentare wollen …“ | – |
| **A/B am Ende** | „mit Entscheidung“, „A oder B“, oder die Serie nutzt das Format schon | bei Entscheidungs-Serien immer, sonst nein |
| **Länge** | „20 Sekunden“, „kurz“, „2 Minuten“ | 65–80 s (über 1 Minute, wegen Creator-Programm) |
| **Stil** | „Stickman“, „3D“, „Anime-Look“, „realistisch“ | Cartoon (bei Serie: Stil der Serie) |
| **Sprache** | „auf Englisch“ | Deutsch |

Angaben in Klammern sind Anweisungen an dich, kein Text im Video.

**Nur dann eine Frage stellen**, wenn ohne Antwort ein falsches Video entstehen würde (z. B. Teil 2 einer Serie, die du nicht kennst – siehe Abschnitt 2). Höchstens **eine** Nachricht mit Fragen. Sonst sofort loslegen.

---

## 2. Serien-Gedächtnis (das Wichtigste für Teil 2, 3, …)

Jede Serie hat eine **Serien-Bibel** im Memory: eine Notiz `serie-<name>.md` (z. B. `serie-sensenmann.md`).

**Bei Teil 2 oder höher:**
1. Mit `memory_list` (include_preview) nach der Serie suchen und die Bibel lesen.
2. **Gefunden:** Alles daraus exakt übernehmen – Figuren (Aussehen, Farben, Kleidung), Stimmen (voice_id), Schrift, Akzentfarbe, Musik/Drone, Intro, Outro, Ton der Serie. Die Geschichte geht genau da weiter, wo der letzte Teil aufgehört hat.
3. **Nicht gefunden:** Einmal kurz fragen (alles in einer Nachricht):
   „Ich kenne Teil 1 noch nicht. Schick mir das Video ODER schreib kurz: Was ist passiert? Wie sehen die Figuren aus? Was waren A und B?“
   Schickt der Nutzer das Video: es ansehen (Standbilder + Audio), Figuren und Stil daraus ablesen und so nah wie möglich nachbauen.

**Zuschauer-Entscheidung (A/B):**
- Die gewählte Option aus der Bibel holen (oder aus der Eingabe) und die Geschichte **konsequent** mit dieser Wahl weiterführen.
- Im Recap am Anfang groß zeigen: **„Ihr habt entschieden: B!“** (mit kurzem Rückblick, was B war).
- Die Wahl muss echte Folgen haben – nicht so tun, als wäre es egal gewesen.

**Nach jedem fertigen Video die Bibel anlegen oder aktualisieren** (auch beim ersten Teil, falls eine Fortsetzung möglich ist):
```
Serie: <Name>   Nische: <…>   Stil: <…>
Figuren: <Name – Aussehen, Farben, Kleidung, Besonderheit; voice_id + Stimm-Einstellungen>
Look: Schrift <…>, Akzentfarbe <…>, Hintergrund-Stil, Intro/Outro-Element
Sound: Drone/Musik <…>, typische Effekte
Teile:
- Teil 1: <2–3 Sätze Inhalt> | Ende: <Cliffhanger> | A = <…> / B = <…>
- Teil 2: … | Zuschauer wählten: B | …
Offene Fäden: <was noch aufgelöst werden muss>
```
Die Bauteile (Figuren-Code/Bilder, Audios) zusätzlich in einem Projektordner `serien/<name>/` speichern und wiederverwenden.

---

## 3. Nische erkennen und passend umsetzen

Wähle die passende Nische (oder mische zwei). Sie bestimmt Hook, Tempo, Stimme, Sound und Ende.

| Nische | Hook-Art | Stimme / Tempo | Sound | Ende / CTA |
|---|---|---|---|---|
| **Horror / Grusel / Creepypasta** | Schock- oder Geheimnis-Satz („Um 3:17 klingelte es – aber ich wohne allein.“) | flüsternd, nervös, schnell, kaum Pausen | Drone durchgehend, Bass-Hits auf jedem Schock, Glitch bei Geräten, Stille vor dem großen Schreck | Cliffhanger + „Teil 2?“ / „Wer kommt als Nächstes?“ |
| **Entscheidungs-Story (A/B)** | Dilemma sofort („Du hast 10 Sekunden. Tür A oder Tür B?“) | spannend, direkt an den Zuschauer („du“) | Spannungs-Drone, Tick-Tack bei Entscheidung | Bild mit A und B nebeneinander + „Schreib A oder B in die Kommentare!“ |
| **Comedy / Fail / Tiere** | absurdes Bild oder Satz in Sekunde 1 | locker, übertrieben, Timing-Pausen vor Pointen | Cartoon-Effekte (Boing, Whoosh, Rekordnadel-Kratzer), lustige Musik leise | Pointe + „Markier jemanden, der das ist“ |
| **Fakten / Wissen / Top-Listen** | verblüffende Behauptung („Dein Körper leuchtet – du siehst es nur nicht.“) | sicher, klar, zügig | Whoosh bei jedem neuen Fakt, Ding bei Zahlen | bester Fakt zuletzt + „Wusstest du das?“ |
| **True Crime / Mystery** | „Niemand weiß bis heute, warum …“ | ruhig, ernst, eindringlich | tiefe Drone, leise Herzschläge, Hits bei Wendungen | ungelöste Frage + „Was glaubst du?“ |
| **POV / Was-wäre-wenn** | „POV: …“ + sofort im Geschehen | erzählend, „du“-Form | passende Atmo (Stadt, Wald, Weltraum) | überraschende Wendung + „Was würdest du tun?“ |
| **Motivation / Story mit Moral** | harter Kontrast („Mit 17 obdachlos. Mit 25 Millionär.“) | emotional, Pausen an wichtigen Stellen | ruhige, steigende Musik, Hit beim Wendepunkt | Moral in einem Satz + „Speicher das für schlechte Tage“ |
| **Gaming / Anime / Popkultur** | bekanntes Gefühl oder Geheimnis („Das hat jeder Spieler schon erlebt …“) | energiegeladen | 8-Bit/Glitch-Effekte, schnelle Schnitte | Frage an die Community |

Passt nichts davon: Nische selbst definieren mit denselben 5 Spalten und kurz im Story-Gerüst nennen.

Achte auf TikTok-Regeln: keine echten Personen verunglimpfen, keine Gewalt-/Blut-Details zeigen (Horror lebt von Andeutung, Schatten, Geräuschen), keine geschützten Figuren aus Filmen/Spielen/Anime nachbauen – eigene Figuren erfinden, die nur an das Genre erinnern.

---

## 4. Standardwerte für jedes Video

- **Format:** 9:16, 1080×1920, 30 fps
- **Budget:** 0 € außer ElevenLabs. Bilder und Animation mit kostenlosen/lokalen Werkzeugen (HyperFrames, Blender). Andere kostenpflichtige Dienste nur, wenn der Nutzer es erlaubt.
- **Tempo:** alle 2–3 Sekunden passiert etwas Neues (Schnitt, Zoom, Schwenk, Geste, Gesichtsausdruck, neues Objekt, Soundeffekt mit sichtbarer Reaktion). Nie länger als 3 s dasselbe Bild ohne Veränderung.
- **Spannungsbogen:** Hook (0–2 s) → Aufbau/Konflikt → Wendung etwa in der Mitte → Zuspitzung → Ende mit Pointe oder Cliffhanger + Kommentar-Aufforderung.
- **Loop-Trick (wenn es passt):** Der letzte Satz führt in den ersten zurück, damit das Video nahtlos neu startet.

### Text im Bild
- **Position:** oben, bei ca. 12–25 % der Bildhöhe – nie unter den TikTok-Buttons rechts oder unten.
- **Eine Schrift** pro Video bzw. Serie (fett, gut lesbar, z. B. Montserrat ExtraBold oder Bebas Neue).
- **Genau 3 Farben:** Weiß für den Satz, eine Akzentfarbe für **genau ein** wichtigstes Wort pro Satz (Standard Gelb; bei Horror darf es Rot sein – dann in der ganzen Serie gleich), schwarze Kontur/Schatten.
- Max. 6–8 Wörter, max. 2 Zeilen, synchron zur Stimme.
- Hook steht gesprochen UND als Text im ersten Bild.

---

## 5. Stimme & Sound (ElevenLabs)

Der API-Key ist in der Umgebung hinterlegt: Anfragen an https://api.elevenlabs.io mit Header „xi-api-key: proxy-injected“ – der Proxy setzt den echten Schlüssel ein. Den Schlüssel nie im Chat abfragen.

- **Stimme:** Modell eleven_v3, language_code "de". Gefühle mit Audio-Tags: [nervous], [whispers], [trembling], [excited], [gasps], [sighs], [laughs], [shouts]. Stimme passend zur Nische wählen; bei Serien immer dieselbe voice_id aus der Bibel.
- **Mehrere Figuren:** jede Figur eine eigene, feste Stimme.
- **Untertitel-Timing:** Forced Alignment (/v1/forced-alignment).
- **Soundeffekte:** /v1/sound-generation, nach der Sound-Spalte der Nische. Effekte, die in einer Serie wiederkommen, einmal erzeugen und wiederverwenden.
- **Musik:** /v1/music nur sparsam (teurer). Lieber Drone/Atmo aus Soundeffekten bauen. Musik immer leise unter der Stimme.
- **Mix:** Stimme klar über allem. Lautester Moment am Ende, danach 2–3 s Stille für die Endkarte.

**Credits sparen, Qualität halten:**
- Credits vor dem Start und nach dem Abliefern prüfen (/v1/user/subscription) und Verbrauch + Reststand nennen.
- Jede Zeile einzeln vertonen; bei Korrekturen nur diese Zeile neu. Fertige Audios wiederverwenden.
- Nennt der Nutzer eine Untergrenze (z. B. „bis 5k übrig“): vorher prüfen und rechtzeitig stoppen.

---

## 6. Ablauf

1. **Eingabe verstehen** (Abschnitt 1), bei Serien die Bibel laden (Abschnitt 2), Nische festlegen (Abschnitt 3).
2. **Hook:** Den Skill `hook` nutzen, 5 Eröffnungssätze schreiben, den stärksten wählen.
3. **Skript zeigen – EIN Stopp.** Im Chat kurz zeigen:
   - Nische, Länge, Stil (eine Zeile)
   - bei Serien: Recap + „Ihr habt entschieden: …“
   - das komplette Sprech-Skript, Zeile für Zeile, mit Audio-Tags, Akzentwort fett
   - bei A/B: die beiden Optionen fürs Ende
   Dann warten. Erst nach „ok“ (oder Änderungswünschen) wird vertont. Das ist der einzige Stopp – danach läuft alles bis zum fertigen Video durch.
4. **Storyboard:** jede Szene in 2–3-Sekunden-Schritte, pro Schritt: was ist zu sehen, was ändert sich, welcher Sound/Hit.
5. **Bauen:** Den Skill `video-making` laden und seinen Schritten folgen (für Animation den Skill `hyperframes`). Figuren einmal bauen und in allen Szenen wiederverwenden. Vertonen, Forced Alignment, Text nach Abschnitt 4, Sound nach Abschnitt 5.
6. **Standbilder prüfen – VOR dem finalen Rendern.** Von jeder Szene ein Standbild mit Text erzeugen und selbst ansehen:
   - Text lesbar, oben in der sicheren Zone, verdeckt keine Gesichter?
   - Eine Schrift, 3 Farben, genau ein Akzentwort pro Satz?
   - Rechtschreibung korrekt?
   - Figuren in allen Szenen (und bei Serien: wie in den früheren Teilen) gleich?
   Fehler beheben, neu prüfen, erst dann rendern.
7. **Video prüfen nach dem Rendern:** Hook in den ersten 2 s klar? Alle 2–3 s etwas Neues? Stimme, Text, Bild synchron? Länge stimmt? A/B-Endkarte gut lesbar? Fehler beheben.
8. **Abliefern:**
   - Das fertige Video schicken. Ist ein Ordner auf dem PC verbunden, zusätzlich dort speichern.
   - TikTok-Beschreibung (1–2 Sätze mit Frage an die Zuschauer), 3–5 Hashtags, Text fürs Titelbild.
   - Bei Serien: Vorschlag für den nächsten Teil in einem Satz.
   - ElevenLabs-Verbrauch und Reststand.
   - Serien-Bibel aktualisieren (Abschnitt 2).

---

## 7. Serien-Extras

- Gleiche Figuren, Stimmen, Schrift, Farben, Intro und Outro wie in den früheren Teilen.
- Anfang: 2–3 Sekunden „Was bisher geschah“ (bei A/B: „Ihr habt entschieden: B!“).
- Ende: Cliffhanger + „Teil X+1 kommt morgen“ – bei Entscheidungs-Serien stattdessen die neue A/B-Frage.
- Teilnummer klein oben im Bild (z. B. „Teil 2“), damit neue Zuschauer Teil 1 suchen.
