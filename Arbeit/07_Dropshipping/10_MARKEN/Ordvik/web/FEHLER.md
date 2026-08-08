# FEHLER.md — Datum | Fehler | Ursache | Fix | Lesson

> Vor ähnlichen Arbeiten ZUERST diese Datei lesen. Neue Fehler sofort eintragen.

| Datum | Fehler | Ursache | Fix | Lesson |
|---|---|---|---|---|
| 05.08. | Hero 1500 px hoch statt 592, Kacheln 600 statt 190 | `aspect-ratio` wird ignoriert, wenn `height:auto` fehlt — width/height-Attribute gewinnen | global `img{height:auto}` in register.css | Bilder brauchen BEIDES: Attribute (CLS) und height:auto |
| 05.08. | Überschrift brach nach jedem Wort um (226 px breit) | `max-width:22ch` am Container — `ch` rechnet mit DESSEN Schriftgröße (~17 px), nicht mit der h1 (109 px) | Zeilenlänge ans Element selbst | `ch`-Breiten nie am Elternelement |
| 05.08. | Neues Markup, alte Styles — Raster ohne Spalten | Astro-Dev-Server liefert nach Komponenten-Änderung veraltete Style-Blöcke unter derselben `data-astro-cid` | `node_modules/.vite` + `.astro` löschen, Server neu | Wenn getComputedStyle `none` liefert für Regeln, die im Quelltext stehen: erst Cache verdächtigen |
| 05.08. | Mengenauswahl unsichtbar trotz Klick | brand.css stylt `.qtier.on`, gesetzt wurde nur `aria-pressed` | Klasse UND Attribut setzen | Bestands-CSS diktiert die Zustandsklassen — nachschauen, nicht raten |
| 05.08. | Kaufknopf tat nichts | Neue Komponenten erfanden eigene Attribute (`data-variante`) — cart.js hört auf `[data-cart-add]` | Vertrag in Kaufweg.astro dokumentiert und eingehalten | Erst den Vertrag des Bestands-JS lesen, dann Markup bauen |
| 05.08. | Leisten-Kauf hätte Farbe/Menge verloren | Zwei Kaufknöpfe, aber `querySelector` (Einzahl) pflegte nur den ersten | `querySelectorAll` + alleSetzen() | Bei fixierten Zweitknöpfen immer Mehrzahl |
| 05.08. | § 19-Satz umformuliert, ftrust/fkontakt gelöscht, tote Klassennamen | Fußzeile „schöner" neu geschrieben statt portiert | wortgetreu wiederhergestellt, vorhandene Klassen | Gestaltung darf den erreichten Rechtsstand nicht zurücksetzen |
| 05.08. | Popup erschien nie | Wartete aufs Cookie-Banner, gab nach 12×5 s endgültig auf | wartet jetzt bis 5 min, dann gut | Rückzugslogik nie „endgültig aufgeben" bei Bedingungen, die der Nutzer steuert |
| 05.08. | deploy.ps1 Parserfehler `MissingEndCurlyBrace` | Umlaute/Gedankenstriche — PS 5.1 liest ohne BOM als ANSI | Block ASCII-rein | deploy.ps1 ist absichtlich ASCII („Pruefe") |
| 05.08. | Perl-Ersetzungen trafen „nichts" | `-CSD` ohne `use utf8;` — € im Muster 3 Bytes, im Text 1 Zeichen | beides setzen | Stille Nicht-Treffer sind Encoding, nicht Abwesenheit |
| 06.08. | Kopfzeile hing 134 px zu tief | ResizeObserver schrieb `--bandH=196` aus Übergangszustand (Band 3-zeilig vor Font-Load) | Messung ABGESCHAFFT: Band+Kopf in einem sticky-Wrapper `.oben` | Layout-Kopplung ohne Messwert bauen, wenn möglich — Werte veralten |
| 06.08. | Build brach: `Expected ")" but found "{"` | Astro-Kommentar als zweites Geschwister in `{cond && (…)}` | Kommentar vor den Ausdruck gezogen | In Astro-Ausdrücken genau EIN Wurzelelement |
| 06.08. | Sitemap wäre von Google abgelehnt worden | Namensraum `sitemap.org` statt `sitemapS.org` | korrigiert | XML-Namensräume zeichengenau prüfen — der Fehler ist lautlos |
| 06.08. | robots.txt zeigte auf nicht existierende sitemap.xml | Handgepflegte Sitemap fiel bei Migration weg | sitemap.xml.ts generiert aus produkte.ts | Migrations-Checkliste: alles prüfen, worauf robots.txt/Netlify/Google zeigen |
| 06.08. | „0 .jpg-Referenzen" war falsch — 14 nutzte der Warenkorb | Suchmuster verlangte führenden Slash, cart.js schreibt Pfade ohne | Muster korrigiert, Refs auf .webp umgestellt, dann erst gelöscht | Vor dem Löschen: Referenzsuche ohne Pfadannahmen |
| 06.08. | PDP-LCP 2,8 s Render-Delay trotz geladenem Bild | Kaufweg-Init tauschte das Hauptbild sofort → srcset weg, zweiter Bildload | Init setzt nur Attribute (mitBild=false), Tausch nur bei Klick | Initialisierung darf keinen sichtbaren Zustand neu laden |
| 06.08. | Kontrast-Fix wirkte nicht trotz richtiger Farbe | brand.css dimmt .fk-hint/.legal/.buybar-small per `opacity` — flattet jede Farbkorrektur wieder unter 4,5:1 | Farbe UND opacity:1 setzen, Dämpfung in die Farbe legen | `opacity` auf Textelementen ist eine Kontrast-Falle: Audit misst den geflatteten Wert |
| 06.08. | Komponenten-Override in register.css verlor gegen Scoping | Astro-Scoping + spätere Chunk-Reihenfolge | Fix in die Komponente selbst statt Gegen-Selektor | Eigene Komponenten im eigenen <style> fixen, nicht von außen bekämpfen |
