# NEUE MARKE ANLEGEN — Reihenfolge

*Diese Reihenfolge ist nicht beliebig. Sie verhindert die zwei Fehler, die in diesem Projekt
schon passiert sind: eine fertige Website mit Platzhalter-Kauflinks, und ein Markenname,
der wegen Kollision wieder geändert werden musste.*

---

## Schritt 0 — Name prüfen, BEVOR irgendetwas gebaut wird
`namensrecherche.md` ausfüllen: DPMA + EUIPO + Domain + Social-Handles.
**Erst bei niedrigem Risiko weitermachen.** Ein Umbenennen später kostet Website, Shop,
Impressum, Handles und Werbekonten.

## Schritt 1 — Ordner anlegen
`00_FIRMA/30_Vorlagen/00_MARKE-TEMPLATE/` nach `10_MARKEN/<Marke>/` kopieren.
Alle `<MARKE>`-Platzhalter ersetzen. Dateien der Stufe 3 (LOG, Bestellungen, Marketing)
noch löschen — die entstehen später.

## Schritt 2 — Marke definieren
`10_marke.md` ausfüllen: Claim, Farben, Schriften, Tonfall, was die Marke *nicht* ist.
Ohne das wird die Website beliebig.

## Schritt 3 — Produkte sourcen
`20_produkte.md` je Produkt ausfüllen. **Immer mit dem Normalpreis rechnen**, nie mit dem
Aktionspreis. Ersatzlieferant gleich mitsuchen.

## Schritt 4 — Shopify-Store anlegen und Produkte einstellen
Steuer aus (§19) · Versandzone nur Deutschland · deutsche Beschreibung.
Danach die echten **Produkt- und Varianten-IDs** in `00_FAKTEN.md` eintragen.

**Inventar: Verfolgung AN, „Verkaufen wenn nicht vorrätig: Aus", Menge auf einen bewussten Wert (z. B. 20).**
⚠️ *Frühere Fassungen dieser Datei sagten „Verfolgung aus". Das war ein Fehler und wurde am 20.07.2026
korrigiert.* Ohne Verfolgung verkauft der Shop weiter, auch wenn der Lieferant leer ist — dann hast du
Geld genommen und kannst nicht liefern. Shopify prüft den Bestand **im Checkout**, blockt also auch den,
der die Ware schon im Warenkorb liegen hat. Genau das will man.
**Reihenfolge beachten:** Sobald „Verfolgen" gespeichert ist, steht die Menge auf 0 und das Produkt ist
sofort unverkäuflich — Menge unmittelbar danach setzen, über **Produkte → Inventar** (auf der Produktseite
liegt das Feld in einem iframe und nimmt keine Eingaben an).

> ## 🚧 HARTE SPERRE
> **Keine Produktseite bauen, bevor die echte Varianten-ID in `00_FAKTEN.md` steht.**
> Sonst entstehen wieder Platzhalter wie `VARIANTE` im Kauf-Link — und die fallen erst auf,
> wenn ein Kunde nicht bestellen kann. (Genau das ist schon einmal passiert: sieben fertige
> Produktseiten, kein einziger funktionierender Kauf-Button.)

## Schritt 5 — Storefront einrichten
🔴 **Keine eigene Website bauen.** Seit dem 07.08.2026 ist **Shopify das Frontend** — Netlify
ist gekündigt und das Konto gelöscht, es gibt keinen Hoster und keinen Deploy mehr. Wer für
eine neue Marke wieder einen `website/`-Ordner anlegt, baut etwas, das nirgendwo hin kann.

Stattdessen im Shopify-Admin: Theme wählen, Startseite und Sammlungen einrichten, je Produkt
die Produktseite füllen. Pflichtbestandteile jeder Produktseite bleiben gleich:
Bilder · Beschreibung · Maße/Specs · FAQ · **GPSR-Block** · Lieferzeit · § 19-Hinweis.
Footer-Menü mit den Rechts-Links.

## Schritt 6 — Recht ausrollen
Master-Texte aus `00_FIRMA/10_Recht/` ausfertigen → **Shopify-Richtlinien** (Einstellungen →
Richtlinien) und ins Footer-Menü. Datum in `00_FAKTEN.md` §8 und im zentralen Ausrollstand
eintragen.

## Schritt 7 — Tracking
Meta-Pixel im Events-Manager anlegen (unter dem bestehenden Business-Portfolio, kein neues!)
→ über den **Facebook-&-Instagram-Vertriebskanal** mit dem Store verbinden, ID in
`00_FAKTEN.md` §5 festhalten.

## Schritt 7b — Register und Buchhaltung nachziehen ⚠️ wird am häufigsten vergessen
Die neue Marke ist **kein neues Unternehmen**, sondern ein weiteres Etikett auf demselben
Einzelunternehmen. Trotzdem muss sie an vier Stellen bekannt gemacht werden:

| Was | Wo | Warum |
|---|---|---|
| **Markenname in LUCID eintragen** | verpackungsregister.org → bestehende Registrierung → Markennamen | **Keine zweite Registrierung anlegen!** Aber eine fehlende Marke bedeutet Vertriebsverbot, Bußgeld und Abmahnrisiko. Details in `01_STAMMDATEN.md`. |
| Marke beim **dualen System** mitmelden | Lizenzero o. ä. | Mengen laufen über dieselbe Beteiligung |
| **Spalte in der Jahresübersicht** anlegen | `20_Finanzen/JJJJ/00_JAHRESUEBERSICHT.md` | sonst fehlt die Marke in der § 19-Summe |
| **Rechnungs-Präfix** vergeben | `20_Finanzen/01_RECHNUNGSNUMMERN.md` | drei Buchstaben, Zähler läuft firmenweit durch |

> ⚠️ **Der teuerste Denkfehler beim Mehrmarken-Aufbau:** „Jede Marke hat ihre eigene
> § 19-Grenze." Hat sie nicht. Alle Marken zählen **zusammen** in dieselbe 25.000-€-Grenze,
> weil alles derselben Person gehört. Wer fünf Marken auf je 20.000 € bringt, ist bei
> 100.000 € — und damit **mitten im Jahr** aus der Kleinunternehmerregelung raus.
> Siehe `20_Finanzen/00_VERFAHRENSDOKU.md` §8.

## Schritt 8 — Kaufweg prüfen
*(Dieser Schritt hieß bis 07.08.2026 „Freigabe prüfen" und lief über `deploy.ps1`. Das Skript
ist gelöscht — es hat einen Upload-Ordner für Netlify vorbereitet, und beides gibt es nicht
mehr. Begründung: `00_FIRMA/50_Skripte/00_HINWEIS-deploy-entfaellt.md`.)*

Stattdessen im Shop selbst durchklicken: jedes Produkt in den Warenkorb, richtige Variante,
richtiger Preis, Rabattcode zieht, Checkout erreichbar.

⚠️ **Die Schutzwirkung des alten Skripts fällt weg.** Es hat verhindert, dass EK-Preise,
Lieferanten-Item-IDs, IBAN oder Admin-Links versehentlich öffentlich werden. Beim Einfügen
von Texten und Bildern in Shopify jetzt selbst darauf achten.

## Schritt 9 — Launch-Gates abarbeiten
`01_TODO.md` von oben nach unten. Was `[USER]` ist, sammeln und dem Nutzer als Block geben —
nicht einzeln nachfragen.

---

## Was der Nutzer selbst machen muss (nie die KI)
Zahlungsanbieter einrichten · Plan buchen · Domain kaufen · Passwortschutz aus ·
OAuth-Verbindungen freigeben · Werbung schalten · Rechtstexte freigeben · Gewerbe/Register
