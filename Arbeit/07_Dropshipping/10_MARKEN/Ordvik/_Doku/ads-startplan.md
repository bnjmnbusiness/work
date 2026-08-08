# Meta-Ads Startplan Ordvik — Stand 30.07.2026

Erstellt auf die Frage *„kannst du ads alles einrichten so dass wir damit starten können?"*.
Alles unten ist gegen den echten Kontostand geprüft, nicht aus der Doku übernommen.

---

## 1. Was heute erledigt wurde

| | |
|---|---|
| **Domain `ordvik.de` verifiziert** | ✅ Meta-Asset-ID `1576021010798101`, Status **Verified** |
| Verifizierungsweg | DNS-TXT `facebook-domain-verification=wctyvzyp4x6449adkyql2959r6w1qd` |
| 🔴 **Achtung seit 07.08.2026** | Dieser TXT-Eintrag lag in der **Netlify-DNS-Zone**, und die Zweitabsicherung als `<meta>`-Tag lag in der eigenen Website. **Beides ist mit der Kündigung weg.** Nach dem Domainumzug auf Shopify muss der TXT-Eintrag in der neuen Zone stehen, sonst fällt die Verifizierung — und damit *Aggregated Event Measurement* — aus. |
| Facebook-Seite „Ordvik" | gefunden: ID `1154690714401976`, `facebook.com/61591976737285` — Zuordnung ins Portfolio bis zum letzten Klick vorbereitet |

**Warum die Domain-Verifizierung kein Formalkram ist:** Ohne sie lässt sich unter
*Aggregated Event Measurement* **kein einziges Conversion-Event priorisieren**. Genau darüber
läuft seit iOS 14.5 die Zuordnung von Käufen zu Anzeigen bei allen Nutzern, die das Tracking
abgelehnt haben — in Deutschland die klare Mehrheit. Ein feuernder Pixel allein reicht dafür
nicht. Das war der stillste der Blocker: nichts meldet einen Fehler, die Zahlen sind nur falsch.

---

## 2. Was noch fehlt — vier Dinge, drei davon nur DU

| # | Was | Warum es blockiert | Wer |
|---|---|---|---|
| 1 | **Seite ins Portfolio** — zweite Checkbox im offenen Dialog | Zustimmung zu Metas Nutzungsbedingungen. Ohne Seite im Portfolio kein Anzeigenabsender. | **DU** (1 Klick) |
| 2 | **Werbekonto ins Portfolio** | `bnjmn.business0` hat **null Werbekonten**. Das vorhandene Konto `711133011559764` hängt privat unter „Dein Konto" — es kommt so nicht an den Pixel `2475060593004232` heran. | **DU** |
| 3 | **Zahlungsmethode** | Wörtlich im Konto: *„Du hast keine Zahlungsmethoden hinzugefügt."* | **DU** — Zahlungsdaten gebe ich nicht ein |
| 4 | **USt-IdNr. eintragen** | siehe § 4 unten — das ist die teuerste Einzelentscheidung im ganzen Setup | **DU** |

⚠️ **Zu Punkt 2, bevor du klickst:** Ein Werbekonto lässt sich in ein Business-Portfolio
verschieben, aber **nicht ohne Weiteres wieder heraus**. Prüfe vorher, dass `bnjmn.business0`
wirklich das Dach bleiben soll. Nach dem Chaos mit „Zänker Brands" (drei Portfolios, tote
Pixel) ist das die Gelegenheit, es einmal richtig zu machen — und dann nicht mehr anzufassen.

---

## 3. Die Zahlen, mit denen wirklich gerechnet werden muss

Die bisherigen Break-even-Werte in `unit-economics.md` sind **zu optimistisch**, weil der
Reverse Charge auf Meta-Rechnungen fehlt (§ 13b UStG, gilt für Kleinunternehmer ausdrücklich
mit — siehe `behoerden-und-pflichten.md`).

| Produkt | VK | Deckungsbeitrag | BE-ROAS bisher | **BE-ROAS real** | **Ziel-CPA netto** |
|---|---|---|---|---|---|
| Organizer-Tasche | 54,95 € | 19,50 € | 2,82 | **3,35** | **16,39 €** |
| Packwürfel-Set | 34,95 € | 17,13 € | 2,04 | **2,43** | **14,39 €** |
| Kulturbeutel | 29,95 € | 14,83 € | 2,02 | **2,40** | **12,46 €** |
| Kabel-Organizer | 29,95 € | 7,87 € | 3,81 | **4,53** | **6,61 €** ⛔ nicht bewerben |
| Reise-Spender | 24,95 € | **nicht gerechnet** | — | — | **vor Start nachholen** |

**Budget real:** 20 €/Tag = 600 €/Monat netto → **714 €/Monat** mit Reverse Charge.

### ⚠️ Die unbequeme Überschlagsrechnung
600 € netto bei CPM 12 € ≈ 50.000 Impressionen → bei 1 % CTR 500 Klicks → bei 1,5 %
Conversion-Rate **rund 7–8 Käufe im Monat**. Mal 19,50 € Deckungsbeitrag = **rund 150 €**,
gegen 714 € Kosten.

Damit der erste Monat aufgeht, bräuchte es eine Conversion-Rate um **7 %**. Neue Marke, keine
Bewertungen, Lieferantenfotos, Preise am oberen Rand des Amazon-Felds, 10–15 Werktage
Lieferzeit — das wird nicht passieren.

➡️ **Der erste Monat ist ein Creative-Test mit Budgetdeckel, keine Umsatzmaßnahme.** Wer ihn
als Umsatzmaßnahme plant, dreht nach zehn Tagen frustriert am falschen Rad. Der Betrag, um den
es geht, ist bekannt und verkraftbar; die Erwartung ist es, die stimmen muss.

### Und der strukturelle Grund
Metas Lernphase verlangt **50 Conversions pro Anzeigengruppe und Woche**. Bei 7–8 Käufen im
**Monat** wird sie nie verlassen. Jede Zahl aus diesem Zeitraum ist Rauschen — sie taugt für
„welches Motiv wird geklickt", nicht für „welches Motiv verkauft".

---

## 4. Die USt-IdNr.-Entscheidung — bitte nicht wegklicken

Das Werbekonto zeigt bereits den Hinweis:
> *„Gib deine USt-IdNr. an … um sicherzustellen, dass auf deine Zahlungen keine USt
> aufgeschlagen wird."*

**Ohne USt-IdNr.:** Meta behandelt dich wie einen Privatkunden und schlägt 19 % auf die
Rechnung. Als Kleinunternehmer ziehst du sie **nicht** als Vorsteuer ab — sie sind endgültige
Kosten. **Und du schuldest die Steuer nach § 13b UStG trotzdem**, weil die Pflicht am
Unternehmerstatus hängt, nicht am Vorhandensein einer Nummer. Ergebnis: Risiko der
Doppelbelastung.

**Mit USt-IdNr.:** Meta rechnet netto ab (Reverse Charge), du meldest die 19 % selbst per
Voranmeldung an und führst sie ab. Gleiche Belastung, aber **einmal statt zweimal** — und
sauber dokumentiert.

➡️ **USt-IdNr. beim BZSt beantragen und eintragen, bevor der erste Euro fließt.** Sie kommt
über den ELSTER-Fragebogen, den du erledigt hast — falls die Nummer noch nicht da ist, ist das
der Grund zu warten. Erste Voranmeldung: **10.10.2026**.

---

## 5. Empfohlene Kampagnenstruktur

**Eine Kampagne. Eine Anzeigengruppe. Das ganze Budget.**

Bei 20 €/Tag ist jede Aufteilung ein Fehler: fünf Anzeigengruppen à 4 € liefern fünfmal
statistisches Nichts statt einmal ein schwaches Signal.

| | |
|---|---|
| **Typ** | Advantage+ Shopping (ASC) — teilt das Budget nicht selbst auf und kommt mit wenig Signal am besten zurecht |
| **Ziel** | Verkäufe / Purchase |
| **Budget** | 20 € Tagesbudget auf Kampagnenebene |
| **Zielgruppe** | Deutschland, 25–55. **Kein Interessen-Targeting** — bei diesem Budget kostet jede Einschränkung mehr Reichweite als sie an Präzision bringt |
| **Platzierungen** | automatisch |
| **Motive** | 3–4 Stück, siehe `assets/ads/` |
| **Laufzeit** | **14 Tage nicht anfassen.** Jede Änderung setzt die Lernphase zurück |

**Namenskonvention** (aus dem Skill `ordvik-ads`): `ORD | ASC | DE | 2026-08 | Test1`

### Welches Produkt zuerst?
Hier steht ein echter Zielkonflikt im Raum, den du entscheiden musst:
- Die **Organizer-Tasche** hat mit 19,50 € den höchsten Deckungsbeitrag — sie ist rechnerisch
  der einzige Startkandidat.
- Du hast am 30.07. aber ausdrücklich gesagt, der Fokus soll **weg** von dieser Tasche, und die
  Website ist entsprechend umgebaut (Reise-Spender führt jetzt).

**Vorschlag:** ASC über den **ganzen Katalog** laufen lassen. Dann entscheidet nicht die
Startseite und nicht das Bauchgefühl, sondern der Markt, welches Produkt zieht — und die Tasche
bleibt als Margenbringer im Rennen, ohne die Marke zu dominieren. Dafür muss aber der
**Deckungsbeitrag des Reise-Spenders nachgerechnet** werden, sonst bewirbst du ein Produkt mit
unbekannter Marge.

---

## 6. Abbruch- und Skalierungsregeln — VOR dem Start festlegen

| Situation | Handlung |
|---|---|
| Nach 3 Tagen **0 Käufe** und CTR < 0,7 % | Motive tauschen, nicht das Targeting |
| Nach 14 Tagen ROAS < 1,0 | Stopp. Das Problem liegt an Produkt/Seite/Foto, nicht am Gebot |
| ROAS stabil 1,0–2,4 | weiterlaufen lassen, **nicht** erhöhen — noch unter Break-even |
| ROAS stabil > 2,4 (Packwürfel/Kulturbeutel) bzw. > 3,35 (Tasche) | Budget in **20-%-Schritten** anheben, frühestens alle 4 Tage |

⚠️ **Rechne den ROAS immer gegen die Spalte „BE-ROAS real" oben**, nie gegen die alte. Der
Unterschied entscheidet zwischen „läuft knapp" und „verliert Geld".

---

## 7. Warenkorbabbrecher — ✅ erledigt

**Die Shopify-Automatisierung „Recover abandoned checkout" steht auf aktiv** (gesehen am
01.08.2026). Der Punkt war am 30.07. als „teuerste offene Lücke" notiert und ist geschlossen.

ℹ️ *Die frühere Sperre („keinen Klaviyo-Flow dazuschalten, sonst zwei Mails an denselben Kunden")
ist am 07.08.2026 gegenstandslos — Klaviyo ist gekündigt und das Konto gelöscht.* **Die Regel
dahinter bleibt gültig:** Kommt je ein zweiter Mailversand dazu, vorher die Shopify-Automatisierung
abschalten — nicht danach.

⚠️ **Was daran noch nicht gut ist:** Der Absender bleibt `store+…@shopifyemail.com`. Sobald die
eigene Sendedomain authentifiziert ist, ist das der Umstellungsgrund — nicht die Gestaltung.
