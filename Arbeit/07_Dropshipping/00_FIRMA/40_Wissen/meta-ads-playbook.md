# Meta-Ads — Startpaket für eine neue Marke

*Stand: 2026-08-16 · Firmenweit. Was der Assistent vorbereitet, was der Inhaber klickt.*

> **Was der Assistent nicht darf** (Sicherheitsgrenze, weil Geld oder rechtlich bindend):
> ToS bestätigen, Konten per OAuth verknüpfen, Kampagne veröffentlichen, Zahlung hinterlegen.
> **Alles andere wird entscheidungsfertig vorbereitet.**

⚠️ **Die verbindlichen Fassungen stehen in den Skills**, nicht hier: `meta-setup` (Portfolio,
Werbekonto, Pixel, USt-IdNr., Reverse Charge), `meta-auslieferung` (Auktion, Testaufbau, Budget
je Creative), `bildanzeigen` und `hook-und-copy` (Motive und Texte). Diese Datei ist nur der
Ablauf drumherum. Wo sie einem Skill widerspricht, gilt der Skill.

---

## 1. Was der Inhaber einmalig klickt

1. **Pixel/Datensatz anlegen** (Events-Manager → Datenquellen → Neu → Web). ToS bestätigen,
   ID ins `00_FAKTEN.md` der Marke eintragen.
2. **Shopify ↔ Meta verbinden:** Shopify → Vertriebskanäle → **Facebook & Instagram**
   installieren → mit dem Business-Portfolio verbinden (OAuth) → Datensatz der Marke wählen →
   **Conversions API** aktivieren.
3. **Zahlungsmethode** im Werbekonto hinterlegen.
4. Kampagne aufbauen → **„Veröffentlichen"** (löst Budget und Abbuchung aus).

⛔ **Vorher die USt-IdNr. im Werbekonto eintragen.** Ohne sie schlägt Meta 19 % auf die Rechnung
**und** die Schuld nach § 13b UStG besteht trotzdem → Doppelbelastung ohne Vorsteuerabzug.
Details in `00_FIRMA\10_Recht\behoerden-und-pflichten.md`.

⛔ **Ohne Facebook-Seite für die Marke läuft keine Anzeige.** Stand des Portfolios steht in
`00_FIRMA\03_KONTENREGISTER.md`.

## 2. Der Start, in dieser Reihenfolge

- **Eine Marke, eine Kampagne.** Ziel **Sales/Conversions**, nie „Traffic".
- **Breit starten** (Advantage+ Audience), Land Deutschland, Platzierungen automatisch.
  Interessen nur als zweite Anzeigengruppe, nicht als Start.
- **Mehrere Creatives je Anzeigengruppe** — das Creative ist die Zielgruppe, nicht die Einstellung.
- **Optimierungsziel Kauf.** Attribution 7-Tage-Klick.
- **Budget:** der Rahmen liegt bei rund 150 €/Monat je Marke. Wie es je Creative aufgeteilt wird,
  steht im Skill `meta-auslieferung` — dort auch die Untergrenze, unter der ein Test nichts aussagt.

## 3. Creatives

- **Kurze Videos schlagen Standbilder** — Produkt in Benutzung, Hook in Sekunde 1.
  Wortlose Beweis-Demos schlagen Werbeoptik deutlich.
- **Statisch zuerst als billiges Testfeld**, um die Verkaufsbotschaft zu finden, bevor Video
  Geld kostet → Skill `bildanzeigen`.
- **Je Marke ein Stil**, nicht mischen.
- **Rechtlich:** eigene Fotos oder KI-Szenen auf Basis eigener Fotos. Lieferantenbilder nicht als
  Hauptmotiv KI-bearbeiten (Urheberrecht), KI-Bilder kennzeichnen (Art. 50 KI-VO).

## 4. Nach dem Start

- **Drei Tage laufen lassen** ohne Panik-Änderungen (Lernphase).
- **Kill-Kriterium:** Creative mit hohem CPM und 0 Käufen nach 15–20 € → pausieren, neues testen.
- **Skalieren erst mit stabiler Rendite.** Der Break-even ist der Deckungsbeitrag, nicht der
  Umsatz — die Rechnung steht in der Unit-Economics-Datei der Marke.
- **Budget in 20-%-Schritten** alle paar Tage erhöhen, nicht verdoppeln.
- **Retargeting** erst, wenn der Datensatz genug Ereignisse hat.

⚠️ **Vor jeder Ads-Entscheidung Websuche.** Meta ändert Oberfläche, Namen und Regeln schnell;
was hier steht, ist der Ablauf, nicht der aktuelle Menüpfad.
