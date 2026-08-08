# Ampel-Prüfbericht — Fokuwa, Katana-Regenschirm

*Stand: 06.08.2026. Geprüft am gebauten Stand (`web/dist`) und live im Browser.*
*Keine Rechtsberatung.*

---

## 🔴 Freigabe: NEIN. Zwei rote Punkte, beide von dir zu erledigen.

| # | Punkt | Wer |
|---|---|---|
| 🔴 1 | **Der Shopify-Store ist passwortgeschützt.** Der ganze Kaufweg endet auf `/password`. | du |
| 🔴 2 | **Faserzusammensetzung fehlt.** Pflichtangabe nach Textilkennzeichnung. | du (Lieferant fragen) |

Alles andere steht auf Grün oder Gelb und ist unten begründet.

---

## 1. Technik und Kaufweg

| Prüfung | Ampel | Nachweis |
|---|---|---|
| Seite baut | 🟢 | `npx astro build` → 9 Seiten, keine Fehler |
| Produkt in Shopify aktiv und veröffentlicht | 🟢 | Produkt `11004021440849`, `resourcePublicationsCount: 1` (Onlineshop) |
| Steuer aus | 🟢 | `taxable: false` per API gesetzt und zurückgelesen |
| Inventar nicht verfolgt | 🟢 | `inventoryItem.tracked: false`, `inventoryPolicy: CONTINUE` |
| Versandprofil nur Deutschland, kostenlos | 🟢 | Eine Zone „Deutschland" (DE), eine Methode „Kostenloser Versand" 0,00 €. Keine EU-, keine International-Zone vorhanden — nichts zu löschen |
| Varianten-ID auf der Seite = Shopify | 🟢 | `data-cart-add="54511034859857"` im gebauten HTML |
| Farbe landet als Warenkorb-Eigenschaft | 🟢 | Live geklickt: beide Kaufknöpfe tragen `data-cart-farbe="Rot"`, localStorage `{"v":"54511034859857","q":1,"c":"Rot"}` |
| Warenkorb rechnet richtig | 🟢 | Live: 1 × 44,95 € → Zwischensumme 44,95 € |
| **Kette bis zur Kasse** | 🔴 | **Ungetestet, weil der Store gesperrt ist.** Siehe unten |

### 🔴 Der Blocker: passwortgeschützter Store

```bash
curl -s -o /dev/null -w "%{http_code} -> %{redirect_url}\n" https://w1yc0q-6q.myshopify.com/
```

Ergebnis am 06.08.2026: `302 -> https://w1yc0q-6q.myshopify.com/password`

Damit laufen `/cart/clear`, `/cart/add` und `/checkout` alle auf die Passwortseite.
Der Kunde klickt „Zur Kasse" und landet vor einer Wand.

**Genau das ist bei Kelnora passiert** — dort zeigten alle sechs Rechtstext-Links
auf denselben gesperrten Store. Dieser Prüfbefehl gehört ab jetzt in jede
Launch-Prüfung, bevor irgendetwas als fertig gilt.

**Zu tun (nur du kannst das):**
1. Shopify-Admin → **Vertriebskanäle → Onlineshop → Einstellungen**
2. Abschnitt **„Passwortschutz"** → Haken bei **„Passwort aktivieren" entfernen**
3. Speichern
4. Danach den Befehl oben nochmal laufen lassen — er muss `200` liefern
5. Erst dann die Kette einmal komplett durchklicken: Farbe wählen → In den
   Warenkorb → Zur Kasse. In der Kasse muss **„Farbe: Rot"** an der Position stehen

⚠️ Ich bestelle nicht selbst und schließe keinen Kauf ab. Der letzte Klick ist deiner.

---

## 2. Recht

| Prüfung | Ampel | Ergebnis |
|---|---|---|
| § 42a WaffG — Verkauf und Führen | 🟢 | Zulässig. „Anscheinswaffe" erfasst nach Anlage 1 Abschn. 1 **Unterabschn. 1** Nr. 1.6 WaffG ausschließlich **Schusswaffen**-Nachbildungen. Schwert-Attrappen fallen begrifflich nicht darunter. Hieb- und Stoßwaffe ist er auch nicht: Anlage 1 Abschn. 1 Unterabschn. 2 Nr. 1.1 stellt auf die **Zweckbestimmung** ab, nicht auf das Aussehen |
| Altersgrenze aus dem WaffG | 🟢 | Keine. § 2 Abs. 1 WaffG gilt nur für Waffen |
| Anlage 2 Abschn. 1 Nr. 1.3.1 WaffG (getarnte Hieb-/Stoßwaffen) | 🟢 | Greift nicht. Der Tatbestand setzt eine **echte** Waffe voraus, die als harmloser Gegenstand getarnt ist. Hier ist es umgekehrt |
| Waffenverbotszonen / Polizeipraxis | 🟡 | Der Schirm fällt nicht unter den Wortlaut („Waffen und Messer"). Aber § 42c WaffG erlaubt in den Zonen **verdachtsunabhängige** Kontrollen, in Berlin seit 17.07.2025 im **gesamten ÖPNV**. Daraus wurden Warnhinweise, keine Beschwichtigung |
| GPSR-Block auf der Produktseite | 🟢 | Herstellerrolle, Name, Anschrift, elektronische Adresse, Produktart, Modellbezeichnung, Warnhinweise auf Deutsch — sichtbar, nicht weggeklappt (Art. 19) |
| **Textilkennzeichnung** | 🔴 | **Greift.** Siehe unten |
| Spielzeugabgrenzung | 🟢 | „Kein Spielzeug, nicht für Kinder unter 14 Jahren" steht auf der Produkt- und der Startseite. Keine kindliche Bildsprache, kein „Cosplay"-Framing |
| Anime-/Film-/Spielebezüge | 🟢 | Null Treffer im gebauten Stand. Der Lieferanten-Listingtitel enthält „Dämonentöter", „kimetsu no yaiba" und „Tanjirou" — **nichts davon** wurde übernommen |
| § 19 UStG | 🟢 | Kein „inkl. MwSt." im gebauten Stand (0 Treffer). Fußzeile nennt den Endpreis-Hinweis auf jeder Seite |
| Streichpreis / Omnibus | 🟢 | Kein Streichpreis. `bezugspreis` in `produkte.ts` bewusst leer, weil es keinen 30-Tage-Bestpreis gibt. `rabatt()` in cart.js gibt fest `null` zurück |
| Fake-Verknappung, Countdown, erfundene Bewertungen | 🟢 | Nichts davon vorhanden. Kein `aggregateRating` im JSON-LD |
| Sechs Rechtsseiten lokal erreichbar | 🟢 | impressum, datenschutz, agb, widerruf, versand, kontakt — alle als eigene Datei gebaut, alle aus dem Fuß verlinkt, **kein** Link auf Shopify-Policies (0 Treffer) |
| Widerrufsbelehrung vollständig | 🟢 | Alle **drei** Fristbeginn-Absätze (Ware / letzte Ware / letzte Teilsendung) + Muster-Widerrufsformular |

### 🔴 Textilkennzeichnung — die Annahme im Auftrag war falsch

Im Auftrag stand: *„Schirme stehen in Anhang V der VO (EU) 1007/2011 — prüfe, ob die
Ausnahme greift."*

**Sie greift nicht.** Geprüft am Verordnungstext:

- **Art. 2 Abs. 2 lit. b VO (EU) 1007/2011** nennt **Schirmbezüge ausdrücklich** und
  stellt sie den Textilerzeugnissen gleich, sobald der Bezug zu mindestens
  80 Gewichtsprozent aus Textilkomponenten besteht. Die Schwelle bezieht sich auf den
  **Bezug**, nicht auf den ganzen Schirm — Gestell und Griff aus Metall und Kunststoff
  sind dafür egal.
- **Anhang V** (Ausnahmekatalog) enthält **keine** Position, die Schirme oder ihre
  Bezüge erfasst. Anhang IV ebenfalls nicht.
- Ein Bezug aus Polyestergewebe liegt damit klar über der Schwelle.

**Folge:** Die Faserzusammensetzung in Prozent muss auf Deutsch am Produkt **und**
im Online-Angebot vor Kaufabschluss stehen.

**Aktueller Stand:** Der Lieferant schreibt nur „hochdichtes Polyestergewebe" — **ohne
Prozentangabe**. Das reicht nicht. Die Produktseite sagt das derzeit ehrlich
(„Faserzusammensetzung in Prozent liegt noch nicht vor"), aber das ist kein Ersatz
für die Pflichtangabe.

**Zu tun:** Beim Lieferanten die Faserzusammensetzung **schriftlich** anfordern
(z. B. „100 % Polyester"), dann in `web/src/data/produkte.ts` unter `daten.Bezug`
eintragen und `geprueft` auf `true` setzen. Klassischer Abmahngrund — vor dem
Livegang erledigen.

---

## 3. Inhalt und Zahlen

| Prüfung | Ampel | Ergebnis |
|---|---|---|
| Lieferzeit ehrlich und überall gleich | 🟢 | „3 bis 4 Wochen" auf allen 9 Seiten **und** im Warenkorb. Der Rechtstext-Master nennt 10–15 Werktage — bewusst **nicht** übernommen (Begründung unten) |
| Keine technische Zusage ohne Beleg | 🟢 | „winddicht", „sturmfest", „wasserdicht" kommen nicht vor |
| Lieferantenangaben gekennzeichnet | 🟢 | Jede ungeprüfte Zeile im Datenblatt trägt „Lieferantenangabe, von uns noch nicht nachgemessen" |
| Einkaufspreise nicht im Auslieferordner | 🟢 | 0 Treffer für `18.69`, `ekNetto`, `aliexpress` in `dist/` |
| Kalkulation | 🟡 | VK 44,95 € − EK 18,69 € = **26,26 € Rohmarge**. ⚠️ Der EK ist ein Aktionspreis, die Aktion lief am **07.08.2026** aus. Nach dem Wareneingang neu rechnen |

### Warum nicht „10–15 Werktage"

Der Lieferant nannte am 06.08.2026 für dieses Angebot **„Zustellung: Um Aug 27–30"** —
21 bis 24 Kalendertage. Zusätzlich mit dem AliExpress-Filter „Versand von: Deutschland"
geprüft: **kein einziger** Katana-Schirm aus einem EU-Lager. Jede Bestellung kommt aus
China. Eine Zusage von 10–15 Werktagen wäre nicht haltbar.

---

## 4. Register und Konten

| Prüfung | Ampel | Ergebnis |
|---|---|---|
| WEEE | 🟢 | Nicht nötig, keine Elektronik im Produkt |
| Batteriegesetz | 🟢 | Nicht nötig |
| LUCID Markenname „Fokuwa" | ⬜ | **Nicht geprüft** — die Prüfung war ausdrücklich abbestellt. Vor dem Livegang gegenprüfen: Suche über den **Unternehmensnamen**, nicht über das Feld „Markenname" |
| Namensprüfung „Fokuwa" Klasse 18 | ⬜ | DPMA-Identitätssuche `(marke="Fokuwa")` lief noch: **0 Treffer** über alle drei Datenbestände. Die Ähnlichkeitssuche mit Platzhaltern wurde abgebrochen, als du die Recherche abbestellt hast. ⚠️ Die alte Fokuwa-Prüfung galt dem Elektro-Sortiment — **Klasse 18 (Regenschirme) ist ungeprüft**. Genau daran ist OVANDA gescheitert |
| Meta-/TikTok-Pixel | 🟡 | Bewusst **keine** ID eingetragen. Die Ordvik-ID hier einzutragen würde beide Datensätze wertlos machen |

---

## 5. Was du wissen musst, bevor Werbebudget fließt

**Bezahlte Werbung für dieses Produkt ist bei Meta und TikTok voraussichtlich gesperrt.**
Beide führen „Schwerter" in der Verbotsliste ihrer Werberichtlinien, und die Vorprüfung
läuft **bildbasiert** — eine Beschreibung als „Regenschirm" hilft dem Klassifikator nicht.

⚠️ Der Strang „Werbeplattformen" der Rechtsprüfung ist wegen eines Sitzungslimits
**nicht fertig geworden**. Die Aussage stammt aus der Vorrecherche vom 23.07.2026 und ist
**nicht neu belegt**. Behandle sie als Warnung, nicht als Befund.

🔴 **Das Risiko ist nicht die abgelehnte Anzeige, sondern das Konto:** Das Werbekonto hängt
am gemeinsamen Portfolio „Zänker Brands" (`1391439959572545`) zusammen mit Ordvik und
Kelnora. Wiederholte Verstöße lösen ein Review auf **Kontoebene** aus — das träfe alle
Marken.

➡️ Vor dem ersten Werbeeuro: die Plattformrichtlinien belegen lassen, und einen Testlauf
nur über ein Konto fahren, das **nicht** an diesem Portfolio hängt. Organisches TikTok
unterliegt milderen Regeln als TikTok Ads.

---

## 6. Offene Punkte, sortiert

🔴 **Vor dem Livegang:**
1. Passwortschutz des Stores `w1yc0q-6q` abschalten, dann Kaufkette durchklicken
2. Faserzusammensetzung in Prozent schriftlich vom Lieferanten holen und eintragen
3. Namensprüfung „Fokuwa" für **Klasse 18 und 35** nachholen (Skill `namenspruefung`)
4. LUCID: prüfen, dass der Markenname „Fokuwa" eingetragen ist
5. Domain `fokuwa.de` auf den Shopify-Store `w1yc0q-6q` zeigen lassen
   (🔴 geändert 07.08.2026: das Netlify-Konto ist gekündigt und gelöscht — es gibt kein
   Hosting-Ziel und keinen Deploy mehr, **Shopify ist das Frontend**)

🟡 **Vor dem ersten Werbeeuro:**
6. Meta-/TikTok-Richtlinien für Schwert-Optik belegen
7. Eigener Meta-Datensatz für Fokuwa, ID in `consent.js` eintragen
8. Datenschutzerklärung durch eine gepflegte Fassung ersetzen (IT-Recht Kanzlei o. ä.)

⬜ **Nach dem ersten Wareneingang:**
9. Maße, Gewicht und Material nachmessen, `geprueft: true` setzen
10. Prüfen, dass keine Klinge und keine angeschliffene Spitze verbaut ist —
    davon hängt die gesamte waffenrechtliche Einordnung ab
11. Marge neu rechnen (der EK war ein Aktionspreis)

⚠️ **Beschaffungsrisiko, unabhängig vom Recht:**
Beim verlinkten Angebot standen am 06.08.2026 nur **2 Stück** Schwarz und 3 Stück Silber
auf Lager (Rot: 66). Ein zweites Angebot desselben Verkäufers ist auf **1 Stück pro Kunde**
begrenzt. Als Ausweichquelle geprüft und dokumentiert:
AliExpress `1005008816954916` (AJWD Store) — vollautomatisch, 8 Streben, 18 Stück Schwarz,
Lieferung 9–18 Tage, Titel ohne Anime-Bezüge.
