# Reise-Spender — der komplette Videoprompt

*Stand 07.08.2026. Ein einziger Prompt für das Feld „Describe what happens in the ad…"
(Marketing Studio → Projekt → unten). Funktioniert genauso in Kling 3.0, Veo und Seedance.*

Er ist im **Abschnittsformat von Higgsfields eigenem Prompt-Enhancer** geschrieben — dasselbe
Format, das dein Lauf `995eb585` benutzt hat. Das Modell liest diese Struktur am zuverlässigsten.

---

## Der Prompt — komplett, zum Kopieren

```
**Format & Look**
Vertical 9:16, 15 seconds, 720p. Realistic phone-shot UGC product demo. Handheld with a small
natural shake, clean straight cuts, no speed ramps. Calm and slow, not hyped. No on-screen text,
no captions, no graphics, no watermark, no UI. Keep the product's exact shape, proportion, colour
and material identical in every single frame.

**The Product**
A white 4-in-1 travel dispenser <<<product:33d4d449-cb67-43c4-8170-94a0e082c836>>>. One single
upright case. Its top is a FLAT cream-coloured disc divided into FOUR equal quarter segments that
meet in the centre and form a cross. On each quarter sits its own small, UPSTANDING, gently curved
press tab — four little tongues standing up around the centre. Under each tab, on the outer edge,
sits a short pouring spout. Inside the case stand four clear refillable bottles, one per quarter,
each carrying one of those cream press tabs on its own top.

**How It Works** (this is the whole point of the video — get it exactly right)
Each press tab is pushed straight down with one fingertip and works on its own, exactly like a soap
dispenser: the tab goes down, liquid runs out of the spout directly beneath that same tab, the tab
springs back up. The four tabs are fully independent. To refill, the four clear inner bottles are
lifted straight upward out of the open top of the case.

**Lenses & Framing**
Phone main cam 1x (≈26mm) for the wide beats, close-focus macro feel for the tab press and the
pour. Camera at counter height, product filling two thirds of the frame. One slow push-in only.

**Grade / Palette**
True-to-life warm neutrals. Cream, soft white, pale stone. Mild contrast, crisp whites, natural
skin tones. No teal-orange grade, no beauty filter.

**Lighting & Atmosphere**
Bright modern bathroom counter, soft morning window light from the left, shallow warm shadows,
matte surfaces, gentle specular highlights on the clear bottles. Clean and lived-in, not a studio.

**Cast & Props**
Female hands only — short almond-shaped nude gel nails, no rings, no bracelets, no nail art.
No face, no body, no person visible at any point. Props: the dispenser, one small plain unlabelled
refill bottle, nothing else on the counter.

**Sound**
No music. No voice. No narration. Close-miked diegetic sound only, present and crisp in every beat,
never silent: soft plastic set-down on stone, one single wet click as the tab is pressed, the light
suction as the four bottles slide up out of the case, thin liquid pouring into a bottle, four small
plastic taps as the bottles are set back in, a last quiet settle at the end.

**Shot List (5 beats / 15s total)**

Beat 1 (0.0–3.0s) — ESTABLISH
Extreme close-up. Two hands set the closed white dispenser upright onto the counter and let go.
The camera pushes in slowly on the flat top so the four quarter segments and the four upstanding
cream tabs read clearly as a cross. Nothing opens.

Beat 2 (3.0–6.0s) — THE HOOK: it dispenses
The left hand opens flat, palm up, held directly UNDER one spout and close beneath it. The right
index fingertip presses that one upstanding cream tab straight down. A small amount of thick white
lotion runs out of the spout under that same tab and lands in the centre of the open palm. Only
that one tab moves down and springs back — the other three do not move at all. The lotion touches
only the palm: never a fingertip, never the counter.

Beat 3 (6.0–9.0s) — THE REVEAL: there are four
Both hands take hold of the four clear inner bottles together and lift them straight upward out of
the case in one smooth vertical motion, through the OPEN TOP. Four separate transparent bottles are
now visible, each with its own cream press tab on top, standing beside the empty white case.

Beat 4 (9.0–12.0s) — REFILL
Close-up. One hand holds a single clear bottle upright while the other pours a clear liquid into it
from a small plain unlabelled refill bottle held above. Cut. The same happens with a second bottle.
The remaining two bottles stand still on the counter.

Beat 5 (12.0–15.0s) — BACK TOGETHER
The hands lower all four bottles back into the case, one after another, each dropped straight down
from above into its own quarter slot. As the fourth goes in, the four cream press tabs settle flush
beside one another and form the cross on the flat top again. The hands withdraw. Final calm static
shot of the closed dispenser standing alone on the counter, with a natural ≤0.5s settle — no
freeze, no dead air.

**Negative — none of the following may appear**
No separate lid. No cap that comes off. No hinge, no flip-top, no lid placed on top at the end.
Nothing is ever twisted, screwed, unscrewed, rotated or turned. No spray, no mist, no aerosol,
no pump head, no lotion-pump nozzle, no trigger. Nothing passes through a wall or through another
object; the bottles never exit through the side of the case. No text, letters, numbers, labels,
stickers, logos, brand marks, watermarks, subtitles or graphic overlays. No face, no body, no
person. No morphing or melting; the count never changes — there are exactly four tabs and four
bottles in every frame. No petals, no flower shape, no opening flaps. No liquid on fingers, no
spilling, no drips on the counter. No suitcase, no travel props, no clutter.
```

---

## Einstellungen daneben

| Feld | Wert |
|---|---|
| Seitenverhältnis | **9:16** |
| Länge | **15 s** |
| Auflösung | **720p** |
| Audio | **an** — die Tonspur steht im Prompt |

---

## 💳 Die Kostenfalle, die du vorher kennen solltest

**Stand 07.08.2026, im Konto abgelesen:** Plus Plan, **489 Kredite**.

| Weg | Kosten für 15 s | Aus 489 Krediten |
|---|---|---|
| **Marketing Studio**, Knopf GENERATE | **150** | **3 Videos** |
| **Kling 3.0, 720p** (Video-Bereich) | ~21 | ~23 Videos |

➡️ **Marketing Studio kostet hier rund das Siebenfache.** Für den Feintuning-Durchlauf, in dem noch
Fehler zu erwarten sind, gehört der Prompt deshalb erst in **Kling 3.0** — und erst der Take, der
sitzt, darf durch Marketing Studio. Sonst sind nach drei Versuchen die Kredite weg.

---

## Die Referenzbilder am Produkteintrag

**Höchstens sechs**, sonst mittelt das Modell die Form weg. Diese drei tragen die Mechanik:

| Datei | Was sie beweist |
|---|---|
| `_BILD-AUFTRAEGE\spender-referenzen\32-draufsicht-vier-segmente.png` | vier Segmente im Kreuz — tötet den Klappdeckel |
| `_BILD-AUFTRAEGE\spender-referenzen\31-alle-vier-laschen-makro.png` | die vier aufrecht stehenden Drucklaschen |
| `_BILD-AUFTRAEGE\spender-referenzen\20-flasche-halb-heraus-SCHARF.jpg` | die Flasche kommt **oben** heraus |

---

## 🔑 Was am vorgefertigten Prompt falsch war

Higgsfields Enhancer hatte bei Lauf `995eb585` einen vollständigen Prompt geschrieben. Er sah
professionell aus und war an fünf Stellen sachlich falsch — **jede davon hat das Modell brav
umgesetzt:**

| Im vorgefertigten Prompt | Wirklichkeit |
|---|---|
| „twisting the **screw-top**" | es gibt keinen Drehverschluss |
| „fully **unscrews** the case" | nichts wird aufgeschraubt |
| „four refillable **spray** bottles" | es sprüht nichts, es sind Drucklaschen |
| „he quickly **sprays** each bottle onto a paper towel (4 ‚pshh' sounds)" | frei erfunden |
| „**he** … grins, genuinely impressed" | Sprecher war männlich, gewünscht sind weibliche Hände |

🔴 **Und der schwerste Punkt, der kein Formfehler ist:** Der vorgefertigte Prompt endete mit der
Tonspur *„Ich nehm nur das. Speichern und weiterleiten."* — eine erfundene Person, die das Produkt
in der Ich-Form empfiehlt. Das ist nach **Anhang Nr. 23b UWG** eine vorgetäuschte
Verbraucherbewertung und nach § 5 UWG irreführend. Deshalb hat der neue Prompt **keine Stimme und
keine sichtbare Person** — nur Hände, die zeigen. Das ist zugleich die Variante, die laut
`research\creative-strategie.md` um **Faktor 7.500** besser läuft als Hochglanz.

⚠️ **Die Fehler kommen aus dem Prompt, nicht aus dem Modell.** Auch die des 15-Sekünders standen
wörtlich in den Szenentexten: „she opens the top", „snaps the main cap back on", „rotates the top
with a click", „a fine mist".

---

## Vor dem Veröffentlichen

**KI-Kennzeichnung nach EU AI Act Art. 50** (seit 02.08.2026) — sichtbarer Hinweis im Video oder in
der Beschreibung, auf jedem Kanal. Die fertigen Plattformtexte enthalten ihn.
