# ENTSCHEIDUNGEN.md — was, warum, Alternativen (kurz)

| Datum | Entscheidung | Warum | Verworfene Alternative |
|---|---|---|---|
| 05.08. | **Astro** statt Next.js | Statischer Output ohne Framework-Bundle — Seite hat keinen Frontend-Zustand, Kasse macht Shopify | Next.js (Hydration-Kosten ohne Nutzen), Webflow (Doppelpflege) |
| 05.08. | **produkte.ts als einzige Wahrheit** | Preisänderung war vorher 30 Stellen in 10 Dateien per Perl-Skript | Preise weiter im Markup (Drift-Quelle Nr. 1) |
| 05.08. | **cart.js/mess.js/consent.js unangetastet** in public/ | Kaufweg-Kette (`/cart/clear`, properties) ist erprobtes Lehrgeld | Neuschreiben in Astro (Risiko ohne Mehrwert) |
| 05.08. | **register.css als Zusatzschicht**, brand.css unangetastet | 68 KB erprobtes CSS trägt Rechtstexte + Warenkorb; Anfassen = Risiko | brand.css refactoren (später, Phase 5) |
| 05.08. | Streichpreise mit **SALE_BIS-Automatik** in der Preis-Komponente | Fake-Rabatt durch Vergessen wird strukturell unmöglich (§ 11 PAngV) | manuelles Entfernen am 31.08. (vergessbar) |
| 05.08. | **Keine Stückzahl-Verknappung, kein Zwangs-Countdown-Reset** | Bestand wird nicht verfolgt → jede Zahl wäre erfunden (Anhang Nr. 7 UWG) | „nur noch 3 auf Lager" (abmahnbar) |
| 05.08. | Ersatz: **Countdown auf echtes Enddatum + berechnetes Lieferdatum** | wahr, prüfbar, erzeugt echte Dringlichkeit | — |
| 05.08. | **Umami vor Consent laden** | cookielos, § 25 TDDDG greift nicht; hinter Banner = halbe Daten. Begründung steht in der DS-Erklärung | Umami hinter Consent (misst nur Zustimmende) |
| 06.08. | **Band+Kopf in einem sticky-Wrapper** statt JS-Höhenmessung | Messwert veraltete (196 statt 62 px) — ohne Messung keine Veraltung | ResizeObserver flicken |
| 06.08. | **Sitemap generiert** aus produkte.ts, ohne @astrojs/sitemap | Integration kennt die Produktliste nicht; eigene 60 Zeilen, null Abhängigkeit | @astrojs/sitemap |
| 06.08. | Aufmacher: **Ware statt Hero-Foto** | Einziges Foto zeigte Unordnung (widerlegt Markenkern); erste Kachel von y=1111 auf y=411 | Foto-Hero, Typo-Hero (beide gemessen verworfen) |
| 06.08. | dist wird **immer frisch gebaut** von deploy.ps1 | alter dist-Stand = alte Preise im Upload | dist einchecken/manuell bauen |
| 06.08. | Preis-Check über öffentliches products.json statt Admin-API | kein Token im Repo, läuft überall — und blockiert den Deploy bei Abweichung | Admin-API (Token-Verwaltung), PREISE.md-Solltabelle (veraltet still) |
| 06.08. | UTM-Durchschleifung auf [OFFEN] verschoben | greift in die frisch verifizierte kasseUrl-Kette ein und braucht eigene, belegte Recherche + Test | ungeprüft einbauen (Risiko am Kaufweg) |
| 06.08. | **Astro 5 bleibt** (kein Upgrade auf 7) | statischer Output läuft fehlerfrei, kein Sicherheitsbefund — ein Major-Sprung vor dem Launch wäre Risiko ohne Nutzen; nach Launch neu bewerten | sofort upgraden |
| 06.08. | brand.css-Purge nur für ABGESCHLOSSENE Einzeiler-Regeln | der zeilenbasierte Erstversuch zerriss Mehrzeilen-Regeln (PostCSS-Fehler); 130 tote Regeln = −12 KB reichen, Rest bleibt bis zum nächsten Pass | brace-zählender Vollpurge (Aufwand/Risiko) |
| 06.08. | Ordnungs-Bild als **Band NACH dem Register**, nicht als Aufmacher | die gemessene Falz-Regel (erste Kachel bei y=411 sichtbar) ist eine Inhaber-Entscheidung; jedes Bild davor bräche sie | Bild-Aufmacher (bricht Messung), Opener-Seitenspalte (Opener nur ~150 px hoch — Bild wüchse ihn) |
| 06.08. | KI-Szenen als **galerie[0]** je Produkt | Szene zuerst = Kontext vor Detail; Register-Hover zeigt sie automatisch mit | ans Galerie-Ende (unsichtbar), Hauptbild ersetzen (Hauptbild bleibt ECHTES Produktfoto — Politik) |
