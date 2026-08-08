# Fokuwa — Verlauf

*Was passiert ist und warum. Wird nur gelesen, wenn jemand danach fragt.
Was heute gilt, steht in `CLAUDE.md`.*

---

## 07.08.2026 — Klaviyo und Netlify gekündigt, beide Konten gelöscht

Der Inhaber hat **Klaviyo und Netlify gekündigt und beide Konten gelöscht**. Die Dienste
existieren nicht mehr — sie sind nicht „später vielleicht", sondern weg. Gleichzeitig
wird die selbstgebaute Astro-Website aufgegeben: **Shopify ist das Frontend.** Damit
gibt es kein Hosting-Ziel und keinen Deploy mehr; `deploy.ps1 -Marke Fokuwa` läuft ins
Leere, und `web/netlify.toml` zeigt auf ein Projekt, das es nicht gibt.

**Gelöscht: der Ordner `automation/klaviyo/`** samt `flow-texte.md` (201 Zeilen fertige
Flow-Texte für Willkommen, Warenkorbabbruch und Post-Purchase). Grund: Er beschreibt
Flows in einem Konto, das gelöscht ist — eine Anleitung für ein Werkzeug, das niemand
mehr aufrufen kann. Wer die Texte je wieder braucht, findet sie im Git-Verlauf.
`[OFFEN: ob Fokuwa überhaupt einen Newsletter bekommt. Shopify bringt eine eigene
E-Mail-Funktion mit — ob sie eingerichtet wird, ist NICHT entschieden.]`

🔴 **Rechtlich offen daraus:** Die Datenschutzerklärung in Shopify (Store `w1yc0q-6q`)
nennt Klaviyo noch als Empfänger. Die Datei `legal/datenschutzerklaerung-fokuwa.md` ist
bereinigt (Abschnitt 9 gestrichen, 10–12 neu nummeriert), **die Fassung im Shop noch
nicht.** Bis dahin nennt sie einen Empfänger, an den keine Daten gehen — unrichtig.

*Die Einträge darunter bleiben unverändert stehen. Wo dort Klaviyo oder Netlify
vorkommen, beschreiben sie den damaligen Stand, nicht den heutigen.*

---

## 06.08.2026 — Umwidmung auf den Katana-Regenschirm

### Ausgangslage

Die Sitzung startete als Aufbau der Marke **Kurogane** um einen Regenschirm in
Katana-Form. Der Ordner `10_MARKEN\Kurogane` enthielt nur noch einen Prompt; die
frühere Arbeit vom 23.07.2026 (Namensrecherche, Rechtsrecherche, eine erste statische
Website) lag im Commit `b88d880` und wurde von dort geholt.

### Die Rechtsprüfung

Als Erstes lief eine Prüfung in sechs unabhängigen Strängen, jeder mit anschließender
Gegenprüfung, die die Kernaussagen zu widerlegen versuchte. Vier Stränge wurden fertig,
zwei liefen in ein Sitzungslimit (Werbeplattformen und die Schlusssynthese).

**Ergebnis WaffG: grün.** Der entscheidende Punkt ist ein systematischer, kein
Ermessensgrund: Die Definition der Anscheinswaffe steht in Anlage 1 Abschnitt 1
**Unterabschnitt 1** WaffG — dem Unterabschnitt für **Schusswaffen**. Nachbildungen von
Hieb- und Stoßwaffen sind begrifflich keine Anscheinswaffen. Damit greift § 42a Abs. 1
Nr. 1 WaffG nicht. Nr. 2 greift nicht, weil Anlage 1 Abschn. 1 Unterabschn. 2 Nr. 1.1 auf
die Zweckbestimmung abstellt; ein funktionsfähiger Regenschirm ist zum Regenschutz
bestimmt. Nr. 3 greift mangels Klinge nicht.

**Ergebnis Textilkennzeichnung: die Auftragsannahme war falsch.** Im Auftrag stand,
Schirme stünden in Anhang V der VO (EU) 1007/2011. Das Gegenteil ist der Fall:
Art. 2 Abs. 2 lit. b nennt Schirmbezüge ausdrücklich und stellt sie den Textilerzeugnissen
gleich, und Anhang V enthält keine Position für Schirme. Die Kennzeichnungspflicht greift
also. Der Lieferant nennt bisher nur „hochdichtes Polyestergewebe" ohne Prozentangabe —
das reicht nicht.

**Die Gegenprüfung hat sich gelohnt.** Sie hat eine Aussage gekippt, die plausibel klang:
Art. 9 GPSR hat 13 Absätze, und Abs. 12 (Beschwerdeverzeichnis) ist tatsächlich seit dem
19.02.2026 über § 28 Abs. 2 Nr. 12 ProdSG bußgeldbewehrt — Abs. 13 (Löschfrist) aber
**nicht**. Diese Nummer taucht im Ordnungswidrigkeitenkatalog nicht auf; ein Verstoß
dagegen ist ein Datenschutz-, kein Produktsicherheitsverstoß.

### Produkt- und Lieferantenlage

Der verlinkte Artikel ist heute nach Deutschland lieferbar — am 23.07. war er es nicht.
Beim Prüfen fiel dreierlei auf, das nicht im Prompt stand:

- **Bestand:** nur 2 Stück Schwarz (Navy 2, Silber 3, Rot 66). Ein zweites Angebot
  desselben Verkäufers ist auf 1 Stück pro Kunde begrenzt.
- **Kein EU-Lager:** Der AliExpress-Filter „Versand von: Deutschland" liefert für
  Katana-Schirme **null** Treffer. Damit ist „10–15 Werktage" aus dem Rechtstext-Master
  nicht haltbar. Der Lieferant nannte „Aug 27–30", also 21–24 Tage → **3 bis 4 Wochen**.
- **Nicht automatisch:** Das Listing sagt „Nicht automatischer Regenschirm". Die
  Vorrecherche vom 23.07. hatte für einen anderen Artikel „vollautomatisch" notiert.

Als Ausweichquelle wurde AliExpress `1005008816954916` (AJWD Store) geprüft und
dokumentiert: vollautomatisch, 8 Streben, 18 Stück Schwarz, Lieferung 9–18 Tage, und der
Titel enthält **keine** Anime-Bezüge.

### Der Namenswechsel

Mitten in der Sitzung entschied der Inhaber, **Fokuwa statt Kurogane** zu nehmen — die
Domain `fokuwa.de` war bereits registriert und der Shopify-Store bezahlt.

Vor dem ersten Schreibzugriff wurde geprüft, worauf der Shopify-Konnektor zeigt: zuerst
auf **Ordvik**. Hätte man in dem Moment „Produkt anlegen" ausgeführt, wäre der
Katana-Schirm in Ordvik gelandet. Nach dem Wechsel meldete der Konnektor Handle
`w1yc0q-6q` und Anzeigename **Fokuwa** — beides gegen die Absicht geprüft, wie es nach der
Kelnora-Erfahrung Pflicht ist.

Die DPMA-Identitätssuche `(marke="Fokuwa")` lief noch und ergab **0 Treffer** über alle
drei Datenbestände. Der Kontrolltest mit `Nordwol?` hatte vorher 7 Treffer geliefert, der
Platzhalter funktionierte in dieser Sitzung also nachweislich. Die Ähnlichkeitssuche wurde
abgebrochen, als der Inhaber die Recherche abbestellte.
⚠️ **Klasse 18 bleibt damit ungeprüft** — die alte Fokuwa-Prüfung galt dem
Elektro-Sortiment.

### 🔴 Der Zwischenfall mit dem Ordnerinhalt

Der archivierte Ordner `99_ARCHIV\Fokuwa` wurde nach `10_MARKEN\Fokuwa` geholt, weil eine
aktive Marke nicht im Archiv stehen soll. Etwa zeitgleich wurde der Kurogane-Ordner auf
denselben Namen umbenannt. Ergebnis: Der komplette Fokuwa-Projektinhalt — Brand-Kit,
`legal/`, `buchhaltung/`, `verwaltung/` — war vom Datenträger verschwunden, und im Ordner
lagen stattdessen die Kurogane-Dateien.

**Gerettet über git.** Der Pfad `Arbeit/07_Dropshipping/Fokuwa/` war getrackt und lag
vollständig im HEAD. `git checkout -- Arbeit/07_Dropshipping/Fokuwa/` hat alle 196 Dateien
zurückgeholt, darunter die 34 Brand-Kit-Dateien und die vier Dateien in `verwaltung/`, die
laut Cockpit möglicherweise die einzigen Belege sind.

**Zwei Lehren:**
1. Ein `mv` im Arbeitsverzeichnis auf einen getrackten Pfad sieht für git wie eine
   Massenlöschung aus. Das ist nur so lange harmlos, wie der Commit steht.
2. Wenn der Inhaber parallel Ordner verschiebt, ist jede eigene Ordneroperation ein
   Wettlauf. Danach wurde nachgefragt statt weitergeräumt.

Aufgelöst wurde es durch Zusammenlegen auf **einen** Ordner: `Arbeit/07_Dropshipping/Fokuwa/`,
den Pfad, den git kennt. Die alte statische Fokus-Seite liegt als `_web-alt-statisch/`
daneben, die neue Astro-Seite als `web/`.

### Shopify

Produkt angelegt und per API zurückgelesen:
Produkt `11004021440849`, Variante `54511034859857`, SKU `FW-RS01`, 44,95 €,
`taxable: false`, `tracked: false`, `inventoryPolicy: CONTINUE`, Status aktiv,
veröffentlicht im Kanal „Onlineshop".

Das Versandprofil war bereits richtig: eine Zone Deutschland, kostenloser Versand, keine
EU- oder International-Zone. Es war nichts zu löschen.

Bewusst **nicht** im Kanal „Facebook & Instagram" veröffentlicht — bei einem Produkt in
Schwertoptik wäre das ein unnötiges Risiko für das gemeinsame Portfolio.

### Website

Astro-Gerüst von Ordvik übernommen (Architektur, nicht die Texte). Neun Seiten:
Startseite, Produktseite, sechs Rechtsseiten, 404. Dazu Sitemap und robots.txt.

Drei Fehler, die erst **im Browser** sichtbar wurden — keiner davon in einem Build-Log,
keiner per grep auffindbar:

1. **Die Warenkorb-Schublade stand beim Laden jeder Seite offen.** `cart.js` schaltet nur
   die Klasse `offen` um; der geschlossene Zustand gehört ins CSS. Im Skript stand das
   sogar als Kommentar, und es war trotzdem übersehen worden.
2. **Die Warenkorb-Position klebte zusammen:** „Katana-RegenschirmFarbe: Rot44,95 €Entfernen".
   Die Kinder von `.ci-txt` sind inline und brauchen `display: block`.
3. **Die Lieferzusage „10–15 Werktage" steckte noch in `cart.js`** — ausgerechnet an der
   Stelle, die der Kunde im Kaufmoment liest. Die neun Seiten waren längst korrigiert.

Der Kaufweg wurde live geklickt: Farbwechsel setzt `data-cart-farbe` auf **beiden**
Kaufknöpfen (der Ordvik-Fehler mit `querySelector` in der Einzahl ist hier nicht
vorhanden), der Artikel landet mit `{"v":"54511034859857","q":1,"c":"Rot"}` im
localStorage, die Zwischensumme stimmt.

### 🔴 Der Launch-Blocker

Die Kette bis zur Kasse ließ sich **nicht** zu Ende testen:

```
curl -s -o /dev/null -w "%{http_code} -> %{redirect_url}\n" https://w1yc0q-6q.myshopify.com/
302 -> https://w1yc0q-6q.myshopify.com/password
```

Der Store ist passwortgeschützt. Damit laufen `/cart/clear`, `/cart/add` und `/checkout`
alle ins Leere. Das ist derselbe Fehler, der bei Kelnora alle sechs Rechtstext-Links
unerreichbar gemacht hat — diesmal vor dem Livegang gefunden.

Abschalten kann das nur der Inhaber (Store-Einstellung). Bis dahin keine Freigabe.

### PageSpeed- und Conversion-Pass (noch 06.08.2026)

**Renderpfad:** CSS wird jetzt in jede Seite eingebettet (`inlineStylesheets:
'always'`) — damit hat die Seite nach dem HTML **null** render-blockende Requests.
Preconnect zur Shopify-Kasse (der Klick „Zur Kasse" trifft auf eine schon stehende
TLS-Verbindung), Prefetch der Produktseite von der Startseite.

**Bilder:** srcset/sizes an Hero und LCP-Bild — ein Handy lädt jetzt die 400er-Variante
(5,9 statt 22,5 KB). Erstes Rendern der Startseite mobil: ~50 KB gesamt.
Der Farbwechsel überlebt das, weil `hauptbildSetzen()` srcset ausdrücklich entfernt.

**Conversion, alles ehrlich:** Konkretes Zustellfenster („voraussichtlich 27. Aug. –
3. Sept.") — im Browser aus `LIEFER_TAGE` gerechnet, damit es nie veraltet; ohne
JavaScript bleibt „3 bis 4 Wochen" stehen. Vertrauenszeile mit drei Haken unter dem
Kaufknopf (nur haltbare Zusagen). Versand- und Rückgabedaten ins JSON-LD
(OfferShippingDetails + MerchantReturnPolicy) — Google kann „Kostenloser Versand ·
14 Tage Rückgabe" direkt im Suchergebnis zeigen.

**Dabei gefunden:** Die Zahlungsarten-Liste im Warenkorb-Fuß stammt ungeprüft aus
Ordvik — prüfbar erst, wenn das Store-Passwort fällt. Steht als Abgleichpunkt in
`01_TODO.md` Nr. 6. Und der Preis brach durch die längere Zusatzzeile um („44,95"
über „€") — `white-space: nowrap` auf der Preiszahl.

### Duo-Rabatt statt Streichpreis, keine fremden Bewertungen (noch 06.08.2026)

Der Inhaber wollte einen Rabatt und die AliExpress-Bewertungen (4.9) auf der Seite.

**Rabatt: als Mengenrabatt gebaut.** Ein Streichpreis am ersten Verkaufstag wäre ein
Fake-Anker ohne 30-Tage-Bestpreis (§ 11 PAngV). Stattdessen nach dem Hausmuster
(KUSCHELDUO, LUNADUO, BUNDLE20): **10 € ab 2 Schirmen**, als AUTOMATISCHER
Shopify-Rabatt (DiscountAutomaticNode/1829280547153) — kein Code, kein
?discount=-Parameter. cart.js spiegelt die Bedingung nur für die Anzeige und zählt
dabei über Farb-Positionen hinweg (1× Schwarz + 1× Rot = 2 Stück → Rabatt), die
Ordvik-Lektion vom 25.07. Live geprüft: 89,90 − 10,00 = 79,90 € in der Schublade.
Dabei einen Folgefehler abgefangen: kasseUrl hätte bei einem Rabatt ohne Code
wörtlich „?discount=null" an die Kasse gehängt.

**Bewertungen: abgelehnt.** AliExpress-Bewertungen sind keine Fokuwa-Käufe
(§ 5b Abs. 3 UWG), und die 4.9 des Listings ist laut AliExpress selbst über
„verschiedene Verkäufer für ähnliche Produkte" aggregiert — dasselbe Angebot des
Verkäufers steht woanders bei 4.3. Ehrlicher Weg in der TODO: echte Bewertungen
nach den ersten Bestellungen einsammeln.

### Conversion-Pass 2 (noch 06.08.2026) — „nicht auf Conversion optimiert"

Berechtigte Kritik des Inhabers: Die Seite war compliance-stark, aber verkaufsschwach.
Nachgerüstet, alles aus den bestehenden Konstanten (produkte.ts):

1. **Mengenwahl 1×/2× im Kaufbereich** — macht den Duo-Rabatt wählbar statt nur
   erwähnt. Nutzt die vorhandene .qtier-Logik aus Kaufweg.astro; live geprüft:
   Stufe 2 → Knopf „2 Stück in den Warenkorb", Warenkorb q=2, −10 €, Gesamt 79,90 €.
2. **Kaufleisten-Preis koppelt an die Mengenwahl** (79,90 bei Stufe 2). Dabei die
   dataset-Falle gefunden: `data-preis-1` wird zu `dataset['preis-1']`, NICHT
   `preis1` — Bindestrich vor Ziffer wird nicht gecamelcased. Umbenannt in
   data-preis-solo/-duo.
3. **Drei Vorteilsblöcke** mit den bis dahin ungenutzten Detailbildern (Hülle,
   Griff, Rot/Geschenk-Winkel). Nur belegte Aussagen, kein „sturmfest".
4. **FAQ mit sechs ehrlichen Antworten** (Waffe? Mitnehmen? Größe? Lieferzeit?
   Rückgabe inkl. Rücksendekosten-Ehrlichkeit, Duo-Rabatt) als native <details>
   — und dieselben Texte als FAQPage-JSON-LD (Produkt+FAQ als Array in einem
   script-Tag).
5. Startseiten-Kachel nennt den Duo-Rabatt.
6. Mobil nachgemessen: Mengen-Kacheln liefen 5 px über (Grid min-width:auto) →
   minmax(0,1fr).

NICHT gebaut, trotz Wunsch: AliExpress-Bewertungen (separater LOG-Eintrag oben) und
jede Form von Countdown/Verknappung.
