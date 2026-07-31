# ORDNER-STANDARD — verbindliches Muster für alle Marken

*Stand: 2026-07-19 · Diese Datei ist die Bauanleitung. Wer eine Marke umbaut oder neu anlegt, arbeitet danach.*

**An eine neue Claude-Code-Sitzung übergeben:** „Lies `00_FIRMA/30_Vorlagen/00_ORDNER-STANDARD.md` und bau Marke X danach um." Mehr Erklärung ist nicht nötig.

---

## GRUNDGESETZ — sechs Sätze

1. **Ein Gewerbe, viele Marken.** Alles, was an der *Person* hängt (Steuer, Register, Konten, Fristen, Belege), liegt in `00_FIRMA/`. Alles, was an der *Marke* hängt, in `10_MARKEN/<Marke>/`.
2. **Ein Fakt, eine Datei.** Jede ID, jeder Preis steht in genau einer `.md`. HTML und Shopify sind *Ausfertigungen* — Kopien sind dort unvermeidbar, deshalb werden sie in `00_FAKTEN.md` mit Fundstelle gelistet.
3. **Vier Zeitformen:** `00_FAKTEN.md` = jetzt · `01_TODO.md` = später · `02_LOG.md` = früher · `CLAUDE.md` = zeitlos.
4. **Nur `website/` geht ins Netz** — und nie per Drag-and-Drop des Markenordners, sondern über `deploy.ps1`.
5. **Ordner entstehen beim ersten Inhalt.** Keine Vorratsordner, keine leeren READMEs.
6. **Gepflegt wird am Ende jeder Sitzung** in drei Handgriffen, nie in einer Aufräum-Session.

---

## 1. WAS IST FIRMENWEIT, WAS PRO MARKE?

Die Prüffrage lautet immer: **Hängt das am Finanzamt/an der Person — oder am Shop?**

### FIRMENWEIT → `00_FIRMA/` (gibt es genau einmal)

| Bereich | Warum firmenweit |
|---|---|
| Gewerbeanmeldung, ELSTER, Steuernummer | Eine Person, ein Gewerbe |
| **Buchhaltung / Belege / EÜR** | Es gibt **eine** Einnahmenüberschussrechnung über alle Marken |
| **§19-Umsatzgrenze (25.000 €)** | Gilt für die **Summe aller Marken** — die gefährlichste Falle überhaupt |
| LUCID / duales System | Registrierung läuft auf die Person; Marken werden darin nur gemeldet |
| WEEE/EAR, Batteriegesetz | Registrierung auf die Person |
| Fristen & Termine | Eine Terminliste, sonst wird eine übersehen |
| Zugänge/Konten (Cockpit) | Ein Register, sonst weiß niemand, was läuft und was kostet |
| Meta Business Portfolio | Ein Dach, Marken sind Assets darin |
| Rechtstext-**Master**, Anleitungen, Skripte | Einmal pflegen, überall benutzen |

### PRO MARKE → `10_MARKEN/<Marke>/`

Website · Shopify-Store + Produkt-/Varianten-IDs · Pixel · Brand-Kit · Produktfotos · Ads/Creatives · Produktkalkulation · Launch-Status · die **ausgefertigten** Rechtstexte (mit dem jeweiligen Markennamen)

### BEIDES — Vorlage zentral, Ausfertigung pro Marke

Rechtstexte (Master zentral → Ausfertigung je Marke) · GPSR (Verantwortlicher = immer die Person, Sicherheitshinweise = je Produkt) · Support-Vorlagen · Kalkulationsschema

> **Merksatz für Belege:** Der Beleg wandert **nicht** in den Markenordner. Er kommt zentral nach `00_FIRMA/20_Finanzen/`, und die Marke steht im **Dateinamen**. Grund: Bei der Steuer brauchst du die Summe, nicht fünf Stapel.

---

## 2. DIE STRUKTUR

```
07_Dropshipping/
├── CLAUDE.md                 ← Router, max. eine Bildschirmseite, KEINE IDs
│
├── 00_FIRMA/                 ← alles Firmenweite (siehe oben)
│   ├── 00_COCKPIT.md             Einstieg: Ampel je Marke + Umsatzgrenze
│   ├── 01_STAMMDATEN.md          Person, Register-Nummern, §19-Status
│   ├── 02_FRISTEN.md             die EINE Terminliste
│   ├── 03_KONTENREGISTER.md      jeder Account einmal, mit Kosten + Kündigungsfrist
│   ├── 04_ARBEITSREGELN.md       R1–R14, gelten überall, stehen NUR hier
│   ├── 10_Recht/                 Master-Rechtstexte + Ausrollstand
│   ├── 20_Finanzen/              Belege, Jahresübersicht, Verfahrensdoku
│   ├── 30_Vorlagen/              diese Datei + Marken-Template
│   ├── 40_Wissen/                Handgriffe (Shopify, DSers, Deploy, Copy-Regeln)
│   └── 50_Skripte/               deploy.ps1
│
├── 10_MARKEN/
│   ├── Kvistra/  Lyftra/  Mysvik/  Ordvik/
│
├── Fokuwa/                   🔒 eigenes Muster, eigene Sitzung, NICHT bearbeiten
│
└── 99_ARCHIV/
```

### Der Markenordner — das eigentliche Muster

```
10_MARKEN/<Marke>/
├── CLAUDE.md            ← Router + Verbote dieser Marke. KEINE IDs, KEINE Preise.
├── 00_FAKTEN.md         ← DIE WAHRHEIT: IDs, Preise, Handles. Nur Gegenwart.
├── 01_TODO.md           ← Launch-Gates + offene Arbeit. Nur Zukunft.
├── 02_LOG.md            ← was passiert ist, neueste oben. Nur Vergangenheit.
│
├── 10_marke.md          ← Brand-Kit: Farben, Schriften, Claim, Ton
├── 20_produkte.md       ← je Produkt: Quelle, EK-Kalkulation, Specs, Nachweise
├── 30_shop.md           ← Shopify-Setup: Versand, Rabatte, Fulfillment
├── 31_bestellungen.md   ← erst ab der 1. Bestellung
├── 40_marketing.md      ← Pixel, Kampagnen, Anzeigentexte
├── 50_recht.md          ← nur markenspezifisch (GPSR, Claim-Verbote)
├── namensrecherche.md   ← DPMA/EUIPO-Prüfstand
│
├── assets/              ← Rohmaterial, geht NIE ins Netz
│   ├── 00_BILDQUELLEN.md    Datei | Quelle | Lizenz | kommerziell ok?
│   ├── lieferantenbilder/
│   ├── produktfotos/
│   └── creatives/
│
└── website/             ← ⚠️ NUR DIESER ORDNER GEHT ONLINE
    ├── index.html · <produkt>.html · brand.css · consent.js
    ├── img/             nur lokale, web-optimierte Bilder
    └── recht/           impressum/agb/widerruf/datenschutz/versand .html
```

**Reifegrade — nicht alles sofort anlegen:**
- **Stufe 1 (Aufbau):** `CLAUDE.md`, `00_FAKTEN.md`, `01_TODO.md`, `website/`
- **Stufe 2 (vor Launch):** + `10_marke.md`, `20_produkte.md`, `30_shop.md`, `50_recht.md`, `namensrecherche.md`, `assets/`
- **Stufe 3 (live):** + `02_LOG.md`, `31_bestellungen.md`, `40_marketing.md`

---

## 3. DER ABNAHMETEST

Eine **frische** Claude-Sitzung liest nur `CLAUDE.md` + `00_FAKTEN.md` und muss diese fünf Fragen beantworten können. Wenn nicht, ist der Umbau nicht fertig:

1. Nenne den vollständigen Cart-Link für Produkt X in Farbe/Größe Y.
2. Was kostet der Shopify-Plan dieser Marke ab dem 15.10.2026?
3. Welche Pixel-ID gehört in `consent.js`?
4. Welcher Rechtstext-Stand ist ausgerollt?
5. Welcher Ordner geht zu Netlify?

---

## 4. NAMENS- UND ABLAGEREGELN

**Ordner:** `NN_Titelwort` oder Klartext klein (`assets`, `website`, `img`).
**Dateien:** immer klein, Bindestrich als Trenner, keine Umlaute/Leerzeichen im *Namen* (im Inhalt normal).

| Regel | Richtig | Falsch |
|---|---|---|
| Datum ISO, immer voran | `2026-07-19_dsers-diagnose.md` | `19.07._dsers.md` |
| Kleinbuchstaben, Bindestrich | `thermo-leggings.md` | `Thermo_Leggings.md` |
| Kein Status im Namen | `test-backlog.md` | `TODO_final_v2.md` |
| Belege | `2026-07-14_shopify_kvistra_1-00EUR.pdf` | `Rechnung Shopify.pdf` |

**Nummern:** `00_` = zuerst lesen. Alles andere thematisch in Zehnerschritten, damit Neues dazwischenpasst, ohne umzubenennen. **`99_` ist die einzige Archivnummer.**

**Ablage:**
1. Am Tag des Eingangs ablegen. „Später" heißt nie.
2. Belege **zentral**, nicht bei der Marke. Marke steht im Dateinamen.
3. Rohmaterial → `assets/`, web-fertig → `website/img/`. Nie umgekehrt.
4. `README.md` nur, wenn der Zweck nicht aus dem Ordnernamen folgt. Keine leeren Ordner.
5. Kopfzeile in jeder `.md`: `*Stand: JJJJ-MM-TT*`
6. Alle `.md` in **UTF-8 ohne BOM** schreiben. In PowerShell zerschießt `Set-Content` sonst die Umlaute — lieber die normalen Datei-Werkzeuge nutzen.
7. Herrenlose Datei: 5 Minuten Prüfung, dann `99_ARCHIV/` + eine Zeile Begründung.

---

## 5. UMBAU EINER BESTEHENDEN MARKE — Reihenfolge

**Vorher Pflicht:** ZIP des ganzen Ordners, abgelegt **außerhalb** von `07_Dropshipping`. Nichts löschen, bevor der Ersatz geprüft ist.

**Reihenfolge der Marken:** Kvistra → Mysvik → Lyftra → **Ordvik zuletzt** (weil Ordvik funktioniert und als Nächstes live geht — ein Umbau kurz vor Launch ist unnötiges Risiko).

| # | Schritt | Fertig, wenn … |
|---|---|---|
| 1 | Template nach `10_MARKEN/<Marke>/` kopieren | Ordner existiert |
| 2 | `00_FAKTEN.md` befüllen | alle Abschnitte, keine leere Zelle |
| 3 | **Fakten am Live-System prüfen** (Rangfolge unten) | jede ID einmal am Original gesehen |
| 4 | `website/`-Dateien **kopieren** (nicht verschieben) | vollständig |
| 5 | `deploy.ps1` laufen lassen, Blocker beheben | Exit 0 |
| 6 | Rechtstexte aus Master ausrollen (Shopify + `website/recht/`) | beide gleich datiert |
| 7 | `20_produkte.md` befüllen (EK, Quelle, Specs) | ein Abschnitt je Produkt |
| 8 | `01_TODO.md`: Gates ehrlich setzen, `[CLAUDE]`/`[USER]` trennen | kein Punkt doppelt |
| 9 | `02_LOG.md`: Historie aus Altdateien komprimiert übernehmen | Historie gerettet |
| 10 | Assets sortieren, danach Linkcheck über alle HTML | 0 tote Links |
| 11 | `CLAUDE.md` fertigstellen | ≤80 Zeilen, keine IDs |
| 12 | **Abnahmetest** (Abschnitt 3) | 5/5 |
| 13 | Alt-Ordner nach `99_ARCHIV/2026-07_vor-umbau/<Marke>/` | nichts gelöscht |

**Quellenrangfolge bei Widersprüchen** — nie „die ausführlichere Fassung gewinnt", sondern:
**1.** Live-System (`<store>.myshopify.com/admin/products/<id>.json`, Events-Manager, Netlify) → **2.** markeneigene Doku → **3.** Root-`CLAUDE.md` → **4.** Memory.
Nicht prüfbar? → `[OFFEN: …]` schreiben und einen `[USER]`-Punkt ins TODO.

---

## 6. NEUE MARKE ANLEGEN

Siehe `NEUE-MARKE.md`. **Harte Sperre:** Keine Produktseite bauen, bevor die echte Varianten-ID in `00_FAKTEN.md` steht. Sonst entstehen wieder Platzhalter wie `VARIANTE`, die im Livegang untergehen.

---

## 7. WAS BEWUSST *NICHT* GEMACHT WIRD

Damit spätere Sitzungen es nicht „verbessern":

- **Keine eigene Datei je Produkt.** Eine `20_produkte.md` je Marke, aufteilen erst ab 8 Produkten. 19 halbleere Dateien werden nicht gepflegt.
- **Keine separate Launch-Datei.** Die Gates stehen oben in `01_TODO.md` — beides ist Zukunft, getrennt entsteht Doppelführung.
- **Keine Versionsnummern für Rechtstexte.** Nur „Master geändert am / ausgerollt am". Master jünger = Handlungsbedarf.
- **Kein `.gitkeep`, keine leeren READMEs.**
- **Git ist optional, ZIP ist Pflicht.** Der Ordner enthält Bankdaten, EK-Preise und Belege — er kommt nie in ein Repository mit Remote.
- **`website/` heißt weiter `website/`.** Der Name schützt nicht, das Skript schützt.
