# Abgleich sevDesk, Stand 25.09.2026

> Jede Zeile ist ein Umsatz auf N26 (Hauptkonto) oder PayPal, wie sevDesk ihn importiert hat (163 Umsätze,
> 13.07. bis 24.09.2026). Jeder Umsatz ist genau einmal behandelt. Konten nach SKR04 (so ist sevDesk eingerichtet).
> Gebucht per sevDesk-Schnittstelle aus deiner angemeldeten Sitzung; Einzelheiten zur Methode unten.

## Regeln, nach denen gebucht ist

- **PayPal an N26 ist keine Einnahme.** Die drei Überweisungen (13.09. 168,65 €, 20.09. 55,76 €, 21./22.09. 55,76 €) sind
  Umbuchungen zwischen deinen eigenen Konten. Der Umsatz zählt nur einmal: als Kundenzahlung auf PayPal.
- **N26 an PayPal ist auch keine Ausgabe.** Wenn PayPal eine Zahlung von N26 abbucht („Kreditkarteneinzug"), ist das
  eine Umbuchung; die eigentliche Ausgabe steht auf PayPal (Lieferant 31.08., MILES 02.09., IONOS 18.09.).
- **Shopify-Auszahlungen** (STRIPE … SHOPIFY auf N26) sind an die Bestellungen gebucht: der Bruttobetrag als Erlös, die
  Differenz zur Auszahlung als Nebenkosten des Geldverkehrs (6855). Keine Auszahlung ist zusätzlich als Einnahme gebucht.
- **PayPal-Gebühren** stehen je Zahlung als eigener Beleg auf 6855, nicht mit dem Umsatz verrechnet.
- **Testbestellungen mit deiner Karte** (#1001, #1002, zwei in Ordvik) und die erstattete TikTok-Zahlung heben sich auf
  (1370 Durchlaufende Posten, hin und zurück 273,55 €). Die dabei verlorenen Shopify-Gebühren sind Kosten (6855).
- **Auslandsleistungen** (Meta, TikTok, Shopify, Anthropic, Higgsfield, Moonshot, Netlify) mit Steuerregel 13
  „Reverse Charge § 13b ohne Vorsteuerabzug": Als Kleinunternehmer schuldest du darauf 19 % Umsatzsteuer (UStVA Q3,
  Frist 12.10.2026). Grundlage: keine deutsche Umsatzsteuer auf den Abbuchungen (runde Meta-Beträge, Beschluss vom 18.09.).
- **Inländische Rechnungen** (IONOS, sevDesk, Interzero, N26) mit Steuerregel 10: Bruttobetrag als Kosten, keine Vorsteuer.

## Kontrolle nach dem Buchen (in sevDesk gemessen, 25.09.2026, 02:30 Uhr)

| Prüfung | Soll | Ist |
|---|---:|---:|
| Umsätze vollständig zugeordnet (Stand 25.09., 08:45 Uhr) | 163 von 163 | 161 gebucht + 2 automatisch = 163 |
| Offen (Fragen an dich) | 0 | 0, die 17 Posten sind nach deiner Antwort gebucht (unten) |
| Belege angelegt, alle bezahlt | 149 | 149, keine Belegnummer doppelt |
| Bank N26 (1800) = Summe aller N26-Umsätze, alle 140 gebucht | 153,55 € | 153,55 € |
| PayPal (1801) = Summe aller PayPal-Umsätze, alle 23 zugeordnet | 0,00 € | 0,00 € |
| Forderungen (1200): nur RE-1008 (#1021) offen, Auszahlung kommt am 28.09. | 146,88 € Soll | 146,88 € Soll |
| Durchlaufende Posten (1370): Testbestellungen heben sich auf | 0,00 € | 0,00 € |
| Erlöse gebucht (4185) = Umsatz aus Shopify #1003 bis #1021 ohne Tests | 1.420,65 € | 1.420,65 € |
| Nebenkosten des Geldverkehrs (6855), einzeln nachgerechnet | 64,62 € | 64,62 € |

**EÜR 2026 (01.01. bis 31.12., Stand 25.09., 08:45 Uhr):** Betriebseinnahmen 1.275,43 € (Erlöse 1.273,77 €, RE-1008 zählt
erst mit dem Geldeingang), Betriebsausgaben 2.817,58 € (mit 15,00 € Gewerbeanmeldung), Verlust 1.542,15 €. Darin ist die
Umsatzsteuer nach § 13b von **340,43 €** (nach der Prüfung unten, vorher 419,80 € und 382,49 €) noch nicht enthalten: Sie wird über die UStVA Q3 (Frist 12.10.2026) gemeldet und zählt als
Ausgabe, wenn sie bezahlt ist.

## Entscheidung zu den 17 offenen Posten (Benjamin, 25.09.2026), gebucht

„alles ausgaben außer die gewerbenanmeldung sind privat": OA Steglitz-Zehlendorf 15,00 € (13.07.) ist die
Gewerbeanmeldung und steht betrieblich auf 6430 Sonstige Abgaben (Beleg 155903461, Regel 10). Die übrigen 16 Posten
(MILES 8×, Google Play 4×, ALIPAY, Mollie, trotro01, kleinanzeigen), zusammen 153,95 €, stehen als Privatentnahme auf
2100 (Belege 155903481 bis 155903528, Regel 16; MILES 9,99 € vom 02.09. auf dem PayPal-Konto). Vor jeder Buchung
wurde geprüft, dass der Umsatz noch offen ist. Danach ist kein Umsatz mehr offen.

## Prüfung der Rechnungen: Wo steht Umsatzsteuer drauf, wo nicht (25.09.2026, 08:00 Uhr)

| Anbieter | Befund | Folge | § 13b-Steuer Q3 |
|---|---|---|---:|
| Meta (Werbung) | Beleg zeigt „Zwischensumme … Steuern: 0,00 €"; im Werbekonto ist die USt-IdNr. DE464579026 hinterlegt und verifiziert | § 13b richtig | ca. 306,93 € |
| Shopify (Abo und Apps) | Rechnung 21.09.: App 83,54 + Abo 36,00 − Gutschrift 9,29 = 110,25 €, keine Steuerzeile; USt-IdNr. 464579026 per MIAS verifiziert | § 13b richtig | 25,32 € |
| Anthropic (Claude-Abo) | Abo läuft auf „18 €-Rechnung", abgebucht 21,42 € = 18 € + 19 %; 85,70 € = 72 € + 19 % (anteiliger Wechsel) | **Steuer schon im Preis: auf Regel 10 umgebucht** | 0,00 € (vorher 20,35 €) |
| Higgsfield (KI-Bilder) | Preisseite: „Prices exclude VAT … calculated at checkout"; abgebucht 58,31 € = 49 € + 19 %, 30,94 € = 26 € + 19 % | **Steuer schon im Preis: auf Regel 10 umgebucht** | 0,00 € (vorher 16,96 €) |
| TikTok (Münzen) | Die vier Abbuchungen sind Münzkäufe auf tiktok.com (16.08. 59,40, 17.08. 32,40 und 75,60, 21.08. 53,95 = 221,35 €), kein Werbekonto. Beleg „Receipt“ von TikTok Information Technologies UK Ltd. mit deutscher USt-IdNr. DE252497169; laut Kaufbedingungen enthält der Betrag alle anfallenden Steuern | **Steuer schon im Preis: auf Regel 10 umgebucht** | 0,00 € (vorher 42,06 €) |
| Moonshot (Kimi) | 35,26 € ist kein „Betrag plus 19 %"; Anbieter außerhalb der EU; Rechnung nicht gesehen | vorerst § 13b | 6,70 € |
| Netlify | 7,92 € ist kein „Betrag plus 19 %"; in Chrome nicht angemeldet | vorerst § 13b | 1,50 € |

Umgebucht in sevDesk: Belege 155897267 und 155897268 (Anthropic), 155897287 und 155897311 (Higgsfield), dazu am
25.09. um 08:40 Uhr 155897276, 155897279, 155897280 und 155897291 (TikTok-Münzen) von Regel 13 auf Regel 10 („nicht vorsteuerabziehbare Aufwendungen", Bruttobetrag als Kosten). Die EÜR-Ausgaben bleiben
gleich (2.802,58 €), weil die § 13b-Steuer ohnehin erst mit der Zahlung als Ausgabe zählt; nur die Steuerschuld sinkt.
Kontrolle danach: 1200 = 146,88 € Soll, 1800 = 312,51 €, 1801 = 9,99 €, Konto 3837 (§ 13b) = 382,49 € Haben.
Nach TikTok und den 17 Posten (25.09., 08:45 Uhr): § 13b-Steuer aus allen 43 Belegen mit Regel 13 = **340,43 €**
(Kontenbericht 3837 lieferte an dem Morgen serverseitig Fehler 500, deshalb aus den Belegen nachgerechnet);
N26 153,55 €, PayPal 0,00 €, 149 Belege, alle bezahlt.

## Korrektur während des Buchens (erledigt)

Bei drei Shopify-Auszahlungen, die mehrere Bestellungen enthalten (11.09. #1004/#1005, 18.09. #1008/#1010/#1011,
21.09. RE-1001/RE-1000/RE-1002), hat sevDesk die Gebühren-Verrechnung („Zahlungsverkehrskosten") falsch aufgelöst:
Die Rechnungen standen als bezahlt da, im Hauptbuch waren aber 447,89 € zu viel ausgeglichen (Forderungen 301,01 € im
Haben, EÜR-Erlöse 1.721,66 € statt 1.273,77 €). Aufgefallen ist es an der Gegenprüfung des Forderungskontos. Behoben:
alle acht Buchungen zurückgesetzt und neu gebucht, je Gruppe alle Belege bis auf den letzten voll, der letzte mit dem Rest
der Auszahlung und der Gebührendifferenz der ganzen Auszahlung (11.09.: 4,61 €, 18.09.: 10,60 €, 21.09.: 6,09 €).
Die Gebühren stehen deshalb je Auszahlung gesammelt beim letzten Beleg, in der Summe auf den Cent richtig.

⚠️ Für künftige Sammelauszahlungen gilt dasselbe: nie „Zahlungsverkehrskosten" an einem Beleg, der die Auszahlung
nicht vollständig aufbraucht.

## Summen der Belege je Konto

| Konto | Summe |
|---|---:|
| 1370 Durchlaufende Posten | 0,00 € |
| 2100 Privatentnahmen | -289,29 € |
| 2180 Privateinlagen | 2.138,94 € |
| 4830 Sonstige betriebliche Erträge | 1,66 € |
| 5200 Wareneingang | -445,12 € |
| 6300 Sonstige betriebliche Aufwendungen | -51,48 € |
| 6600 Werbekosten | -1.836,77 € |
| 6810 Telefax und Internetkosten | -16,38 € |
| 6830 Buchführungskosten | -15,41 € |
| 6837 Laufende Gebühren für Lizenzen/Software | -372,80 € |
| 6855 Nebenkosten des Geldverkehrs | -25,55 € |

Dazu kommen die Erlöse aus den Bestellungen (Rechnungen RE-1000 bis RE-1007 und Belege #1003 bis #1012) und die
Shopify-Gebühren, die sevDesk bei jeder Auszahlung automatisch auf 6855 bucht.

## Offen: nur du kannst entscheiden

| Datum | Konto | Betrag | Frage |
|---|---|---:|---|
| 13.07. | N26 | -15,00 € | OA StgltzZhld: OA Steglitz-Zehlendorf 15 €: Gewerbeanmeldung (betrieblich) oder Verwarngeld (privat)? |
| 22.07. | N26 | -7,35 € | PAYPAL *ALIPAY EUR: PAYPAL *ALIPAY 7,35 €: Muster/Ware (betrieblich) oder privat? |
| 31.07. | N26 | -1,61 € | PAYPAL *MILES: MILES Carsharing: betriebliche Fahrt oder privat? |
| 01.08. | N26 | -4,90 € | PAYPAL *MILES: MILES |
| 03.08. | N26 | -9,00 € | PAYPAL *MILES: MILES |
| 03.08. | N26 | -0,39 € | PAYPAL *MILES: MILES |
| 05.08. | N26 | -7,05 € | Google Play Apps: Google Play 7,05 €: welche App, betrieblich oder privat? |
| 08.08. | N26 | -0,04 € | PAYPAL *MILES: MILES |
| 09.08. | N26 | -12,61 € | PAYPAL *MILES: MILES |
| 10.08. | N26 | -10,00 € | PAYPAL *MILES: MILES |
| 16.08. | N26 | -17,99 € | Stichting Mollie Payme: Stichting Mollie Payments 17,99 €: was wurde gekauft? |
| 16.08. | N26 | -36,00 € | PAYPAL *trotro01: PAYPAL *trotro01 36,00 €: was wurde gekauft? |
| 18.08. | N26 | -11,44 € | kleinanzeigen.de GmbH: kleinanzeigen.de 11,44 €: Anzeige/Kauf betrieblich oder privat? |
| 31.08. | N26 | -1,19 € | Google Play Apps: Google Play 1,19 € |
| 02.09. | PayPal | -9,99 € | MILES Mobility GmbH: MILES 9,99 € (über PayPal): betrieblich oder privat? |
| 11.09. | N26 | -22,00 € | Google Play Apps: Google Play 22,00 € |
| 14.09. | N26 | -2,39 € | WL*GOOGLE Google Play: Google Play 2,39 € |

Antwort genügt so: „MILES privat, Google Play 22 € ist CapCut (betrieblich), Rest privat". Private Posten buche ich als
Privatentnahme (2100), betriebliche mit dem passenden Konto.

## Alle Umsätze

| # | Datum | Konto | Betrag | Gegenseite / Zweck | Behandlung | Ergebnis |
|---:|---|---|---:|---|---|---|
| 0 | 13.07. | N26 | 25,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897243 |
| 1 | 13.07. | N26 | 0,01 € | PayPal Europe S.a.r.l. / PP.6341.PP/YYR105164588813 | 4830 Sonstige betriebliche Erträge: PayPal Kontobestätigung (Testbuchung 0,01 €) | Beleg 155897244 |
| 2 | 13.07. | N26 | -15,00 € | OA StgltzZhld | [OFFEN] OA Steglitz-Zehlendorf 15 €: Gewerbeanmeldung (betrieblich) oder Verwarngeld (privat)? |  |
| 3 | 13.07. | N26 | 30,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897245 |
| 4 | 15.07. | N26 | -20,00 € | Benjamin Nino Zanker / Gesendet mit N26 | 2100 Privatentnahmen: Privatentnahme aufs Privatkonto | Beleg 155897246 |
| 5 | 22.07. | N26 | -7,35 € | PAYPAL *ALIPAY EUR | [OFFEN] PAYPAL *ALIPAY 7,35 €: Muster/Ware (betrieblich) oder privat? |  |
| 6 | 23.07. | N26 | -28,46 € | SP ORDVIK | 1370 Durchlaufende Posten: Testbestellung Ordvik 23.07., erstattet 26.07. | Beleg 155897247 |
| 7 | 23.07. | N26 | -51,48 € | Interzero Recycling Al | 6300 Sonstige betriebliche Aufwendungen: Verpackungslizenz (VerpackG) | Beleg 155897248 |
| 8 | 23.07. | N26 | 80,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897249 |
| 9 | 24.07. | N26 | 25,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897250 |
| 10 | 24.07. | N26 | -7,92 € | NETLIFY | 6837 Laufende Gebühren für Lizenzen/Software: Netlify (Webhosting) | Beleg 155897251 |
| 11 | 26.07. | N26 | 28,46 € | SP ORDVIK | 1370 Durchlaufende Posten: Erstattung Testbestellung Ordvik 23.07. | Beleg 155897252 |
| 12 | 26.07. | N26 | -1,00 € | Shopify International  / Shopify. 562935474 | 6837 Laufende Gebühren für Lizenzen/Software: Shopify-Rechnung Shopify. 562935474 | Beleg 155897253 |
| 13 | 27.07. | N26 | -1,00 € | Shopify International  / Shopify. 564224138 | 6837 Laufende Gebühren für Lizenzen/Software: Shopify-Rechnung Shopify. 564224138 | Beleg 155897254 |
| 14 | 28.07. | N26 | -47,19 € | PAYPAL *ZHENQIAFS8J | 5200 Wareneingang: Ware (Muster/Lager) über PayPal, [OFFEN: Beleg] | Beleg 155897255 |
| 15 | 28.07. | N26 | 20,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897256 |
| 16 | 31.07. | N26 | -1,61 € | PAYPAL *MILES | [OFFEN] MILES Carsharing: betriebliche Fahrt oder privat? |  |
| 17 | 01.08. | N26 | -4,90 € | PAYPAL *MILES | [OFFEN] MILES |  |
| 18 | 01.08. | N26 | -24,29 € | Benjamin Nino Zanker / Gesendet mit N26 | 2100 Privatentnahmen: Privatentnahme aufs Privatkonto | Beleg 155897257 |
| 19 | 01.08. | N26 | 0,12 € |  / N26 Cashback | 4830 Sonstige betriebliche Erträge: N26 Cashback | Beleg 155897258 |
| 20 | 03.08. | N26 | -35,26 € | MOONSHOT AI | 6837 Laufende Gebühren für Lizenzen/Software: Kimi-Abo | Beleg 155897259 |
| 21 | 03.08. | N26 | 30,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897260 |
| 22 | 03.08. | N26 | -9,00 € | PAYPAL *MILES | [OFFEN] MILES |  |
| 23 | 03.08. | N26 | -0,39 € | PAYPAL *MILES | [OFFEN] MILES |  |
| 24 | 03.08. | N26 | 30,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897261 |
| 25 | 05.08. | N26 | -24,95 € | SP ORDVIK | 1370 Durchlaufende Posten: Testbestellung Ordvik 05.08., erstattet 07.08. | Beleg 155897262 |
| 26 | 05.08. | N26 | 18,94 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897263 |
| 27 | 05.08. | N26 | -7,05 € | Google Play Apps | [OFFEN] Google Play 7,05 €: welche App, betrieblich oder privat? |  |
| 28 | 07.08. | N26 | 24,95 € | SP ORDVIK | 1370 Durchlaufende Posten: Erstattung Testbestellung Ordvik 05.08. | Beleg 155897264 |
| 29 | 08.08. | N26 | -10,00 € | Ben Klemm / Willst du nen Blowi? | 2100 Privatentnahmen: Private Zahlung an Ben Klemm | Beleg 155897265 |
| 30 | 08.08. | N26 | -0,04 € | PAYPAL *MILES | [OFFEN] MILES |  |
| 31 | 08.08. | N26 | 10,00 € | Ben Klemm / Ben der Lebensretter | 2180 Privateinlagen: Private Rückzahlung von Ben Klemm | Beleg 155897266 |
| 32 | 09.08. | N26 | -12,61 € | PAYPAL *MILES | [OFFEN] MILES |  |
| 33 | 10.08. | N26 | -10,00 € | PAYPAL *MILES | [OFFEN] MILES |  |
| 34 | 11.08. | N26 | -85,70 € | ANTHROPIC* CLAUDE SUB | 6837 Laufende Gebühren für Lizenzen/Software: Claude-Abo | Beleg 155897267 |
| 35 | 11.08. | N26 | -21,42 € | ANTHROPIC* CLAUDE SUB | 6837 Laufende Gebühren für Lizenzen/Software: Claude-Abo | Beleg 155897268 |
| 36 | 11.08. | N26 | 150,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897269 |
| 37 | 11.08. | N26 | -1,72 € | Shopify / Shopify | 6855 Nebenkosten des Geldverkehrs: Shopify Payments (Ordvik): Gebühren der erstatteten Testbestellungen 23.07. und 05.08. (2,1 % + 0,30 €) | Beleg 155897270 |
| 38 | 12.08. | N26 | 500,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897271 |
| 39 | 15.08. | N26 | -64,95 € | SP FOKUWA | 1370 Durchlaufende Posten: Testbestellung #1001 (eigene Karte), erstattet | Beleg 155897272 |
| 40 | 16.08. | N26 | -101,19 € | SP FOKUWA | 1370 Durchlaufende Posten: Testbestellung #1002 (eigene Karte), erstattet | Beleg 155897273 |
| 41 | 16.08. | N26 | -17,99 € | Stichting Mollie Payme / PBB9beb7502b5a6228 | [OFFEN] Stichting Mollie Payments 17,99 €: was wurde gekauft? |  |
| 42 | 16.08. | N26 | -59,40 € | PAYPAL *TIKTOK | 6600 Werbekosten: TikTok-Werbung | Beleg 155897276 |
| 43 | 16.08. | N26 | -54,00 € | PAYPAL *TIKTOK | 1370 Durchlaufende Posten: TikTok-Zahlung 16.08. über PayPal, am 19.08. vollständig erstattet | Beleg 155897278 |
| 44 | 16.08. | N26 | -36,00 € | PAYPAL *trotro01 | [OFFEN] PAYPAL *trotro01 36,00 €: was wurde gekauft? |  |
| 45 | 17.08. | N26 | -32,40 € | TIKTOK | 6600 Werbekosten: TikTok-Werbung | Beleg 155897279 |
| 46 | 17.08. | N26 | -75,60 € | PAYPAL *TIKTOK | 6600 Werbekosten: TikTok-Werbung | Beleg 155897280 |
| 47 | 18.08. | N26 | -11,44 € | kleinanzeigen.de GmbH | [OFFEN] kleinanzeigen.de 11,44 €: Anzeige/Kauf betrieblich oder privat? |  |
| 48 | 18.08. | N26 | 80,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897282 |
| 49 | 18.08. | N26 | 64,95 € | SP FOKUWA | 1370 Durchlaufende Posten: Erstattung Testbestellung #1001 | Beleg 155897284 |
| 50 | 19.08. | N26 | 54,00 € | PAYPAL *TIKTOK | 1370 Durchlaufende Posten: Erstattung TikTok-Zahlung vom 16.08. | Beleg 155897286 |
| 51 | 19.08. | N26 | -58,31 € | HIGGSFIELD INC. | 6837 Laufende Gebühren für Lizenzen/Software: Higgsfield (KI-Bilder) | Beleg 155897287 |
| 52 | 19.08. | N26 | 101,19 € | SP FOKUWA | 1370 Durchlaufende Posten: Erstattung Testbestellung #1002 | Beleg 155897288 |
| 53 | 20.08. | N26 | -15,38 € | PAYPAL *IONOS SE | 6810 Telefax und Internetkosten: IONOS (Domain/E-Mail) über PayPal | Beleg 155897290 |
| 54 | 21.08. | N26 | -53,95 € | PAYPAL *TIKTOK | 6600 Werbekosten: TikTok-Werbung | Beleg 155897291 |
| 55 | 23.08. | N26 | -100,00 € | Benjamin Nino Zanker / Gesendet mit N26 | 2100 Privatentnahmen: Privatentnahme aufs Privatkonto | Beleg 155897292 |
| 56 | 24.08. | N26 | -100,00 € | Benjamin Nino Zanker / Gesendet mit N26 | 2100 Privatentnahmen: Privatentnahme aufs Privatkonto | Beleg 155897293 |
| 57 | 24.08. | N26 | -4,08 € | Shopify / Shopify | 6855 Nebenkosten des Geldverkehrs: Shopify Payments: negative Auszahlung 25.08., Gebühren der erstatteten Testbestellungen #1001 und #1002 | Beleg 155897295 |
| 58 | 24.08. | N26 | -21,00 € | Shopify International  / Shopify. 577697080 | 6837 Laufende Gebühren für Lizenzen/Software: Shopify-Rechnung Shopify. 577697080 | Beleg 155897296 |
| 59 | 26.08. | N26 | -25,00 € | Benjamin Nino Zanker / Gesendet mit N26 | 2100 Privatentnahmen: Privatentnahme aufs Privatkonto | Beleg 155897297 |
| 60 | 31.08. | N26 | -1,19 € | Google Play Apps | [OFFEN] Google Play 1,19 € |  |
| 61 | 31.08. | N26 | -19,41 € | PAYPAL *ZHENQIAFS8J | Umbuchung (Geldtransit) mit #65 (N26 zahlt PayPal-Zahlung an Lieferant Zhenqiang (Kartenaufladung)) | Umbuchung mit #65 |
| 62 | 31.08. | N26 | 10,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897298 |
| 63 | 31.08. | PayPal | -0,95 € | Paypal Inc. / Gebühren zu TXID 6TH140828 | 6855 Nebenkosten des Geldverkehrs: PayPal-Gebühr zur Lieferantenzahlung 31.08. (TXID 6TH140828X029423U) | Beleg 155897299 |
| 64 | 31.08. | PayPal | -17,68 € | 157602236@qq.com / TXID 6TH140828X029423U | 5200 Wareneingang: Ware für #1003 über PayPal | Beleg 155897300 |
| 65 | 31.08. | PayPal | 19,41 € | Kreditkarteneinzug / TXID 9HT625307P891084J | Umbuchung (Geldtransit) mit #61 (N26 zahlt PayPal-Zahlung an Lieferant Zhenqiang (Kartenaufladung)) | Umbuchung mit #61 |
| 66 | 31.08. | PayPal | -0,78 € | Paypal Inc. / Gebühren zu TXID 6TH140828 | 6855 Nebenkosten des Geldverkehrs: PayPal-Gebühr zur Lieferantenzahlung 31.08. (TXID 6TH140828X029423U) | Beleg 155897301 |
| 67 | 01.09. | N26 | 0,53 € |  / N26 Cashback | 4830 Sonstige betriebliche Erträge: N26 Cashback | Beleg 155897302 |
| 68 | 02.09. | N26 | -9,99 € | PAYPAL *MILES | Umbuchung (Geldtransit) mit #73 (N26 zahlt PayPal-Zahlung an MILES (Kartenaufladung)) | Umbuchung mit #73 |
| 69 | 02.09. | N26 | 700,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897303 |
| 70 | 02.09. | N26 | -11,11 € | Shenzhen Meiou Tesco E | 5200 Wareneingang: Ware und Versand DDP, [OFFEN: Bestellblatt fehlt] | Beleg 155897304 |
| 71 | 02.09. | N26 | 20,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897305 |
| 72 | 02.09. | PayPal | -9,99 € | MILES Mobility GmbH / TXID 77A86835WB013124S | [OFFEN] MILES 9,99 € (über PayPal): betrieblich oder privat? |  |
| 73 | 02.09. | PayPal | 9,99 € | Kreditkarteneinzug / TXID 73G097470R0716405 | Umbuchung (Geldtransit) mit #68 (N26 zahlt PayPal-Zahlung an MILES (Kartenaufladung)) | Umbuchung mit #68 |
| 74 | 03.09. | PayPal | 1,00 € | IONOS SE / K365145487/005928984353 / | 4830 Sonstige betriebliche Erträge: IONOS Erstattung 1,00 € | Beleg 155897306 |
| 75 | 04.09. | N26 | 63,29 € | STRIPE TECHNOLOGY EURO / SHOPIFY | Erlös #1003 Adriano Lenti 64,95 € | Einnahmebeleg 155897230 |
| 76 | 05.09. | N26 | -140,00 € | FACEBK *9LMFJ2NG44 | 6600 Werbekosten: Meta-Werbung FACEBK *9LMFJ2NG44 | Beleg 155897307 |
| 77 | 06.09. | N26 | -230,00 € | FACEBK *35L7L32G44 | 6600 Werbekosten: Meta-Werbung FACEBK *35L7L32G44 | Beleg 155897308 |
| 78 | 07.09. | N26 | -300,00 € | FACEBK *XVEWM3SF44 | 6600 Werbekosten: Meta-Werbung FACEBK *XVEWM3SF44 | Beleg 155897309 |
| 79 | 07.09. | N26 | -26,24 € | Shenzhen Meiou Tesco E / Gesendet mit N26 | 5200 Wareneingang: Ware und Versand DDP, Bestellblatt #1004-#1005 | Beleg 155897310 |
| 80 | 09.09. | N26 | -30,94 € | HIGGSFIELD INC. | 6837 Laufende Gebühren für Lizenzen/Software: Higgsfield (KI-Bilder) | Beleg 155897311 |
| 81 | 09.09. | N26 | -18,17 € | Shenzhen Meiou Tesco E / Gesendet mit N26 | 5200 Wareneingang: Ware und Versand DDP, Bestellblatt #1006 | Beleg 155897312 |
| 82 | 10.09. | N26 | -11,11 € | Shenzhen Meiou Tesco E / Gesendet mit N26 | 5200 Wareneingang: Ware und Versand DDP, Bestellblatt #1007 | Beleg 155897313 |
| 83 | 11.09. | N26 | -22,00 € | Google Play Apps | [OFFEN] Google Play 22,00 € |  |
| 84 | 11.09. | N26 | -80,00 € | FACEBK *UEU4P3WF44 | 6600 Werbekosten: Meta-Werbung FACEBK *UEU4P3WF44 | Beleg 155897314 |
| 85 | 11.09. | N26 | -4,90 € |  / N26 Business Smart | 6855 Nebenkosten des Geldverkehrs: N26 Business Smart Kontogebühr | Beleg 155897315 |
| 86 | 11.09. | N26 | -11,11 € | Shenzhen Meiou Tesco E / Gesendet mit N26 | 5200 Wareneingang: Ware und Versand DDP, Bestellblatt #1008 | Beleg 155897316 |
| 87 | 11.09. | N26 | 125,43 € | STRIPE TECHNOLOGY EURO / SHOPIFY | Erlös #1004 Yvonne Zgraggen 65,09 €, #1005 Lisa Dannerbauer 64,95 € | #1004 voll 65,09 € (Beleg 155897231), #1005 Rest 60,34 € + Gebühren 4,61 € (Beleg 155897232), korrigiert |
| 88 | 11.09. | PayPal | -3,69 € | Paypal Inc. / Gebühren zu TXID 70C07443G | 6855 Nebenkosten des Geldverkehrs: PayPal-Gebühr zu #1009 | Beleg 155897317 |
| 89 | 11.09. | PayPal | 110,42 € | Alexia Phytides-Camlic / rWFN17cSZxiMo0ENP0ga4r0b3 | Erlös #1009 Alexia Phytides-Camlica 110,42 € | Einnahmebeleg 155897233 |
| 90 | 13.09. | N26 | 168,65 € | PAYPAL*ZAENKER BENJAM | Umbuchung (Geldtransit) mit #94 (PayPal an N26 (Auszahlung #1009, #1012 abzüglich Gebühren)) | Umbuchung mit #94 |
| 91 | 13.09. | PayPal | -2,33 € | Paypal Inc. / Gebühren zu TXID 8HH40713B | 6855 Nebenkosten des Geldverkehrs: PayPal-Gebühr zu #1012 | Beleg 155897318 |
| 92 | 13.09. | PayPal | 64,95 € | Stefanie Janßen / rBbRLH8NDEky6odAZF0PVe2mV | Erlös #1012 Stefanie Janßen 64,95 € | Einnahmebeleg 155897234 |
| 93 | 13.09. | PayPal | -1,70 € | Paypal Inc. / Gebühren zu TXID 0WS94804S | 6855 Nebenkosten des Geldverkehrs: PayPal-Gebühr Überweisung an N26 13.09. | Beleg 155897319 |
| 94 | 13.09. | PayPal | -168,65 € | Sonstiges / TXID 0WS94804S63097228 | Umbuchung (Geldtransit) mit #90 (PayPal an N26 (Auszahlung #1009, #1012 abzüglich Gebühren)) | Umbuchung mit #90 |
| 95 | 14.09. | N26 | -2,00 € | FACEBK *JN2734WF44 | 6600 Werbekosten: Meta-Werbung FACEBK *JN2734WF44 | Beleg 155897320 |
| 96 | 14.09. | N26 | -2,00 € | FACEBK *XANJQ8AG44 | 6600 Werbekosten: Meta-Werbung FACEBK *XANJQ8AG44 | Beleg 155897321 |
| 97 | 14.09. | N26 | -2,00 € | FACEBK *NGCAN42G44 | 6600 Werbekosten: Meta-Werbung FACEBK *NGCAN42G44 | Beleg 155897322 |
| 98 | 14.09. | N26 | -2,00 € | FACEBK *8BKJH4SF44 | 6600 Werbekosten: Meta-Werbung FACEBK *8BKJH4SF44 | Beleg 155897323 |
| 99 | 14.09. | N26 | -2,00 € | FACEBK *ZVGQ366G44 | 6600 Werbekosten: Meta-Werbung FACEBK *ZVGQ366G44 | Beleg 155897324 |
| 100 | 14.09. | N26 | -2,01 € | FACEBK *FMNJQ8AG44 | 6600 Werbekosten: Meta-Werbung FACEBK *FMNJQ8AG44 | Beleg 155897325 |
| 101 | 14.09. | N26 | -2,00 € | FACEBK *2VSWN3NG44 | 6600 Werbekosten: Meta-Werbung FACEBK *2VSWN3NG44 | Beleg 155897326 |
| 102 | 14.09. | N26 | -105,54 € | Shenzhen Meiou Tesco E / Gesendet mit N26 | 5200 Wareneingang: Ware und Versand DDP, Bestellblatt #1009-#1012 | Beleg 155897327 |
| 103 | 14.09. | N26 | -2,01 € | FACEBK *8VZWF3EG44 | 6600 Werbekosten: Meta-Werbung FACEBK *8VZWF3EG44 | Beleg 155897328 |
| 104 | 14.09. | N26 | -2,01 € | FACEBK *25UU366G44 | 6600 Werbekosten: Meta-Werbung FACEBK *25UU366G44 | Beleg 155897329 |
| 105 | 14.09. | N26 | -2,03 € | FACEBK *MLXHN42G44 | 6600 Werbekosten: Meta-Werbung FACEBK *MLXHN42G44 | Beleg 155897331 |
| 106 | 14.09. | N26 | -2,01 € | FACEBK *2EU3G3EG44 | 6600 Werbekosten: Meta-Werbung FACEBK *2EU3G3EG44 | Beleg 155897332 |
| 107 | 14.09. | N26 | -2,00 € | FACEBK *3B9BN42G44 | 6600 Werbekosten: Meta-Werbung FACEBK *3B9BN42G44 | Beleg 155897333 |
| 108 | 14.09. | N26 | -2,01 € | FACEBK *673B34WF44 | 6600 Werbekosten: Meta-Werbung FACEBK *673B34WF44 | Beleg 155897335 |
| 109 | 14.09. | N26 | -2,39 € | WL*GOOGLE Google Play | [OFFEN] Google Play 2,39 € |  |
| 110 | 14.09. | N26 | -250,00 € | FACEBK *P53ZQ3NG44 | 6600 Werbekosten: Meta-Werbung FACEBK *P53ZQ3NG44 | Beleg 155897336 |
| 111 | 14.09. | N26 | 250,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897337 |
| 112 | 14.09. | N26 | -2,00 € | FACEBK *XAUZ566G44 | 6600 Werbekosten: Meta-Werbung FACEBK *XAUZ566G44 | Beleg 155897339 |
| 113 | 14.09. | N26 | -2,02 € | FACEBK *JUEV566G44 | 6600 Werbekosten: Meta-Werbung FACEBK *JUEV566G44 | Beleg 155897340 |
| 114 | 14.09. | N26 | -2,02 € | FACEBK *ATX2Q4JG44 | 6600 Werbekosten: Meta-Werbung FACEBK *ATX2Q4JG44 | Beleg 155897341 |
| 115 | 14.09. | N26 | -2,01 € | FACEBK *HDKB566G44 | 6600 Werbekosten: Meta-Werbung FACEBK *HDKB566G44 | Beleg 155897342 |
| 116 | 14.09. | N26 | -2,00 € | FACEBK *U9FTR8AG44 | 6600 Werbekosten: Meta-Werbung FACEBK *U9FTR8AG44 | Beleg 155897344 |
| 117 | 14.09. | N26 | -2,03 € | FACEBK *U3JX466G44 | 6600 Werbekosten: Meta-Werbung FACEBK *U3JX466G44 | Beleg 155897345 |
| 118 | 14.09. | N26 | -2,01 € | FACEBK *QPEHJ4SF44 | 6600 Werbekosten: Meta-Werbung FACEBK *QPEHJ4SF44 | Beleg 155897347 |
| 119 | 14.09. | N26 | -2,01 € | FACEBK *9ETMP3NG44 | 6600 Werbekosten: Meta-Werbung FACEBK *9ETMP3NG44 | Beleg 155897348 |
| 120 | 14.09. | N26 | -2,01 € | FACEBK *EY7VN42G44 | 6600 Werbekosten: Meta-Werbung FACEBK *EY7VN42G44 | Beleg 155897349 |
| 121 | 14.09. | N26 | -2,00 € | FACEBK *KFU8466G44 | 6600 Werbekosten: Meta-Werbung FACEBK *KFU8466G44 | Beleg 155897350 |
| 122 | 14.09. | N26 | -2,00 € | FACEBK *LY6TQ8AG44 | 6600 Werbekosten: Meta-Werbung FACEBK *LY6TQ8AG44 | Beleg 155897351 |
| 123 | 14.09. | N26 | -2,00 € | FACEBK *4U9GT4SG44 | 6600 Werbekosten: Meta-Werbung FACEBK *4U9GT4SG44 | Beleg 155897353 |
| 124 | 14.09. | N26 | -2,00 € | FACEBK *PKH2P3NG44 | 6600 Werbekosten: Meta-Werbung FACEBK *PKH2P3NG44 | Beleg 155897355 |
| 125 | 14.09. | N26 | -10,06 € | Shenzhen Meiou Tesco E / Gesendet mit N26 | 5200 Wareneingang: Ware und Versand DDP, [OFFEN: Bestellblatt fehlt] | Beleg 155897356 |
| 126 | 14.09. | N26 | -2,00 € | FACEBK *YR2PQ8AG44 | 6600 Werbekosten: Meta-Werbung FACEBK *YR2PQ8AG44 | Beleg 155897357 |
| 127 | 15.09. | N26 | 82,87 € | STRIPE TECHNOLOGY EURO / SHOPIFY | Erlös #1006 Bettina Neumann 84,95 € | Einnahmebeleg 155897235 |
| 128 | 15.09. | N26 | 40,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897358 |
| 129 | 15.09. | N26 | -44,90 € | Shenzhen Meiou Tesco E / Gesendet mit N26 | 5200 Wareneingang: Ware und Versand DDP, Bestellblatt #1013-#1014 | Beleg 155897359 |
| 130 | 17.09. | N26 | 57,81 € | STRIPE TECHNOLOGY EURO / SHOPIFY | Erlös #1007 Brigitte Osl 59,95 € | Einnahmebeleg 155897236 |
| 131 | 17.09. | N26 | -20,80 € | Shenzhen Meiou Tesco E / Gesendet mit N26 | 5200 Wareneingang: Ware und Versand DDP, Bestellblatt #1015 | Beleg 155897361 |
| 132 | 17.09. | N26 | -100,00 € | FACEBK *G3UT35JG44 | 6600 Werbekosten: Meta-Werbung FACEBK *G3UT35JG44 | Beleg 155897362 |
| 133 | 17.09. | N26 | -10,00 € | Benjamin Nino Zanker / Gesendet mit N26 | 2100 Privatentnahmen: Privatentnahme aufs Privatkonto | Beleg 155897363 |
| 134 | 18.09. | N26 | 231,89 € | STRIPE TECHNOLOGY EURO / SHOPIFY | Erlös #1008 Sonja Haas 59,95 €, #1010 Addolorata Resta 117,59 €, #1011 Anuschka Stark 64,95 € | #1008 voll 59,95 € (155897238), #1010 voll 117,59 € (155897239), #1011 Rest 54,35 € + Gebühren 10,60 € (155897240), korrigiert |
| 135 | 18.09. | N26 | -1,00 € | PAYPAL *IONOS SE | Umbuchung (Geldtransit) mit #137 (N26 zahlt PayPal-Zahlung an IONOS (Kartenaufladung)) | Umbuchung mit #137 |
| 136 | 18.09. | PayPal | -1,00 € | IONOS SE / K365145487/005959056723 / | 6810 Telefax und Internetkosten: IONOS 1,00 € über PayPal | Beleg 155897364 |
| 137 | 18.09. | PayPal | 1,00 € | Kreditkarteneinzug / K365145487/005959056723 / | Umbuchung (Geldtransit) mit #135 (N26 zahlt PayPal-Zahlung an IONOS (Kartenaufladung)) | Umbuchung mit #135 |
| 138 | 20.09. | N26 | -15,41 € | sevDesk GmbH / TXID 1578328974 Rechnung z | 6830 Buchführungskosten: sevDesk-Rechnung | Beleg 155897365 |
| 139 | 20.09. | N26 | 55,76 € | PAYPAL*ZAENKER BENJAM | Umbuchung (Geldtransit) mit #144 (PayPal an N26 (Auszahlung #1018)) | Umbuchung mit #144 (Probe) |
| 140 | 20.09. | N26 | -180,00 € | FACEBK *AZHHM5SG44 | 6600 Werbekosten: Meta-Werbung FACEBK *AZHHM5SG44 | Beleg 155897366 |
| 141 | 20.09. | PayPal | -2,14 € | Paypal Inc. / Gebühren zu TXID 8LG62332H | 6855 Nebenkosten des Geldverkehrs: PayPal-Gebühr zu #1018 | Beleg 155897367 |
| 142 | 20.09. | PayPal | 58,46 € | Wolfgang Engelbreit / rYuI7LxYkn9RNF4kAJqIIYi80  | schon zugeordnet RE-1005 (#1018), von sevDesk automatisch zugeordnet | RE-1005, automatisch |
| 143 | 20.09. | PayPal | -0,56 € | Paypal Inc. / Gebühren zu TXID 9AP31887V | 6855 Nebenkosten des Geldverkehrs: PayPal-Gebühr Überweisung an N26 20.09. | Beleg 155897205 (Probe) |
| 144 | 20.09. | PayPal | -55,76 € | Sonstiges / TXID 9AP31887VG3076436 | Umbuchung (Geldtransit) mit #139 (PayPal an N26 (Auszahlung #1018)) | Umbuchung mit #139 (Probe) |
| 145 | 21.09. | N26 | -56,03 € | Shenzhen Meiou Tesco E / Gesendet mit N26 | 5200 Wareneingang: Ware und Versand DDP, [OFFEN: Bestellblatt fehlt] | Beleg 155897368 |
| 146 | 21.09. | N26 | 183,76 € | STRIPE TECHNOLOGY EURO / SHOPIFY | Auszahlung an RE-1001 (#1013, 63,29 €), RE-1000 (#1014, 62,66 €), RE-1002 (#1015, 57,81 €) | RE-1001 voll 64,95 €, RE-1000 voll 64,95 €, RE-1002 Rest 53,86 € + Gebühren 6,09 €, korrigiert |
| 147 | 21.09. | N26 | -29,25 € | Shenzhen Meiou Tesco E / Gesendet mit N26 | 5200 Wareneingang: Ware und Versand DDP, [OFFEN: Bestellblatt fehlt] | Beleg 155897369 |
| 148 | 21.09. | N26 | 55,76 € | PAYPAL*ZAENKER BENJAM | Umbuchung (Geldtransit) mit #157 (PayPal an N26 (Auszahlung #1020)) | Umbuchung mit #157 |
| 149 | 21.09. | PayPal | -2,14 € | Paypal Inc. / Gebühren zu TXID 5ML15942X | 6855 Nebenkosten des Geldverkehrs: PayPal-Gebühr zu #1020 | Beleg 155897371 |
| 150 | 21.09. | PayPal | 58,46 € | Monika Stork-Graebener / r536a7LiTChLTKP39u7zc1fit  | schon zugeordnet RE-1007 (#1020), von sevDesk automatisch zugeordnet | RE-1007, automatisch |
| 151 | 22.09. | N26 | -1,23 € | FACEBK *RWAEL5SF44 | 6600 Werbekosten: Meta-Werbung FACEBK *RWAEL5SF44 | Beleg 155897372 |
| 152 | 22.09. | N26 | -12,76 € | Shenzhen Meiou Tesco E / Gesendet mit N26 | 5200 Wareneingang: Ware und Versand DDP, [OFFEN: Bestellblatt fehlt] | Beleg 155897373 |
| 153 | 22.09. | N26 | -110,25 € | Shopify International  / Shopify. 592874261 | 6837 Laufende Gebühren für Lizenzen/Software: Shopify-Rechnung Shopify. 592874261 | Beleg 155897374 |
| 154 | 22.09. | N26 | -200,00 € | FACEBK *HEVGR52G44 | 6600 Werbekosten: Meta-Werbung FACEBK *HEVGR52G44 | Beleg 155897375 |
| 155 | 22.09. | N26 | 100,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897376 |
| 156 | 22.09. | PayPal | -0,56 € | Paypal Inc. / Gebühren zu TXID 888261934 | 6855 Nebenkosten des Geldverkehrs: PayPal-Gebühr Überweisung an N26 22.09. | Beleg 155897379 |
| 157 | 22.09. | PayPal | -55,76 € | Sonstiges / TXID 8882619345344592B | Umbuchung (Geldtransit) mit #148 (PayPal an N26 (Auszahlung #1020)) | Umbuchung mit #148 |
| 158 | 23.09. | N26 | 54,40 € | STRIPE TECHNOLOGY EURO / SHOPIFY | Auszahlung an RE-1006 (#1016, 54,40 €) | RE-1006 bezahlt |
| 159 | 23.09. | N26 | -80,00 € | FACEBK *KF24T5SF44 | 6600 Werbekosten: Meta-Werbung FACEBK *KF24T5SF44 | Beleg 155897380 |
| 160 | 24.09. | N26 | 20,00 € | Benjamin Nino Zänker | 2180 Privateinlagen: Privateinlage vom Privatkonto | Beleg 155897381 |
| 161 | 24.09. | N26 | -23,17 € | Shenzhen Meiou Tesco E / Gesendet mit N26 | 5200 Wareneingang: Ware und Versand DDP, [OFFEN: Bestellblatt fehlt] | Beleg 155897382 |
| 162 | 24.09. | N26 | 142,96 € | STRIPE TECHNOLOGY EURO / SHOPIFY | Auszahlung an RE-1004 (#1019, 142,96 €) | RE-1004 bezahlt (Probe) |

## Methode (damit nichts doppelt entsteht)

- Jeder Umsatz wird vor dem Buchen neu aus sevDesk gelesen: nur wenn er noch „offen" ist und der offene Betrag passt,
  wird gebucht. Ein zweiter Lauf überspringt alles, was schon erledigt ist.
- Vor jedem neuen Beleg wird nach einem Beleg mit derselben Belegnummer gesucht; gibt es ihn, wird er benutzt statt neu
  angelegt.
- Probebuchungen am Anfang: ein Vorzeichenfehler (Ausgaben brauchen den Betrag negativ) wurde an der ersten Probe
  erkannt, die Buchung mit „Zurücksetzen" vollständig aufgehoben und richtig neu gebucht (Beleg 155897205).

