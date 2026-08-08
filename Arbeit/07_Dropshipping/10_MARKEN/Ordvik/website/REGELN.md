# REGELN.md — gelten für JEDE Code-Änderung in diesem Projekt
*Diese Datei liegt im Projektordner von ordvik.de. Jede KI-Instanz (Kimi Code, Claude Code), die hier arbeitet, liest sie zuerst und befolgt sie ohne Ausnahme.*

## Die Kaufkette
1. Der Kaufweg bleibt funktional unverändert: Kette `/cart/clear` → `/cart/add?id=<VARIANTEN-ID>&quantity=1&properties[Farbe]=<Wert>` sowie `cart.js` werden nicht angefasst — es sei denn, die Aufgabenstellung sagt das ausdrücklich und einzeln.
2. `consent.js` wird niemals entfernt, umgangen oder abgeschwächt. Lesen ist erlaubt, Ändern nur mit ausdrücklicher Einzelanweisung.

## Inhalte — was niemals auf die Seite kommt
3. Keine erfundenen Inhalte: keine Bewertungen, Sterne, Kundenstimmen, „Bekannt aus", Siegel, Verkaufszahlen.
4. Keine Streichpreise ohne dokumentierten 30-Tage-Bestpreis. Keine Countdowns, keine künstliche Verknappung.
5. Keine Heilversprechen. „wasserdicht" ist verboten, „wasserabweisend" nur bei bestätigtem Material. „Versand aus Deutschland" ist falsch und verboten. Keine fremden Marken/Logos.
6. Keine Produkt-Claims (Maße, Kapazität, 100-ml, Lieferzeit), die nicht durch das Muster-Ankunfts-Protokoll nachgemessen sind. Angebotswerte des Lieferanten gelten nicht als Quelle.
7. Alle fünf Produkte bleiben gleichwertig — keines wird hervorgehoben.

## Geld, Zugänge, Daten
8. Keine Zahlungen auslösen, keine Abos abschließen, kein OAuth bestätigen, keine Kampagnen scharf schalten. Vorbereiten bis zum letzten Klick — den macht der Mensch. Shopify-Admin-Klicks macht grundsätzlich der Mensch.
9. Keine Passwörter, API-Schlüssel oder Tokens in Dateien, Commits oder Antworten.
10. Einkaufspreise, Margen und Lieferantendaten gehören in KEINE Datei dieses Ordners (die liegen ausschließlich im Obsidian-Vault). Die Datei KIMI-UEBERGABE.md wird NIEMALS in diesen Ordner gelegt.

## Arbeitsweise
11. Vor jeder Änderung: sauberer Git-Stand (`git status`), danach `git commit` mit sprechender Message.
12. Nach jeder Änderung kurz berichten: welche Dateien, welche Zeilen, wie der Mensch das Ergebnis selbst prüft.
13. Autonomes Arbeiten ist vom Inhaber freigegeben (04.08.2026): Agenten dürfen ohne Einzelbestätigung arbeiten. Was bleibt: sauberer Git-Stand vor jedem Lauf, Commit nach jedem Arbeitspaket, Bericht am Ende. Bei Unsicherheit nicht raten — `[OFFEN: …]` in den Bericht und weiter mit dem nächsten Paket.
