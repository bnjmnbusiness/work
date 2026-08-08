# Marke — Katana-Marke

*Brand-Kit. Die vollständige Herleitung mit Alternativen steht in `_recherche-design.md`.*
*Stand: 23.07.2026 · Name noch offen → `namensrecherche.md`*

---

## Farben — nachgerechnet, nicht geschätzt

| Rolle | Name | Hex | Wofür |
|---|---|---|---|
| Primärschwarz | **Tinte** | `#0A0A0A` | dunkler Hintergrund, Text auf hell |
| Fläche dunkel | Sumi | `#141414` | Karten, Sektionen |
| Linie dunkel | — | `#1F1F1F` | Trenner auf Schwarz |
| Primärweiß | **Papier** | `#F7F5F2` | große helle Flächen |
| Reinweiß | — | `#FFFFFF` | **nur** Produktfreisteller |
| Akzent | **Siegelrot** | `#C8102E` | Buttons, Siegel, Logo-Akzent |
| Akzent hell | Rot-Hell | `#FF4438` | **nur** Text und Links auf Dunkel |
| Sekundärtext hell | — | `#A3A3A3` | auf Tinte |
| Sekundärtext dunkel | — | `#5C5C5C` | auf Papier |

**Warum `#0A0A0A` statt reinem Schwarz:** Ein schwarzer Schirm vor `#000000` hat keine Kante
mehr. `#0A0A0A` liest sich als Schwarz, lässt aber Raum darunter für Schatten und Vignetten.

**Warum `#F7F5F2` statt Weiß:** Ein warmes Off-White erinnert an Washi-Papier und nimmt der
Schwarz-Weiß-Rot-Kombination die Fahnen-Assoziation.

### ⚠️ Zwei Rots — und warum das kein Kompromiss ist

**Kein markentaugliches Rot besteht 4,5:1 auf Schwarz.** Zwölf Rottöne durchgerechnet:

| Rot | auf `#0A0A0A` |
|---|---|
| `#C8102E` Siegelrot | 3,37:1 ❌ |
| `#C1121F` | 3,18:1 ❌ |
| `#A4161A` | 2,55:1 ❌ |
| `#FF0000` | 4,95:1 — aber nur 4,00:1 auf Weiß, und sieht aus wie eine Fehlermeldung |

Deshalb: **`#C8102E` für helle Flächen und für Flächen** (rote Buttons mit weißer Schrift),
**`#FF4438` ausschließlich als Textfarbe auf Dunkel.**

### Kontraste (berechnet)

| Kombination | Ratio | |
|---|---|---|
| Papier auf Tinte | 18,19:1 | AAA |
| Weiß auf Siegelrot | 5,88:1 | AA ✓ |
| Siegelrot auf Papier | 5,41:1 | AA ✓ |
| **Siegelrot auf Tinte** | **3,37:1** | ❌ nur Großschrift ab 24 px und Grafik |
| **Tinte auf Siegelrot** | **3,37:1** | ❌ nie schwarze Schrift auf rotem Button |
| Rot-Hell auf Tinte | 5,78:1 | AA ✓ — die Lösung für Dark Mode |

### Harte Regeln

1. **Rot ist nie Fließtext auf Schwarz.** Kein Preis, kein Link, kein Kleingedrucktes.
2. **Rote Buttons tragen weiße Schrift.** Immer.
3. **Ein rotes Element pro Screen.** Der Button *oder* das Siegel *oder* die Headline.
4. **Kein Rot als Großfläche.** Rot ist Interpunktion, kein Hintergrund.
5. **Kein Verlauf.** Der schnellste Weg von „japanisches Siegel" zu „Energydrink".

---

## Schriften

**Zen Old Mincho** (Display) + **Inter** (Text und UI) + **IBM Plex Mono** (Labels).
Alle SIL OFL, selbst hostbar, kein Google-Aufruf.

**Zen Old Mincho** ist der Fund: eine echte japanische Mincho-Schrift, deren lateinische
Buchstaben nach derselben Logik gezeichnet sind — dünne Waagerechte, kräftige Senkrechte,
dreieckige Verdickungen an den Strichenden. **Japanisch ohne ein einziges Klischee.** Keine
Pinselstriche, keine Fake-Kanji.

**IBM Plex Mono** nur für Maße und Modellcodes. Eine Monospace für technische Daten
signalisiert, dass hier jemand Maße ernst nimmt.

Bewusst **nicht** genommen, weil die Schwestermarken sie schon haben: Cormorant (Mysvik),
Newsreader (Ordvik), Fraunces (Kvistra), Space Grotesk (Lyftra).

> ⚠️ **Technische Falle:** Japanische Fonts enthalten Tausende Kanji — die Vollversion ist
> mehrere Megabyte. **Nur die Subsets `latin` und `latin-ext` laden**, als `woff2`,
> `font-display: swap`, Display-Schrift per `<link rel="preload">`. Sonst zerstört es LCP
> und Lighthouse.

**Umlaut-Test vor der Entscheidung**, 30 Sekunden auf fonts.google.com:
```
ÄÖÜ äöü ß Straße Schirm 89 cm „Anführungszeichen" – 0123456789
```
Das Risiko sind nicht die Umlaute, sondern die deutschen Anführungszeichen und der
Gedankenstrich — Schriften japanischen Ursprungs zeichnen die manchmal vollbreit.

---

## Logo — ein System, kein Einzelzeichen

| Rolle | Konzept | Einsatz |
|---|---|---|
| **Bildmarke** | Tsuba-Scheibe (Schwertstichblatt) | Favicon, Profilbilder, alles unter 40 px |
| **Wortmarke** | geschnittene Versalien | Header, Verpackung, Rechnungen |
| **Lockup** | Tsuba links, Wortmarke rechts | Standard für Website und Social |
| **Sekundärmarke** | rotes Siegel (Hanko) | Verpackungsverschluss, Dankeskarte |

Alle sieben Konzepte mit Canva-Anleitung stehen in `_recherche-design.md`.

### Testprotokoll — jeder Kandidat muss durch alle sechs

1. **Favicon:** auf 16 und 32 px im echten Browsertab ansehen
2. **Einfarbig:** funktioniert er in Schwarz auf Weiß, ohne Rot?
3. **Graustufen:** ausdrucken — Rot wird Mittelgrau, verschwindet das Zeichen dann?
4. **Stickerei:** auf 15 mm skalieren, das ist die Größe eines Stofflabels
5. **Gedächtnis:** fünf Sekunden ansehen, wegdrehen, aufmalen
6. **Handy auf Armlänge** — so sieht ihn jeder Kunde

> **Canva ist zum Entscheiden gut, zum Ausliefern nicht.** Der finale Mark muss als **SVG**
> existieren — für GPSR-Label, Verpackungsdruck, Stickerei und ein scharfes Favicon.
> Alle Konzepte bestehen aus geometrischen Grundformen und lassen sich exakt nachbauen.
> Minimalset: Icon rund, Icon quadratisch, Icon invertiert, Lockup horizontal, Lockup
> vertikal, Wortmarke solo, Favicon, Siegel — je SVG und PNG.

---

## Ton

Ehrlich, unaufgeregt, kurze Sätze, du-Form. Keine Marktschreierei, keine KI-Floskeln,
keine Emoji-Wände.

Die Katana-Ästhetik trägt sich über **Gestaltung**, nicht über Sprache. Wer in der Copy
„Samurai-Power" schreibt, hat verloren. Das Produkt sieht spektakulär aus — der Text darf
dann ruhig sein. Der Kontrast ist die Marke.

---

## Bildsprache

Details in `_recherche-design.md`, Abschnitt 4. Kurz:

- Produktfreisteller auf **Reinweiß** — dadurch springen sie aus der Papier-Fläche heraus
- Zwei klar getrennte Foto-Sets: Freisteller und Situation
- **Keine Kinder** in Bildern (löst sonst die Spielzeugrichtlinie aus)
- Keine Verläufe, keine Schlagschatten, keine Rabatt-Störer
