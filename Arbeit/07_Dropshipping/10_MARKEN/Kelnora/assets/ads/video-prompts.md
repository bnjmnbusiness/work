# Higgsfield-Prompts — KELNORA

*Angelegt 2026-08-05 · Format nach den fünf Referenzvideos des Inhabers (WhatsApp, 05.08.2026)*
*Überarbeitet 2026-08-05: durchgehend weibliche Person, Gelnägel, Continuity zwischen beiden Clips*
⛔ **Diese Datei geht nie nach `website/`.**

---

## Die Formel aus den Referenzvideos

Die fünf Videodateien wurden zerlegt und Frame für Frame angesehen. Alle sind identisch gebaut:

| | **Clip 1 — Problem** | **Clip 2 — Lösung** |
|---|---|---|
| Kamera | POV von schräg oben, Ich-Perspektive | **exakt dieselbe Position** |
| Person | nur Hände/Füße, kein Gesicht | **dieselbe Person, dieselben Hände** |
| Raum | echtes Schlafzimmer, zerknautschte Bettwäsche | **derselbe Raum**, jetzt geordnet |
| Licht | Fensterlicht, leicht überbelichtet, kein Colorgrading | gleich |
| Text | weiß, fett, schwarze Kontur, mittig, 🤢 | dieselbe Optik, 🤩 oder Bullets ✅ |

**Der Mechanismus ist der Bildreim.** Er funktioniert nur, wenn **wirklich alles gleich bleibt**
außer dem Zustand. Ändert sich die Nagelfarbe oder die Person, zerfällt das Video in zwei
Aufnahmen, die nichts miteinander zu tun haben.

---

# 🔒 Der Charakter-Block — wortgleich in BEIDE Prompts

**Das ist der wichtigste Teil dieser Datei.** Zwei Generierungen sind zwei voneinander
unabhängige Würfe. Was nicht ausgeschrieben ist, erfindet das Modell jedes Mal neu — Nagelfarbe,
Nagelform, Hautton, Haarfarbe, Raum. Deshalb steht dieser Block **identisch, Wort für Wort, in
Clip 1 und Clip 2**. Nicht umformulieren, nicht kürzen.

```
CHARACTER — identical in both clips, do not change anything:
A woman in her late twenties, slim build, fair skin with warm undertone,
shoulder-length dark blonde hair loosely tied back. Long almond-shaped gel nails
in a soft nude-beige shade, glossy finish, identical on both hands.
No rings, no bracelets, no watch, no nail art, no tattoos.
Face stays out of frame at all times, framing stays on hands, arms, legs and body.
```

**Warum kein Gesicht:** Gesichter driften zwischen zwei Generierungen am stärksten — dieselbe
Frau sieht im zweiten Clip aus wie ihre Cousine, und der Bildreim ist hin. Dazu kommt die
rechtliche Seite: Eine KI-Person, die das Produkt begeistert vorführt, ist eine erfundene
Bewertung (Anh. Nr. 23b UWG). Hände, Füße und Körper genügen völlig — genau so machen es deine
fünf Referenzvideos auch.

⚠️ **„Keine Ringe, keine Uhr" steht dort mit Absicht.** Jedes zusätzliche Detail ist eine
weitere Sache, die zwischen Clip 1 und Clip 2 wandern kann.

## 🔒 Der Continuity-Block — ebenfalls wortgleich in beide Prompts

```
CONTINUITY — identical in both clips, do not change anything:
Same woman, same hands, same gel nails in the same nude-beige shade, same hair,
same room, same time of day, same soft daylight coming from the left,
same camera height and same camera angle. Only the situation changes.
```

## 🔑 Und der eine Handgriff, der mehr bringt als jeder Prompt

**Nimm das letzte Bild von Clip 1 als Startbild von Clip 2.** Higgsfield hat dafür
Start-/End-Frame (ab der mittleren Tarifstufe). Damit ist Raum, Licht, Hautton und Nagelfarbe
nicht mehr *beschrieben*, sondern *festgelegt* — das Modell kann gar nicht mehr abweichen.

**Reihenfolge:**
1. Clip 1 generieren, bis er sitzt.
2. Letztes Bild exportieren.
3. Clip 2 als **Product-to-Video mit diesem Bild als Startframe** + Produktfoto als Referenz.

Ohne diese Funktion: beide Blöcke oben wortgleich einsetzen und notfalls mehrere Versuche
fahren, bis die Nägel passen. **Nicht ausbessern — verwerfen und neu.**

---

## ⛔ Die Grenze beim Text — kurz und einmal

Das **Bild** darf zeigen, dass ihr kalt ist: nackte Füße auf Fliesen, eingezogene Zehen, Arme um
den Körper geschlungen. Das ist Situationsdarstellung und völlig in Ordnung.

Der **Text** ist die andere Sache. „Hält dich warm", „nie wieder kalte Füße", „spart Heizkosten"
sind Wirkungsaussagen und nach Verbot 4 (`CLAUDE.md`) unzulässig — bei Textilien, die niemand von
uns in der Hand hatte, auch inhaltlich geraten.

✅ **Was funktioniert, ohne etwas zu versprechen:** Situation und Produkteigenschaft nebeneinander
stellen und den Zuschauer selbst schließen lassen.

| ⛔ statt | ✅ so |
|---|---|
| „Nie wieder kalte Füße" | **„Kalter Boden. Dicke Sohle."** |
| „Hält dich den Abend warm" | **„Dick gefüttert. Kapuze dran."** |
| „Wärmt besser als zwei Hosen" | **„Zwei Hosen. Oder eine gefütterte."** |

Beides sind Tatsachen, nichts ist behauptet — und die Botschaft kommt trotzdem an.
Weitere harte Grenzen: keine Faserangabe, **keine Größe bei den Hausschuhen**, „blickdicht" nicht
bei den Leggings, keine fremden Marken/Logos, kein Streichpreis, kein Countdown.

✅ **AI Act Art. 50:** Kennzeichnung über den Plattform-Schalter (TikTok „KI-generierte Inhalte",
Instagram „KI-Info") — kostet keinen Hashtag-Platz.

---

## 🔑 Zwei Clips, zwei Verfahren

| | Verfahren |
|---|---|
| **Clip 1 (Problem)** | **Text-to-Video** — kein Produkt im Bild, nichts kann falsch generiert werden. Günstiges Modell, viele Versuche |
| **Clip 2 (Lösung)** | ⛔ **zwingend Product-to-Video** mit dem echten Foto aus `website/img/` |

⚠️ **Den deutschen Text nie vom Modell schreiben lassen.** Overlays kommen in CapCut.

### Negativ-Block — hängt an JEDEN Prompt

```
No music, no audio, no voice, no speech, no dialogue, no sound effects, completely silent.
No text, no captions, no subtitles, no titles, no numbers, no watermark.
No logos, no brand marks. No face visible.
```

---
---

# 1 · CLOUD-HAUSSCHUHE — 34,95 € ⭐ Startprodukt

*Höchster Gewinn je Bestellung (15,76 €), als Duo 31,25 €.*
**Eingabebild Clip 2: `website/img/index-3.jpg`**

### Videobeschreibung
Früher Morgen. Sie steht barfuß auf kalten Fliesen in der Küche, die Zehen krallen sich ein, sie
verlagert das Gewicht von einem Fuß auf den anderen und stellt einen Fuß auf den Spann des
anderen. Kurz, unbequem, jeder kennt das. **Schnitt.** Gleicher Boden, gleiche Kamera, gleiche
Nägel: Die Füße gleiten in die Plüsch-Hausschuhe, die Zehen sinken sichtbar in die Fütterung
ein, das Gewicht wird ruhig. Vier entspannte Schritte. Am Ende hebt sich ein Fuß kurz, sodass
die profilierte Sohle im Bild ist.

**Der Kontrast ist der Boden, nicht die Temperatur** — hart und kahl gegen dick und weich. Das
ist zeigbar und braucht kein Versprechen.

⛔ **In keinem Frame und in keinem Overlay eine Größe nennen.**

### Clip 1 — Text-to-Video, ~8 s
```
CHARACTER — identical in both clips, do not change anything:
A woman in her late twenties, slim build, fair skin with warm undertone,
shoulder-length dark blonde hair loosely tied back. Long almond-shaped gel nails
in a soft nude-beige shade, glossy finish, identical on both hands.
No rings, no bracelets, no watch, no nail art, no tattoos.
Face stays out of frame at all times, framing stays on hands, arms, legs and body.

CONTINUITY — identical in both clips, do not change anything:
Same woman, same hands, same gel nails in the same nude-beige shade, same hair,
same room, same time of day, same soft daylight coming from the left,
same camera height and same camera angle. Only the situation changes.

SCENE:
Early morning in a plain German kitchen. Camera looks down at her own bare feet
on cold light grey tiles, first person POV from chest height. She wears an
oversized sleep shirt, bare legs. Her toes curl up against the cold tiles, she
shifts her weight from one foot to the other, then places one bare foot on top
of the other for a moment. She takes two quick uncomfortable steps and stops.
Shot on a smartphone, vertical 9:16, handheld with subtle natural shake, soft
window daylight from the left, slightly overexposed, no color grading,
natural amateur look.
No music, no audio, no voice, no speech, no dialogue, no sound effects, completely silent.
No text, no captions, no subtitles, no titles, no numbers, no watermark.
No logos, no brand marks. No face visible.
```
**Text im Video:** `Fliesen um 7 Uhr 🤢`

### Clip 2 — Product-to-Video, Eingabe `index-3.jpg`, ~8 s
```
CHARACTER — identical in both clips, do not change anything:
A woman in her late twenties, slim build, fair skin with warm undertone,
shoulder-length dark blonde hair loosely tied back. Long almond-shaped gel nails
in a soft nude-beige shade, glossy finish, identical on both hands.
No rings, no bracelets, no watch, no nail art, no tattoos.
Face stays out of frame at all times, framing stays on hands, arms, legs and body.

CONTINUITY — identical in both clips, do not change anything:
Same woman, same hands, same gel nails in the same nude-beige shade, same hair,
same room, same time of day, same soft daylight coming from the left,
same camera height and same camera angle. Only the situation changes.

SCENE:
Use the uploaded slippers exactly as shown. Do not change their shape, colour,
plush texture, seams or sole. Same kitchen, same grey tiles, same camera height
and angle as the previous clip, same oversized sleep shirt. Her bare feet slide
into the plush slippers one after the other, her toes visibly sink into the soft
lining. Her weight settles, the posture relaxes. She takes four calm, steady
steps across the tiles. At the end she lifts one foot briefly so the profiled
sole is clearly visible, then sets it down.
Shot on a smartphone, vertical 9:16, handheld with subtle natural shake, soft
window daylight from the left, slightly overexposed, no color grading,
natural amateur look.
No music, no audio, no voice, no speech, no dialogue, no sound effects, completely silent.
No text, no captions, no subtitles, no titles, no numbers, no watermark.
No logos, no brand marks. No face visible.
```
**Text im Video:** `Kalter Boden. Dicke Sohle. 🤩`
**Hashtags (5):** `#hausschuhe #plüschhausschuhe #cozyhome #feierabend #kelnora`

### Variante Duo *(treibt den 10-€-Rabatt ab 2 Artikeln)*
Zwei Paar Hausschuhe nebeneinander vor dem Sofa, ihre Füße und ein zweites Paar Füße schlüpfen
gleichzeitig hinein. Charakter-Block unverändert lassen, nur eine zweite Person ergänzen.
**Text:** `Zwei Paar. 10 € weniger. 🤩`
**Hashtags (5):** `#hausschuhe #kuschelsocken #wohnzimmer #zuzweit #kelnora`

---
---

# 2 · BLANKET HOODIE — 44,95 €

**Eingabebild Clip 2: `website/img/index-2.jpg`**
⚠️ Trägt zum regulären Einkaufspreis **−0,03 €** Gewinn. Bis die Preisentscheidung fällt, bringt
das Video Aufrufe, aber kein Geld (`20_produkte.md`).

### Videobeschreibung
Abends auf dem Sofa, sie sitzt im dünnen Longsleeve. Sie zieht eine Wolldecke über die Schultern
— die rutscht sofort wieder herunter. Zweiter Versuch, sie rutscht wieder. Sie schlingt die Arme
um sich und gibt auf. **Schnitt.** Gleiches Sofa, gleiche Lampe, gleiche Nägel: Sie zieht den
Hoodie in einer Bewegung über den Kopf, streicht ihn glatt, schiebt beide Hände in die
Bauchtasche und lehnt sich zurück. Nichts rutscht mehr, sie wird ganz still.

Das ist wörtlich die Positionierung der Marke — „Eine Decke rutscht, ein Pullover wärmt nicht
genug" — und rein mechanisch: **die Decke rutscht, das Kleidungsstück nicht.**

### Clip 1 — Text-to-Video, ~8 s
```
CHARACTER — identical in both clips, do not change anything:
A woman in her late twenties, slim build, fair skin with warm undertone,
shoulder-length dark blonde hair loosely tied back. Long almond-shaped gel nails
in a soft nude-beige shade, glossy finish, identical on both hands.
No rings, no bracelets, no watch, no nail art, no tattoos.
Face stays out of frame at all times, framing stays on hands, arms, legs and body.

CONTINUITY — identical in both clips, do not change anything:
Same woman, same hands, same gel nails in the same nude-beige shade, same hair,
same room, same time of day, same soft daylight coming from the left,
same camera height and same camera angle. Only the situation changes.

SCENE:
Evening in a real German living room, a warm floor lamp in the background, a
plain mug on the coffee table. She sits on a grey fabric sofa wearing a thin
long-sleeve top. Camera looks down at her lap and shoulders, first person POV.
She pulls a large knitted blanket up over her shoulders with both hands, it
slides straight back down. She pulls it up a second time, it slips off again.
She wraps her arms around herself and gives up, hands drop into her lap.
Shot on a smartphone, vertical 9:16, handheld with subtle natural shake, soft
daylight from the left mixed with warm lamp light, slightly overexposed,
no color grading, natural amateur look.
No music, no audio, no voice, no speech, no dialogue, no sound effects, completely silent.
No text, no captions, no subtitles, no titles, no numbers, no watermark.
No logos, no brand marks. No face visible.
```
**Text im Video:** `Die Decke rutscht. Immer. 🤢`

### Clip 2 — Product-to-Video, Eingabe `index-2.jpg`, ~8 s
```
CHARACTER — identical in both clips, do not change anything:
A woman in her late twenties, slim build, fair skin with warm undertone,
shoulder-length dark blonde hair loosely tied back. Long almond-shaped gel nails
in a soft nude-beige shade, glossy finish, identical on both hands.
No rings, no bracelets, no watch, no nail art, no tattoos.
Face stays out of frame at all times, framing stays on hands, arms, legs and body.

CONTINUITY — identical in both clips, do not change anything:
Same woman, same hands, same gel nails in the same nude-beige shade, same hair,
same room, same time of day, same soft daylight coming from the left,
same camera height and same camera angle. Only the situation changes.

SCENE:
Use the uploaded hooded blanket garment exactly as shown. Do not change its
shape, colour, seams, hood or front pocket. Same grey sofa, same living room,
same lamp, same camera height and angle as the previous clip. She pulls the
oversized garment down over her head and shoulders in one calm movement, smooths
it down over her body with both hands, then slides both hands into the large
front pocket. Nothing slips. She leans back into the sofa and goes completely
still at the end.
Shot on a smartphone, vertical 9:16, handheld with subtle natural shake, soft
daylight from the left mixed with warm lamp light, slightly overexposed,
no color grading, natural amateur look.
No music, no audio, no voice, no speech, no dialogue, no sound effects, completely silent.
No text, no captions, no subtitles, no titles, no numbers, no watermark.
No logos, no brand marks. No face visible.
```
**Text im Video:** `Dick gefüttert. Bleibt liegen. 🤩`
**Hashtags (5):** `#blankethoodie #kuscheldecke #sofaabend #cozyhome #kelnora`

### Variante Duo
⚠️ Erst produzieren, wenn `KUSCHELDUO` im Shopify-Admin bestätigt ist.
**Text:** `Zwei für 79,90 € 🤩` · **Hashtags:** `#blankethoodie #kuscheldecke #zuzweit #gemütlich #kelnora`

---
---

# 3 · WINTERHAUT THERMO-LEGGINGS — 24,95 €

**Eingabebild Clip 2: `website/img/index-4.jpg`**
⛔ **„blickdicht" darf nicht in den Text** — in der Umkleide in zwei Sekunden widerlegbar.

### Videobeschreibung
Sie sitzt auf der Bettkante in einer dünnen Leggings und reibt sich mit beiden Händen über die
Schienbeine. Dann zieht sie eine zweite Leggings darüber — der Stoff staut sich am Knie und am
Knöchel, sie zupft ihn zweimal glatt, er wirft sofort neue Falten. Die Beine wirken dick und
unbequem. **Schnitt.** Gleiches Bett, gleiche Kamera, gleiche Nägel: **eine** Leggings, in einer
Bewegung hochgezogen, eine flache Hand streicht am Oberschenkel herunter — der Stoff liegt
glatt. Sie schlägt den breiten Bund einmal um und steht auf.

**Das Zwiebelproblem ist rein mechanisch** und voll zeigbar: zwei Lagen tragen auf, eine nicht.

### Clip 1 — Text-to-Video, ~8 s
```
CHARACTER — identical in both clips, do not change anything:
A woman in her late twenties, slim build, fair skin with warm undertone,
shoulder-length dark blonde hair loosely tied back. Long almond-shaped gel nails
in a soft nude-beige shade, glossy finish, identical on both hands.
No rings, no bracelets, no watch, no nail art, no tattoos.
Face stays out of frame at all times, framing stays on hands, arms, legs and body.

CONTINUITY — identical in both clips, do not change anything:
Same woman, same hands, same gel nails in the same nude-beige shade, same hair,
same room, same time of day, same soft daylight coming from the left,
same camera height and same camera angle. Only the situation changes.

SCENE:
A real German bedroom on a grey winter morning. She sits on the edge of the bed
wearing a thin pair of leggings. Camera looks down at her own legs, first person
POV. She rubs both hands up and down her shins twice. Then she pulls a second
pair of thick leggings over the first pair. The fabric bunches up at the knee
and at the ankle, she tugs at it twice with both hands to smooth it out, it
wrinkles again immediately. Her legs look bulky and uncomfortable.
Shot on a smartphone, vertical 9:16, handheld with subtle natural shake, soft
window daylight from the left, slightly overexposed, no color grading,
natural amateur look.
No music, no audio, no voice, no speech, no dialogue, no sound effects, completely silent.
No text, no captions, no subtitles, no titles, no numbers, no watermark.
No logos, no brand marks. No face visible.
```
**Text im Video:** `Zwei Hosen übereinander 🤢`

### Clip 2 — Product-to-Video, Eingabe `index-4.jpg`, ~8 s
```
CHARACTER — identical in both clips, do not change anything:
A woman in her late twenties, slim build, fair skin with warm undertone,
shoulder-length dark blonde hair loosely tied back. Long almond-shaped gel nails
in a soft nude-beige shade, glossy finish, identical on both hands.
No rings, no bracelets, no watch, no nail art, no tattoos.
Face stays out of frame at all times, framing stays on hands, arms, legs and body.

CONTINUITY — identical in both clips, do not change anything:
Same woman, same hands, same gel nails in the same nude-beige shade, same hair,
same room, same time of day, same soft daylight coming from the left,
same camera height and same camera angle. Only the situation changes.

SCENE:
Use the uploaded leggings exactly as shown. Do not change their colour, seams,
waistband or surface texture. Same bedroom, same edge of the bed, same camera
height and angle as the previous clip. She pulls on one single pair of leggings
in one smooth movement, then runs a flat palm down her thigh — the fabric lies
completely smooth, no bunching anywhere. She folds the wide waistband over once
with both hands. Then she stands up and her legs move freely.
Shot on a smartphone, vertical 9:16, handheld with subtle natural shake, soft
window daylight from the left, slightly overexposed, no color grading,
natural amateur look.
No music, no audio, no voice, no speech, no dialogue, no sound effects, completely silent.
No text, no captions, no subtitles, no titles, no numbers, no watermark.
No logos, no brand marks. No face visible.
```
**Text im Video:** `Eine gefütterte reicht 🤩`
**Hashtags (5):** `#thermoleggings #leggings #wintermode #outfitidee #kelnora`

### Variante Duo *(hebt das schwächste Einzelprodukt von 8,63 € auf 16,99 € Gewinn)*
**Text:** `Zwei Farben. 10 € weniger. 🤩` · **Hashtags:** `#thermoleggings #leggings #herbstoutfit #zuzweit #kelnora`

---
---

# 4 · FEIERABEND PLÜSCH-PYJAMA — 49,95 €

**Eingabebild Clip 2: `website/img/index-5.jpg`**

### Videobeschreibung
Abends. Sie zieht eine Schublade auf, darin ein Haufen ausgeleierter Schlafsachen. Sie hebt ein
verwaschenes T-Shirt hoch, dreht es einmal — der Kragen hängt aus, ein kleines Loch. Sie lässt
es zurückfallen und schiebt die Schublade zu. **Schnitt.** Gleiche Schublade, gleiche Kamera,
gleiche Nägel: Sie hebt das ordentlich gefaltete zweiteilige Set heraus, faltet das Oberteil
einmal auf und legt es flach aufs Bett, die Hose daneben. Eine Hand streicht langsam über den
Flor, die Finger drücken kurz hinein und lassen wieder los.

**Der Kontrast ist optisch, nicht thermisch:** ausgeleiert gegen dick und ordentlich.

### Clip 1 — Text-to-Video, ~8 s
```
CHARACTER — identical in both clips, do not change anything:
A woman in her late twenties, slim build, fair skin with warm undertone,
shoulder-length dark blonde hair loosely tied back. Long almond-shaped gel nails
in a soft nude-beige shade, glossy finish, identical on both hands.
No rings, no bracelets, no watch, no nail art, no tattoos.
Face stays out of frame at all times, framing stays on hands, arms, legs and body.

CONTINUITY — identical in both clips, do not change anything:
Same woman, same hands, same gel nails in the same nude-beige shade, same hair,
same room, same time of day, same soft daylight coming from the left,
same camera height and same camera angle. Only the situation changes.

SCENE:
Evening in a real German bedroom. She opens a wardrobe drawer and digs through a
pile of worn-out sleepwear: a stretched-out faded T-shirt with a small hole, old
jogging bottoms with a frayed waistband. Camera looks down into the drawer, first
person POV. She lifts the T-shirt up with both hands and turns it around once,
the collar hangs loose and misshapen. She drops it back into the drawer and
pushes the drawer shut.
Shot on a smartphone, vertical 9:16, handheld with subtle natural shake, soft
window daylight from the left, slightly overexposed, no color grading,
natural amateur look.
No music, no audio, no voice, no speech, no dialogue, no sound effects, completely silent.
No text, no captions, no subtitles, no titles, no numbers, no watermark.
No logos, no brand marks. No face visible.
```
**Text im Video:** `Womit du schläfst 2015 🤢`

### Clip 2 — Product-to-Video, Eingabe `index-5.jpg`, ~8 s
```
CHARACTER — identical in both clips, do not change anything:
A woman in her late twenties, slim build, fair skin with warm undertone,
shoulder-length dark blonde hair loosely tied back. Long almond-shaped gel nails
in a soft nude-beige shade, glossy finish, identical on both hands.
No rings, no bracelets, no watch, no nail art, no tattoos.
Face stays out of frame at all times, framing stays on hands, arms, legs and body.

CONTINUITY — identical in both clips, do not change anything:
Same woman, same hands, same gel nails in the same nude-beige shade, same hair,
same room, same time of day, same soft daylight coming from the left,
same camera height and same camera angle. Only the situation changes.

SCENE:
Use the uploaded two-piece pyjama set exactly as shown. Do not change its colour,
plush texture, buttons, collar or proportions. Same bedroom, same drawer, same
camera height and angle as the previous clip. She lifts the neatly folded set out
of the drawer with both hands, unfolds the top once and lays it flat on the bed,
then places the trousers next to it. Her hand strokes slowly across the plush
surface, her fingers press into it briefly and let go. Calm and unhurried.
Shot on a smartphone, vertical 9:16, handheld with subtle natural shake, soft
window daylight from the left, slightly overexposed, no color grading,
natural amateur look.
No music, no audio, no voice, no speech, no dialogue, no sound effects, completely silent.
No text, no captions, no subtitles, no titles, no numbers, no watermark.
No logos, no brand marks. No face visible.
```
**Text im Video:** `Womit du schläfst Heute 🤩`
**Hashtags (5):** `#schlafanzug #pyjamaset #loungewear #cozyhome #kelnora`

⚠️ **Nicht bewerben:** „Einheitsgröße bis ca. 1,75 m". Unschärfste Passform im Sortiment beim
höchsten Preis.

---
---

# 5 · STREIFLICHT SATIN-PYJAMA — 39,95 €

**Eingabebild Clip 2: `website/img/index-6.jpg`**

### ⚠️ Bei diesem einen Produkt funktioniert kalt → warm nicht

Die Produktseite sagt selbst: *„leicht und fließend – nichts für den tiefen Winter."* Ein Video,
das Frieren zeigt und diesen Pyjama als Antwort anbietet, würde das Gegenteil dessen behaupten,
was auf der Seite steht — und die Kundin merkt es beim Auspacken.

➡️ **Der ehrliche Angle ist ein anderer: der Schlafanzug, in dem man die Tür aufmachen kann.**
Rein ästhetisch, voll belegbar, und er trifft genau die Zielgruppe.

### Videobeschreibung
Morgens, es klingelt an der Tür. Der Blick geht an ihr herunter: fleckiges Übergröße-T-Shirt,
unpassende Shorts. Sie greift hastig eine Strickjacke vom Haken und hält sie vor den Körper —
dann Zögern, die Hände halten inne. **Schnitt.** Gleiche Wohnung, gleicher Flur, gleiche Nägel:
Sie schließt ruhig die oberen zwei Knöpfe des Pyjama-Oberteils, streicht den Kragen mit zwei
Fingern glatt, richtet den Ärmel — und greift ohne Zögern zur Türklinke.

### Clip 1 — Text-to-Video, ~8 s
```
CHARACTER — identical in both clips, do not change anything:
A woman in her late twenties, slim build, fair skin with warm undertone,
shoulder-length dark blonde hair loosely tied back. Long almond-shaped gel nails
in a soft nude-beige shade, glossy finish, identical on both hands.
No rings, no bracelets, no watch, no nail art, no tattoos.
Face stays out of frame at all times, framing stays on hands, arms, legs and body.

CONTINUITY — identical in both clips, do not change anything:
Same woman, same hands, same gel nails in the same nude-beige shade, same hair,
same room, same time of day, same soft daylight coming from the left,
same camera height and same camera angle. Only the situation changes.

SCENE:
Morning in a real German flat, plain hallway with a coat hook. She looks down at
what she is wearing: a stained oversized T-shirt and mismatched shorts. Camera
looks down her own body, first person POV. She hastily grabs a cardigan from the
coat hook with one hand and holds it up in front of her body. Then hesitation —
both hands stop and hold still.
Shot on a smartphone, vertical 9:16, handheld with subtle natural shake, soft
window daylight from the left, slightly overexposed, no color grading,
natural amateur look.
No music, no audio, no voice, no speech, no dialogue, no sound effects, completely silent.
No text, no captions, no subtitles, no titles, no numbers, no watermark.
No logos, no brand marks. No face visible.
```
**Text im Video:** `Wenn es klingelt 🤢`

### Clip 2 — Product-to-Video, Eingabe `index-6.jpg`, ~8 s
```
CHARACTER — identical in both clips, do not change anything:
A woman in her late twenties, slim build, fair skin with warm undertone,
shoulder-length dark blonde hair loosely tied back. Long almond-shaped gel nails
in a soft nude-beige shade, glossy finish, identical on both hands.
No rings, no bracelets, no watch, no nail art, no tattoos.
Face stays out of frame at all times, framing stays on hands, arms, legs and body.

CONTINUITY — identical in both clips, do not change anything:
Same woman, same hands, same gel nails in the same nude-beige shade, same hair,
same room, same time of day, same soft daylight coming from the left,
same camera height and same camera angle. Only the situation changes.

SCENE:
Use the uploaded striped pyjama set exactly as shown. Do not change its colour,
stripe pattern, buttons, collar or piping. Same flat, same hallway, same coat
hook, same camera height and angle as the previous clip. She calmly closes the
top two buttons of the pyjama shirt with both hands, smooths the collar flat
with two fingers, straightens one sleeve, then reaches for the door handle
without hesitation. The fabric catches the light and moves fluidly.
Shot on a smartphone, vertical 9:16, handheld with subtle natural shake, soft
window daylight from the left, slightly overexposed, no color grading,
natural amateur look.
No music, no audio, no voice, no speech, no dialogue, no sound effects, completely silent.
No text, no captions, no subtitles, no titles, no numbers, no watermark.
No logos, no brand marks. No face visible.
```
**Text im Video:** `Oder du machst einfach auf 🤩`
**Hashtags (5):** `#satinpyjama #schlafanzug #loungewear #homewear #kelnora`

---
---

# 6 · Kuscheldecke · Nackenkissen · Kuschelsocken — ⛔ noch keine Videos

Kein Shopify-Produkt, kein Lieferant, kein Foto. Ohne Produktbild ist Product-to-Video
unmöglich. **Erst nach Beschaffung.**

---

## Abnahme je Video — die vier Fragen

Bevor ein Video hochgeht, beide Clips nebeneinander legen:

1. **Sind es dieselben Nägel?** Farbe, Länge, Form. Das ist der Punkt, der am häufigsten kippt.
2. **Ist es derselbe Raum?** Boden, Wand, Lichtrichtung, Tageszeit.
3. **Stimmt das Produkt mit dem Foto überein?** Farbe, Nähte, Tasche, Sohle, Streifenverlauf.
   **Bei Abweichung verwerfen, nicht ausbessern.**
4. **Ist irgendwo ein fremdes Logo hineingerutscht?** KI setzt sie gern von selbst auf Tassen,
   Möbel und Kleidung.

## 🎬 Produktion mit Seedance 2.0 — der konkrete Ablauf

*Stand 05.08.2026: Im Konto ist nur **Seedance 2.0** verfügbar, kein Kling.*
**Das ändert die Arbeitsweise, nicht die Prompts.** Seedance ist pro Generierung 2,5–6× teurer
als Kling — „mal schauen was rauskommt" verbrennt hier ein Monatskontingent.

### Schritt 0 — drei Dinge im eigenen Konto nachsehen, bevor irgendetwas generiert wird

| Nachsehen | Warum es die Vorgehensweise ändert |
|---|---|
| Welche Seedance-Stufen wählbar sind: **Fast 720p / 720p / 1080p / 4K** | Fast 720p ist die günstigste und die einzige, in der man testen kann |
| Welche **Cliplängen** wählbar sind (5 s / 10 s / frei) | 5 s statt 10 s halbiert jede Rechnung unten |
| Ob **Bild-Eingabe** (Image-to-Video) und **Start-/End-Frame** verfügbar sind | Start-/End-Frame gibt es laut Higgsfield-Doku **erst ab der mittleren Tarifstufe** — davon hängt ab, wie die Continuity gelöst wird |

⚠️ **Und eine Testgenerierung, bevor Kredite in Serie fließen:** Ob eine über Seedance erzeugte
Datei ein ByteDance-eigenes Wasserzeichen trägt, ist bis heute `[OFFEN]`. Higgsfield sagt „kein
Wasserzeichen auf bezahlten Tarifen" — das gilt für Higgsfield, nicht zwingend für das
dahinterliegende Modell. **Einmal 5 s generieren, Vollbild ansehen, Ecken prüfen.**

### Die Kreditrechnung — ehrlich gerechnet

Sätze je **5 Sekunden** (mehrfach bestätigt):
**Fast 720p 17 · 720p 22 · 1080p 45 · 4K 110**

| Ein fertiges Video (2 Clips) | 2 × 5 s | 2 × 10 s |
|---|---|---|
| **Seedance Fast 720p** | **34** | 68 |
| Seedance 720p | 44 | 88 |
| Seedance 1080p | 90 | 180 |

⚠️ **Das ist die Rechnung, wenn jeder Take sofort sitzt — er sitzt nie sofort.**
Realistisch sind **3–4 Versuche je Clip**, also **rund 100–140 Kredite je fertigem Video** in
Fast 720p bei 5 s. Über fünf Produkte: **500–700 Kredite**. Damit ist zu planen, nicht mit 34.

➡️ **Zwei Entscheidungen, die daraus folgen:**
1. **5-Sekunden-Clips statt 8.** Halbiert alles. Deine kürzeste Referenz ist 10,9 s lang —
   2 × 5 s liegt genau dort. Erst wenn ein Motiv nachweislich läuft, in 10 s nachbauen.
2. **Alles in Fast 720p testen.** 720p reicht für den Feed. Die hohe Stufe lohnt nur für ein
   Motiv, das schon funktioniert — und bei organischem Vertrieb fast nie.

### Schritt 1 — das Ankerbild (2 Kredite, spart die meisten)

**Bevor ein einziges Video generiert wird, ein Standbild erzeugen** (Nano Banana Pro, 2 Kredite):
ihre Hände bzw. Füße mit den Gelnägeln im fertigen Raum, im richtigen Licht, ohne Produkt.

```
Vertical 9:16 photo, first person POV looking down. A woman's bare feet on cold
light grey kitchen tiles in a plain German flat, early morning. Her hands rest on
her thighs at the edge of frame, long almond-shaped gel nails in a soft nude-beige
shade, glossy finish. No rings, no bracelets, no watch. Soft daylight from the
left, slightly overexposed, shot on a smartphone, natural amateur look, no face.
```

**Dieses eine Bild ist danach der Anker für beide Clips.** Nagelfarbe, Hautton, Boden, Licht und
Kamerahöhe sind damit **festgelegt statt beschrieben** — und zwei Kredite sind billiger als jeder
verworfene Videotake. Passt es nicht, dreimal neu erzeugen; das kostet 6 Kredite statt 51.

### Schritt 2 — Clip 1 aus dem Ankerbild

Ankerbild als Bild-Eingabe, dazu **Charakter-Block + Continuity-Block + SCENE Clip 1** aus dem
jeweiligen Produktkapitel oben. Fast 720p, 5 s.

### Schritt 3 — Clip 2, und hier liegt der eigentliche Trick

Clip 2 muss **zwei** Dinge gleichzeitig erfüllen: das echte Produkt zeigen **und** dieselbe Frau
im selben Raum. Je nachdem, was das Konto kann:

| Fall | Vorgehen |
|---|---|
| **Zwei Referenzbilder möglich** | **Produktfoto + Endbild von Clip 1** zusammen einspeisen. Bestes Ergebnis |
| **Nur ein Referenzbild** | **Produktfoto** nehmen — das Produkt ist die härtere Bedingung. Continuity trägt der Textblock |
| **Start-/End-Frame vorhanden** | Endbild von Clip 1 als **Startframe**, Produktfoto als Referenz |

**Das Endbild von Clip 1 holst du dir lokal heraus** (ffmpeg ist auf dem Rechner installiert):

```bash
ffmpeg -sseof -0.2 -i clip1.mp4 -frames:v 1 -q:v 2 endframe.jpg
```

⚠️ **Wenn nur ein Referenzbild geht, kippt die Reihenfolge:** Dann **zuerst Clip 2** generieren
(Produktfoto als Eingabe), aus dem Ergebnis ein Standbild ziehen und **Clip 1 daraus** bauen.
Grund: Clip 2 hat die unverhandelbare Bedingung (echtes Produkt), Clip 1 hat gar keine — er kann
sich anpassen, umgekehrt nicht.

### Schritt 4 — Abnahme, dann erst Schnitt

Beide Clips nebeneinander legen und die vier Fragen oben durchgehen. **Bei Abweichung verwerfen,
nicht ausbessern.**
Danach in CapCut: aneinanderhängen, Overlays setzen (weiß, fett, schwarze Kontur, mittig),
Untertitel, Kennzeichnung über den Plattform-Schalter beim Hochladen.

### Schritt 5 — erst EIN Video ganz fertig machen

⛔ **Nicht fünf Produkte parallel anfangen.** Die Hausschuhe komplett durchziehen — Ankerbild,
beide Clips, Schnitt, hochgeladen. Was dabei über Seedance gelernt wird (welche Länge, wie viele
Versuche, wie treu es das Produktfoto nimmt), spart bei den vier übrigen ein Vielfaches.
**Dann die Erkenntnisse hier eintragen.**

**Dateinamen:** `[Produkt]_[Angle]_[HookNr]_[Format]_[Version]`
→ `Hausschuhe_Fliesen_H01_9x16_v1` **Ablage:** dieser Ordner. ⛔ Nicht nach `website\`.

## Reihenfolge

| # | Video | Warum |
|---|---|---|
| 1 | Hausschuhe — Fliesen um 7 Uhr | Startprodukt, höchster Gewinn |
| 2 | Hausschuhe — Duo | 31,25 € je Bestellung, stärkste Position |
| 3 | Satin-Pyjama — Wenn es klingelt | Preis stabil, kein Aktionsanker |
| 4 | Leggings — Zwei Hosen übereinander | günstigster Einstieg |
| 5 | Blanket Hoodie — Die Decke rutscht | **−0,03 € bis zur Preisentscheidung** |
