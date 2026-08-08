# RECHT — KELNORA (markenspezifisch)

*Stand: 2026-07-23 · Firmenweites Recht steht in `..\..\00_FIRMA\10_Recht\` — hier nur, was für diese Marke besonders gilt.*

> Diese Datei ist eine sorgfältige Arbeitsgrundlage, **keine Rechtsberatung**. Vor dem Livegang
> gehört ein Rechtstexte-Dienst eingebunden (IT-Recht Kanzlei, Händlerbund, ~10 €/Monat), der
> bei Gesetzesänderungen automatisch nachzieht und mithaftet.

---

## Warum diese Marke eine eigene Rechtsdatei braucht

Sipra verkauft Trinkhalme, Ordvik Taschen. Kelnora verkauft **Textilien am Körper** — und das
zieht eine Pflicht nach sich, die keine Schwestermarke hat: die **Textilkennzeichnung**. Sie
gilt unabhängig davon, ob jemand fragt, sie gilt schon im Angebot und nicht erst am Etikett,
und sie ist einer der am häufigsten abgemahnten Punkte im Modehandel überhaupt.

Dazu kommt, dass zwei Produkte **im Bett und im Schlaf** getragen werden und eines
ausdrücklich als „nicht als Schlafsack für Kleinkinder" gekennzeichnet ist. Wo Kinder und
Schlaf im Spiel sind, ist eine unbedachte Wärmeaussage kein Marketingfehler mehr.

---

## 1. Textilkennzeichnung — die Pflicht, die diese Marke am ehesten trifft

**Rechtsgrundlage:** Verordnung **(EU) Nr. 1007/2011** über Textilfaserbezeichnungen und die
damit zusammenhängende Etikettierung, in Deutschland flankiert vom
**Textilkennzeichnungsgesetz (TextilKennzG)**.

**Was sie verlangt:**

| Pflicht | Bedeutung für uns |
|---|---|
| Angabe der **Faserzusammensetzung in Prozent** | „Polyester / Elasthan" genügt **nicht** — es fehlen die Anteile |
| Nur **zulässige Faserbezeichnungen** (Anhang I der Verordnung) | „Korallfleece", „Plüsch", „Satin", „Fleece" sind **keine** Fasern, sondern Waren- oder Webartbezeichnungen |
| Angabe **vor Vertragsschluss**, auch im Fernabsatz | Die Angabe muss auf der Produktseite stehen, nicht erst am gelieferten Etikett |
| Verantwortlich ist, wer in Verkehr bringt | Beim Direktimport aus China sind **wir** das, nicht der Lieferant |

### Der Ist-Zustand: ✅ alle acht Angaben sind am 03.08.2026 von den Seiten genommen

An ihrer Stelle steht jetzt durchgehend `[OFFEN: Faserzusammensetzung in % — vom Hersteller
schriftlich bestätigen]` — **auch in den drei GPSR-Blöcken**, wo die alte Fassung länger stehen
blieb als in den Spezifikationstabellen. Beschreibende Sprache („Teddy-gefüttert", „Satin-Look",
„doppelseitig gebürstet") ist geblieben; die ist zulässig.

⚠️ **Damit ist das Formproblem gelöst, das Beschaffungsproblem nicht.** Ohne
Lieferantenbestätigung darf keine Zahl zurück auf die Seite — und ohne Faserangabe darf das
Produkt nicht verkauft werden. Die Tabelle unten hält fest, **was dort stand**, damit erkennbar
bleibt, welche Angabe je Produkt zu ersetzen ist:

| Seite | Angabe bis 03.08.2026 | Problem |
|---|---|---|
| `blanket-hoodie.html` | „100 % Polyester-Fleece, doppelseitig gebürstet" | Format korrekt, **Inhalt unbestätigt** (steht zusätzlich im GPSR-Block) |
| `hausschuhe.html` | „weicher Baumwoll-/Polyester-Plüsch" | 🔴 **zwei Fasern ohne Anteile** — formal unzulässig |
| `thermo-leggings.html` | „Polyester / Elasthan" | 🔴 **zwei Fasern ohne Anteile** |
| `pluesch-pyjama.html` | „Korallfleece (Plüsch)" | 🔴 **keine Faserangabe** |
| `satin-pyjama.html` | „Polyester im Satin-Look" | 🟡 sauber formuliert, aber ohne Anteil |
| `kuscheldecke.html` | „weiches Chenille-Polyester" | Platzhalterseite |
| `kuschelsocken.html` | „weicher Polyester-Mix" | Platzhalterseite, „Mix" ist keine Angabe |
| `nackenkissen.html` | „weiches, hautfreundliches Material" | Platzhalterseite, zusätzlich Werbeaussage |

⚠️ **Der Unterschied, der hier zählt:** „100 % Polyester" ist die *richtige Form* — es fehlt nur
der Beleg. „Baumwoll-/Polyester-Plüsch" ist **auch dann falsch, wenn es stimmt**, weil die
Anteile fehlen. Das eine ist ein Beschaffungsproblem, das andere ein Formfehler, der sich
sofort beheben lässt.

### Bis der Nachweis vorliegt, sind diese Aussagen verboten

| Verboten | Warum |
|---|---|
| „100 % Polyester", „Polyester / Elasthan", jede Prozentangabe | unbelegte Zusammensetzung |
| „Baumwolle", „Baumwoll-Plüsch" | Naturfaser-Behauptung — der teuerste denkbare Irrtum |
| „Korallfleece", „Satin" **als Materialangabe** | keine Faserbezeichnungen |
| „hautfreundlich", „atmungsaktiv", „antiallergisch" | Beschaffenheits- bzw. Gesundheitsaussagen ohne Beleg |
| „Öko-Tex", „schadstoffgeprüft", „zertifiziert" | Zertifikatsbehauptung ohne Zertifikat |

**Erlaubt ist**, was sich sehen und beschreiben lässt, ohne die Faser zu benennen: weich,
gefüttert, angeraut, dick, oversize, knöchellang, mit Kängurutasche, Maschinenwäsche 30 °C
*(sofern die Pflegeangabe vom Lieferanten stammt und als dessen Angabe kenntlich ist)*.

➡️ **Der Weg aus dem Problem, in dieser Reihenfolge:**
1. Lieferanten **schriftlich** nach Zusammensetzung und Pflegesymbolen fragen — Textbaustein
   unten. Die Antwort gehört als Beleg in `assets/`, nicht nur in den Chatverlauf.
2. Bis die Antwort da ist: die drei formal unzulässigen Zeilen (Hausschuhe, Leggings,
   Plüsch-Pyjama) auf eine beschreibende Fassung **ohne Faserbezeichnung** ändern.
3. Erst wenn die Bestätigung vorliegt: Anteile eintragen — in `20_produkte.md`, dann auf die
   Produktseite, dann in den Shopify-Produkttext.

**Anfrage an den Lieferanten** (englisch, je Item einzeln):

```text
Hello,

we sell your item <ITEM-ID> in Germany under our own brand and need the legally
required textile labelling information before we can continue selling.

Please confirm in writing:
1. Exact fibre composition in percent (e.g. "95% polyester, 5% elastane"),
   for outer fabric and lining separately if they differ.
2. Care symbols / washing instructions as printed on the garment label.
3. Country of manufacture.
4. Whether the product carries any textile certification (e.g. OEKO-TEX),
   and if so, a copy of the certificate.

This is a legal requirement under EU Regulation 1007/2011. We cannot advertise
any composition that you have not confirmed.

Thank you,
Kelnora
```

Antwort je Produkt: `[OFFEN: noch nicht angefragt]`

## 2. Wärme-Claims — die Grenze verläuft zwischen Beschreibung und Wirkung

Kelnora verkauft Wärme. Genau deshalb ist die Versuchung groß, Wärme zu **versprechen**.

**Nicht sagen:** „hält dich den ganzen Winter warm", „du frierst nie wieder", „spart
Heizkosten", „wärmt bis −10 °C", „thermoregulierend", „gesund für den Rücken",
„beugt Erkältungen vor".

Das sind entweder Wirkungsversprechen über Ware, die niemand von uns geprüft hat, oder — bei
Gesundheit und Heizkosten — Aussagen, die man beziffern und damit widerlegen kann.

**Sagen:** was das Produkt **ist**, nicht was es bewirkt.
- „innen angeraut und fleece-gefüttert"
- „dicker Korallfleece-Stoff"
- „doppelseitig gebürstet"
- „Länge bis zum Knie, mit Kängurutasche"

Der Claim **„Wärme, die man anzieht."** hält, weil „anziehen" eine Handlung beschreibt.
Der Satz **„Für Abende, an denen die Heizung ausbleiben darf."** liegt an der Grenze und darf
bleiben: Er lädt ein, statt zu behaupten. **„Spart Heizkosten"** wäre die Übertretung — das
wäre eine Rechnung, die wir aufmachen und belegen müssten.

⚠️ **Besonders heikel: die Leggings.** „Blickdicht, auch bei hellen Farben" ist eine
überprüfbare Beschaffenheitszusage. Sie ist keine Rechtsfrage, solange sie stimmt — aber sie
lässt sich in der Umkleide in zwei Sekunden widerlegen. **Am Muster prüfen oder streichen.**

⚠️ **Kinder und Schlaf.** Der Hoodie trägt zu Recht den Hinweis „Nicht als Schlafsack für
Kleinkinder verwenden". Genau deshalb darf kein Werbetext das Gegenteil suggerieren — keine
Bilder von Kindern im Hoodie, keine „auch für die Kleinen"-Formulierung.

## 3. GPSR — KELNORA ist QUASI-HERSTELLER ✅ korrigiert 2026-07-23

**Ist-Stand:** Alle fünf Produktseiten tragen jetzt **„Hersteller & Verantwortlicher (EU)"**
samt Erklärsatz. Vorher stand dort nur „Verantwortlicher (EU)" — das ist die Händler- bzw.
Bevollmächtigtenangabe und ersetzt die Herstellerangabe nicht.
⚠️ **Die Korrektur steht nur lokal in `website/`.** Dieser Ordner geht nirgends mehr live —
Netlify ist am 07.08.2026 gekündigt und das Konto gelöscht, **Shopify ist das Frontend**.
Beim Aufsetzen der Produktseiten in Shopify muss der GPSR-Block dort neu angelegt werden.

**Art. 13 GPSR — Herstellerfiktion:** Wer ein Produkt **unter eigenem Namen oder eigener
Marke** in Verkehr bringt, **gilt als Hersteller**, unabhängig davon, wer es tatsächlich
gefertigt hat. Kelnora verkauft unter eigener Marke, mit eigenem Titel, eigener Beschreibung und
eigener Bildsprache → Benjamin Nino Zänker ist **Quasi-Hersteller**, nicht Händler.

| Folge | Bedeutung |
|---|---|
| Eigene Daten = Herstellerangabe | ✅ Vorteil: die AliExpress-Bezugsquelle muss **nicht** offengelegt werden |
| Keine separate „verantwortliche Person" nötig | Der Hersteller sitzt in der EU |
| **Volle Herstellerhaftung** | interne Risikoanalyse, technische Unterlagen, Rückverfolgbarkeit — gibt es noch nicht |
| Kennzeichnung **am Produkt oder auf der Verpackung**: Name, Anschrift, Typ-/Chargennummer | ⚠️ Lücke — die Ware kommt neutral verpackt. Das löst keine Website |

**Pflichtangabe auf jeder Produktseite.** Sie muss **im Text der Seite** stehen; bloße
Verlinkung genügt nach herrschender Meinung nicht:

```
Hersteller im Sinne der Verordnung (EU) 2023/988:
Benjamin Nino Zänker, Hindenburgdamm 135, 12203 Berlin, Deutschland
bnjmn.business0@gmail.com
```

✅ **Eingebaut am 2026-07-23** in `blanket-hoodie.html`, `hausschuhe.html`,
`thermo-leggings.html`, `pluesch-pyjama.html` und `satin-pyjama.html` — jeweils im
`<section class="gpsr">`:

```html
<strong>Hersteller &amp; Verantwortlicher (EU)</strong>Kelnora – Benjamin Nino Zänker …
<span style="opacity:.72;font-size:.92em">Wir bringen dieses Produkt unter eigenem Namen in
Verkehr und gelten damit als Hersteller im Sinne der EU-Produktsicherheitsverordnung
(GPSR).</span>
```

### Warum „Hersteller **&** Verantwortlicher (EU)" und nicht nur „Hersteller"

Ein Abnahmetest hat vorgeschlagen, den Zusatz „& Verantwortlicher (EU)" zu streichen. **Das
wäre falsch.** Die beiden Rollen schließen einander hier nicht aus:

- **Art. 13 GPSR** macht uns zum **Hersteller**, weil wir unter eigener Marke verkaufen.
- **Art. 16 GPSR** verlangt zusätzlich eine in der Union niedergelassene **verantwortliche
  Person** — und nennt in Absatz 2 lit. a ausdrücklich den **in der Union niedergelassenen
  Hersteller** als eine, die diese Rolle erfüllt. Der Sitz ist Berlin.

➡️ Beide Angaben treffen dieselbe Person, und die Doppelnennung sagt dem Leser genau das.
**Was einander wirklich ausschließt, ist „Hersteller" und „Importeur"** — Importeur ist, wer
einführt, *ohne* die eigene Marke daraufzusetzen. Genau diese Verwechslung steckt im
Fokuwa-Etikett (`..\..\00_FIRMA\40_Wissen\recht-onlineshop-pflichten-2026.md`).

⚠️ **Auch die Shopify-Produkttexte prüfen.** Wer direkt auf `pnucva-jn.myshopify.com` ein
Produkt öffnet, sieht die Website-Fassung nicht. `[OFFEN: Shopify-Beschreibungen nicht geprüft]`

**Produktspezifische Sicherheitshinweise** stehen bereits auf den Seiten und sind inhaltlich
brauchbar (Hoodie: von offenem Feuer fernhalten, nicht als Schlafsack für Kleinkinder,
Kinder nicht unbeaufsichtigt). Sie bleiben — sie gehören zur Herstellerpflicht, nicht zur
Händlerpflicht, und werden durch die Korrektur oben nur richtig zugeordnet.

> ✅ **Firmenweiter Stand (23.07.2026, alle Ordner durchsucht):** Ordvik war von Anfang an
> korrekt und lieferte die Vorlage. Sipra, Mysvik und Kvistra sind am 23.07. nachgezogen.
> **Offen bleibt nur Fokuwa** — dort steht auf dem physischen Etikett „EU-verantwortliche
> Person / Importeur", und zusätzlich ein CE-Zeichen ohne eigene Konformitätserklärung.
> Fokuwa wird nicht von hier aus bearbeitet (Bearbeitungsverbot); Befund liegt in
> `..\..\00_FIRMA\40_Wissen\recht-onlineshop-pflichten-2026.md`.

## 4. § 19-Hinweis gehört auf die Produktseite, nicht nur in die Fußzeile

„Steuer erheben: Nein" in Shopify reicht rechtlich **nicht**. Sichtbar am Preis muss stehen:

```
Kleinunternehmer gemäß § 19 UStG – keine ausgewiesene Umsatzsteuer.
Der angezeigte Preis ist der Endpreis.
```

Heute steht der Hinweis nur in der **Fußzeile** („Gemäß § 19 UStG wird keine Umsatzsteuer
erhoben und ausgewiesen. Preise sind Endpreise.") — auf allen neun Seiten, aber nicht am Preis.
Das ist besser als nichts und schlechter als nötig.
**Niemals „inkl. MwSt."** — das wäre irreführend, weil keine ausgewiesen wird.

⚠️ **Grundpreis:** Bei Bekleidung besteht **keine** Grundpreispflicht (§ 4 PAngV gilt für
Gewicht, Volumen, Länge, Fläche). Beim **Kuschelsocken-Set „2 Paar"** ist eine freiwillige
Stückpreisangabe möglich, muss dann aber exakt aufgehen — 18,95 ÷ 2 = 9,475, also **9,48 €**
und nicht 9,47 €. Abrundung zugunsten des Shops ist abmahnbar.

## 5. Datenschutz — die Site lädt heute fremde Server, bevor jemand zustimmt ⚠️

Das ist der handfesteste offene Punkt der Marke, und er ist im Code nachweisbar.

| Was | Wohin | Wann |
|---|---|---|
| Cormorant Garamond + Figtree | `fonts.googleapis.com`, `fonts.gstatic.com` | sofort, auf allen 9 Seiten |
| Hero- und Story-Foto | `images.pexels.com` | sofort, `index.html` |
| sämtliche Produktfotos | `ae01.alicdn.com` | sofort, alle Produktseiten |

Jeder dieser Aufrufe überträgt die **IP-Adresse des Besuchers**, und zwar **bevor** das
Cookie-Banner überhaupt erscheint. Für Google Fonts hat das **LG München I** genau das als
DSGVO-Verstoß gewertet (Urteil vom 20.01.2022, Az. 3 O 17493/20, 100 € Schadensersatz).
Ordvik hat daraufhin am 19.07. alle Einbindungen entfernt und Schriften und Bilder lokal
gehostet. **Bei Kelnora ist das nicht nachgezogen worden.**

➡️ Schriften nach `website/fonts/` und per `@font-face` einbinden, Hero und Story nach
`website/img/`. Die Produktfotos werden ohnehin durch eigene ersetzt.

**Zusätzlich:** Die Datenschutzerklärung ist Shopifys **Automatik**. Sie nennt den Meta-Pixel
`1266409428757505` und das eigene Cookie-Banner **nicht** — obwohl beides eingebaut ist. Der
Pixel lädt zwar erst nach Zustimmung, was richtig gelöst ist; die Erklärung muss ihn trotzdem
benennen. Sobald `website/` deployt wird, ist diese Lücke live.

## 6. Preiswerbung — Omnibus

Nach § 11 PAngV darf ein durchgestrichener Preis nur der **niedrigste Preis der letzten
30 Tage** sein. Kelnora hat keine Preishistorie.

➡️ **Kein Streichpreis, kein „statt", kein „UVP", kein „−50 %".** Das Shopify-Feld
„Vergleichspreis" bleibt **leer**.
⚠️ Beim DSers-Vorfall am 13.07. stand dort automatisch der **doppelte Einkaufspreis** — ein
Anker, den nie jemand verlangt hat. Er wurde entfernt. Nach jedem DSers-Kontakt gegenprüfen.

Die beiden Bündel sind davon **nicht** betroffen: „2 für 79,90 € – spar 10 €" ist ein echter
Mengenrabatt gegen den tatsächlichen Einzelpreis, kein Vergleich mit einem früheren Preis.

## 7. Markenname „KELNORA" — ✅ geprüft und freigegeben

**Gate 0 ist am 02.08.2026 bestanden.** DPMA 0 Treffer über **alle** Klassen (auch keine
anhängige Anmeldung), TMview weltweit 0, kein Handelsregistereintrag, kein Anklang an eine
Textilfaser. Die Ähnlichkeitssuche lief über **Kl. 18/24/25/35** — Bekleidung und
Heimtextilien sind damit abgedeckt. Vollbericht: `namensrecherche.md` § 11a.

⚠️ **Zwei Vorgängernamen sind an diesem Store gescheitert**, beide erst im vollen Gate 0:
- **NORDWOLKE** — Kollision mit `DE 30 2016 018983 „Nordwolle"` (Kl. 23/24/25, Registerwortlaut
  nennt „Hoodies") und dem Unternehmenskennzeichen der aktiven M.S. Nordwolle GmbH.
- **OVANDA** — identische Unionsmarke in Kl. 28, identische laufende DE-Anmeldung in Kl. 24,
  dazu `OVANTI` in Kl. 18/25 mit „Nachtwäsche" im Verzeichnis.

➡️ **Vor dem Launch noch einmal nachprüfen.** Die kollidierende Ovanda-Anmeldung war bei ihrer
Entdeckung **17 Tage alt** — das Register bewegt sich schneller, als eine einmalige Prüfung
trägt. Warnung aus dem Lyftra-Fall: Ein Name kann selbst frei sein und trotzdem an einer
**ähnlichen** eingetragenen Marke scheitern — „Lyftra" war frei, „LIFTA" erledigte die Marke.
**Für jede Namensprüfung den Skill `namenspruefung` laden** — dort stehen die zwei stillen
Falschnegativ-Fallen des DPMAregister.

`[OFFEN: eigene Markenanmeldung Kl. 24/25/35 — Entscheidung des Inhabers]`

## 8. LUCID — vor dem ersten Verkauf

Der Markenname **KELNORA** muss in die bestehende LUCID-Registrierung eingetragen werden.
**Keine zweite Registrierung anlegen** — eine genügt für das Einzelunternehmen, aber jeder
Markenname muss darin einzeln stehen. Fehlt die Marke, greift das Vertriebsverbot nach
§ 9 Abs. 5 S. 2 VerpackG; dazu Bußgeld und Abmahnung durch Mitbewerber. Eingetragen sind bisher
nur **Fokuwa, Ordvik, Sipra** (Registrierung `DE1283151979821`, am 01.08.2026 im öffentlichen
Register geprüft). Siehe `..\..\00_FIRMA\01_STAMMDATEN.md`.
⚠️ **Nachprüfen immer über den Unternehmensnamen**, nie über das Feld „Markenname" — das liefert
nachweislich falsche Negative.
⚠️ Ein Eintrag unter „NORDWOLKE" oder „Mysvik" besteht nach heutigem Stand nicht; falls doch,
gehört er **ersetzt, nicht ergänzt**.
