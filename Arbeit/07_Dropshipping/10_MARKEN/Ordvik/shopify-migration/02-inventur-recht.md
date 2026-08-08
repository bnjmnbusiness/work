# 02 — Inventur: Rechtstexte und rechtlich tragende Bausteine

**Stand:** 07.08.2026 · **Zweck:** Bestandsaufnahme vor dem Löschen von `web/` und `website/`.
**Quelle der Volltexte:** `web/src/pages/*.astro` (der aktuelle Stand). Die alten Dateien in
`website/*.html` haben dieselbe Überschriftenfolge und sind inhaltlich deckungsgleich —
maßgeblich ist trotzdem die Astro-Fassung, sie ist neuer.

> ⚠️ **Der Shopify-Connector hat kein `write_legal_policies`.** Jede Richtlinie in diesem
> Dokument muss **von Hand** im Shopify-Admin eingesetzt werden. Lesen geht per API
> (so ist der Ist-Stand unten entstanden), Schreiben nicht. Alle betroffenen Posten sind
> mit **🖐 HANDARBEIT** markiert.

---

## 1. Der wichtigste Befund zuerst

Die Rechtstexte, die **heute in Shopify stehen**, sind **nicht** die Texte der Website.
Sie sind ein älterer Stand und in sechs Punkten falsch. Abgefragt am 07.08.2026 über
`shop { shopPolicies { type title body } }` am Store `jn0udw-04.myshopify.com` (Anzeigename
**Ordvik**, das ist der Store mit dem Handle `ordvik-store`).

| # | Was in Shopify steht | Warum das ein Problem ist | Schwere |
|---|---|---|---|
| 1 | Kontakt-Richtlinie nennt als Firma **„MARLO·ORDNA"** | Ein Markenname, den es nicht mehr gibt. Anbieterkennzeichnung zeigt auf ein anderes Unternehmen. | 🔴 |
| 2 | Impressum lautet **„Benjamin Nino Zänker / Ordvik (Einzelunternehmen)"** | Vorgeschrieben ist **„Ordvik – Inh. Benjamin Nino Zänker"** (work\CLAUDE.md). | 🟡 |
| 3 | Überall steht **`bnjmn.business0@gmail.com`** statt `support@ordvik.de` | Die Website nennt durchgängig `support@ordvik.de`. Zwei verschiedene Kontaktadressen in Impressum und Widerruf sind ein Angriffspunkt. | 🔴 |
| 4 | Telefon **+49 1590 6809**155 | Richtig ist **+49 1590 6809144**. Die 6809155 ist die bekannte Falschnummer. | 🔴 |
| 5 | Datenschutzerklärung ist die **unausgefüllte Shopify-Automatik-Vorlage** mit Liquid-Platzhaltern (`{{ shop_name }}`, `{{ phone }}`, `{{ email }}`, `{% if selling_to_europe %}`) | Enthält **kein Wort** zu Meta-Pixel, Klaviyo, Umami oder Cookie-Einwilligung. | 🔴 |
| 6 | Versandrichtlinie enthält noch den Abschnitt **„Mehrere Artikel kommen getrennt an"** | Am 23.07.2026 auf der Website bewusst entfernt: Tom liefert **alles in einem Paket**. Der Text beschreibt eine Logistik, die es nicht mehr gibt. | 🟡 |
| 7 | AGB in Shopify fehlt **§ 2a** (Vertragsschluss im Einzelnen, Eingabefehler, Vertragstext, Sprache) | Pflichtangaben nach Art. 246c EGBGB. Die Website-Fassung hat ihn, Shopify nicht. | 🔴 |

➡️ **Konsequenz für die Migration:** Es reicht nicht, die Website zu löschen und „Shopify hat
ja schon Richtlinien". Alle sechs Richtlinien müssen mit den Volltexten aus Abschnitt 4
**überschrieben** werden — von Hand.

---

## 2. Was in Shopify wohin gehört

Shopify kennt genau sieben Richtlinien-Typen. Sechs davon passen; alles andere muss eine
normale **Seite** werden (Online Store → Seiten).

| Text | Shopify-Ziel | Typ / Feld | Automatisch verlinkt? |
|---|---|---|---|
| Impressum | **Richtlinie** 🖐 | `LEGAL_NOTICE` | ja, im Checkout-Fuß |
| AGB | **Richtlinie** 🖐 | `TERMS_OF_SERVICE` | ja, im Checkout-Fuß |
| Widerruf & Rückgabe | **Richtlinie** 🖐 | `REFUND_POLICY` (heißt im Admin „Rückerstattungsrichtlinie") | ja, im Checkout-Fuß |
| Datenschutzerklärung | **Richtlinie** 🖐 | `PRIVACY_POLICY` | ja, im Checkout-Fuß |
| Versand | **Richtlinie** 🖐 | `SHIPPING_POLICY` | ja, im Checkout-Fuß |
| Kontaktdaten (Kurzform) | **Richtlinie** 🖐 | `CONTACT_INFORMATION` | ja, im Checkout-Fuß |
| Kontaktseite (die lange, mit „Womit wir am häufigsten helfen") | **Seite** | Online Store → Seiten, Handle `kontakt` | nein — muss ins Fußmenü |
| Ratgeber-Artikel (3 Stück) | **Blogartikel** oder Seiten | — | nein |
| GPSR-Herstellerblock | **Produktbeschreibung** oder **Metafeld** je Produkt | siehe Abschnitt 6 | — |

**Warum beides für den Kontakt:** Die Richtlinie `CONTACT_INFORMATION` ist der Pflichteintrag,
den Shopify im Checkout zeigt. Die lange Kontaktseite ist Verkaufstext und Service — die gehört
in den Shop, nicht in den Checkout.

### 2a. Wo Shopify eigene Automatik-Texte hat, die den eigenen überschreiben würden

| Stelle | Was Shopify von selbst tut | Was zu tun ist |
|---|---|---|
| **Datenschutzerklärung** | Im Richtlinien-Editor gibt es „Aus Vorlage erstellen". Das ersetzt den kompletten Inhalt durch die Shopify-Vorlage mit Liquid-Platzhaltern. **Genau das ist der aktuelle Stand im Store.** | Vorlage **nicht** anklicken. Eigenen Text einsetzen. Falls die Shopify-Vorlage als Grundlage bleiben soll: Platzhalter auflösen **und** den Meta-Pixel-Abschnitt anhängen. *(⛔ Der Klaviyo-Abschnitt (b) entfällt — Dienst am 07.08.2026 gekündigt und gelöscht. Umami: nur falls es weiterbetrieben wird, siehe Abschnitt 5.3.)* |
| **Rückerstattungsrichtlinie** | Shopify bietet eine englischsprachige/US-Vorlage („30 days return"). Die passt nicht zum deutschen 14-Tage-Widerruf. | Amtlichen Mustertext einsetzen, Vorlage ignorieren. |
| **AGB / Versand / Kontakt** | Ebenfalls Vorlagen vorhanden. | Ignorieren. |
| **Impressum (`LEGAL_NOTICE`)** | Keine Vorlage, aber Shopify füllt das Feld beim Einrichten von Märkten teils mit den Shop-Stammdaten vor. | Nach jeder Änderung an Shop-Adresse/Markt gegenprüfen. |
| **Preisanzeige im Theme** | Viele Shopify-Themes schreiben automatisch **„inkl. MwSt."** oder eine Steuerzeile unter den Preis, sobald „Alle Preise enthalten Steuern" aktiv ist. | 🔴 **Muss weg.** § 19 UStG: keine MwSt-Ausweisung. Steuer bleibt bei jedem Produkt aus (`taxable:false`), und die Theme-Zeichenkette ist in den Theme-Spracheinstellungen zu leeren. Auf der Astro-Seite war das gelöst — in Shopify ist es neu zu prüfen. |
| **Versandkosten-Hinweis** | Themes schreiben oft „Versand wird beim Checkout berechnet". | Ersetzen durch „Versand kostenlos" — sonst widerspricht es der Versandrichtlinie. |
| **Checkout-Fußzeile** | Verlinkt die sechs Richtlinien automatisch. | Nichts zu tun, **wenn** sie befüllt sind. Leere Richtlinie = kein Link = fehlende Pflichtangabe. |
| **Shop-Fußzeile (Theme)** | Verlinkt **nichts** von selbst. | 🖐 Fußmenü von Hand anlegen: Impressum, Datenschutz, AGB, Widerruf & Rückgabe, Versand, Kontakt. |
| **§ 19-Satz in der Fußzeile** | Gibt es in Shopify nicht. | 🖐 Muss als Theme-Text nachgebaut werden (Wortlaut in Abschnitt 6.2). |

---

## 3. Der Bestand — Übersicht

| Datei | Zeilen | Rechtsgrundlage | Zustand |
|---|---|---|---|
| `web/src/pages/impressum.astro` | 37 | § 5 DDG, § 18 Abs. 2 MStV | ✅ vollständig |
| `web/src/pages/agb.astro` | 44 | §§ 305 ff. BGB, Art. 246a/246c EGBGB, § 19 UStG | ✅ vollständig, inkl. § 2a |
| `web/src/pages/widerruf.astro` | 80 | Anlage 1 zu Art. 246a § 1 Abs. 2 S. 2 EGBGB | ✅ amtlicher Mustertext + Muster-Widerrufsformular + verständlicher Vorspann |
| `web/src/pages/versand.astro` | 31 | § 312j BGB, PAngV | ✅ vollständig, ohne den alten Mehrpaket-Abschnitt |
| `web/src/pages/kontakt.astro` | 57 | § 5 DDG (Kurzfassung) | ✅ Service-Seite mit Anbieterblock |
| `web/src/pages/datenschutz.astro` | 57 | DSGVO, § 25 TDDDG | ✅ Shopify-Basistext **plus** 4 eigene Abschnitte (Umami, Klaviyo, Meta-Pixel, Cookie-Hinweis) — ⛔ der Klaviyo-Abschnitt wird **nicht** übernommen (Dienst seit 07.08.2026 gelöscht) |
| `web/public/consent.js` | 64 | § 25 Abs. 1 TDDDG, Art. 6 Abs. 1 lit. a DSGVO | ✅ Opt-in-Banner, Pixel erst nach Klick |
| `web/src/components/GpsrBlock.astro` | 76 | GPSR / ProdSG | ✅ auf jeder Produktseite |
| `web/src/components/Preis.astro` | 114 | § 6, § 11 PAngV | ✅ Endpreishinweis am Preis, Streichpreis läuft aus |
| `web/src/components/Fuss.astro` | 96 | § 19 UStG | ✅ Pflichtsatz wortgetreu |
| `web/src/components/Aktionsband.astro` | 130 | UWG Anhang Nr. 7 | ✅ nur belegbare Aussagen |
| `web/src/components/Lieferdatum.astro` | 107 | § 312j BGB | ✅ aus 10–15 Werktagen gerechnet |
| `web/public/newsletter.js` | ~410 | § 7 Abs. 2 Nr. 2 UWG, Art. 6 Abs. 1 lit. a DSGVO | ✅ Double-Opt-In, werbefreie Bestätigungsmail |
| `web/public/_redirects` | 37 | — | 13 Weiterleitungen, davon **6 auf Rechtstexte** |

---

## 4. Die Volltexte

### 4.1 Impressum → Shopify-Richtlinie `LEGAL_NOTICE` 🖐 HANDARBEIT

> ⛔ Der Text ist geprüft und veröffentlicht. Nicht umformulieren, nicht kürzen —
> auch nicht die Firmenbezeichnung.

**Überschrift:** Impressum
**Eyebrow:** Rechtliches

```
Angaben gemäß § 5 DDG:

Ordvik – Inh. Benjamin Nino Zänker

Einzelunternehmen
Hindenburgdamm 135
12203 Berlin
Deutschland

Kontakt:
E-Mail: support@ordvik.de
Telefon: +49 1590 6809144

Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV:
Benjamin Nino Zänker, Anschrift wie oben

Verbraucherstreitbeilegung:
Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
Verbraucherschlichtungsstelle teilzunehmen.
```

*Meta-Beschreibung der Seite:* „Anbieterkennzeichnung nach § 5 DDG für Ordvik – Benjamin Nino
Zänker, Berlin."

---

### 4.2 AGB → Shopify-Richtlinie `TERMS_OF_SERVICE` 🖐 HANDARBEIT

**Überschrift:** AGB

```
Allgemeine Geschäftsbedingungen (AGB)

§ 1 Geltungsbereich
(1) Diese AGB gelten für alle Bestellungen, die Verbraucher über unseren Onlineshop bzw.
unsere Bestellseiten abgeben.
(2) Verbraucher ist jede natürliche Person, die ein Rechtsgeschäft zu Zwecken abschließt, die
überwiegend weder ihrer gewerblichen noch ihrer selbständigen beruflichen Tätigkeit
zugerechnet werden können (§ 13 BGB).

§ 2 Vertragspartner, Vertragsschluss
(1) Der Kaufvertrag kommt zustande mit:
Benjamin Nino Zänker, Hindenburgdamm 135, 12203 Berlin, Deutschland.
(2) Die Darstellung der Produkte im Onlineshop stellt kein rechtlich bindendes Angebot,
sondern eine Aufforderung zur Bestellung dar. Mit dem Anklicken des Kauf-Buttons gibst du eine
verbindliche Bestellung der im Warenkorb enthaltenen Waren ab. Die Bestätigung des Eingangs der
Bestellung erfolgt per E-Mail unmittelbar nach dem Absenden der Bestellung; mit dieser
Bestellbestätigung kommt der Kaufvertrag zustande.

§ 2a Vertragsschluss im Einzelnen, Eingabefehler, Vertragstext, Sprache
(1) Ablauf der Bestellung: Du legst die gewünschten Artikel in den Warenkorb, rufst den
Warenkorb auf und gelangst über „Zur Kasse" in den Bestellvorgang. Dort gibst du deine Liefer-
und Zahlungsdaten ein. Auf der abschließenden Übersichtsseite siehst du noch einmal alle
Angaben und den Gesamtpreis, bevor du die Bestellung mit dem Kauf-Button verbindlich absendest.
(2) Erkennen und Berichtigen von Eingabefehlern: Bis zum Absenden der Bestellung kannst du
deine Eingaben jederzeit korrigieren. Im Warenkorb änderst du Mengen oder entfernst Artikel;
im Bestellvorgang gelangst du über die Zurück-Funktion deines Browsers oder die Schaltflächen
des Bestellformulars zu den vorherigen Schritten. Die Übersichtsseite vor dem Absenden dient
ausdrücklich der letzten Prüfung.
(3) Speicherung des Vertragstextes: Wir speichern den Vertragstext (Bestelldaten und AGB) und
senden dir die Bestelldaten sowie diese AGB per E-Mail zu. Nach Absenden der Bestellung ist der
Vertragstext über unsere Website nicht mehr frei zugänglich — bewahre die Bestätigungsmail
daher auf. Auf Anfrage senden wir dir den Vertragstext erneut zu.
(4) Vertragssprache ist ausschließlich Deutsch.

§ 3 Preise und Versandkosten
(1) Alle angegebenen Preise verstehen sich in Euro. Gemäß § 19 UStG wird keine Umsatzsteuer
erhoben und ausgewiesen.
(2) Der Versand innerhalb Deutschlands ist kostenlos, sofern nicht am Produkt etwas anderes
angegeben ist.

§ 4 Zahlung
Die Zahlung erfolgt über die im Checkout angebotenen Zahlungsarten (z. B. Kreditkarte, PayPal,
Klarna, Apple Pay). Der Kaufpreis ist mit Vertragsschluss fällig.

§ 5 Lieferung
(1) Die Lieferzeit beträgt, sofern am Produkt nicht anders angegeben, 10–15 Werktage nach
Zahlungseingang. Einzelheiten enthalten die Versandbedingungen.
(2) Bei Bestellung mehrerer Artikel kann die Lieferung in Teilsendungen erfolgen; zusätzliche
Versandkosten entstehen dir dadurch nicht.
(3) Ist ein bestellter Artikel nicht verfügbar, informieren wir dich unverzüglich und erstatten
bereits geleistete Zahlungen umgehend.

§ 6 Eigentumsvorbehalt
Die Ware bleibt bis zur vollständigen Bezahlung unser Eigentum.

§ 7 Widerrufsrecht
Verbrauchern steht das gesetzliche Widerrufsrecht zu. Einzelheiten ergeben sich aus der
Widerrufsbelehrung.

§ 8 Gewährleistung
Es gelten die gesetzlichen Mängelhaftungsrechte. Die Verjährungsfrist für gesetzliche
Mängelansprüche beträgt zwei Jahre und beginnt mit der Ablieferung der Ware.

§ 9 Streitbeilegung
Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
Verbraucherschlichtungsstelle teilzunehmen.

§ 10 Schlussbestimmungen
(1) Es gilt deutsches Recht unter Ausschluss des UN-Kaufrechts. Gegenüber Verbrauchern gilt
diese Rechtswahl nur, soweit hierdurch der durch zwingende Bestimmungen des Rechts des Staates
des gewöhnlichen Aufenthalts des Verbrauchers gewährte Schutz nicht entzogen wird.
(2) Sollten einzelne Bestimmungen dieser AGB unwirksam sein, bleibt der Vertrag im Übrigen
wirksam.

Stand: Juli 2026
```

⚠️ **§ 2a ist der Absatz, der in Shopify heute fehlt.** Ohne ihn fehlen die Pflichtangaben nach
Art. 246c EGBGB (Bestellablauf, Eingabefehler-Korrektur, Vertragstextspeicherung,
Vertragssprache).
⚠️ **„Stand: Juli 2026"** beim Einsetzen auf das tatsächliche Datum der Übernahme prüfen.
⚠️ **§ 2a Abs. 1** beschreibt den Astro→Shopify-Kaufweg. Nach der Migration läuft alles in
Shopify — der beschriebene Ablauf stimmt dann **noch besser** als vorher. Kein Änderungsbedarf.

---

### 4.3 Widerruf & Rückgabe → Shopify-Richtlinie `REFUND_POLICY` 🖐 HANDARBEIT

> ⛔ Alles ab „Widerrufsbelehrung" ist der **amtliche Mustertext** nach Anlage 1 zu
> Art. 246a § 1 Abs. 2 Satz 2 EGBGB. Zeichengenau übernehmen. Jede Abweichung macht die
> Belehrung formal fehlerhaft und verlängert die Widerrufsfrist auf bis zu 12 Monate + 14 Tage.
> Auch die doppelte Überschriftenfolge („Widerrufsbelehrung" direkt gefolgt von
> „Widerrufsrecht") stammt aus dem Original und bleibt so stehen.

**Überschrift:** Widerruf & Rückgabe

**Teil A — der verständliche Vorspann (ergänzt 25.07., kein Gesetzestext, aber deckungsgleich):**

```
Kurz gesagt: Du hast 14 Tage Zeit und brauchst keinen Grund.

• Frist: 14 Tage ab dem Tag, an dem du die Ware bekommst.
• So geht's: Eine E-Mail an support@ordvik.de genügt. Ein Formular ist nicht nötig — wenn du
  eins willst, findest du das Muster unten.
• Geld zurück: Wir erstatten den Kaufpreis inklusive der Lieferkosten, spätestens 14 Tage
  nachdem deine Mitteilung bei uns ist, auf demselben Weg, auf dem du bezahlt hast.
• Rücksendung: Die Kosten der Rücksendung trägst du. Melde dich vorher — dann klären wir
  gemeinsam, wohin und wie, das ist meist billiger.
• Ware beschädigt oder falsch geliefert? Dann ist das kein Widerruf, sondern unser Fehler.
  Schreib uns mit Foto, das regeln wir ohne Rücksendekosten für dich.

Der rechtlich verbindliche Wortlaut folgt darunter — er gilt, falls sich diese Zusammenfassung
und der Gesetzestext je widersprechen.
```

**Teil B — der amtliche Mustertext:**

```
Widerrufsbelehrung

Widerrufsrecht

Du hast das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen.
Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem du oder ein von dir benannter
Dritter, der nicht der Beförderer ist, die Waren in Besitz genommen hast bzw. hat.

Im Falle eines Vertrags über mehrere Waren, die du im Rahmen einer einheitlichen Bestellung
bestellt hast und die getrennt geliefert werden, beträgt die Widerrufsfrist vierzehn Tage ab
dem Tag, an dem du oder ein von dir benannter Dritter, der nicht der Beförderer ist, die letzte
Ware in Besitz genommen hast bzw. hat.

Im Falle eines Vertrags über die Lieferung einer Ware in mehreren Teilsendungen oder Stücken
beträgt die Widerrufsfrist vierzehn Tage ab dem Tag, an dem du oder ein von dir benannter
Dritter, der nicht der Beförderer ist, die letzte Teilsendung oder das letzte Stück in Besitz
genommen hast bzw. hat.

Um dein Widerrufsrecht auszuüben, musst du uns

Benjamin Nino Zänker
Hindenburgdamm 135
12203 Berlin
Telefon: +49 1590 6809144
E-Mail: support@ordvik.de

mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail)
über deinen Entschluss, diesen Vertrag zu widerrufen, informieren. Du kannst dafür das
beigefügte Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.

Zur Wahrung der Widerrufsfrist reicht es aus, dass du die Mitteilung über die Ausübung des
Widerrufsrechts vor Ablauf der Widerrufsfrist absendest.

Folgen des Widerrufs

Wenn du diesen Vertrag widerrufst, haben wir dir alle Zahlungen, die wir von dir erhalten
haben, einschließlich der Lieferkosten (mit Ausnahme der zusätzlichen Kosten, die sich daraus
ergeben, dass du eine andere Art der Lieferung als die von uns angebotene, günstigste
Standardlieferung gewählt hast), unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag
zurückzuzahlen, an dem die Mitteilung über deinen Widerruf dieses Vertrags bei uns eingegangen
ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das du bei der ursprünglichen
Transaktion eingesetzt hast, es sei denn, mit dir wurde ausdrücklich etwas anderes vereinbart;
in keinem Fall werden dir wegen dieser Rückzahlung Entgelte berechnet.

Wir können die Rückzahlung verweigern, bis wir die Waren wieder zurückerhalten haben oder bis
du den Nachweis erbracht hast, dass du die Waren zurückgesandt hast, je nachdem, welches der
frühere Zeitpunkt ist.

Du hast die Waren unverzüglich und in jedem Fall spätestens binnen vierzehn Tagen ab dem Tag,
an dem du uns über den Widerruf dieses Vertrags unterrichtest, an uns zurückzusenden oder zu
übergeben. Die Frist ist gewahrt, wenn du die Waren vor Ablauf der Frist von vierzehn Tagen
absendest.

Du trägst die unmittelbaren Kosten der Rücksendung der Waren.

Du musst für einen etwaigen Wertverlust der Waren nur aufkommen, wenn dieser Wertverlust auf
einen zur Prüfung der Beschaffenheit, Eigenschaften und Funktionsweise der Waren nicht
notwendigen Umgang mit ihnen zurückzuführen ist.

Muster-Widerrufsformular

(Wenn du den Vertrag widerrufen willst, dann fülle bitte dieses Formular aus und sende es
zurück.)

An: Benjamin Nino Zänker, Hindenburgdamm 135, 12203 Berlin, Telefon: +49 1590 6809144,
E-Mail: support@ordvik.de

– Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den Kauf
  der folgenden Waren (*)/die Erbringung der folgenden Dienstleistung (*)
– Bestellt am (*)/erhalten am (*)
– Name des/der Verbraucher(s)
– Anschrift des/der Verbraucher(s)
– Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)
– Datum

(*) Unzutreffendes streichen.
```

⚠️ **Unterschied zum Shopify-Ist-Stand:** Dort steht `bnjmn.business0@gmail.com` und **keine
Telefonnummer**. Die Telefonnummer im Widerrufs-Anschriftenblock ist Bestandteil des
Mustertextes, wenn sie verfügbar ist — sie gehört hinein.
ℹ️ **Zusätzlich prüfen:** `_Doku\retouren-regeln.md` enthält die interne Handhabung
(Kulanz, Rücksendeadresse). Die ist **kein** Website-Text, wird aber gebraucht, sobald die
erste Rücksendung kommt — Datei nicht mitlöschen, sie liegt ohnehin außerhalb von `web/`.

---

### 4.4 Versand → Shopify-Richtlinie `SHIPPING_POLICY` 🖐 HANDARBEIT

**Überschrift:** Versand

```
Versandkosten
Wir liefern innerhalb Deutschlands versandkostenfrei.

Lieferzeit
Die Lieferzeit beträgt in der Regel 10–15 Werktage nach Zahlungseingang. Sobald deine Bestellung
versendet wurde, erhältst du eine E-Mail mit deiner Sendungsverfolgungsnummer, mit der du dein
Paket jederzeit verfolgen kannst.

Bestellst du mehrere Artikel, kann der Versand im Einzelfall in mehreren Paketen erfolgen –
jeweils mit eigener Sendungsnummer und ohne Aufpreis.

Ist nach 20 Werktagen noch etwas offen, schreib uns – dann klären wir das.

Liefergebiet
Wir liefern derzeit nach Deutschland.

Probleme mit der Lieferung?
Wenn dein Paket nicht ankommt oder beschädigt ist, melde dich unter support@ordvik.de – wir
kümmern uns umgehend um Ersatz oder Erstattung.
```

⚠️ **Der Ein-Satz-Absatz zu Mehrfachpaketen ist die bewusst gekürzte Fassung** (23.07.2026).
Der lange Abschnitt „Mehrere Artikel kommen getrennt an" wurde entfernt, weil Tom alles in
einem Paket schickt. **Er steht in Shopify aber noch drin** — beim Überschreiben verschwindet
er. Das ist gewollt.
⚠️ **Kein „Versand aus Deutschland"** — steht nirgends und darf nicht ergänzt werden.

---

### 4.5 Kontaktdaten → Shopify-Richtlinie `CONTACT_INFORMATION` 🖐 HANDARBEIT

Die Website hat dafür keinen eigenen Kurztext; er wird aus dem Anbieterblock der Kontaktseite
gebildet. Vorschlag, deckungsgleich mit Impressum und Kontaktseite:

```
So erreichst du uns

Ordvik – Inh. Benjamin Nino Zänker
Hindenburgdamm 135
12203 Berlin
Deutschland

E-Mail: support@ordvik.de
Telefon: +49 1590 6809144

Wir antworten in der Regel innerhalb von 24–48 Stunden (Mo–Fr). Bitte gib bei Fragen zu einer
Bestellung deine Bestellnummer an – dann können wir dir am schnellsten helfen.
```

🔴 **In Shopify steht hier heute „MARLO·ORDNA", die Gmail-Adresse und die falsche Telefonnummer
6809155.** Das ist der dringendste Einzelposten dieser Inventur.

---

### 4.6 Kontaktseite → normale Shopify-**Seite**, Handle `kontakt`

Kein Richtlinientext, sondern Service- und Verkaufstext. Vollständig:

```
Eyebrow: Kontakt
Überschrift: Schreib uns einfach.

Hinter Ordvik steht eine Person, kein Callcenter. Das heißt: Du bekommst eine echte Antwort —
meistens innerhalb von 24–48 Stunden (Mo–Fr). Und wenn etwas mit deiner Bestellung nicht
stimmt, schreib es ruhig direkt, wir finden eine Lösung.

[Kontaktkarte 1 — klickbar als mailto:]
  E-Mail — am schnellsten
  support@ordvik.de
  Antwort in 24–48 Stunden

[Kontaktkarte 2 — klickbar als tel:]
  Telefon
  +49 1590 6809144
  Mo–Fr · falls es dringend ist

Womit wir am häufigsten helfen

• Wo ist meine Bestellung? Schreib uns die Bestellnummer, dann sehen wir nach. Die Lieferung
  dauert 10–15 Werktage — steht auch auf der Versandseite.
• Ich möchte etwas zurückgeben. Du hast 14 Tage Widerrufsrecht, ohne Begründung. Wie es geht,
  steht in der Widerrufsbelehrung — eine kurze Mail reicht.
• Etwas ist beschädigt oder fehlt. Schick uns ein Foto dazu — das beschleunigt die Klärung.
• Frage vor dem Kauf — etwa zu Maßen und Material, oder dazu, ob etwas in dein Gepäck passt.
  Lieber vorher fragen als zurückschicken.

Anbieter
Ordvik — Inhaber Benjamin Nino Zänker
Hindenburgdamm 135
12203 Berlin
Deutschland

Vollständige Angaben im Impressum.
```

⚠️ **Die Klickbarkeit ist der Punkt** (Kommentar in der Quelldatei): Vorher stand dort nur Text,
auf dem Handy musste man die Adresse abschreiben — genau auf der Seite, die man aufruft, wenn
man ein Problem hat. In Shopify müssen `mailto:` und `tel:` also erhalten bleiben.
⚠️ Die Links „Versandseite", „Widerrufsbelehrung", „Impressum" zeigen auf die Richtlinien-URLs —
nach der Migration auf `/policies/…` umbiegen.

---

### 4.7 Datenschutzerklärung → Shopify-Richtlinie `PRIVACY_POLICY` 🖐 HANDARBEIT

**Aufbau:** ein Kopf mit dem Verantwortlichen, dann der Shopify-Basistext (bereits ausgefüllt,
ohne Liquid-Platzhalter), dann **vier eigene Abschnitte**. Die vier eigenen Abschnitte sind der
eigentliche Wert dieser Seite — sie existieren in Shopify **nicht**.

#### Teil 1 — Verantwortlicher (eigener Text)

```
Verantwortlicher

Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne von Art. 4 Nr. 7 DSGVO ist:

Ordvik – Inh. Benjamin Nino Zänker
Einzelunternehmen
Hindenburgdamm 135
12203 Berlin, Deutschland
Telefon: +49 1590 6809144
E-Mail: support@ordvik.de

Letzte Fassung: 24. Juli 2026
```

#### Teil 2 — Shopify-Basistext (bereits mit echten Werten gefüllt)

Der lange Fließtext beginnt mit „Ordvik betreibt diesen Shop und diese Website …" und deckt ab:
welche personenbezogenen Daten erfasst werden · Quellen · Verwendungszwecke · Weitergabe ·
Beziehung mit Shopify · Websites und Links von Drittanbietern · Daten von Kindern · Sicherheit
und Aufbewahrung · Ihre Rechte und Möglichkeiten · Beschwerden · Internationale Übertragungen ·
Änderungen · Kontakt.

Der Text steht wörtlich in `web/src/pages/datenschutz.astro`, Zeile 24 (ein einziger, sehr
langer `<p>`-Block mit `<br />`-Umbrüchen).

🔑 **Der Unterschied zum Shopify-Ist-Stand ist entscheidend:** In der Website-Fassung sind alle
Platzhalter **aufgelöst** — `{{ shop_name }}` → „Ordvik", `{{ phone }}` → „+49 1590 6809144",
`{{ email }}` → „support@ordvik.de", `{{ address }}` → „Hindenburgdamm 135, 12203 Berlin,
Deutschland", `{{ last_updated }}` → „24. Juli 2026". Die Liquid-Bedingungen
(`{% if selling_to_europe %}`, `{% if shopify_network_intelligence_enabled %}`,
`{% if data_sale_opt_out_enabled %}`, `{% if selling_to_united_states %}`) sind aufgelöst: die
Europa-Blöcke sind drin, der US-Block ist raus.

⚠️ **Wenn die Shopify-Vorlage im Richtlinien-Editor stehen bleibt, rendert Shopify die Liquid-
Variablen selbst** — dann ist Teil 2 dort korrekt. **Aber Teil 1 und Teil 3 fehlen trotzdem.**
Die Entscheidung lautet also: entweder die Website-Fassung komplett einsetzen (dann sind alle
Werte fix und müssen bei Änderungen nachgezogen werden), oder Shopify-Vorlage behalten und
Teil 1 davor sowie Teil 3 dahinter einfügen. **Empfehlung: Vorlage behalten, Teil 1 und Teil 3
ergänzen** — dann bleiben Telefon, E-Mail und Adresse automatisch aktuell.

#### Teil 3 — die vier eigenen Abschnitte (in Shopify NICHT vorhanden)

**a) Reichweitenmessung mit Umami**

```
Wir nutzen Umami, um zu sehen, wie unsere Seiten genutzt werden. Der Dienst arbeitet ohne
Cookies und ohne Wiedererkennung einzelner Personen: Es werden keine Kennungen auf Ihrem Gerät
gespeichert oder ausgelesen, kein geräteübergreifendes Profil gebildet und keine Daten an
Dritte verkauft oder für Werbung genutzt.

Erfasst werden zusammengefasste Werte wie Seitenaufrufe, Verweisquelle, Herkunftsland,
Gerätetyp und Bildschirmgröße. Zusätzlich erfassen wir anonyme Ereignisse zur Nutzung des
Shops, damit wir erkennen, an welchen Stellen unsere Seiten verständlich sind und an welchen
nicht: erreichte Scrolltiefe, Verweildauer in Stufen (etwa „30–60 Sekunden"), das Hinzufügen
und Entfernen von Artikeln im Warenkorb (Produktname, Farbe, Menge) sowie den Aufruf der Kasse
(Anzahl Artikel, Warenwert). Diese Ereignisse enthalten keine personenbezogenen Daten — keinen
Namen, keine E-Mail-Adresse, keine Anschrift, keine Zahlungsdaten und keine Bestellnummer.

Anbieter ist Umami Software, Inc., USA. Technisch bedingt wird bei Aufruf des Skripts Ihre
IP-Adresse übertragen; sie wird von Umami nicht gespeichert. Die Übermittlung stützt sich auf
die Standardvertragsklauseln der Europäischen Kommission. Rechtsgrundlage ist unser
berechtigtes Interesse an einer statistischen Auswertung der Seitennutzung und der Verbesserung
unseres Angebots (Art. 6 Abs. 1 lit. f DSGVO). Sie können der Erfassung jederzeit widersprechen
— formlos an support@ordvik.de.
```

**b) Newsletter-Versand mit Klaviyo** — ⛔ **NICHT nach Shopify übernehmen.** Klaviyo ist am
07.08.2026 gekündigt und das Konto gelöscht; es gibt keinen Newsletter mehr. Eine
Datenschutzerklärung, die einen nicht existierenden Empfänger nennt, ist unrichtig. Der
Volltext bleibt hier nur als Inventur des alten Stands stehen.

```
Für den Versand unseres Newsletters nutzen wir Klaviyo, einen Dienst der Klaviyo, Inc.,
125 Summer Street, Boston, MA 02110, USA. Wenn Sie sich über das Formular auf dieser Website
anmelden, wird Ihre E-Mail-Adresse an Klaviyo übermittelt und dort gespeichert.

Die Anmeldung erfolgt im Double-Opt-In-Verfahren: Nach Ihrer Eintragung erhalten Sie eine
E-Mail mit einem Bestätigungslink. Erst wenn Sie diesen anklicken, nehmen wir Sie in den
Verteiler auf. Bleibt die Bestätigung aus, wird der Eintrag nicht aktiv. Wir protokollieren
Anmeldung und Bestätigung, um die Einwilligung im Streitfall nachweisen zu können.

Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO in Verbindung mit § 7 Abs. 2
Nr. 2 UWG). Sie können diese jederzeit widerrufen — über den Abmeldelink am Ende jeder
Newsletter-Mail oder formlos an support@ordvik.de. Nach dem Widerruf löschen wir Ihre Adresse
aus dem Verteiler; die Rechtmäßigkeit der bis dahin erfolgten Verarbeitung bleibt unberührt.

Klaviyo verarbeitet Daten auch in den USA. Die Übermittlung stützt sich auf die
Standardvertragsklauseln der Europäischen Kommission. Ein Auftragsverarbeitungsvertrag nach
Art. 28 DSGVO liegt vor. Wichtig: Solange Sie das Anmeldeformular nicht absenden, findet
keinerlei Verbindung zu Klaviyo statt — wir binden bewusst kein Klaviyo-Skript in unsere Seiten
ein. Wer nur liest, wird von Klaviyo nicht erfasst.
```

⛔ *Die frühere Warnung „migrationskritisch, Klaviyo-App bindet onsite.js ein" ist am 07.08.2026
gegenstandslos geworden: Es wird keine Klaviyo-App installiert, Abschnitt (b) entfällt komplett.
`[OFFEN: ob Shopify E-Mail als Newsletter-Ersatz eingerichtet wird — nicht entschieden. Falls ja,
braucht die Datenschutzerklärung einen neuen Newsletter-Abschnitt.]`*
⚠️ **„§ 7 Abs. 2 Nr. 2 UWG"** ist eine bewusste Korrektur vom 30.07.2026 (vorher stand Nr. 3).
Seit dem Gesetz vom 10.08.2021 ist es Nr. 2. Nicht „zurückkorrigieren".

**c) Meta-Pixel (Facebook & Instagram)**

```
Wir setzen den „Meta-Pixel" der Meta Platforms Ireland Ltd., Merrion Road, Dublin 4, Irland
ein, um die Wirksamkeit unserer Werbeanzeigen zu messen und Ihnen passendere Anzeigen
auszuspielen. Der Pixel erfasst dabei unter anderem Ihre IP-Adresse, Angaben zu Ihrem Gerät und
Browser sowie die von Ihnen aufgerufenen Seiten und ausgelösten Aktionen (etwa das Starten
eines Kaufvorgangs).

Der Pixel wird ausschließlich nach Ihrer ausdrücklichen Einwilligung geladen, die Sie über
unseren Cookie-Hinweis erteilen. Klicken Sie dort auf „Ablehnen", wird kein Skript von Meta
geladen und es werden keine Daten übertragen. Rechtsgrundlage ist Ihre Einwilligung
(Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG), die Sie jederzeit für die Zukunft widerrufen
können, indem Sie die Cookies dieser Website in Ihrem Browser löschen und beim nächsten Hinweis
„Ablehnen" wählen.

Meta verarbeitet die Daten auch in den USA und ist für Teile der Verarbeitung gemeinsam mit uns
verantwortlich (Art. 26 DSGVO). Einzelheiten zur Verarbeitung durch Meta finden Sie in der
Datenschutzrichtlinie von Meta (https://www.facebook.com/privacy/policy).
```

⚠️ **Der Widerrufsweg „Cookies löschen und beim nächsten Hinweis Ablehnen wählen" beschreibt
das eigene `consent.js`.** In Shopify heißt der Weg anders (Customer Privacy API / das Banner
der gewählten Consent-App) — der Satz muss angepasst werden.

**d) Cookie-Hinweis und Einwilligung**

```
Beim ersten Besuch blenden wir einen Hinweis ein, mit dem Sie über den Einsatz
einwilligungspflichtiger Dienste entscheiden. Ihre Entscheidung speichern wir lokal in Ihrem
Browser, damit der Hinweis nicht bei jedem Aufruf erneut erscheint — diese Speicherung ist
technisch erforderlich, um Ihre Wahl umzusetzen (§ 25 Abs. 2 Nr. 2 TDDDG). Sie können Ihre
Entscheidung jederzeit ändern, indem Sie die Websitedaten in Ihrem Browser löschen.

Ohne Ihre Einwilligung laden wir keine Werbe- oder Analysedienste, die Sie wiedererkennen
könnten. Schriften und Bilder unserer Seiten liegen auf unserem eigenen Server; es findet
insbesondere kein Abruf von Google Fonts oder vergleichbaren Schriften-Netzwerken statt.

Eine Ausnahme nennen wir ausdrücklich: Die oben beschriebene Reichweitenmessung mit Umami wird
als kleines Skript von cloud.umami.is geladen, und zwar bereits vor Ihrer Entscheidung über den
Hinweis. Der Grund: Umami speichert und liest nichts auf Ihrem Endgerät — weder Cookies noch
andere Kennungen. Damit greift die Einwilligungspflicht des § 25 Abs. 1 TDDDG nicht, die genau
an diesem Speichern und Auslesen ansetzt. Technisch bedingt wird dabei Ihre IP-Adresse
übertragen; sie wird nicht gespeichert. Rechtsgrundlage ist unser berechtigtes Interesse an
einer reinen Reichweitenmessung (Art. 6 Abs. 1 lit. f DSGVO). Sie können der Erfassung formlos
an support@ordvik.de widersprechen.
```

🔴 **Der Absatz „Schriften und Bilder liegen auf unserem eigenen Server" wird mit Shopify
falsch.** Shopify-Themes laden Schriften und Assets vom Shopify-CDN. Die Aussage „kein Abruf von
Google Fonts" bleibt richtig, solange kein Theme mit Google Fonts gewählt wird — **das ist bei
der Theme-Auswahl zu prüfen.** Die Aussage „auf unserem eigenen Server" muss zu
„über das Content-Delivery-Netz von Shopify" werden.

---

## 5. `web/public/consent.js` — welche Dienste, und was davon bleibt

### 5.1 Was die Datei tut

| Punkt | Befund |
|---|---|
| Mechanik | Baut ein eigenes Banner (`div.cookiebar`), zwei Knöpfe: **„Ablehnen"** und **„Alles akzeptieren"**. Entscheidung in `localStorage` unter dem Schlüssel `cc_consent` (`yes`/`no`). |
| Rechtsmodell | **Opt-in.** Vor dem Klick auf „Alles akzeptieren" wird **kein** Pixel geladen. Erfüllt § 25 Abs. 1 TDDDG. |
| Link zur Datenschutzerklärung | `var PRIVACY='/datenschutz'` — **absolut**, mit führendem Slash und ohne `.html`. Bis 06.08.2026 stand dort `datenschutz.html` (relativ) und lief auf `/ratgeber/…`-Seiten ins 404. |
| Bannertext | „**Kurz zu Cookies** Wir verwenden Cookies, um dir passende Angebote zu zeigen und ihre Wirkung zu messen. Du entscheidest – und kannst das jederzeit ändern. Mehr in der [Datenschutzerklärung]." |

### 5.2 Welche Dienste geladen werden

| Dienst | ID / Quelle | Wann geladen | Steht in der Datenschutzerklärung? |
|---|---|---|---|
| **Meta-Pixel** | `2475060593004232`, `connect.facebook.net/en_US/fbevents.js` | **erst nach Einwilligung** | ✅ ja, eigener Abschnitt |
| **TikTok-Pixel** | Platzhalter `TIKTOK_PIXEL_ID` — **lädt nicht** | (inaktiv) | ⛔ **nein** — wird nicht erwähnt |
| **`InitiateCheckout`-Event** | auf allen `a[href*="/cart/"]`, feuert `fbq` und `ttq` | nach Einwilligung | ✅ vom Meta-Abschnitt gedeckt („etwa das Starten eines Kaufvorgangs") |
| **Umami** | `a0e65629-2a16-4fd5-a790-0daeb9cd1c15`, `cloud.umami.is/script.js` — **nicht in consent.js**, sondern in `mess.js` | **immer, vor der Einwilligung** | ✅ ja, zwei Abschnitte |
| **Klaviyo** | `a.klaviyo.com/client/subscriptions/?company_id=Yq2ub6`, Liste `TpKBc7` — in `newsletter.js` | **nur beim Absenden des Formulars**, kein Skript eingebunden | ✅ ja, eigener Abschnitt |
| **Cloudflare** | — | — | ⛔ **wird nirgends geladen und steht auch nicht in der Datenschutzerklärung** |

🔴 **Zwei Widersprüche, die in die Migration mitgenommen werden müssen:**

1. **Der Kommentar in `consent.js` Zeile 32 behauptet: „Nur hier stehen Meta-Pixel, Klaviyo und
   Cloudflare beschrieben."** Nachgeprüft: **Cloudflare kommt in der Datenschutzerklärung nicht
   vor** — weder in der Astro- noch in der alten HTML-Fassung (`grep -i cloudflare` über
   `web/src`, `web/public`, `website/datenschutz.html`: nur dieser eine Kommentar).
   Die Website läuft auf **Netlify**, nicht auf Cloudflare. Es ist also kein fehlender
   Abschnitt, sondern ein **falscher Kommentar**. Der Punkt „Cloudflare" aus dem Auftrag ist
   damit erledigt: **es gibt hier keinen Cloudflare-Dienst.**
   ➡️ **Aber:** In der Datenschutzerklärung fehlt ein Abschnitt zum **Hoster Netlify**
   (Server-Logfiles, IP-Adresse, US-Anbieter). `[OFFEN: Netlify-Abschnitt fehlte in der
   Datenschutzerklärung — nach der Migration wird daraus der Abschnitt zu Shopify als Hoster,
   der im Shopify-Basistext bereits enthalten ist. Damit löst sich die Lücke von selbst.]`
2. **Der TikTok-Pixel ist im Code vorbereitet, aber nicht in der Datenschutzerklärung
   beschrieben.** Solange der Platzhalter steht, lädt nichts — kein Verstoß. **Wird er in
   Shopify jemals gesetzt, muss vorher ein Abschnitt in die Datenschutzerklärung.**

### 5.3 Was wegfällt, wenn Shopify das Frontend stellt

| Dienst | Nach der Migration | Was zu tun ist |
|---|---|---|
| **`consent.js` selbst** | ⛔ **fällt weg.** Ein eigenes Banner kann Shopify nicht steuern. | 🖐 Ersatz nötig: Shopifys **Customer Privacy API** plus eine Consent-App (Shopifys eigenes Cookie-Banner unter Einstellungen → Kundendatenschutz → Cookie-Banner, oder eine App). **Ohne Ersatz lädt der Meta-Pixel ohne Einwilligung — das ist ein § 25 TDDDG-Verstoß.** |
| **Meta-Pixel** | ✅ **bleibt**, aber anders eingebunden: über den Vertriebskanal **„Facebook & Instagram"** bzw. als Kundenereignis (Customer Events). ID `2475060593004232` unverändert. | 🖐 Kanal fertig konfigurieren. Der Pixel muss an das Consent-Signal gekoppelt sein („Nur mit Einwilligung laden"). Datenschutz-Abschnitt (c) bleibt gültig, nur der beschriebene Widerrufsweg ändert sich. |
| **TikTok-Pixel** | Platzhalter — es gibt nichts zu migrieren. | Bei Bedarf über den TikTok-Vertriebskanal. Vorher Datenschutz-Abschnitt ergänzen. |
| **Umami** | ⚠️ **fällt praktisch weg.** Umami misst `ordvik.de`. Wenn Shopify das Frontend stellt, gibt es keine eigenen Seiten mehr, in die `mess.js` eingebunden wäre. | Entscheidung nötig: Umami-Skript als Theme-Snippet weiterbetreiben (dann bleibt der Datenschutz-Abschnitt a nötig) **oder** ersatzlos auf Shopify Analytics umstellen (dann Abschnitt a **löschen**). ➡️ **Wichtig:** Fällt Umami weg, fällt auch die Messung von Besuch → Kauf weg, die Shopify-„Conversion Rate" misst etwas anderes. Details in `_Doku\analytics.md`. |
| **Klaviyo** | ⛔ **fällt weg** — am 07.08.2026 gekündigt, Konto gelöscht. Es gibt keinen Newsletter mehr. | Nichts migrieren. Datenschutz-Abschnitt (b) **nicht** übernehmen — ein genannter Empfänger, den es nicht gibt, macht die Erklärung unrichtig. `[OFFEN: ob Shopify E-Mail als Ersatz kommt — nicht entschieden]` |
| **Cloudflare** | existiert nicht. | nichts. |
| **Netlify** | ⛔ **fällt weg** — das ist der Sinn der Migration. | Hoster ist dann Shopify. Der Shopify-Basistext deckt das ab („Die Services werden von Shopify gehostet …"). |
| **Google Search Console / Pinterest-Domainbestätigung** | ⛔ Die Meta-Tags in `Basis.astro` fallen mit der Website weg. | 🖐 Beide Bestätigungs-Tags ins Shopify-Theme (`theme.liquid`) übertragen — sonst verliert das Konto den Zugriff auf die Suchdaten und Pinterest-Pins verlinken auf den Instagram-Post statt auf den Shop. Werte: `p:domain_verify` = `459b0e89a157114df01d16ca755376a8`, `google-site-verification` = `nsyKj9OMZ-ljBoioDIYDDKPTnv12zrfazdT7DK72bvI`. Zusätzlich liegt `public/googlece274cdb4e67d655.html` als zweiter Bestätigungsweg — der lässt sich in Shopify **nicht** nachbauen, dort geht nur das Meta-Tag. |

---

## 6. Rechtlich tragende Bausteine, die keine eigene Seite sind

Diese Bausteine sind der stille Teil der Rechtssicherheit. Sie stehen in keiner Rechtstextseite
und gehen beim Löschen von `web/` **ersatzlos** verloren, wenn sie nicht in Shopify nachgebaut
werden.

### 6.1 GPSR-Herstellerblock (`components/GpsrBlock.astro`)

**Pflicht auf JEDER Produktseite.** Seit 19.02.2026 bußgeldbewehrt (novelliertes ProdSG, bis
10.000 € je Verstoß). Ordvik ist Hersteller im Sinne der GPSR (Inhaber-Entscheidung 20.07.2026).

**Überschrift:** Hersteller und Produktsicherheit

```
Hersteller im Sinne der GPSR
Ordvik – Inh. Benjamin Nino Zänker
Hindenburgdamm 135, 12203 Berlin, Deutschland

Elektronische Adresse
support@ordvik.de

Produktart
Reise- und Ordnungszubehör

Modellbezeichnung
<Produktname> · Artikel <Varianten-ID>

Warnhinweise und Sicherheitsinformationen
• Kein Kinderspielzeug. Von Kindern unter 3 Jahren fernhalten — Kleinteile und
  Verpackungsmaterial können verschluckt werden.
• Nicht zum Transport von Flüssigkeiten vorgesehen, sofern das Produkt nicht ausdrücklich dafür
  gebaut ist — wie der Reise-Spender.
• Nur für den bestimmungsgemäßen Gebrauch als Reise- und Ordnungszubehör verwenden.
• Bei Beschädigung von Nähten, Reißverschlüssen oder Verschlüssen nicht weiter belasten.

Als „Lieferantenangabe" gekennzeichnete Maß-, Gewichts- und Materialangaben im Datenblatt
stammen vom Vorlieferanten und wurden von uns noch nicht selbst nachgemessen. Wir tragen die
geprüften Werte nach, sobald die erste Lieferung vorliegt.
```

🔴 **Der Vorteil der Komponente geht verloren.** Weil es eine Komponente war, **konnte** der
Block auf keiner Produktseite fehlen. In Shopify gibt es diesen Zwang nicht.
➡️ **Empfehlung:** als **Metafeld** vom Typ `rich_text` auf der Produkt-Definition anlegen und im
Theme-Produkttemplate ausgeben — dann greift derselbe Mechanismus. Ein per Hand in jede
Produktbeschreibung kopierter Block ist der Weg, auf dem er beim sechsten Produkt vergessen wird.
Fällt die Entscheidung gegen ein Metafeld: Block in **alle fünf** Produktbeschreibungen kopieren
und in eine Checkliste für neue Produkte aufnehmen.
⚠️ „Produktart" und „Modellbezeichnung" sind **zwei verschiedene Felder** — nicht beide mit dem
Produktnamen füllen (Korrektur vom 06.08.2026).

### 6.2 § 19-UStG-Pflichtsatz in der Fußzeile (`components/Fuss.astro`)

> ⛔ WORTGETREU. Nicht umformulieren, nicht kürzen, „Berlin" nicht weglassen.

```
© 2026 Ordvik · Benjamin Nino Zänker, Berlin · Gemäß § 19 UStG wird keine Umsatzsteuer erhoben
und ausgewiesen. Preise sind Endpreise.
```

⚠️ **Der Satz wurde am 05.08.2026 schon einmal versehentlich umformuliert** und musste
zurückgesetzt werden. In Shopify gehört er in die Theme-Fußzeile (Custom-HTML-Block oder
Rich-Text im Footer).

**Ebenfalls in der Fußzeile — die vier Zusagen (alle belegbar):**
```
Kostenloser Versand in Deutschland · 14 Tage Widerrufsrecht · Lieferung in 10–15 Werktagen ·
Bezahlung über Shopify · PayPal, Klarna, Karte
```
**Und die Kontaktzeile:** „Fragen? Schreib uns: support@ordvik.de · +49 1590 6809144 ·
Antwort in 24–48 Stunden, Mo–Fr"

**Fuß-Navigation Rechtliches:** Impressum · Datenschutz · AGB
**Fuß-Navigation Service:** Widerruf & Rückgabe · Versand · Kontakt

### 6.3 Preisangaben-Hinweis (`components/Preis.astro`)

§ 6 PAngV verlangt den Hinweis auf Endpreis und Versandkosten **unmittelbar am Preis**.

| Form | Hinweistext |
|---|---|
| kurz (Kacheln, Listen, Kaufleiste) | `Endpreis · Versand kostenlos` |
| lang (Produktseite) | `Endpreis · kostenloser Versand · Lieferung in 10–15 Werktagen · 14 Tage Widerruf` |
| lang **während der Aktion** | zusätzlich: `Aktionspreis bis 31.08.2026 · Streichpreis: niedrigster Gesamtpreis der letzten 30 Tage` |

**Die Streichpreis-Logik (§ 11 PAngV / Omnibus):** Der Streichpreis erscheint nur, wenn
(a) ein Bezugspreis hinterlegt ist, **und** (b) er höher ist als der Preis, **und** (c) die
Aktion noch läuft. `SALE_BIS = '2026-08-31'`.

🔴 **Das ist der gefährlichste Verlust der ganzen Migration.** Auf der Astro-Seite verschwindet
der Streichpreis am 01.09.2026 **von selbst**. In Shopify **nicht** — dort steht er als
`compareAtPrice` am Produkt und bleibt stehen, bis ihn jemand leert. Ab dem 01.09.2026 wäre er
ein **Fake-Rabatt** (§ 11 PAngV).
➡️ 🖐 **Frist in `00_FIRMA\02_FRISTEN.md` eintragen: 31.08.2026 — `compareAtPrice` bei allen
fünf Produkten leeren, Aktionsband entfernen.**

### 6.4 Aktionsband (`components/Aktionsband.astro`)

Zeigt „Bis zu X % auf alle Produkte · bis zu Y € gespart" plus Countdown, **nur solange die
Aktion läuft**. Prozent und Euro-Betrag werden aus den echten Preisen gerechnet.

> ⛔ **Was dort nie hineingehört** (steht als Warnung im Quellcode): „nur noch X Stück"
> (Bestand wird nicht verfolgt — Anhang Nr. 7 UWG), „meistverkauft" oder Sterne (null
> Bestellungen), und kein Enddatum, das danach stillschweigend verlängert wird.

⚠️ In Shopify ist ein Ankündigungsband ein Theme-Element **ohne** Ablaufdatum. Es verschwindet
nicht von selbst.

### 6.5 Lieferdatum (`components/Lieferdatum.astro`)

„Voraussichtliche Lieferung <Datum> – <Datum> · bei Bestellung heute · kostenloser Versand",
gerechnet aus 10–15 echten Werktagen (Sa/So zählen nicht, Feiertage bewusst nicht abgezogen).

> ⛔ Kein „nur noch heute bestellen für Lieferung am X" — es gibt keinen Versandschnitt,
> weil der Lieferant fulfillt.

In Shopify gibt es das nicht ohne App. **Kein Rechtsverlust**, aber die ehrliche Alternative zur
erfundenen Stückzahl entfällt.

### 6.6 Newsletter-Einwilligung (`public/newsletter.js`)

**Einwilligungstext an der Checkbox (Pflichtfeld, `required`):**
```
Ich möchte den Ordvik-Newsletter per E-Mail erhalten. Die Datenschutzerklärung habe ich gelesen.
```

**Transparenztext vor dem Absenden:**
```
Ein bis zwei Mails im Monat: neue Teile, gelegentlich ein Rabatt. Kein täglicher Werbedruck,
Abmeldung mit einem Klick. Den Rabattcode zeigen wir dir, sobald du die Anmeldung per E-Mail
bestätigt hast.
```

**Erfolgsmeldung nach dem Absenden:**
```
Danke dir. Wir haben dir eine E-Mail geschickt — Absender Ordvik, Betreff „Bitte bestätige
deine Anmeldung zum Ordvik-Newsletter". Erst der Klick auf „Anmeldung bestätigen" macht deine
Anmeldung gültig — und auf der Seite, die sich danach öffnet, wartet dein Willkommensrabatt.
Nichts im Postfach? Schau im Spam-Ordner nach oder …
```

🔑 **Die Regel dahinter, die keinesfalls verloren gehen darf:** Der Rabattcode `WILLKOMMEN5`
steht **nicht** in der Double-Opt-In-Bestätigungsmail, sondern auf Klaviyos **Success page**
(Klaviyo → Settings → Other → Consent pages → Email confirmation → Success page).
**Grund:** Die Bestätigungsmail muss werbefrei sein — **LG Stendal, Urteil vom 12.05.2021,
Az. 22 S 87/20**: dort genügten bereits Firmenlogo, „Welcome to …" und „Hast du Fragen?
Kontaktiere uns über …" für eine Unterlassung plus 179,27 € Abmahnkosten; das Gericht verneinte
ausdrücklich eine Bagatellgrenze. Ein Rabattcode in dieser Mail wäre eigenständige E-Mail-Werbung
ohne Einwilligung (§ 7 Abs. 2 Nr. 2 UWG).
➡️ **Die Regel gilt unabhängig vom Werkzeug.** Klaviyo gibt es seit dem 07.08.2026 nicht mehr
(gekündigt, Konto gelöscht). Falls je wieder ein Newsletter-Formular gebaut wird — etwa mit
Shopify E-Mail, `[OFFEN: nicht entschieden]` —: Checkbox als Pflichtfeld, Double-Opt-In,
und der Rabattcode erst **nach** der Bestätigung, nie in der Bestätigungsmail selbst.
⚠️ **Shopifys eigenes Newsletter-Formular im Theme hat KEINE Einwilligungs-Checkbox und KEIN
Double-Opt-In.** Wer es einfach aktiviert, sammelt Adressen ohne nachweisbare Einwilligung.

### 6.7 Weiterleitungen der Rechtstext-URLs (`public/_redirects`)

Sechs der 13 Weiterleitungen betreffen Rechtstexte:

```
/impressum.html    → /impressum     301!
/agb.html          → /agb           301!
/datenschutz.html  → /datenschutz   301!
/widerruf.html     → /widerruf      301!
/versand.html      → /versand       301!
/kontakt.html      → /kontakt       301!
```

🖐 **Nach der Migration neu:** `/impressum`, `/agb`, `/datenschutz`, `/widerruf`, `/versand`
müssen auf die Shopify-Richtlinien-URLs (`/policies/legal-notice`, `/policies/terms-of-service`,
`/policies/privacy-policy`, `/policies/refund-policy`, `/policies/shipping-policy`) und
`/kontakt` auf `/pages/kontakt` zeigen. Shopify kann das unter **Online Store → Navigation →
URL-Weiterleitungen**. **Und zusätzlich die alten `.html`-Pfade** — die stehen in
Google-Treffern und in verschickten Links.
⚠️ Ohne diese Weiterleitungen sind Links auf die Rechtstexte tot, die z. B. in bereits
verschickten Bestellbestätigungen und in Klaviyo-Mails stehen.

---

## 7. Was ersatzlos verloren ginge

| Verlust | Warum es in Shopify keine Entsprechung gibt |
|---|---|
| **Der Zwang, dass der GPSR-Block auf jeder Produktseite steht** | War eine Astro-Komponente. Shopify hat keinen Mechanismus, der einen Pflichtblock erzwingt — nur ein Metafeld im Theme-Template kommt nahe. |
| **Der Streichpreis, der sich am 31.08.2026 selbst abschaltet** | `compareAtPrice` in Shopify bleibt stehen, bis jemand ihn leert. Reine Kalenderdisziplin statt Automatik. |
| **Der § 6-PAngV-Hinweis, der Teil des Preises ist** | In Shopify wird jede Preisangabe vom Theme gesetzt. Der Hinweis muss an jeder Stelle einzeln stehen — genau der Zustand, den `Preis.astro` beheben sollte (17 Preisangaben ohne Hinweis, 03.08.2026). |
| **Der Cookie-Opt-in vor dem Meta-Pixel** | `consent.js` fällt weg. Ohne Ersatz durch Shopifys Customer Privacy API lädt der Pixel ohne Einwilligung. |
| ~~Der Satz „wir binden bewusst kein Klaviyo-Skript ein"~~ | ⛔ Erledigt anders: Klaviyo ist am 07.08.2026 gekündigt und gelöscht — Abschnitt (b) entfällt komplett, es wird keine Klaviyo-App installiert. |
| **Die eigenen Datenschutz-Abschnitte** | Shopifys Vorlage kennt Meta-Pixel und Umami nicht. Wer die Vorlage stehen lässt, hat keine Rechtsgrundlage für den Pixel dokumentiert. *(Der Klaviyo-Abschnitt (b) entfällt — Dienst existiert nicht mehr.)* |
| **§ 2a der AGB** | Fehlt in der Shopify-Fassung. Wenn beim Migrieren „ist ja schon da" gedacht wird, bleibt er weg. |
| **Umami-Messung vor dem Warenkorb** | Shopify sieht den Besucher ohnehin — aber nur, wenn Shopify das Frontend stellt. Das ist nach der Migration der Fall, also ein **Gewinn**, kein Verlust. Der Verlust betrifft nur die historischen Umami-Daten. |
| **Die Klickbarkeit von E-Mail und Telefon auf der Kontaktseite** | Muss im Shopify-Seiteneditor als HTML nachgebaut werden; der Rich-Text-Editor macht daraus sonst reinen Text. |
| **Das Lieferdatum „voraussichtlich X – Y"** | In Shopify nur per App. Kein Rechtsverlust, aber die ehrliche Dringlichkeit entfällt. |
| **Domainbestätigungen Pinterest und Google Search Console** | Meta-Tags aus `Basis.astro` und die Datei `googlece274cdb4e67d655.html`. Die Datei lässt sich in Shopify nicht nachbauen — nur das Meta-Tag. |

---

## 8. Offene Punkte

- `[OFFEN: Welche Consent-Lösung in Shopify? Shopifys eigenes Cookie-Banner (Einstellungen →
  Kundendatenschutz) reicht für den Meta-Pixel, wenn der Pixel über den Vertriebskanal läuft und
  an das Consent-Signal gekoppelt ist. Ob das für die deutsche Rechtslage genügt, ist nicht
  belegt geprüft.]`
- `[OFFEN: Bleibt Umami? Davon hängt ab, ob Datenschutz-Abschnitt (a) übernommen oder gestrichen
  wird.]`
- ⛔ ~~Wird die Klaviyo-Shopify-App installiert?~~ **Geklärt 07.08.2026: nein.** Klaviyo ist
  gekündigt, das Konto gelöscht — Abschnitt (b) entfällt ersatzlos.
  `[OFFEN: ob Shopify E-Mail als Newsletter-Ersatz kommt — nicht entschieden]`
- `[OFFEN: Wird der Datenschutztext als Shopify-Vorlage mit Liquid-Platzhaltern belassen (dann
  bleiben Telefon/E-Mail automatisch aktuell) oder als aufgelöster Volltext eingesetzt?]`
- `[OFFEN: Netlify-/Hoster-Abschnitt fehlte in der bisherigen Datenschutzerklärung. Löst sich mit
  der Migration, weil der Shopify-Basistext den Hoster beschreibt.]`
- `[OFFEN: „Stand: Juli 2026" in den AGB und „Letzte Fassung: 24. Juli 2026" im Datenschutz —
  beim Einsetzen auf das tatsächliche Datum aktualisieren.]`
- `[OFFEN: Ratgeber-Seiten (3 Stück, ratgeber/) sind nicht Gegenstand dieser Inventur — sie
  gehören in die Inhalts-Inventur, nicht hierher.]`
- 🖐 **Alle sechs Richtlinien: Handarbeit.** Der Connector kann sie lesen, aber nicht schreiben
  (kein `write_legal_policies`). Nach dem Einsetzen **neu laden und gegenprüfen** — der
  Richtlinien-Editor speichert den Stand des letzten **Tastatur**-Events, nicht das DOM
  (Verfahren im Skill `shopify-handgriffe`).

---

## Quellen dieser Inventur

Alle Dateien wurden vollständig gelesen, nicht überflogen.

```
web/src/pages/impressum.astro          (37 Zeilen)
web/src/pages/agb.astro                (44)
web/src/pages/widerruf.astro           (80)
web/src/pages/versand.astro            (31)
web/src/pages/kontakt.astro            (57)
web/src/pages/datenschutz.astro        (57)
web/src/layouts/Basis.astro            (218)
web/src/components/Fuss.astro          (96)
web/src/components/GpsrBlock.astro     (76)
web/src/components/Preis.astro         (114)
web/src/components/Aktionsband.astro   (130)
web/src/components/Lieferdatum.astro   (107)
web/public/consent.js                  (64)
web/public/mess.js                     (Kopf, Umami-ID)
web/public/newsletter.js               (Einwilligungs- und Erfolgstexte)
web/public/_redirects                  (37)
web/src/data/produkte.ts               (SALE_BIS)
website/*.html                         (Überschriftenabgleich, deckungsgleich)
Shopify Admin API                      shop { shopPolicies { type title body } }
```
