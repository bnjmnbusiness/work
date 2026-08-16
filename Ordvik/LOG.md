# ORDVIK, Verlauf

Was wann passiert ist. Was heute gilt, steht in `CLAUDE.md`.

## 23.09.2026

- **Neustart der Marke.** Das alte Ordvik (Reise-Organizer) ist gelöscht und wird nicht
  zurückgeholt. Neues Produkt: Aroma-Stick aus Holz mit austauschbaren Aromakernen, dieselbe
  Gattung wie FÜM und HÜM.
- 14 Verpackungsbilder gelesen, 17 Geschmäcker inventarisiert, **Grapefruit entfernt**
  (Entscheidung Benjamin).
- **Korrektur Benjamin:** sortiert wird nach Geschmack, nie nach Anlass.
- **Korrektur Benjamin:** FÜM-Preise stammten aus eBay. Richtig: 3er 35 €, Abo 25 €; 6er 71 €,
  Abo 50 €.
- **Preise entschieden:** Stick 59,90 €, 2er-Set 79,90 €, Beutel 8,90 €, 3er 24,90 €, 5er
  36,90 €, Abo 10 % monatlich. Kein Streichpreis.
- **Positionierung entschieden:** „Statt der Zigarette", „Der Griff bleibt. Das Nikotin nicht."
- Shopify angelegt: Stick (Hell, Dunkel), Aromakerne (15 Geschmäcker, 5 verkaufbar), 3er-Set,
  5er-Set, 2er-Set, Zimt-Geschenk zu 0 €, Kollektionen, Seiten, Menüs. Shopify Subscriptions
  installiert, Plan fehlt.
- Horizon zuerst eingerichtet, dann auf Benjamins Ansage verworfen: **eigener Code in Shopify**,
  wie bei Fokuwa. Eigene Schriften (Archivo, Fraunces) als Shopify-Dateien, eigenes CSS, eigene
  Warenkorb-Schublade, Kaufbox in Schritten nach dem Muster von FÜM, Herbstgeschenk automatisch.
- Benjamin: „du darfst alles machen", Produkte aktiviert und veröffentlicht. Dann: komplett
  selbstständig durch den ganzen Master-Prompt, ohne Rückfragen.

## 24.09.2026

- Alle übrigen Seitentypen auf eigenes Design umgestellt: Kollektion, Warenkorb, Textseite,
  Kontakt, Suche, 404, Blog, Artikel, dazu Fragen-Seite und „So funktioniert's".
- **Behoben:** 5er-Set zeigte „Title wählen"; 2er-Set trug den Kern-Vertrauenspunkt, hat jetzt
  eine eigene Vorlage `stick-set`.
- **Kaufbox erweitert:** Startbild je Vorlage für Landingpages, Titel des Variantenschritts,
  Geschenkhinweis in jeder Art. Kaufleiste am Handy erscheint jetzt auch vor dem Kaufknopf.
- **Landingpages gebaut:** B Problem, C Mechanismus, D Angebot als `?view=lp-…`, alle
  `noindex`, Canonical ohne Parameter. D blendet die Ankündigungsleiste aus.
- **Dopplungen entfernt** nach Benjamins Regel: „Nikotin" stand dreizehnmal auf der Startseite,
  jetzt zweimal. Laufband und Vergleich von der Startseite genommen, Garantie-Sektion ohne
  dreifache „30 Tage", Ankündigung auf eine Zeile.
- **Produkttexte bereinigt:** sichtbare `[OFFEN]`-Marker, „Ohne Zucker. Ohne Kalorien.",
  Abo-Versprechen und die unbelegte Aussage zum gemeinsamen Aufhören entfernt.
- Neue Antworten: Stärke des Geschmacks, Abhängigkeit vom Stick, Versandkosten. Vertrauenspunkt
  „Versandfrei ab 55 €" (Versand in Deutschland 5,99 €, ab 55 € frei, aus den Shopify-Einstellungen).
- SEO-Titel und Beschreibungen für die Kollektionen und die Kontaktseite.
- **Recherche:** FÜM (Seite, Werbebibliothek, Trustpilot 3,3 bei 778), HÜM (Trustpilot 3,0 bei
  88), NUERA, ORA (Trustpilot 4,1 bei 161), FlaveAir und die internationale Konkurrenz.
- **Befund Werbung:** Meta verbietet Anzeigen für Produkte, die das Rauchen simulieren, auch ohne
  Nikotin. Google Ads ebenso. FÜM wirbt trotzdem mit rund 99 aktiven Anzeigen.
- **Befund A/B-Tests:** Shopifys Rollouts teilt Verkehr erst ab Advanced-Tarif. Aufteilung
  deshalb über Metas A/B-Test mit unterschiedlichen Ziel-URLs.
- **Korrektur:** HÜM führt Kaffee („Rich Coffee"). In `CLAUDE.md` stand, beide Vorbilder hätten
  ihn nicht.
- Alle Master-Prompt-Dokumente geschrieben: `strategie\`, `kreativ\`, `technik\`, `recht\`,
  `launch\`, dazu `00_PLAN.md`.
- Theme-Quelle vollständig nach `Ordvik\theme\` gespiegelt.
- **Eigene Passwortseite** mit eigenem Layout. Vorher hätte ein veröffentlichtes Arbeitstheme
  mit aktivem Passwortschutz Horizons englisches „Opening soon" gezeigt.
- Geprüft: Herbstgeschenk kommt mit dem 2er-Set, bleibt bei genau einem Stück, geht ohne Stick
  wieder raus. 23 interne Links fehlerfrei, keine Konsolenfehler.
- Nicht möglich über den Connector: Theme-Dateien löschen, Kollektion zurückziehen.
