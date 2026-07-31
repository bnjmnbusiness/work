# RECHT — Kvistra (markenspezifisch)

*Stand: 2026-07-23 · Firmenweites Recht steht in `..\..\00_FIRMA\10_Recht\` — hier nur, was für diese Marke besonders gilt.*

> ⚠️ **Keine Rechtsberatung.** Dieses Dokument ist eine Arbeitsgrundlage, anwaltlich nicht
> geprüft. Vor dem Live-Gang über einen Anwalt oder einen Rechtstexte-Dienst (IT-Recht
> Kanzlei, Händlerbund) absichern.

---

## Warum diese Marke rechtlich heikler ist als die Schwestermarken

Ordvik verkauft Taschen, Sipra Trinkhalme. Kvistra verkauft Produkte, die

1. **am Körper und im Haar** angewendet werden und über Nacht getragen werden, und
2. **mit einer Veränderung am Körper beworben** werden — weniger Frizz, weniger Haarbruch,
   Locken.

Damit rutscht jede zweite Formulierung in die Nähe einer **Wirkaussage**. Eine Aussage, die
bei einer Tasche höchstens vollmundig wäre, ist hier eine belegpflichtige Behauptung nach
§ 5 UWG. Dazu kommt: Schlafhaube, Kissenbezug und Scrunchies sind **Textilien**, und der
Markenname ist bis heute nicht formal geprüft. Die Regeln unten sind deshalb keine Formsache.

---

## 1. Wirkaussagen — was trägt und was nicht

Die Grundregel: **Beschreibe die Mechanik, nicht das Ergebnis.** Wer sagt, was das Material
tut, macht eine überprüfbare Aussage über eine Sache. Wer sagt, was mit dem Haar passiert,
macht eine belegpflichtige Aussage über einen Effekt.

| Nicht sagen | Warum |
|---|---|
| „weniger Haarbruch", „weniger Spliss" | Wirkbehauptung, braucht eine Studie oder einen Test |
| „kein Hitzeschaden", „Null Hitzeschaden" | Absolutaussage über ein Ergebnis am Haar |
| „gesünderes/kräftigeres Haar", „repariert", „pflegt" | Wirkaussage; „pflegt" rückt das Produkt zusätzlich in Richtung Kosmetik |
| „hält den ganzen Tag" | Ergebnisversprechen, das von Haartyp und Wetter abhängt |
| „die meisten spüren ihn nach der ersten Nacht gar nicht mehr" | Statistik ohne Erhebung |
| „Ein Lockenstab wird 200 °C heiß – und lässt Haare brechen" | konkrete Zahl über fremde Produkte plus Schadensbehauptung |

**Stattdessen — dieselben Argumente, tragfähig formuliert:**

- **„Ganz ohne Hitze."** Das ist eine Eigenschaft des eigenen Produkts, keine Behauptung über
  fremde. Sie ist der eigentliche Kaufgrund und hält ohne jeden Beleg.
- **„Satin gleitet, Baumwolle reibt."** Materialeigenschaft, nachvollziehbar, kein Effektversprechen.
- **„Der Curler hat einen weichen, biegsamen Kern."** Beschaffenheit.
- **„Fünf Scrunchies aus glattem Satin."** Lieferumfang.
- **„Kein Strom, kein Gerät, kein Aufheizen."** Abgrenzung über das, was fehlt.

➡️ **Fundstellen, die geändert werden müssen** (Reihenfolge = Reihenfolge im Text):

| Datei | Stelle | Befund |
|---|---|---|
| `website\index.html` | Z. 52 | „Ein Lockenstab wird 200 °C heiß – und lässt Haare brechen" |
| `website\index.html` | Z. 110 | „Null Watt. Null Hitzeschaden." |
| `website\heatless-curls.html` | Z. 79 | „Ganz ohne Hitze – kein Hitzeschaden" |
| `website\heatless-curls.html` | Z. 112 | „Wellen … die bis zum Abend halten" |
| `website\heatless-curls.html` | Z. 138 | „die meisten spüren ihn … gar nicht mehr" |
| `website\satin-kissenbezug.html` | Z. 96 | „weniger Spliss, weniger Frizz" |
| `website\scrunchie-set.html` | Z. 84 | „deutlich weniger Haarbruch an der Bindestelle" |

⚠️ **Zusätzlich eine falsche Mengenangabe:** `heatless-curls.html` Z. 153 bewirbt das
Scrunchie-Set als „6er-Set". Es enthält 5 Stück. Falsche Angaben über den Lieferumfang sind
§ 5 UWG, unabhängig davon, ob sie beabsichtigt waren.

## 2. Bilder, Bewertungen, Testimonials

**Keine Vorher-Nachher-Gegenüberstellung.** Auch nicht mit echten Bildern, auch nicht mit
Einverständnis der abgebildeten Person: Sobald zwei Bilder nebeneinander stehen, ist die
Aussage „das hat das Produkt bewirkt" — und die ist belegpflichtig. Ohne Beleg ist sie
irreführend, und bei Haaren ist der Beleg praktisch nicht zu führen, weil Licht, Föhnen und
Tageszeit dasselbe Ergebnis erzeugen.

**Keine erfundenen Bewertungen** (§ 5b UWG). Diese Marke hatte bereits erfundene Bewertungen
auf der Seite; sie wurden am 2026-07-14 entfernt. Sie dürfen nicht zurückkommen — auch nicht
als „Beispielbewertung", „Platzhalter" oder importierte AliExpress-Rezension.

**Keine fremden Ergebnisfotos.** Die Bilder auf den Seiten stammen sämtlich vom Lieferanten.
Für die Nutzung im eigenen Shop gibt es keine schriftliche Freigabe — das ist der zweite
Grund für eigene Fotos, neben dem offensichtlichen. `[OFFEN: Nutzungsrecht an den
Lieferantenbildern nie geklärt]`

## 3. GPSR — Kvistra ist QUASI-HERSTELLER ✅ korrigiert 2026-07-23

**Ist-Stand:** Alle drei Produktseiten tragen jetzt **„Hersteller & Verantwortlicher (EU)"**
samt Erklärsatz — `heatless-curls.html` Z. 164, `satin-kissenbezug.html` Z. 166,
`scrunchie-set.html` Z. 153. Vorher stand dort nur „Verantwortlicher (EU)", was die
Händler-/Bevollmächtigtenangabe ist und die Herstellerangabe nicht ersetzt.
⚠️ **Live wirkt die Korrektur erst mit dem nächsten Netlify-Deploy.**

**Art. 13 GPSR — Herstellerfiktion:** Wer ein Produkt **unter eigenem Namen oder eigener
Marke** in Verkehr bringt, **gilt als Hersteller**, unabhängig davon, wer es gefertigt hat.
Kvistra verkauft unter eigener Marke, mit eigenem Titel, eigener Beschreibung und eigener
Bildsprache. Benjamin Nino Zänker ist damit **Quasi-Hersteller**, nicht Händler und nicht
„verantwortliche Person in der EU".

| Folge | Bedeutung |
|---|---|
| Eigene Daten sind die Herstellerangabe | ✅ Vorteil: die Bezugsquelle muss **nicht** offengelegt werden |
| Keine separate „verantwortliche Person" nötig | der Hersteller sitzt selbst in der EU |
| **Volle Herstellerhaftung** | Risikoeinschätzung, technische Unterlagen, Rückverfolgbarkeit |
| Kennzeichnung an Produkt oder Verpackung: Name, Anschrift, Typ- oder Chargennummer | ⚠️ Lücke — die Ware kommt neutral verpackt an |

**Pflichtangabe auf jeder Produktseite**, im Angebot selbst, nicht als Footer-Link. So steht
es jetzt drin:

```html
<strong>Hersteller &amp; Verantwortlicher (EU)</strong>Kvistra – Benjamin Nino Zänker …
<span style="opacity:.72;font-size:.92em">Wir bringen dieses Produkt unter eigenem Namen in
Verkehr und gelten damit als Hersteller im Sinne der EU-Produktsicherheitsverordnung
(GPSR).</span>
```

### Warum „Hersteller **&** Verantwortlicher (EU)" und nicht nur „Hersteller"

Ein Abnahmetest hat vorgeschlagen, den Zusatz zu streichen. **Das wäre falsch** — die beiden
Rollen schließen einander hier nicht aus:

- **Art. 13 GPSR** macht uns zum **Hersteller**, weil wir unter eigener Marke verkaufen.
- **Art. 16 GPSR** verlangt zusätzlich eine in der Union niedergelassene **verantwortliche
  Person** und nennt in Absatz 2 lit. a ausdrücklich den **in der Union niedergelassenen
  Hersteller** als eine solche. Der Sitz ist Berlin.

➡️ Beide Angaben treffen dieselbe Person. **Was einander wirklich ausschließt, ist
„Hersteller" und „Importeur"** — Importeur ist, wer einführt, *ohne* die eigene Marke
daraufzusetzen.

**Produktspezifische Sicherheitshinweise** — die vorhandenen Texte sind inhaltlich brauchbar
und können bleiben, nur die Rollenbezeichnung darüber ändert sich. Zur Kontrolle, was je
Produkt stehen muss:

```
Curls-Set:      Von Kindern unter 3 Jahren fernhalten (Kleinteile, Bänder und Haube –
                Erstickungs- und Strangulationsgefahr). Nicht über Mund oder Nase ziehen.
                Bei Hautreizung Anwendung beenden. Kein Spielzeug.
Kissenbezug:    Kein Spielzeug – von Kleinkindern fernhalten. Von offenem Feuer und starker
                Hitze fernhalten. Pflege: 30 °C, nicht bleichen, nicht chemisch reinigen.
Scrunchie-Set:  Kein Spielzeug – von Kleinkindern fernhalten (Strangulations- und
                Erstickungsgefahr). Nicht überdehnen. Von offenem Feuer fernhalten.
```

> ✅ **Firmenweiter Stand (23.07.2026, alle Ordner durchsucht):** Die ursprüngliche Annahme
> „alle Marken haben es falsch" stimmte nicht — **Ordvik war von Anfang an korrekt** und
> lieferte die Vorlage. Sipra, Kvistra und Mysvik sind am 23.07. nachgezogen. **Offen bleibt
> nur Fokuwa**: physisches Etikett „EU-verantwortliche Person / Importeur" plus CE-Zeichen ohne
> eigene Konformitätserklärung. Wird nicht von hier aus bearbeitet (Bearbeitungsverbot);
> Befund und Recherche in `..\..\00_FIRMA\40_Wissen\recht-onlineshop-pflichten-2026.md`.

## 4. § 19-Hinweis gehört auf die Produktseite

**„Steuer erheben: Nein" in Shopify reicht rechtlich nicht.** Auf der Produktdetailseite muss
sichtbar am Preis stehen (§ 6 PAngV in Verbindung mit § 5 UWG):

```
Kleinunternehmer gemäß § 19 UStG – keine ausgewiesene Umsatzsteuer.
Der angezeigte Preis ist der Endpreis.
```

**Stand heute:** Am Preis steht nur „Endpreis" (`heatless-curls.html` Z. 61,
`satin-kissenbezug.html` Z. 61, `scrunchie-set.html` Z. 61); der vollständige Satz steht
ausschließlich in der Footer-Zeile jeder Seite. Das ist zu weit weg vom Preis.
**Niemals „inkl. MwSt."** — das wäre irreführend, weil keine ausgewiesen wird.

**Grundpreis:** Bei nach Stückzahl verkaufter Ware besteht **keine** Grundpreispflicht (§ 4
PAngV gilt für Gewicht, Volumen, Länge, Fläche). Das 2er-Set und das 5er-Set brauchen also
keine Angabe je Stück. Wird freiwillig eine gemacht, muss sie exakt stimmen und **aufgerundet**
werden: 19,95 € ÷ 2 = 9,975 → „9,98 € je Bezug", nie 9,97 €. 12,95 € ÷ 5 = 2,59 → „2,59 €
je Scrunchie", geht glatt auf. Das Wort „Grundpreis" wird nicht verwendet.

**Weitere Pflichtangaben, die auf den Produktseiten fehlen:**

| Pflicht | Stand | Formulierung |
|---|---|---|
| Mängelhaftungshinweis | fehlt auf allen drei PDPs | „Es gilt das gesetzliche Mängelhaftungsrecht." |
| Rücksendekosten | fehlt | „Die Kosten der Rücksendung trägt der Käufer." |
| Lieferzeit-Anknüpfung | unvollständig | „10–15 Werktage **nach Zahlungseingang**" statt nur „10–15 Werktage" |

## 5. Preiswerbung — Omnibus

Nach § 11 PAngV darf ein durchgestrichener Preis nur der **niedrigste Preis der letzten
30 Tage** sein. Kvistra hat keine Preishistorie.

➡️ **Kein Streichpreis, kein „statt", kein „UVP", kein „−50 %".** In Shopify heißt das Feld
„Vergleichspreis" und bleibt **leer**.

⚠️ **Das ist bei dieser Marke schon einmal schiefgegangen:** Der DSers-Push vom 2026-07-13 hat
als Vergleichspreis automatisch das **Doppelte des Einkaufspreises** eingetragen — also einen
Preis, den nie jemand verlangt hat. Wäre der Shop damals öffentlich gewesen, hätte das
gereicht. Der Schutz ist derselbe wie überall: kein Push, und das Feld nach jedem Import
kontrollieren.

Der Duo-Preis ist davon **nicht** betroffen: Ein Mengenrabatt ab zwei Stück ist ein echter
Rabatt auf einen echten Preis, keine Bezugnahme auf einen früheren.

## 6. Cookies, Pixel, Schriften

**Das Consent-Banner arbeitet richtig.** `website\consent.js` lädt Meta und TikTok erst nach
„Alles akzeptieren" — eine echte Sperre vor dem Setzen, wie § 25 TDDDG sie verlangt, nicht
nur ein Hinweisbalken.

⚠️ **Daneben steht ein Leck, das das Banner nicht schließt:** Alle vier HTML-Dateien laden in
**Zeile 16** Schriften direkt von `fonts.googleapis.com` und verbinden sich in Zeile 14–15
vorab zu `fonts.gstatic.com`. Das überträgt die IP-Adresse jedes Besuchers an Google, **bevor**
das Banner erscheint, und lässt sich durch keine Einwilligung heilen, weil es vor ihr passiert.
➡️ Schriften lokal ausliefern (Dateien in `website\`, `@font-face` in `brand.css`), die drei
Zeilen ersatzlos streichen.

⚠️ **Die Datenschutzerklärung ist Shopifys Automatik** und nennt weder Meta-Pixel noch
Netlify noch die Schriftauslieferung. Bei allen Marken des Hauses ist das offen — bei Kvistra
ist es dringend, weil sie als einzige einen echten, eingetragenen Pixel hat. Zusätzlich prüfen,
ob die Automatik noch einen Link auf die **OS-Streitbeilegungsplattform** enthält: Die ist zum
2025-07-20 abgeschaltet, ein verbliebener Link ist abmahnbar.

## 7. Textilkennzeichnung

Schlafhaube, Kissenbezug und Scrunchies sind Textilerzeugnisse. Für sie gilt die
**Textilkennzeichnungsverordnung (EU) 1007/2011**: Die Faserzusammensetzung muss angegeben
werden, im Fernabsatz bereits **im Angebot**, nicht erst auf dem Etikett. Wer unter eigener
Marke verkauft, haftet für die Richtigkeit dieser Angabe selbst.

**Stand:** Die Seiten nennen „100 % Polyester" (Kissenbezug), „Satin (Polyester) mit flexiblem
Schaumkern" (Curls-Set) und „Satin-Gewebe mit elastischem Kern" (Scrunchies). Die letzte
Angabe ist **keine Faserangabe** — „Satin" ist eine Webart, kein Material.

➡️ Faserzusammensetzung beim Lieferanten schriftlich erfragen (Anfrage steht in
`20_produkte.md`) und die Angaben danach vereinheitlichen. Bis dahin nichts behaupten, was
nicht auf der Lieferantenseite steht.

> ⚠️ Dieser Abschnitt stammt aus allgemeiner Rechtskenntnis, **nicht** aus der firmenweiten
> Recherche vom 23.07. — die behandelt Textilien nicht. Vor dem Livegang durch den
> Rechtstexte-Dienst gegenprüfen lassen, insbesondere, ob Scrunchies unter die
> Ausnahmen des Anhangs V fallen.

## 8. Der Markenname selbst — die größte ungeprüfte Position

Der Name wurde am 2026-07-13 schon einmal gewechselt, weil der Vorgänger mit einer
bestehenden Marke kollidierte. Der Ersatzname ist **nie formal geprüft worden**. Eine
Websuche vom selben Tag nannte einen Treffer „Kvistra" im Bereich **Haar und Perücken** —
also nicht in irgendeiner Klasse, sondern in der eigenen.

Zum Vergleich: Bei Ordvik wurde am 2026-07-19 über TMview geprüft (0 Treffer), bei Sipra am
2026-07-22 (Klasse 21 frei). Nur diese Marke steht ohne Prüfung da — und trägt gleichzeitig
als einzige einen fertigen Meta-Pixel und einen verbundenen Vertriebskanal.

➡️ **Vor jeder Investition in Domain, Logo oder Anzeigen:** TMview gegen „Kvistra" abfragen,
Nizza-Klassen 3, 21 und 26 (Haarschmuck, Haarpflegegeräte, Kurzwaren) sowie 24 (Textilien),
Ergebnis in `namensrecherche.md`. Der Aufwand ist eine halbe Stunde. Ein zweiter Namenswechsel
kostet Store-Handle, Pixel, Rechtstexte und jede gedruckte Verpackung.

## 9. LUCID und Verpackung

Der Markenname **Kvistra** muss in der bestehenden LUCID-Registrierung **einzeln eingetragen**
sein — keine zweite Registrierung anlegen. Fehlt die Marke, ist die Registrierung für sie
unvollständig; Folge sind Vertriebsverbot, Bußgeld und Abmahnung durch Mitbewerber. Siehe
`..\..\00_FIRMA\01_STAMMDATEN.md`. Zusätzlich beim dualen System mitmelden.
