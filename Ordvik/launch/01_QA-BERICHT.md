# QA-Bericht

Stand 24.09.2026. Geprüft im Arbeitstheme `196295917901` über die Vorschau, am Desktop (1920 px)
und in einem Fenster mit 390 px Breite (375 px Inhalt, wie ein iPhone). Was nur im echten Handy
oder im Checkout prüfbar ist, steht unten als offen.

## Seiten

| Seite | Desktop | Handy 375 px | Konsolenfehler | Bemerkung |
|---|---|---|---|---|
| Startseite | ✅ | ✅ kein Querüberlauf, Knopf im ersten Bildschirm | keine | Bild am Handy erst am unteren Rand |
| Aroma-Stick (A) | ✅ | ✅ | keine | am Handy Bild, Titel, Preis im ersten Bildschirm, Kaufknopf darunter |
| Landingpage B, C, D | ✅ | ✅ | keine | `noindex`, Canonical ohne Parameter |
| 2er-Set | ✅ | ✅ | keine | „Hölzer wählen", eigene Vorlage |
| Aromakerne | ✅ | ✅ | keine | Kacheln mit Beutelbild |
| 3er-Set | ✅ | ✅ | keine | Zähler „3 von 3 gewählt", Sperre funktioniert |
| 5er-Set | ✅ | ✅ | keine | kein leerer Schritt mehr (behoben 24.09.) |
| Kollektionen | ✅ | ✅ | keine | Zugabe ausgeblendet |
| Warenkorbseite | ✅ | ✅ | keine | Geschenkzeile ohne Mengenfeld |
| Fragen, So funktioniert's, Garantie, Über Ordvik, Kontakt | ✅ | ✅ | keine | |
| Suche | ✅ | ✅ | | „minze" findet 5 Treffer |
| 404 | ✅ | ✅ | | eigenes Design |
| Passwortseite | ✅ | | | eigenes Design statt Horizons englischem „Opening soon", seit 24.09. |
| Blog | ⚪ | ⚪ | | es gibt noch keinen Blog, `/blogs/news` zeigt 404 |

## Funktionen

| Funktion | Ergebnis |
|---|---|
| Holz wechseln ändert Bild und Adresse (`?variant=`) | ✅ |
| „Nur der Stick" ist vorausgewählt, Kerne nur auf Klick | ✅ |
| +3 Beutel: Vorschlag Minze, Kaffee, Zitrone, frei änderbar, Knopf gesperrt bis 3 von 3 | ✅ |
| Summe im Knopf: 59,90 € / 84,80 € / 96,80 € | ✅ |
| Warenkorb bekommt die Eigenschaft „Geschmäcker: Kaffee ×2, Pfirsich" | ✅ |
| Herbstgeschenk kommt mit Aroma-Stick und mit 2er-Set dazu | ✅ |
| Geschenk bleibt bei genau 1, auch wenn jemand 3 einträgt | ✅ |
| Geschenk verschwindet, wenn kein Stick mehr im Warenkorb liegt | ✅ |
| Warenkorb-Schublade: Menge ändern, Entfernen, Zwischensumme, § 19 | ✅ |
| Menü am Handy öffnet als Vollbild, alle Links | ✅ |
| Alle 23 internen Links auf den Hauptseiten | ✅ 200, `/account` leitet zur Anmeldung |
| Cookie-Banner mit „Ablehnen" | ✅ |

## Behoben am 24.09.2026

1. 5er-Set zeigte einen Schritt „Title wählen" mit nur einer Option. Jetzt kein Schritt bei nur
   einer Variante.
2. 2er-Set trug den Vertrauenspunkt „Passt in jeden Aroma-Stick", der zu Kernen gehört. Eigene
   Vorlage mit passenden Punkten.
3. Sichtbare `[OFFEN]`-Marker und „Ohne Zucker. Ohne Kalorien." in den Produkttexten. Entfernt,
   die offenen Punkte stehen jetzt nur noch in den Dateien.
4. Abo in Produkttexten versprochen, obwohl noch kein Plan existiert. Entfernt.
5. 2er-Set-Text behauptete, wer zusammen raucht, höre meist zusammen auf. Entfernt, unbelegt.
6. „Nikotin" stand dreizehnmal auf der Startseite, „30 Tage" dreimal in einer Sektion. Jetzt
   jede Aussage höchstens einmal je Bildschirm und zweimal je Seite.
7. Ankündigungsleiste brach am Handy auf zwei Zeilen um. Text gekürzt.
8. Am Handy war auf der Produktseite beim Laden kein Kaufknopf zu sehen. Die Kaufleiste zeigt
   sich jetzt, solange der eigentliche Knopf nicht im Bild ist. Code ausgeliefert, die
   Sichtprüfung am echten Handy steht aus (siehe unten).

## KI-Look-Prüfung

| Element | Befund |
|---|---|
| Stickfotos | vom Lieferanten, glatte Haut, sehr gleichmäßiges Licht: **wirken generiert** 🟡 |
| Beutelbilder | echte Verpackungsfotos, aber fremde Marke „BREATHING&HABIT" 🔴 |
| Set-Bilder | aus den Beuteln montiert, sauber, erkennbar Montage 🟡 |
| Texte | ohne Gedankenstriche, ohne Ausrufezeichen, ohne Emoji, kurze Sätze ✅ |

## Fünf-Sekunden-Test

Steht in `strategie\07_WEBSITE.md`: Was, für wen und was tun ist klar. Schwach sind Bild und
Beweise, beides hängt an den neuen Fotos und an echten Bewertungen.

## Noch nicht prüfbar

| Punkt | warum | wer |
|---|---|---|
| Checkout, Zahlung, Bestellbestätigung | keine Zahlart aktiv | Benjamin |
| Mails an Kunden (Bestellung, Versand) | erst mit echter Bestellung | Benjamin |
| echtes iPhone und Android | nur Fensterbreite simuliert | Benjamin, nach Veröffentlichung |
| Ladezeit im Livebetrieb | die Vorschau lädt die Vorschauleiste mit | nach Livegang PageSpeed Insights |
| Tracking-Ereignisse | App „Facebook & Instagram" noch nicht verbunden | Benjamin |
| Abo-Schritt | kein Verkaufsplan angelegt | Benjamin |
| Kaufleiste am Handy sichtbar beim Laden | Code geprüft und ausgeliefert; das Testfenster war verdeckt, dort feuert IntersectionObserver nicht | am echten Handy nach Veröffentlichung |

## Bekanntes Restrisiko

Wer die Variante des Geschenks kennt, kann sie über einen direkten Kassenlink ohne Stick
bestellen und zahlt dann nur den Versand. Das Theme entfernt das Geschenk auf jeder Seite, der
Kassenlink umgeht die Seite. Wirtschaftlich klein, ein Beutel Zimt. Ganz schließen ließe sich
das nur mit einer Prüfregel im Checkout über eine App. `[später, falls es vorkommt]`
