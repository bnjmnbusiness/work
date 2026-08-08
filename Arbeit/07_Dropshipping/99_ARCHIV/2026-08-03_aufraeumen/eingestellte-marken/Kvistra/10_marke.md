# MARKE — Kvistra

*Stand: 2026-07-23 · Brand-Kit: Farben, Schriften, Claim, Tonfall*

---

## Kern in einem Satz

Kvistra macht Haar-Beauty, die nichts tut, außer nichts kaputtzumachen: Locken, die über
Nacht ohne Hitze entstehen, und Satin, das gleitet statt zu ziehen.

## Claim

**„Locken über Nacht, ganz ohne Hitze."**

Kurzform für Bio und Header: *Sanfte Beauty, während du schläfst.*
Zitat-Band der Startseite: *„Aufwachen, wie man aussehen will." — Null Watt. Null Hitzeschaden.*

Warum dieser Claim und kein anderer: Er nennt den Kaufgrund und den Zeitpunkt in fünf
Wörtern, er verspricht **kein Ergebnis am Haar**, sondern beschreibt einen Vorgang — damit
ist er auch dann tragfähig, wenn keine Wirkstudie existiert (siehe `50_recht.md` §1) — und er
funktioniert als Video-Hook, weil er eine Behauptung aufstellt, die man in zehn Sekunden
zeigen kann: abends einwickeln, morgens ausrollen.

## Positionierung — die Lücke zwischen zwei unbequemen Wegen

|  | Lockenstab | Klassische Hartwickler | **Kvistra** |
|---|---|---|---|
| Hitze am Haar | **ja** | nein | **nein** |
| Zeitaufwand am Morgen | **jeden Morgen** | keiner | **keiner** |
| Nachts tragbar | — | **drückt** | **weich, biegsam** |
| Strom nötig | **ja** | nein | nein |
| Zusätzlicher Nutzen | keiner | keiner | **Schlafhaube gegen Frizz liegt bei** |

Kvistra ist nicht das Beauty-Gerät und nicht der Drogerie-Wickler. Kvistra ist **die Methode,
die stattfindet, während man ohnehin schläft** — die Zeit, in der sonst nichts passiert.

**Wogegen wir antreten, ist nicht der Lockenstab — es ist der Aufwand.** Die Zielgruppe weiß,
dass Hitze strapaziert. Sie nutzt den Stab trotzdem, weil er in zehn Minuten fertig ist. Das
Argument lautet deshalb nicht „Hitze ist schlecht", sondern „du musst dafür morgens nicht
aufstehen".

## Tonfall

**Ist:** warm, ruhig, konkret. Beschreibt einen Handgriff, nicht ein Gefühl. Duzt.

**Ist nicht:** verwandelnd, dramatisch, belehrend, medizinisch, superlativisch. Kein
„endlich", kein „Geheimnis", keine Ausrufezeichenketten. Kein Selbstoptimierungsdruck — die
Leserin hat kein Problem, sie hat einen Morgen.

**Prüfsatz:** Würde eine 27-Jährige, die den Satz vor dem Spiegel liest, ihn ihrer Freundin
so weitererzählen? Wenn er dabei peinlich klänge, umschreiben.

Es gelten zusätzlich die firmenweiten Regeln aus `..\..\00_FIRMA\40_Wissen\copy-regeln.md`.

## Farben

Werte aus `website\brand.css`; die deutschen Namen wurden hier vergeben, damit man in Texten
über sie sprechen kann, ohne Hex-Codes zu tippen.

| Rolle | Name | Hex | CSS-Variable | Einsatz |
|---|---|---|---|---|
| Grundfläche | Puder | `#fbf3ef` | `--paper` | Seitenhintergrund, helle Schrift auf Dunkel |
| Fläche 2 | Puder tief | `#f4e5df` | `--paper-2` | abgesetzte Abschnitte |
| Fläche 3 | Puder dunkel | `#ecd8d0` | `--paper-3` | inaktive Kaufbuttons (`.btn.soon`) |
| Text | Pflaume | `#3d2233` | `--ink` | Fließtext, Überschriften, Kaufbutton |
| Hilfstext | Pflaume hell | `#7a5e6e` | `--ink-soft` | Beschriftungen, Hinweise |
| Dunkelband | Nacht | `#2a1522` | `--char` | dunkle Bänder, `theme-color` der Seiten |
| Akzent | Rosé | `#c17a8a` | `--camel` | Hover, aktive Auswahl |
| Akzent tief | Altrosa | `#a85068` | `--camel-deep` | Eyebrows, Links, Button-Hover |

> ⚠️ **Die Variablennamen lügen.** `--camel` und `--camel-deep` halten ein Rosé und ein
> Altrosa — die Namen sind aus dem Ordvik-Stylesheet übernommen worden, aus dem diese Datei
> hervorging. `index.html` Z. 156 setzt eine Eyebrow über `var(--camel)`. Wer die Namen
> korrigiert, muss beide Dateien anfassen; wer nur eine anfasst, färbt still um.

**Warum kein Rosa und kein Gold:** Beides ist der Regalcode der gesamten Beauty-Kategorie und
signalisiert Drogerie. Die Pflaumen-Grundierung zieht die Marke ins Abendliche — die Produkte
werden vor dem Schlafen benutzt, nicht vor dem Ausgehen. Und sie grenzt gegen die
Schwestermarken ab, die Erdtöne (Ordvik Camel, Mysvik Cocoa) oder Grün-Türkis (Sipra) führen.

**Checkout-Farbe in Shopify** auf `#a85068` setzen (Einstellungen → Checkout → Branding),
sonst steht dort Shopify-Blau `#005BD3` und der Kaufabschluss sieht aus wie ein anderer Shop.

## Schriften

| Rolle | Schrift | Warum |
|---|---|---|
| Überschriften | **Fraunces**, Weight 500, `letter-spacing:-.008em` | weich, hoher Kontrast, wirkt handgesetzt statt technisch |
| Betonung | **Fraunces Italic 400** (`.serif-i`) | trägt die zweite Zeile jeder Überschrift, z. B. „ganz ohne *Hitze*" |
| Fließtext | **Figtree**, 400–600 | ruhig, sehr gut lesbar auf dem Handy |

> ⚠️ Beide Schriften werden derzeit über `fonts.googleapis.com` **nachgeladen**, in allen vier
> HTML-Dateien in Zeile 16. Das überträgt die IP-Adresse jedes Besuchers an Google, bevor das
> Consent-Banner überhaupt erscheint. Vor dem Deploy lokal einbinden — `50_recht.md` §6.

**Bewusst Serif:** Ordvik führt Newsreader, Mysvik Cormorant, Kvistra Fraunces. Fraunces ist
die wärmste und rundeste der drei — sie darf hier weiblicher wirken, ohne verspielt zu werden.

## Wortmarke

„Kvistra" in **Fraunces Semibold, Sperrung 0,2 em**: **K V I S T R A**
(so gesetzt in `brand.css`, Klasse `.brand`, 1,55 rem).
Kein Bildzeichen zum Start. Ein schwaches Logo schadet mehr als keines — und der Name ist
markenrechtlich noch nicht geprüft (`01_TODO.md`, Gate 3). Erst prüfen, dann zeichnen.

## Bildsprache

- **Lifestyle mit Model**, nicht freigestellt — so steht es auch im firmenweiten
  Ads-Playbook: je Marke ein Stil, Kvistra und Mysvik gehen über Lifestyle
- Weiches, warmes Licht; Abend oder früher Morgen, nie Studioblitz
- Haar ist der Bildmittelpunkt, das Produkt liegt darin, statt daneben zu stehen
- Gesichter dürfen vorkommen, müssen aber nicht — die Marke verkauft einen Zustand, keine Person
- **Keine Vorher-Nachher-Gegenüberstellung.** Nie, auch nicht mit echten Bildern ohne Beleg
  (`50_recht.md` §2)
- **Keine fremden Ergebnisfotos** aus Lieferantenmaterial oder von Social Media

## Was die Marke nicht ist

- kein Haarpflege-Versprechen (die Produkte pflegen nichts, sie vermeiden etwas)
- kein Trend-Shop (drei Artikel, die zusammengehören, statt einer Kategorie hinterherzulaufen)
- kein Perfektionsangebot (wer morgens keine Locken will, hat trotzdem ein gutes Kissen)
