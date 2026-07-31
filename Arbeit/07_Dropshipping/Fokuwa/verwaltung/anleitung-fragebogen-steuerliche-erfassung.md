# Klick-Anleitung: Fragebogen zur steuerlichen Erfassung (ELSTER)

*Stand: 19.07.2026 · **Dringend: muss erledigt sein, BEVOR der Shop Umsatz macht** (BRIEFING Teil 10). Dauer: ~30–45 Min.*
*Hinweis: Menü-Bezeichnungen können je ELSTER-Version leicht abweichen — die Reihenfolge bleibt gleich. Steuerliche ENTSCHEIDUNGEN bestätigt der Steuerberater; diese Anleitung setzt nur um, was das BRIEFING vorgibt.*

## Vorher bereitlegen
- ELSTER-Zertifikatsdatei + Passwort (Konto ist laut Session-0-Stand aktiviert)
- Persönliche Steuer-Identifikationsnummer (11-stellig, steht z. B. auf dem letzten Steuerbescheid)
- Gewerbeanmeldung (Datum + Tätigkeitsbeschreibung)
- IBAN des (Geschäfts-)Kontos für SEPA-Lastschrift/Erstattungen

## Schritte

1. **elster.de** → oben rechts **Login** → mit Zertifikatsdatei + Passwort in „Mein ELSTER" anmelden.
2. Menü **Formulare & Leistungen** → **Alle Formulare** → im Suchfeld „**Fragebogen zur steuerlichen Erfassung**" eingeben.
3. Wählen: „**Aufnahme einer gewerblichen, selbständigen (freiberuflichen) oder land- und forstwirtschaftlichen Tätigkeit**" (Einzelunternehmen) → „Ohne Datenübernahme" starten.
4. **Allgemeine Angaben:** Benjamin Zänker, Hindenburgdamm 135, 12203 Berlin · Steuer-ID eintragen · zuständiges Finanzamt (wird nach PLZ vorgeschlagen).
5. **Bankverbindung:** IBAN eintragen; SEPA-Lastschrift für Steuerzahlungen empfohlen (verhindert Säumniszuschläge).
6. **Angaben zum Unternehmen:** Art der Tätigkeit z. B. „Einzelhandel/Onlinehandel (E-Commerce) mit Fokus- und Produktivitätsprodukten" · Beginn = Datum der Gewerbeanmeldung · Betriebsstätte = Wohnadresse.
7. **Geschätzte Einkünfte (konservativ, unverbindlich — BRIEFING-Richtwerte):**
   - Gründungsjahr: Umsatz **5.000–8.000 €**, Gewinn **1.000–3.000 €** (Anlaufkosten!)
   - Folgejahr: Umsatz **15.000–20.000 €**
   - Nicht höher schätzen — hohe Angaben lösen nur unnötige Vorauszahlungen aus.
8. **⚠️ WICHTIGSTER PUNKT — Abschnitt Umsatzsteuer:** Kreuze an, dass die **Kleinunternehmerregelung (§ 19 UStG) in Anspruch genommen wird**. NICHT die Regelbesteuerung wählen. (Voraussichtlicher Gesamtumsatz liegt unter der Kleinunternehmer-Grenze.)
9. **⚠️ USt-IdNr. — diese Empfehlung hat sich am 20.07. geändert.**

   Hier stand vorher „im Zweifel NICHT beantragen". Das gilt so nicht mehr, seit klar ist, dass **Meta-Werbung über Irland abgerechnet wird**: Dafür greift voraussichtlich das Reverse-Charge-Verfahren (§ 13b UStG), und dafür brauchst du eine USt-IdNr., die du Meta mitteilen musst. Details: `legal/steuerberater-fragen.md`, Punkt 0.

   **Wenn du vor dem Absenden jemanden erreichst** (Finanzamt oder Steuerberater): frag genau das und richte dich danach.

   **Wenn nicht:** Kreuze die USt-IdNr. **an**. Sie zu haben löst für sich genommen nichts aus, und du brauchst sie ohnehin, sobald die erste Anzeige läuft. Sie später separat beim BZSt zu beantragen ist ein zusätzlicher Vorgang mit Wartezeit.

   ⚠️ **Das ändert nichts an Punkt 8** — die Kleinunternehmerregelung bleibt angekreuzt. USt-IdNr. und § 19 schließen sich nicht aus.
10. **Lohnsteuer:** keine Arbeitnehmer → Anzahl 0.
11. **Prüfen → Absenden.** Übertragungsprotokoll als PDF speichern → ablegen unter `verwaltung/dokumente/finanzamt/JJJJ-MM-TT_elster_fragebogen-steuerliche-erfassung.pdf`.

## Danach
- [ ] Steuernummer kommt per Post (2–6 Wochen) → in `verwaltung/cockpit.md` eintragen (braucht das Rechnungs-Tool in P7!)
- [ ] In Mein ELSTER → Einstellungen → **E-Mail-Benachrichtigung** bei neuen Nachrichten aktivieren (Teil 10D)
- [ ] TODO.md-Haken setzen + Claude Bescheid geben
