# TODO — Mysvik

*Stand: 2026-07-23 · Nur Zukunft. Erledigtes wird gelöscht, nicht abgehakt.*
*`[USER]` = Sicherheitsgrenze, macht nur der Inhaber. `[CLAUDE]` = mache ich.*

---

## 🚦 GATE 1 — bevor der Shop öffentlich wird

| | Aufgabe | Wer |
|---|---|---|
| ☐ | **Zahlungen aktivieren:** Shopify Payments steht auf „Setup abschließen", PayPal auf „Setup unvollständig" — **ohne das ist kein einziger Verkauf möglich** | `[USER]` |
| ☐ | Geschäftsadresse hinterlegen — hat bei Ordvik die Shop-Eröffnung **und** den Passwortschutz blockiert; hier vermutlich derselbe Dialog | `[USER]` |
| ☐ | **Passwortschutz ausschalten** (Store steht auf „Opening soon") | `[USER]` |
| ☐ | Shopify-Anzeigenamen prüfen — steht dort noch „NORDWOLKE"? Wenn ja: auf „Mysvik" ändern, danach `00_FAKTEN.md` §1 korrigieren | `[USER]` |
| ☐ | **Alle 5 Varianten-IDs und Preise am Server gegenprüfen** (`/admin/products/<id>.json`) — die Doku ist an keiner Stelle live verifiziert, und ein DSers-Push hat diese IDs schon einmal ausgetauscht | `[CLAUDE]` |
| ☐ | **Materialangaben entschärfen**, solange keine schriftliche Lieferantenbestätigung vorliegt — betrifft 8 Specs-Zeilen (5 echte PDPs + 3 Platzhalter), davon 3 formal unzulässig. Liste in `50_recht.md` §1 | `[CLAUDE]` |
| ☐ | **Google Fonts und Pexels lokal hosten** — die Site lädt Schriften und zwei Fotos von fremden Servern, **bevor** das Consent-Banner greift. Bei Ordvik war das ein bezifferter DSGVO-Verstoß (`50_recht.md` §5) | `[CLAUDE]` |
| ☐ | Entscheiden: Inventar-Verfolgung **aus** lassen (Stand heute) oder wie bei Ordvik/Sipra auf **an + Menge 20** stellen. Aus = Überverkauf möglich, an = stille Unverkäuflichkeit bei 0 | `[USER]` |
| ☐ | 🔴 **`namensrecherche.md` anlegen — TMview gegen „Mysvik"** in Nizza-Klasse 25 (Bekleidung) und 35. Der Name ist als **einziger im Haus nie geprüft worden**; `50_recht.md` §7 führt ihn als ungeprüft und verweist auf eine Datei, die es nicht gibt. Standard §2 verlangt sie. Im Portfolio ist genau das bei Lyftra teuer geworden | `[CLAUDE]` |
| ☐ | `assets\00_BILDQUELLEN.md` anlegen (Standard §2 zwingend) — `index.html` hotlinkt drei Pexels-Bilder, `10_marke.md` benennt die Lizenzfrage als offenes Risiko | `[CLAUDE]` |
| ☐ | **Zollpauschale 3,00 € belegen oder ersetzen** — quellenlose Annahme, geht in alle fünf Deckungsbeiträge ein (`20_produkte.md`). Firmenweite Zahl → nach Klärung nach `00_FIRMA\` | `[USER]` |
| ☐ | Rechtstexte gegenlesen und freigeben (Impressum, AGB, Widerruf) — steht im Ausrollstand seit dem 13.07. auf `[OFFEN]` | `[USER]` |
| ☐ | Prüfen, ob im Impressum tatsächlich „Mysvik" steht — bei Ordvik stand dort monatelang die alte Marke, obwohl AGB und Widerruf sauber waren | `[CLAUDE]` |
| ☐ | Marke **„Mysvik" in LUCID eintragen** — eine Registrierung, aber jeder Markenname muss einzeln darin stehen. Fehlt sie: Vertriebsverbot, Bußgeld, Abmahnrisiko | `[USER]` |
| ☐ | `website/` über `deploy.ps1` freigeben und zu Netlify hochladen — **ohne Deploy feuert der Meta-Pixel nirgends** | `[USER]` |

### ⚖️ Rechtsbefunde aus der Sipra-Prüfung — hier noch nicht abgearbeitet

| | Aufgabe | Wer |
|---|---|---|
| ☐ | **W-IdNr. beim BZSt prüfen** → falls zugeteilt, ins Impressum (gilt als wahrscheinlichster Abmahnpunkt 2026) | `[USER]` |
| ☐ | **Checkout-Button live prüfen:** muss „Zahlungspflichtig bestellen" o. Ä. heißen, nicht englisch (BGH I ZR 159/24: falscher Button = kein Vertrag) | `[USER]` |
| ☐ | Shopify-Datenschutz-Automatik auf den **OS-Plattform-Link** prüfen (seit 20.07.2025 tot, muss raus) | `[CLAUDE]` |
| ☐ | **Eigene Datenschutzerklärung** einsetzen, die Meta-Pixel, Netlify und Shopify namentlich nennt — die Automatik tut das nicht, und der Pixel ist bereits eingebaut | `[USER]` |
| ☐ | GPSR-Kennzeichnung **am physischen Produkt** klären (Name, Anschrift, Charge) — Muster aus Fokuwa | `[USER]` |

> Volle Rechts-Recherche: `..\..\00_FIRMA\40_Wissen\recht-onlineshop-pflichten-2026.md`

## 🚦 GATE 2 — bevor der erste Werbe-Euro fließt

| | Aufgabe | Wer |
|---|---|---|
| ☐ | **Muster bestellen**, mindestens Hoodie und Leggings — ohne Ware kein Videomaterial und keine geprüften Maße | `[USER]` |
| ☐ | **Eigene Produktfotos** machen. Größter dokumentierter Hebel: Die Site zeigt Lieferantenbilder, die unter anderem Markennamen auch anderswo stehen — eine Rückwärts-Bildersuche führt vom 44,95-€- zum Billigangebot | `[USER]` |
| ☐ | Materialzusammensetzung + Pflegehinweise **schriftlich** beim Lieferanten anfragen (Textilkennzeichnung, `50_recht.md` §1) | `[USER]` |
| ☐ | Am Muster nachmessen und wiegen → `20_produkte.md`; Gewichte in Shopify nachtragen | `[CLAUDE]` |
| ☐ | **Facebook-Seite „Mysvik" anlegen** + Instagram verknüpfen — ohne Seite läuft keine Meta-Anzeige | `[USER]` |
| ☐ | Werbekonto **im Portfolio** anlegen und Zahlung hinterlegen (aktuell nur ein privates Konto, Portfolio hat 0 eigene) | `[USER]` |
| ☐ | Shopify↔Meta-Vertriebskanal verbinden (OAuth) für Checkout-Conversions | `[USER]` |
| ☐ | TikTok-Pixel anlegen, ID → `00_FAKTEN.md` §5 und `consent.js` | `[USER]` |
| ☐ | Testkauf: Variante, Bündelrabatt, Versand 0,00 €, Bestätigungsmail mit AGB-PDF | `[USER]` |
| ☐ | **Warenkorb-Eigenschaft im echten Checkout prüfen** — kommt „Größe 42/43" wirklich an? Der Umlaut ist die wahrscheinlichste Fehlerquelle | `[CLAUDE]` |
| ☐ | Erst **eine** Marke bewerben, nicht drei parallel — Empfehlung des Playbooks | `[USER]` |

## 🚦 GATE 3 — laufender Betrieb

| | Aufgabe | Wer |
|---|---|---|
| ☐ | **AliExpress-Konto in DSers verbinden** (Setting → Account → Link AliExpress) — bis dahin wird jede Bestellung manuell gefulfillt | `[USER]` |
| ☐ | Lieferanten-Mapping der 4 neuen Produkte abschließen — hängt an der DSers-Chrome-Extension und an zwei AliExpress-Achsen | `[USER]` |
| ☐ | Umsatz in `..\..\00_FIRMA\20_Finanzen\2026\00_JAHRESUEBERSICHT.md` eintragen (§ 19-Grenze über **alle** Marken) | `[CLAUDE]` |
| ☐ | Ersten AliExpress-Checkout- **und** Zustellbeleg aufheben und gegen `20_produkte.md` halten — offen ist, wer die 3-€-Zollpauschale zahlt | `[USER]` |
| ☐ | Die drei Platzhalterseiten entscheiden: echtes Produkt beschaffen oder Seiten entfernen | `[USER]` |
| ☐ | Nach Domainkauf `canonical` + `og:url` auf allen 9 Seiten setzen | `[CLAUDE]` |

## Zurückgestellt — bewusst nicht jetzt

| Was | Warum |
|---|---|
| Handle `pnucva-jn` umbenennen | Bricht jeden Kauf-Link in 9 HTML-Dateien und in `consent.js`. Kundenseitig taucht der Handle nur im Checkout auf. Erst zusammen mit dem Domainkauf sinnvoll, dann in einem Durchgang |
| Rabattcode `KUSCHELDUO` umbenennen | Reine Kosmetik aus der NORDWOLKE-Zeit. Ein Kunde sieht den Namen nur, wenn er ihn selbst eintippt — und die Bündel-Links tragen ihn automatisch |
| Bilderordner `nordwolke-*` umbenennen | Liegt in `assets/`, geht nie ins Netz. Umbenennen kostet Zeit und riskiert tote Verweise ohne jeden Kundennutzen |
| Ordner-Standard Stufe 3 (`31_bestellungen.md`, `40_marketing.md`) | Entsteht mit der ersten Bestellung bzw. der ersten Kampagne. Vorratsdateien werden nicht gepflegt |
| DSers-Abo (Advanced 19,90 $/Monat) | Nur nötig für automatische Bestandssynchronisation. Bei ausgeschalteter Inventar-Verfolgung ohne Wirkung. ⚠️ Abgerechnet würde es **über diesen Store** |
| Eigenes Logo | Ein schlechtes Logo schadet mehr als keines. Die Wortmarke in Cormorant trägt bis zum ersten Umsatz |

## Entschieden

**Der Blanket Hoodie behält als einziges Produkt echte Shopify-Varianten.** Die Frage war, ob
die fünf Farben auf Warenkorb-Eigenschaften umgestellt werden sollten, damit alle fünf Produkte
gleich funktionieren. Sie hat sich erledigt: Der Hoodie ist bereits sauber gemappt, seine
Varianten überstanden die Reparatur vom 13.07., und ein Umbau würde genau die IDs anfassen, die
ein DSers-Push schon einmal zerstört hat. Der Preis dafür sind zwei Cart-Link-Muster statt einem
— dokumentiert in `00_FAKTEN.md` §3. Einheitlichkeit ist kein Kundennutzen.

**Versand bleibt DE-only.** EU-weit zieht OSS-Pflichten ab 10.000 € sowie GPSR- und
Verpackungspflichten je Land nach sich. Die Versandrichtlinie sagt ohnehin „nur Deutschland".
