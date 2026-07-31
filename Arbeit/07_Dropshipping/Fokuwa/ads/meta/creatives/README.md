# Ad-Creatives Fokuwa — Stand 20.07.2026

**19 Dateien: 8 × 4:5 (1080 × 1350), 8 × 9:16 (1080 × 1920), 3 × 1:1 (1080 × 1080).**
*Die Tabelle direkt darunter zeigt den Stand der ersten sechs. Was seitdem dazukam, steht in
den beiden Nachträgen am Ende — dort auch, was an der ursprünglichen Auswahl falsch war.*
Alle mit dem Skript `assets/bildbearbeitung/creative.sh` erzeugt — nicht von Hand gebaut.
Ändert sich ein Foto oder ein Hook, laufen sie in Sekunden neu.

## Was drin ist

| Datei | Produkt | Angle | Hook |
|---|---|---|---|
| `FW-PT01_A3_H32_4x5_v1.jpg` | Würfel | 3 Gerät statt App | Ein Timer, den du umdrehst statt entsperrst. |
| `FW-PT01_A2_H22_4x5_v1.jpg` | Würfel | 2 Scham entlasten | Willenskraft hat schlechte Tage. Ein Timer nicht. |
| `FW-PT01_A5_H53_4x5_v1.jpg` | Würfel | 5 Bescheidenheit | Kein Abo. Keine App. Kein Konto. |
| `FW-LB01_A2_H21_4x5_v1.jpg` | Box groß | 2 Scham entlasten | Nicht weil dir Disziplin fehlt. |
| `FW-LB01_A3_H31_4x5_v1.jpg` | Box groß | 3 Gerät statt App | Eine Fokus-App läuft auf dem Gerät, vor dem sie dich schützen soll. |
| `FW-LB02_A2_H23_4x5_v1.jpg` | Box klein | 2 Scham entlasten | Du siehst dein Handy die ganze Zeit. |

Dazu je eine 1:1-Fassung von PT01/H32, LB01/H21 und LB02/H23.

## Warum diese sechs und nicht die anderen neun

~~**Bewusst ohne Statistik-Hooks.** Die Angles 1.1 und 1.2 arbeiten mit Zahlen („31 % der
unter 40-Jährigen", „fast 24 Stunden pro Woche"). Diese Zahlen konnte ich nicht belegen…~~

> ❌ **Diese Begründung war falsch — korrigiert 20.07.2026.**
> Beide Zahlen stehen in `research/insights.md` (Abschnitt „Angle A", Hooks 1 und 2)
> **mit Quelle, Häkchen und Original-URL**: Postbank Digitalstudie 2026, Erhebung Mai 2026,
> 3.050 Befragte — „23,9 Stunden pro Woche" und wörtlich „31 Prozent von ihnen möchten sie in
> den kommenden zwölf Monaten sogar weiter reduzieren" (Gruppe 18–39).
>
> Ich hatte den **Warnhinweis über den Hooks** („die Nutzung ist 2026 gesunken, ein
> Immer-schlimmer-Hook wäre falsch") als Absage an die Hooks selbst gelesen. Er sagt das
> Gegenteil: Er verwirft die Steigerungs-Erzählung und empfiehlt genau diese beiden Zahlen —
> die 31 % sind dort ausdrücklich als **stärkste Zahl im ganzen Research** markiert, weil sie
> Kaufabsicht beschreibt statt Elend.
>
> Folge: Der stärkste belegte Angle fehlte im Anzeigensatz, aus einem Lesefehler von mir.
> Die beiden Creatives sind unten ergänzt.

**Ohrstöpsel fehlen komplett** — es gibt kein verwendbares Produktfoto, und es ist ungeklärt,
ob das Produkt überhaupt passiv ist. Siehe `_Doku/bild-audit.md`.

## Gestaltung

Aufbau folgt der Marken-DNA aus `plan/website-umbau.md`:

- **Oben** Produktfoto auf Creme, **unten ein Block Tannengrün** mit dem Hook. Das ist die
  „Kippung" — die Fläche wechselt genau einmal die Farbe, wie auf der Website.
- **Gold erscheint genau einmal**, als Punkt hinter dem Markennamen.
- Schrift: Manrope, Gewicht über Kontur simuliert (die variable TTF lässt sich in ImageMagick
  nicht auf eine Gewichtsachse stellen; Kontur 1,3 trifft SemiBold).

**Bewusst nicht drin:** Farbverläufe, Schlagschatten, Rahmen, Sterne-Bewertungen,
Rabatt-Störer, „Nur heute"-Countdowns. Das sind die Muster, an denen man Dropshipping-Anzeigen
erkennt — und teils auch die, die abmahnfähig sind.

## Neu erzeugen

```
bash assets/bildbearbeitung/creative.sh <bild> "<hook>" "<preis>" <ausgabe> [45|11]
```

Schriftgröße überschreiben, falls ein Hook mal zu lang wird:

```
PT=44 bash assets/bildbearbeitung/creative.sh ...
```

## Vor dem Schalten prüfen

1. **Diese Creatives sind mit Lieferantenfotos gebaut.** Sobald eigene Fotos da sind, alle neu
   erzeugen — das ist ein Befehl pro Datei.
2. **Meta-Textregel:** Zu viel Text im Bild drosselt die Auslieferung. Der Textblock nimmt
   rund 40 % der Fläche ein. Vor dem Schalten im Werbeanzeigenmanager die Vorschau ansehen und
   notfalls den Hook kürzen.
3. **Kein Purchase-Event.** Solange der Meta-Vertriebskanal in Shopify nicht verbunden ist,
   kann Meta nicht auf Käufe optimieren. Siehe `verwaltung/ANLEITUNGEN.md`, Abschnitt 6.
4. **Gate 1 und Gate 2** müssen grün sein, bevor überhaupt eine Anzeige läuft — duales System
   und WEEE-Bestätigung. Siehe `legal/checkliste.md`.

---

## Nachtrag 20.07.2026 — 9:16 ergänzt

**Es gab kein einziges 9:16.** Alle neun Dateien waren 1:1 oder 4:5. Für Reels und Stories —
bei Meta derzeit die wichtigste Platzierung — war damit nichts vorhanden; Meta hätte die
4:5-Motive automatisch beschnitten, mit unkontrolliertem Ergebnis.

Sechs neue Dateien, dieselben sechs Hooks wie im Feed:

| Datei | Produkt | Hook |
|---|---|---|
| `FW-PT01_A3_H32_9x16_v1.jpg` | Würfel | Ein Timer, den du umdrehst statt entsperrst. |
| `FW-PT01_A2_H22_9x16_v1.jpg` | Würfel | Willenskraft hat schlechte Tage. Ein Timer nicht. |
| `FW-PT01_A5_H53_9x16_v1.jpg` | Würfel | Kein Abo. Keine App. Kein Konto. |
| `FW-LB01_A2_H21_9x16_v1.jpg` | Box groß | Nicht weil dir Disziplin fehlt. |
| `FW-LB01_A3_H31_9x16_v1.jpg` | Box groß | Eine Fokus-App läuft auf dem Gerät, vor dem sie dich schützen soll. |
| `FW-LB02_A2_H23_9x16_v1.jpg` | Box klein | Du siehst dein Handy die ganze Zeit. |

**Damit: 15 Dateien** — 6 × 4:5, 3 × 1:1, 6 × 9:16.

### Zwei Dinge, die 9:16 anders macht

**Die Fußzeile sitzt 360 px über dem Rand statt 70.** Instagram und Facebook legen über
Reels und Stories ihre eigene Bedienleiste — Profilzeile, Kommentare, Teilen. Markenname und
Preis unten am Rand wären davon verdeckt. Der leere grüne Bereich darunter ist Absicht.

**Das Produktfoto wird um 30 % herangeholt.** Die Bildfläche ist bei 9:16 fast quadratisch,
die Lieferantenfotos haben aber viel Luft um das Produkt — ohne Zoom sitzt ein
briefmarkengroßes Produkt in einer weißen Fläche.

**Ausnahme kleine Box:** Deren Foto ist bereits ein enger Ausschnitt (oberes Drittel, siehe
`_Doku/bild-audit.md`). Mit 130 % wurde das Produkt angeschnitten. Sie läuft deshalb mit
`ZOOM=100`. Der Zoom ist im Skript pro Aufruf überschreibbar:

```bash
ZOOM=100 PT=64 bash assets/bildbearbeitung/creative.sh \
  web/img/timer-box-klein.jpg "Hook" "39,95 €" ziel.jpg 916
```

**Gegengeprüft:** 4:5 und 1:1 kommen byte-identisch wie vorher heraus — die Erweiterung hat
die bestehenden Formate nicht verändert.

### Weiterhin offen

- **Ohrstöpsel: kein einziges Creative.** Kein verwendbares Foto, und ungeklärt, ob das
  Produkt überhaupt passiv ist. Nicht lösbar ohne Muster oder Herstellerauskunft.
- **Kein Video.** Die Matrix enthält fünf Video-Skripte Szene für Szene, aber es gibt kein
  Filmmaterial. Statische Motive sind der Start, nicht das Ziel.
- ~~Statistik-Hooks fehlen weiter — die Zahlen sind unbelegt~~ → **erledigt, siehe Nachtrag 2.**
  Die Zahlen waren die ganze Zeit belegt; der Satz beruhte auf einem Lesefehler von mir.

---

## Nachtrag 2 — Statistik-Angle ergänzt (20.07.2026)

Nach der Korrektur oben sind die beiden belegten Statistik-Hooks jetzt gebaut:

| Datei | Produkt | Hook | Beleg |
|---|---|---|---|
| `FW-LB02_A1_H11_4x5_v1.jpg` · `_9x16_v1.jpg` | Box klein | Fast 24 Stunden pro Woche am Handy. Das ist ein ganzer Tag deiner Woche. | Postbank Digitalstudie 2026, „23,9 Stunden pro Woche" |
| `FW-LB01_A1_H12_4x5_v1.jpg` · `_9x16_v1.jpg` | Box groß | 31 % der unter 40-Jährigen wollen weniger Handy. Die Frage ist nur: wie? | Postbank Digitalstudie 2026, Gruppe 18–39 |

**Damit: 19 Dateien.**

Beide Hooks arbeiten bewusst **nicht** mit der Steigerungs-Erzählung („immer schlimmer") —
die wäre faktisch falsch, weil die Nutzung 2026 erstmals gesunken ist. H12 beschreibt
Kaufabsicht statt Elend und ist laut `research/insights.md` die stärkste Zahl im Research.

### ⚠️ Ein Fehler, der fast unbemerkt durchgegangen wäre

Die erste Fassung von H12 zeigte **„31 der unter 40-Jährigen"** — ohne Prozentzeichen.

ImageMagick liest `%` in `caption:` und `label:` als Beginn einer Bildeigenschaft (`%w`, `%h`).
Das Zeichen wurde stillschweigend geschluckt. Es gab **nur eine Warnung auf der Konsole,
keinen Fehler**, und die Datei wurde ganz normal geschrieben — die Anzeige hätte eine
sinnlose Zahl in die Welt getragen.

Im Skript behoben: `HOOK` und `PREIS` verdoppeln jetzt alle Prozentzeichen, bevor sie an
ImageMagick gehen. Wer künftig einen Hook mit `%`, `€`-Prozentangaben oder Ähnlichem baut,
läuft nicht mehr in die Falle.

**Lehre fürs Prüfen:** Bei generierten Bildern reicht es nicht, dass das Skript ohne Fehler
durchläuft und die Datei die richtige Größe hat. Das Bild muss angesehen werden.
