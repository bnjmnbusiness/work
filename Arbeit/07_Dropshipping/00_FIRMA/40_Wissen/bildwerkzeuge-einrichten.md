# BILDWERKZEUGE EINRICHTEN — Freisteller & Bildgenerierung

*Angelegt 2026-07-23 · Anleitung für Benjamin · gilt firmenweit für jede Marke*

---

## Warum überhaupt

Zwei verschiedene Probleme, zwei verschiedene Werkzeuge:

| Problem | Werkzeug | Wer macht's |
|---|---|---|
| Lieferantenbild hat unruhigen Hintergrund | **Freisteller-API** (Photoroom) | Claude, per Skript, alle Bilder auf einmal |
| Es gibt gar kein gutes Foto | **Bildgenerierung** (Replicate) | Claude, mit dem echten Produktfoto als Referenz |

**Ohne API-Key** klickt Claude jedes Bild einzeln durch Shopifys „Farbhintergrund" — das
funktioniert (bewiesen am 23.07. am Halm-Bild), dauert aber pro Bild rund sechs Klicks.
**Mit Key** wird daraus ein Befehl für alle Bilder.

---

## ⚠️ Wohin mit dem Schlüssel — R10 gilt weiter

**Keine API-Keys in Dateien im Projektordner.** Nicht in `.md`, nicht in `.env`, nicht in
`website/` (das wäre öffentlich, siehe R6).

**Richtig: Windows-Umgebungsvariable.** Einmal setzen, dann liest Claude sie per PowerShell,
ohne dass sie je in einer Datei landet.

PowerShell als Administrator, einmalig:

```bash
setx PHOTOROOM_API_KEY "dein_key_hier"
```

```bash
setx REPLICATE_API_TOKEN "dein_token_hier"
```

Danach **Terminal und Claude-Fenster neu starten**, sonst ist die Variable nicht sichtbar.
Prüfen mit `$env:PHOTOROOM_API_KEY`.

---

# 1 · Photoroom — Freisteller

## Konto anlegen

1. **photoroom.com/api** öffnen
2. „Get started" / „Sign up" — Konto mit `bnjmn.business0@gmail.com`
3. Im Dashboard unter **API Keys** den Schlüssel erzeugen
4. Es gibt einen **Sandbox-Key zum Testen** (kostenlos, aber Ergebnis in niedriger Auflösung
   oder mit Einschränkung) und einen **Live-Key** (kostenpflichtig)

⚠️ **Preise vor dem Buchen selbst auf der Seite nachsehen.** Photoroom rechnet nach Bildern ab
und ändert die Staffeln regelmäßig. Für unseren Bedarf — rund 10 Bilder je Produkt, wenige
Produkte — reden wir über einen einstelligen Eurobetrag, nicht über ein Abo, das sich lohnen muss.
`[OFFEN: aktuellen Preis prüfen und hier eintragen]`

## Was Claude damit macht

Ein Skript, das für jedes Produktbild:
1. das Original von der Shopify-CDN lädt,
2. per Photoroom-API freistellt,
3. auf eine **quadratische Leinwand in der Markenfarbe** setzt (Hintergrund-Hex steht in
   `10_marke.md` der Marke), Motiv mittig auf 70 % Höhe,
4. per Staged Upload zurück nach Shopify schiebt und am Produkt ersetzt.

Das ist derselbe Regelsatz, den man sonst von Hand klickt — nur automatisch.
🔑 **Ein Hintergrund für alle Produkte einer Marke.** Prüfbefehl über alle Vorschaubilder:
`magick bild -format "%[hex:p{4,4}]\n" info:` — steht dort `FFFFFF`, ist das Bild noch nicht umgestellt.

## Wenn du kein Geld ausgeben willst

**Shopifys eingebauter Freisteller reicht.** Er hat beim durchsichtigen Trinkhalm sauber
gearbeitet — sogar zwischen den einzelnen Röhrchen. Weg:

> Produkt öffnen → Bild anklicken → **Farbhintergrund** → unter *Benutzerdefiniert* auf **+**
> → **Hintergrund-Hex der Marke** eintippen (steht in `10_marke.md`) → Enter → unten
> **„Motiv auswählen"** → oben rechts **Speichern**

⚠️ **„Motiv auswählen" ist der entscheidende Knopf.** Nur die Farbe zu wählen bewirkt nichts.
⚠️ Shopify behält das Original — über das Verlaufs-Symbol oben rechts jederzeit zurück.

---

# 2 · Replicate — Bildgenerierung

## Warum Replicate und nicht Midjourney

| | Replicate | Midjourney | DALL·E |
|---|---|---|---|
| Zugang für Claude | **API, ein Token** | nur über Discord, keine offene API | API, aber teurer |
| Bild-zu-Bild mit Referenz | **ja, sehr gut (Flux)** | ja | schwächer |
| Abrechnung | **pro Bild, kein Abo** | Monatsabo | pro Bild |

**Replicate ist die richtige Wahl**, weil ein Token genügt und ich damit *mehrere* Modelle
erreiche — Bildgenerierung, Freisteller und Hochskalierung aus derselben Quelle. Und weil es
**kein Abo** ist: Du zahlst nur, was gerechnet wird.

## Konto anlegen

1. **replicate.com** → „Sign in with GitHub" oder E-Mail
2. Rechts oben → **Account settings → API tokens** → Token erzeugen
3. Unter **Billing** eine Karte hinterlegen — ohne Zahlungsmittel laufen nur wenige Gratis-Läufe
4. Token als `REPLICATE_API_TOKEN` setzen (siehe oben)

⚠️ **Kosten pro Bild sind niedrig** (Größenordnung Cent, nicht Euro), hängen aber am Modell.
`[OFFEN: nach dem ersten Lauf tatsächliche Kosten hier eintragen]`

## Welches Modell

**Flux** für Produktbilder — die beste Kombination aus Fotorealismus und Referenztreue.
Wichtig ist die **Bild-zu-Bild-Variante**: Das echte Lieferantenfoto kommt als Referenz mit,
damit Form und Oberfläche des Produkts stimmen. Ohne Referenz erfindet jedes Modell ein anderes
Produkt — und ein Bild, das ein Produkt zeigt, das so nicht geliefert wird, ist **irreführend
nach § 5 UWG**.

⛔ **Bei Abweichung am Produkt wird verworfen, nicht ausgebessert.** Ein Versuch hat einmal aus
vier Drucklaschen eine glatte Schraubflasche gemacht — das war ein anderes Produkt, nicht ein
schlechteres Bild.

Die Prompts gehören in die Bildsprache-Datei der jeweiligen Marke, nicht hierher.

---

## ⚠️ Zwei Pflichten, die mit KI-Bildern dazukommen

1. **Ab 02.08.2026 Kennzeichnungspflicht** (Art. 50 KI-VO). Praktisch: KI-Schalter auf der
   Plattform setzen **und** sichtbar vermerken.
2. **Die verbotene Bildsprache der Marke gilt auch für generierte Bilder** (steht in
   `50_recht.md` der Marke). Firmenweit gilt in jedem Fall: **keine erfundenen Siegel** —
   KI-Modelle malen Prüfzeichen, Haken und Icons unaufgefordert hin. Jedes Bild danach
   absuchen, Bild für Bild, nicht zählen.

---

## Reihenfolge, wenn du beides machst

1. **Photoroom-Key** → Claude stellt alle vorhandenen Lieferantenbilder frei. Sofortwirkung,
   niedrigste Kosten, kein Rechtsrisiko.
2. Erst danach **Replicate**, und nur für das, was fehlt: Hero-Motive, Lifestyle-Szenen.
3. **Eigene Fotos vom Muster** schlagen weiterhin beides — wenige Euro Wareneinsatz, ein Fenster,
   ein Blatt Papier. Gehört als Gate-Aufgabe ins `01_TODO.md` der jeweiligen Marke.

⛔ **Und die Reihenfolge davor:** erst im Markenordner suchen (`find . -iname "*<produkt>*"`),
dann in den Shopify-Dateien, **erst dann erzeugen**. Es ist schon vorgekommen, dass Bilder
generiert wurden, während eine saubere 1200×1200-Aufnahme im eigenen Ordner lag.

`[OFFEN: kein Key gesetzt — Stand 2026-07-23]`
