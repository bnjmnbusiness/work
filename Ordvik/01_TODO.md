# ORDVIK, Arbeitsliste

Stand 24.09.2026. Was gilt, steht in `CLAUDE.md`, was passiert ist, in `LOG.md`. Die Ampel für den
Start steht in `launch\03_LAUNCH-CHECKLISTE.md`.

## Du, und nur du

### 1. Entscheiden

- [ ] **Meta-Werbung trotz Regel?** Metas Werbestandards verbieten Produkte, „die das Rauchen
      simulieren", auch ohne Nikotin. FÜM wirbt trotzdem. Die Anzeigen sind so geplant, dass sie
      das Risiko klein halten. Ob du damit startest oder zuerst auf Creator und organische
      Inhalte setzt, entscheidest du. Grundlage: `kreativ\01_CREATIVE-STRATEGIE.md`
- [ ] **Ende des Herbstgeschenks** (Datum)
- [ ] **3er-Set auf 22,90 €?** Heute spart es nur 6,7 % gegenüber drei Einzelbeuteln
- [ ] **Versandländer:** der Shop liefert in 40 Länder, Zielmarkt ist Deutschland
- [ ] **30-Tage-Karte** als Beilage wie bei FÜM, HÜM und NUERA, gedruckt oder als PDF per Mail
- [ ] **Produktname** „Aroma-Stick" ist ein Arbeitstitel
- [ ] **Rote Pomeloschale** behalten (angelegt, ausverkauft) oder löschen

### 2. Lieferant fragen

- [ ] Inhaltsstoffe der Kerne, am besten als Datenblatt
- [ ] Maße und Gewicht des Sticks, Holzart, Metall des Mundstücks
- [ ] Laufzeit eines Kerns als Richtwert
- [ ] Herstellungsland, Versandweg nach Deutschland, Lieferzeit
- [ ] Einkaufspreise je Stick, je Beutel, je Box
- [ ] **Eigene Beutel ohne „BREATHING&HABIT"**, eigene Box mit Ordvik
- [ ] Was genau im Karton liegt (Tuch, Box, Beutel), Foto vom Inhalt
- [ ] Ob der Luftstrom verstellbar ist, wie bei FÜM und HÜM
- [ ] **Muster** bestellen: für Fotos, Video V2 und den eigenen Geschmackstest

### 3. Bilder mit Higgsfield

- [ ] Zuerst P1, P2, P3, P10 bis P13 aus `kreativ\02_BILDKONZEPTE.md`, Formbeschreibung im Prompt,
      Modell `nano_banana_pro`
- [ ] Danach M1, F1, L11, L12 für Galerie und Startseite
- [ ] Beutelbilder erst mit eigener Verpackung
- [ ] Zimt-Bild für das Herbstgeschenk

### 4. Im Shopify-Admin klicken

**Abo anlegen, 5 Minuten**
1. Shopify-Admin → **Apps** → **Shopify Subscriptions**
2. **Abonnementpläne** → **Plan erstellen**
3. Titel: `Nachschub`
4. Lieferhäufigkeit: **alle 1 Monat**, Rabatt **10 %**
5. Produkte hinzufügen: **ORDVIK Aromakerne** (alle Varianten), **ORDVIK Aromakerne 3er-Set**,
   **ORDVIK Aromakerne 5er-Set**. ⛔ Nicht den Aroma-Stick, nicht das 2er-Set, nicht Zimt
6. **Speichern.** Der Schritt „Nachschub" erscheint danach von selbst in der Kaufbox

**Shopname**
1. **Einstellungen** → **Store-Details** → Stiftsymbol beim Namen → `Ordvik` → **Speichern**

**Zahlarten**
1. **Einstellungen** → **Zahlungen** → **Shopify Payments** aktivieren
2. Dort auch **PayPal** verbinden

**Rechtstexte**
1. **Einstellungen** → **Richtlinien**: Impressum, AGB, Rückerstattung (Widerruf),
   Versand, Kontaktinformationen. Die Fußzeile verlinkt sie danach von selbst
2. Die Garantieseite unter **Onlineshop** → **Seiten** → „Garantie und Rückgabe" lesen und
   freigeben. Das ist ein Entwurf von mir

**Tracking**
1. **Apps** → **Shopify App Store** → „**Facebook & Instagram**" (von Meta) installieren
2. Business-Portfolio wählen, **Pixel `2475060593004232`** verbinden, kein neues anlegen
3. Datenfreigabe **Maximal**
4. ⛔ Keinen Pixel-Code zusätzlich ins Theme oder in den Tag Manager, sonst zählt alles doppelt

**Optional**
- **Produkte** → **Kollektionen** → „Startseite" → beim Onlineshop abwählen (dünne Doppelseite)
- **Onlineshop** → **Blogbeiträge** → **Blogs verwalten** → Blog „Journal" anlegen, dann schreibe
  ich die Ratgeber aus `technik\04_SEO.md`
- **Einstellungen** → **Kundendatenschutz** → Cookie-Banner-Texte prüfen

### 5. Zum Start

1. Postfach `support@ordvik.de` bei IONOS anlegen und eine Testmail schicken
2. **Onlineshop** → **Themes** → „Ordvik Arbeitstheme v1" → **…** → **Veröffentlichen**
3. **Onlineshop** → **Präferenzen** → **Passwortschutz** ausschalten
4. Domain nach `launch\02_DOMAIN-IONOS.md`
5. Testkauf mit echter Zahlung, dann erstatten

## Ich, als Nächstes

- [ ] Neue Bilder hochladen und den Varianten zuordnen, sobald sie da sind
- [ ] Lieferantendaten in Produkttexte, Fragen und „Im Karton" eintragen
- [ ] Lieferzeit unter den Kaufknopf, sobald bekannt
- [ ] Zweiter QA-Durchgang am echten Handy nach dem Veröffentlichen
- [ ] Tracking im ersten Testkauf prüfen (Ereignismanager, Testereignisse)
- [ ] Ratgeber schreiben, sobald der Blog angelegt ist
- [ ] Variante E bauen, sobald 20 echte Bewertungen da sind
- [ ] Anzeigen A1 bis A10 als Entwürfe vorbereiten, sobald die Bilder da sind

## Erledigt am 24.09.2026

Alle Seitentypen im eigenen Design, Landingpages B, C, D, Dopplungen entfernt, Produkttexte
bereinigt, Fragen zu Geschmack, Abhängigkeit und Versand, Versand als Vertrauenspunkt,
Kaufleiste am Handy, SEO der Kollektionen, alle Master-Prompt-Dokumente. Einzelheiten in
`LOG.md`.
