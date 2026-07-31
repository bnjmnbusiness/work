# AliExpress — Sourcing

*Stand: 2026-07-19*

---

## ⚠️ Immer mit dem Normalpreis rechnen

AliExpress zeigt fast dauerhaft Aktionspreise („Urlaubs-Sale", „Bester Preis in ähnlichen
Angeboten"). Die laufen aus. Wer damit kalkuliert, hat drei Wochen später eine Marge, die
nicht mehr existiert — und einen Verkaufspreis, den er nicht mehr erhöhen kann, ohne
bestehende Kunden zu verärgern.

**Regel:** Vor der Kalkulation prüfen, ob der Preis ein Aktionspreis ist. Im Zweifel den
höheren Wert ansetzen. Im Produktdatenblatt vermerken, welcher Preis zugrunde liegt.

## Technische Eigenheiten
- **Suchseiten blockieren Automatisierung** (CAPTCHA). Im echten Chrome funktionieren sie.
- Direkte Produktseiten (`/item/…`) sind unproblematisch.
- Für Abrufe ohne Browser funktioniert nur `www.aliexpress.com/w/wholesale-…`

## Auswahlkriterien für ein Produkt
1. **Problem stark genug?** Löst es echten Ärger oder ist es nur nett?
2. **Zeigbar in 5 Sekunden?** Ohne Ton, ohne Erklärung. Das entscheidet über Werbung.
3. **Marge:** Verkaufspreis mindestens das Dreifache des Wareneinsatzes, sonst frisst Werbung alles.
4. **Sättigung:** Wenn es jeder verkauft, gewinnt nur der Billigste — das sind wir nicht.
5. **Rechtlich unauffällig?** Elektro/Batterie zieht WEEE- und Batteriepflicht nach sich.
   Cartoon-/Lizenzmotive sind Markenrechtsverletzungen.

## Was immer geprüft wird, bevor ein Produkt aufgenommen wird
- **Ersatzlieferant** suchen und mit Item-ID notieren. Fällt der Hauptlieferant aus, darf das
  nicht den Verkauf stoppen.
- Lieferzeit nach Deutschland realistisch (nicht die Wunschangabe des Verkäufers)
- Bewertungen des **Verkäufers**, nicht nur des Produkts
- Bilder: brauchbar oder müssen eigene her?
- Maße und Material — beim Verkäufer **schriftlich** nachfragen, wenn die Angaben unklar sind.
  Auf der Produktseite darf nur stehen, was belegt ist (R5).

## Verworfene Kandidaten dokumentieren
Im `20_produkte.md` der Marke unter „Verworfen" mit **Grund** notieren. Sonst prüft in drei
Monaten jemand dasselbe Produkt noch einmal.

Beispiele aus diesem Projekt: Plüsch-Wärmflasche (Normalpreis 30 € oder Cartoon-Motiv mit
Lizenzproblem), Cartoon-Socken (Markenrecht).
