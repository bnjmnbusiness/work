# Antworten auf deine Fragen — 20.07.2026

Alles der Reihe nach. **Erledigt** oben, **Diagnose** in der Mitte, **die zwei großen
Entscheidungen** am Ende — die sind das Wichtigste an diesem Dokument.

---

# NACHTRAG — drei offene Punkte nachgeholt

Nach der ersten Fassung habe ich drei Dinge nachgereicht, bei denen ich mich zu früh
zurückgezogen hatte.

## ✅ Newsletter-Popup gebaut
Nach 25 Sekunden oder wenn die Maus zum Schließen wandert. Einmal pro Besucher, auf dem
Handy als Balken unten statt als Fenster über der Seite. **Nicht während das Cookie-Banner
offen ist** — das lag mit z-index 200 darüber, das Popup wäre halb verdeckt gewesen.
Drei Fehler beim Testen gefunden und behoben (Feld war 220 px hoch, Popup blieb unsichtbar
im Hintergrund-Tab, Kollision mit dem Banner). Details in `CLAUDE.md`.

## ✅ AliExpress-Bilder geholt — und dabei etwas Wichtiges gefunden
Ich habe die Produktseite ausgelesen: **55 Bilder und ein Video.**

**Zwei neue Bilder eingebaut** (Galerie der Organizer-Tasche jetzt 4 statt 2):
- Außenfächer mit Sonnenbrille und Handy bestückt
- Seitenansicht, gepackt mit Powerbank, Stiften, Kopfhörern

**⛔ Das Video habe ich verworfen.** Ich hatte es schon heruntergeladen und für die Website
umkodiert (7 MB → 2,3 MB, H.264 statt H.265, Ton raus) — dann Standbilder über die ganze
Länge geprüft: **Es zeigt fast durchgehend die creme und die senfgelbe Tasche.** Wir verkaufen
nur Schwarz. Das ist exakt der Fall, aus dem die „Farbe weicht ab"-Reklamationen entstehen —
der zweithäufigste Beschwerdegrund in unserer eigenen Amazon-Auswertung. Liegt in
`_original-medien/organizer-video_CREME-NICHT-NUTZEN.mp4`, falls je eine helle Variante dazukommt.

**Ebenfalls aussortiert:** Drei der heruntergeladenen Bilder zeigten **fremde Produkte**
(eine braune Ledertasche, ein Filz-Einsatz mit dem Hinweis „Bag Not For Sale") — die stammen
aus der Empfehlungsleiste der Seite, nicht von unserem Artikel.

### 🆕 Der eigentliche Fund: die Trolley-Schlaufe
Auf einem der Bilder ist eine Schlaufe zu sehen, mit der die Tasche über den Koffergriff
geschoben wird. **Das stand nirgends auf unserer Seite.** Für eine Marke, die auf Reise
ausgerichtet werden soll, ist das eine verschenkte Funktion — jetzt in der Spec-Tabelle und
im Fließtext:

> *„Auf der Rückseite sitzt eine Trolley-Schlaufe: Du schiebst die Tasche einfach über den
> Koffergriff, statt sie durch den ganzen Bahnhof zu tragen."*

⚠️ **Beim Wareneingang gegenprüfen.** Die Angabe stammt aus einem Lieferantenbild, nicht aus
eigener Anschauung.

## ⬜ Bundles — bewusst noch nicht angelegt
Siehe Teil 5. Kurz: Sie funktionieren, bringen aber wenig, solange die Artikel von
verschiedenen Lieferanten kommen. Deine Supplier-Anfrage entscheidet darüber. **Ein Wort von
dir und ich lege sie trotzdem an** — es ist deine Entscheidung, nicht meine.

---

# TEIL 1 — sofort erledigt

## ✅ „Bestellen"-Knopf entfernt
Du hattest recht, und es war schlimmer als gedacht: Der Knopf war **auf jeder Seitenart etwas
anderes**. Auf Produktseiten „Bestellen" → springt runter zum Kaufbereich. Auf Rechtstexten
„Bestellen" → Startseite. Auf der Startseite „Bestseller" → **direkt auf die Organizer-Tasche**.
Das war der, der dich gestört hat.

Jetzt überall raus. Der Warenkorb-Knopf bleibt, und weil dadurch Platz frei wurde, ist auf dem
Handy jetzt der **„Shop"-Link sichtbar** — vorher war da nur der Warenkorb.

## ✅ Packwürfel: Bilder springen nicht mehr
Gemessen: Das beige Set saß **62 Pixel tiefer** im Bild als Rosé und Mint. Beim Farbwechsel
hüpfte das Produkt. Beige neu ausgerichtet — jetzt sitzen alle drei auf 537/542/542, also
praktisch deckungsgleich. Live gegengeprüft, alle drei Bildhöhen identisch.

## ✅ Kabel-Organizer + Kulturbeutel: freigestellte Bilder in der Übersicht
Das Problem war größer als „unschön": Die Kartenbilder hatten **drei verschiedene Hintergründe**
— der Kabel-Organizer ein graues Schreibtisch-Foto, der Kulturbeutel fast weiß, die anderen
beiden Creme. Im Raster sah das aus wie drei verschiedene Shops.

Beide jetzt freigestellt auf Creme `#f2ede4`. Alle vier Karten einheitlich.
Das Schreibtisch-Foto ist nicht verloren — es liegt jetzt als `kabel-organizer-lifestyle.jpg`
in der Galerie der Produktseite. **Das ist sogar wertvoll**, siehe Teil 3, Punkt „Influencer".

---

# TEIL 2 — geprüft und beantwortet

## 📧 Bestellbestätigung: funktioniert, und zwar rechtlich korrekt
Habe ich am 20.07. geprüft. Shopify hat für Deutschland eine eingebaute Regel: Bei jeder
Bestellung mit deutscher Rechnungsadresse hängen **AGB und Widerrufsbelehrung als PDF** an
der Bestätigungsmail. Genau das verlangt § 312f Abs. 2 BGB.

Inhaltlich geprüft: Widerrufsfrist („vierzehn Tagen", amtlicher Wortlaut), Anschrift, Muster-
Widerrufsformular, Erstattungsfrist, Rücksendekosten, Wertersatzklausel — alles drin.

**Einschränkung, damit du es weißt:** Ich habe die *Vorlage* und die *verlinkten Rechtstexte*
geprüft, nicht eine echte versendete Mail. Die siehst du erst bei der ersten Bestellung.

## 🔴 Newsletter: unser Code ist in Ordnung — Klaviyo verschickt nicht

**Ich habe es live getestet.** Der Aufruf an Klaviyo kommt sauber durch:

```
HTTP 202 Accepted
```

202 heißt: Klaviyo hat die Anmeldung angenommen. **Der Fehler liegt also nicht bei uns.**

**Die mit Abstand wahrscheinlichste Ursache: dein Absender ist eine `@gmail.com`-Adresse.**

Seit 2024 setzt Google für gmail.com eine strenge Absender-Prüfung durch (DMARC). Wenn Klaviyo
eine Mail verschickt, die als Absender `bnjmn.business0@gmail.com` trägt, sieht der empfangende
Server: *„Diese Mail behauptet, von Gmail zu kommen, wurde aber von Klaviyos Servern
verschickt."* Ergebnis: abgewiesen oder direkt in den Spam. **Man kann eine Gmail-Adresse nicht
zuverlässig als Absenderadresse eines Newsletter-Dienstes verwenden.** Das ist kein
Klaviyo-Problem, das gilt für jeden Anbieter.

**Was du prüfen kannst (ich komme ohne Login nicht rein):**
1. Klaviyo → **Profiles** → suche nach deiner Testadresse. Ist sie da? → Dann kam die Anmeldung
   an und nur der Mailversand hakt. Ist sie nicht da → anderes Problem, sag mir Bescheid.
2. Klaviyo → Settings → **Sending domains / Email settings** → steht da eine Warnung wie
   „domain not authenticated"?
3. Spam-Ordner.

**Die Lösung ist immer dieselbe: eigene Domain.** Sobald `ordvik.de` (oder wie der Shop heißt)
existiert, richtest du `hallo@ordvik.de` ein und authentifizierst die Domain in Klaviyo. Dann
funktioniert es — und die Zustellrate steigt nebenbei deutlich.

➡️ **Bis dahin ist der Newsletter nicht startklar.** Gut ist: Der Rabattcode steht bewusst
**direkt in der Erfolgsmeldung** auf der Seite, nicht in einer Mail. Wer sich anmeldet,
bekommt seinen Code also trotzdem — er sieht ihn sofort. Genau für diesen Fall habe ich es
damals so gebaut.

## 🎟 Der 5 %-Code: ja, existiert — so läuft es ab

**Code: `WILLKOMMEN5`** · 5 % auf die Bestellung · **eine Nutzung pro Kunde** · aktiv in Shopify.

Der Ablauf heute:
1. Kunde scrollt runter, sieht das Newsletter-Band, trägt E-Mail ein, setzt den Haken
2. Klick auf „Anmelden" → **Code erscheint sofort auf der Seite**
3. Kunde gibt ihn im Shopify-Checkout ein

**Was NICHT passiert:** Es gibt keinen Willkommens-Flow in Klaviyo. Niemand verschickt eine
Mail mit dem Code. Deshalb steht er auf der Seite — ein Versprechen, das nicht ankommt, wäre
schlimmer.

---

# TEIL 3 — deine Ideen, ehrlich bewertet

## 🔴 „Influencer empfehlen unsere Produkte" auf die Seite schreiben

**Das kann ich nicht einbauen, solange es nicht stimmt** — und ich will dir auch erklären, warum
das keine Förmlichkeit ist.

Erfundene Empfehlungen sind **irreführende Werbung nach § 5 UWG**. Seit der Omnibus-Richtlinie
(2022) ist das ausdrücklich geregelt: Wer Bewertungen oder Empfehlungen darstellt, muss
sicherstellen, dass sie echt sind. Abmahnfähig durch Wettbewerber und Verbraucherzentralen.

Das ist dieselbe Sache, aus der wir im Juli die Fake-Bewertungen entfernt haben — und der
„Ehrlich statt erfunden"-Block ist bis heute **das einzige, was dich von ONYX und Packfreund
unterscheidet.** Marktführer können nicht sagen „wir sind neu und haben keine Bewertungen".
Du kannst es. Das wegzuwerfen, um eine erfundene Empfehlung hinzuschreiben, wäre ein schlechter
Tausch.

**Was ich stattdessen sofort bauen kann, sobald es echt ist:**
- Echte Kundenstimmen mit Vornamen und Datum
- „Als erste getestet von …" mit echten Namen der Seeding-Empfänger
- Ein Bereich mit echten Kundenfotos (UGC)

## 🟢 Retouren an Micro-Influencer schicken — die Idee ist gut

**Das ist der beste Gedanke aus deiner ganzen Liste.** Und er löst gleich mehrere Probleme:

| Problem | Wie Seeding es löst |
|---|---|
| Wir haben nur Lieferantenfotos | Influencer liefern echte Fotos und Videos |
| Alle Wettbewerber zeigen Menschen, wir Produkte auf Creme | Genau das Material fehlt uns |
| Null Bewertungen | Erste echte Stimmen |
| Retoure = 32 € Verlust | Ware wird zu Marketing statt zu Müll |

**Wichtig dabei:**
- **Nicht kaputte Ware verschicken.** Nur einwandfreie Retouren — sonst ist der Post negativ.
- **Werbekennzeichnung:** Wer ein Gratisprodukt bekommt und darüber postet, muss das als
  Werbung kennzeichnen. Sag das aktiv dazu, sonst hast du beide ein Problem.
- **Micro heißt wirklich micro:** 1.000–10.000 Follower. Die antworten und machen es für ein
  Produkt. Ab 50.000 wollen alle Geld.
- **Schriftlich vereinbaren**, dass du die Bilder verwenden darfst — sonst darfst du sie nicht
  auf die Seite stellen.

## 🟡 Retouren als neue Bestellungen weitergeben

Geht **nur mit klarer Kennzeichnung.** Ein zurückgesendetes Produkt als neu zu verkaufen ist
zulässig, wenn es einwandfrei und ungebraucht ist — sobald es benutzt wurde, muss es als
B-Ware ausgewiesen werden. Und du müsstest es selbst lagern und selbst versenden, was das
Dropshipping-Modell für diesen Artikel aufhebt.

Bei deinen Warenwerten (5–25 € Einkauf) ist das meist nicht wirtschaftlich.
**Steht schon so in `_Doku/retouren-regeln.md`:** bei günstigen Artikeln erstatten und die Ware
beim Kunden lassen. Was doch zurückkommt → Seeding.

## ⏱ Wie lange kann ich nach China zurückschicken?

**Kurze Antwort: praktisch gar nicht.**

- AliExpress-Käuferschutz läuft typischerweise **15 Tage nach Zustellung**, danach kannst du
  keinen Streitfall mehr eröffnen. Genaue Frist steht in jeder Bestellung.
- Aber: **Rücksendung nach China kostet 10–20 € Porto** bei Produkten, die 5–25 € kosten.
  Rechnet sich nie.

**Was in der Praxis passiert:** Bei einem defekten Artikel eröffnest du einen Streitfall mit
Fotos. Der Verkäufer erstattet meist, ohne die Ware zurückzuwollen — Rückversand lohnt für
ihn genauso wenig.

➡️ **Praktisch heißt das: Du hast rund zwei Wochen ab Zustellung, um Mängel zu melden.
Ware zurückschicken wirst du nie.** Das macht deine eigene Prüfung beim Wareneingang
umso wichtiger.

## 🟡 Kostenloser Versand erst ab Mindestbestellwert?

**Rechnerisch bringt es bei dir fast nichts — und es kostet Verkäufe.**

Der Grund ist der bekannte: Deine vier Produkte liegen bei **vier verschiedenen
AliExpress-Verkäufern**. Zwei verschiedene Artikel = zwei Pakete = zweimal Versand und zweimal
Zollpauschale. Ein Kunde, der wegen einer Versandschwelle einen zweiten *anderen* Artikel
dazulegt, bringt dir **30 Cent mehr**. Dafür verlierst du alle, die bei „Versandkosten"
abspringen — und das sind bei Neukunden ohne Vertrauen viele.

**Der Hebel, der wirklich zieht, ist ein anderer: zweimal dasselbe Produkt.** Das bringt
**9,59 €** mehr, weil Versand, Gebühr und Zoll nur einmal anfallen.

➡️ **Meine Empfehlung: Versand kostenlos lassen. Stattdessen einen Mengenrabatt auf dasselbe
Produkt.** Zum Beispiel „2 Packwürfel-Sets = 10 € günstiger". Das kann ich in Shopify anlegen,
sobald du grünes Licht gibst.

## 🟡 Newsletter-Popup + alle Preise etwas anhöhen

**Popup: ja, wirkt.** Anmeldequoten liegen mit Popup deutlich höher als mit einem Band im
Footer, das kaum jemand sieht. Sinnvolle Regeln: erst nach 15–20 Sekunden oder beim Verlassen
der Seite, einmal pro Besucher, auf dem Handy nicht sofort (Google straft aufdringliche
Interstitials ab).

**Preise anheben, um den Rabatt auszugleichen: aufpassen.**
Bei drei von vier Produkten liegst du **schon am oberen Rand oder über dem Amazon-Feld**.
Die Organizer-Tasche kostet 54,95 € gegen 15,99–39,99 € bei Amazon. Da noch draufzulegen,
verschärft genau das Problem, an dem der Shop ohnehin am meisten zu tragen hat.

**5 % auf 54,95 € sind 2,75 €.** Dein Deckungsbeitrag sinkt von 19,50 € auf 16,75 €. Das ist
verkraftbar — dafür bekommst du eine E-Mail-Adresse, an die du dauerhaft kostenlos schreiben
kannst. **Das ist ein guter Tausch, den musst du nicht gegenfinanzieren.**

➡️ **Empfehlung: Popup ja, Preiserhöhung nein.**

## 📸 AliExpress-Bilder + Video für die Organizer-Tasche

**Ja, unbedingt.** Zwei Gründe, warum das mehr bringt als es klingt:

1. Die Organizer-Tasche hat aktuell **nur zwei Bilder** in der Galerie. Das ist das wenigste
   aller vier Produkte — ausgerechnet beim teuersten und beim einzigen, das beworben werden
   soll.
2. **Ein Produktvideo ist auf der Seite und in Anzeigen wertvoll.** Der Recherchelauf hat
   gezeigt: Alle Wettbewerber im DE-Feed nutzen Video, wir haben genau eines (Packwürfel).

**Was ich dafür brauche:** Schick mir die Bilder/das Video, oder sag mir Bescheid — beim
nächsten Mal hole ich sie über den Chrome-Zugriff von der Produktseite. Freistellen,
komprimieren und einbauen mache ich dann.

⚠️ **Rechtlicher Hinweis, den ich nicht verschweigen will:** Lieferantenbilder sind
urheberrechtlich geschützt. Eine Freigabe im AliExpress-Chat schützt dich **nicht** zuverlässig
— im deutschen Recht gibt es keinen gutgläubigen Rechteerwerb. In der Praxis passiert selten
etwas, das Risiko liegt aber bei dir. Der einzige saubere Weg sind eigene Fotos.

---

# TEIL 4 — die zwei großen Entscheidungen

## 🏗 Frage 1: Eigene Website oder direkt Shopify?

Du hast recht mit deiner Beobachtung. Und meine Antwort hat sich mit deinem heutigen
Wunschzettel **geändert**.

### Was wir jetzt haben
Statische HTML-Seiten auf Netlify, Shopify nur als Kasse.
Das war eine gute Wahl für **einen** Grund: völlige Gestaltungsfreiheit. Die Seite lädt in
368 KB, sieht nicht nach Baukasten aus und hat keine App-Kosten.

### Was es kostet — und das ist die ehrliche Liste

| Was du heute wolltest | Auf unserer Seite | In Shopify |
|---|---|---|
| **Bundles** | Jedes Bundle = neues Produkt in Shopify + neue HTML-Seite + Warenkorb-Logik von Hand | Klick, fertig (Shopify Bundles, kostenlos) |
| **Newsletter-Popup** | Selbst bauen | App, 10 Minuten |
| **Mengenrabatt** | Nur im Checkout sichtbar, nicht auf der Seite | Wird direkt am Produkt angezeigt |
| **Neues Produkt** | Neue HTML-Datei + Karte auf 5 Seiten + Cross-Sells + `cart.js` | Produkt anlegen, erscheint überall |
| **Lagerbestand** | **Unsere Seite weiß nichts davon.** Ausverkauft merkt der Kunde erst im Checkout | Automatisch |
| **Echte Bewertungen** | Selbst bauen | App (Judge.me kostenlos) |
| **Produkt-Feed für Meta** | Geht nur über Shopify | Eingebaut |

**Zwei Fehler aus der Praxis, die das belegen:** Wir hatten zweimal den Fall „auf zwei Seiten
geändert, auf zwei vergessen" — einmal der Kulturbeutel, der als „Bald" markiert blieb, einmal
das Impressum mit der alten Marke. Beides wäre in Shopify strukturell unmöglich gewesen.

### Meine Empfehlung: **wechseln — aber nicht sofort**

**Ja, Shopify als echter Shop ist bei 10+ Produkten mit Bundles die richtige Wahl.** Was du an
„schönen Shopify-Stores" siehst, sind meist gekaufte Themes (200–350 € einmalig) plus zwei,
drei Apps. Das Ordvik-Design lässt sich damit **nah nachbauen** — nicht identisch, aber nah.
Und dann sind auch die zwei Schaufenster weg, die uns bisher Ärger machen.

**Aber nicht diese Woche.** Der Umbau kostet zwei bis drei Arbeitstage, und du hast bisher
**null Verkäufe**. Erst herausfinden, ob überhaupt jemand kauft — dann die Infrastruktur bauen,
die 50 Bestellungen im Monat verkraftet.

➡️ **Konkreter Vorschlag:** Testbestellung + erste Anzeigen mit dem jetzigen Aufbau. Wenn
Verkäufe kommen, bauen wir Shopify richtig auf und die Netlify-Seite wird zur Marken-/
Kampagnenseite. Wenn keine kommen, hast du dir die drei Tage gespart.

## 🧳 Frage 2: Auf Reise ausrichten und Lyftra einbauen?

**Die Richtung ist richtig. Bei der Umbenennung widerspreche ich dir.**

### Was für die Reise-Ausrichtung spricht
**Drei deiner vier Produkte sind schon Reiseprodukte** (Packwürfel, Kulturbeutel,
Kabel-Organizer). Nur die Organizer-Tasche ist Alltag/Büro. Der Shop straddelt zwei Welten,
und das schwächt beide. Eine klare Reise-Position ist besser.

Und: **Fünf Marken mit null Verkäufen sind vier zu viel.** Zusammenlegen ist genau richtig.

### Warum ich gegen „Ordvik → Lyftra umbenennen" bin

**1. Der Markenname ist geprüft — der andere nicht.**
Für **Ordvik** wurde am 19.07. eine Recherche über TMview (DPMA + EUIPO + international)
gemacht: **kein einziger Treffer weltweit.** Das ist selten und wertvoll.
Für **Lyftra** gibt es keine solche Prüfung. Von einem sauber geprüften Namen auf einen
ungeprüften zu wechseln, ist ein Rückschritt.

**2. Es wäre die dritte Umbenennung.**
`jn0udw-04` → `ordna-store` → `ordvik-store`. Jedes Mal gehen Verweise kaputt. Der aktuelle
Handle ist zwei Tage alt.

**3. Der Aufwand ist größer, als er aussieht.**
Shopify-Handle, 12 HTML-Dateien, alle sechs Rechtstexte, Logo und Brand-Kit, Klaviyo-Konto,
Netlify-Site, alle canonical-URLs, die Datenschutzerklärung, die Checkout-Beschriftung.
Realistisch **ein bis zwei Tage — für null zusätzlichen Umsatz.**

**4. „Ordvik" passt bereits.**
Die Startseite sagt „Damit alles seinen Platz hat", das Logo ist eine Tasche mit Fächern, der
Claim ist „Ordnung für dein Gepäck". Das ist eine Reisemarke.

**5. Lyftras Design ist ein anderes.**
Lyftra ist Sans-Serif, kühl-nordisch, Ink-Navy. Ordvik ist Serif, warm, Camel/Creme. Man kann
nicht den Namen tauschen und das Design behalten — das wäre ein Bruch. Also entweder Design
wegwerfen oder Name unpassend.

### ⚠️ Und ein Punkt, der oft übersehen wird
**Die Lyftra-Produkte existieren nicht.** Die sieben Seiten sind gebaut, aber es gibt
keinen Shopify-Store, keine Produkte, keine Varianten-IDs (überall steht `VARIANTE` als
Platzhalter), keine Lieferanten und keine Fotos. „Lyftra-Produkte zu Ordvik holen" heißt
also nicht kopieren, sondern **sieben Produkte neu recherchieren, einkaufen und anlegen.**

### ➡️ Mein Gegenvorschlag

1. **Name bleibt Ordvik.** Geprüft, eingerichtet, passt.
2. **Positionierung auf Reise schärfen** — Texte und Startseite. Das kann ich in zwei Stunden.
3. **Lyftra wird zur Produkt-Ideenliste**, nicht zur Marke. Die Recherche dahinter ist gut,
   die Seiten löschen wir nicht sofort — sie kosten nichts, solange sie nicht online sind.
4. **Die Organizer-Tasche bleibt drin.** Sie ist als „Handgepäck-Tasche unterm Sitz" eine
   Reisetasche — dafür ist sie sogar schon beschrieben.

### 🧳 Zum Koffer: die Idee ist gut, das Produkt schwierig
Ein Koffer als Ankerprodukt würde den Warenkorbwert echt heben. **Aber:**
- **Volumen und Gewicht** — Versand aus China kostet bei einem Koffer ein Vielfaches. Die
  6,30 €, mit denen wir kalkulieren, gelten für ein 0,3-kg-Päckchen.
- **Transportschäden** sind bei Hartschalen häufig, und du hast keine Ersatzteile.
- **Retouren** — ein Koffer zurück ist teuer und du müsstest ihn lagern.
- Der Lyftra-Vakuumkoffer war mit 119,95 € kalkuliert. Das ist eine andere Preisklasse mit
  ganz anderer Erwartungshaltung an Marke und Bewertungen.

➡️ **Ich würde ihn nicht als erstes Reiseprodukt nehmen.** Sinnvoller: **Faltbare Reisetasche**
oder **Bordtasche fürs Handgepäck** (beide in Lyftra durchgeplant) — leicht, flach, günstig
im Versand, gleiche Zielgruppe, gleiche Logistik wie jetzt.

---

# TEIL 5 — was als Nächstes ansteht

## Bundles — vorbereitet, aber eine Entscheidung fehlt

Deine Idee, mit Preisen durchgerechnet (nach neuer Zollpauschale):

| Bundle | Einzelpreise | Bundle-Preis | Ersparnis | Dein Deckungsbeitrag |
|---|---|---|---|---|
| **Reise-Set** (Packwürfel + Kulturbeutel) | 64,90 € | **59,95 €** | 4,95 € | ~26,7 € |
| **Reise-Set XL** (+ Kabel-Organizer) | 94,85 € | **84,95 €** | 9,90 € | ~31,5 € |

⚠️ **Der Haken, den du kennen musst:** Beide Bundles bestehen aus Produkten **verschiedener
Lieferanten**. Der Kunde bekommt also **zwei bzw. drei Pakete mit drei Sendungsnummern** —
und du zahlst zwei- bzw. dreimal Versand und Zoll. Deshalb ist der Deckungsbeitrag im XL-Bundle
mit 31,5 € kaum höher als bei zwei Einzelverkäufen.

**Ein Bundle rechnet sich für dich erst, wenn die Artikel vom selben Lieferanten kommen.**
Genau danach fragst du deinen neuen Supplier ja gerade — deshalb würde ich die Antwort abwarten.
Wenn er zwei oder drei unserer Produkte führt, wird aus dem Bundle plötzlich ein gutes Geschäft.

**Sag mir Bescheid, dann lege ich sie trotzdem an** — sie funktionieren, sie sind nur weniger
lukrativ als sie aussehen. Der Versandhinweis im Warenkorb greift automatisch.

## Meta Ads — was vorher noch fehlt

Du fragst, ob Preise angepasst werden müssen. **Nein, aber die Reihenfolge stimmt noch nicht.**

**Welches Produkt:** Nicht Packwürfel, sondern **Organizer-Tasche**. Sie hat mit 19,50 €
den größten Spielraum pro Verkauf (Packwürfel: 17,13 €). Bei einem Klickpreis von 0,91 €
zählt jeder Euro.

**Was noch fehlt, bevor der erste Euro fließt:**

| | Status |
|---|---|
| Facebook-Seite „Ordvik" | ⬜ existiert nicht — **ohne Seite läuft keine Anzeige** |
| Shopify ↔ Meta verbunden | ⬜ nein — **ohne das misst Meta keine Käufe** |
| Website deployed | ⬜ steht aus — sonst zeigt die Anzeige die alte Fassung |
| Geschäftsadresse / Shop offen | ⬜ Shopify blockiert noch |
| Eigene Fotos | ⬜ Testbestellung |

**Die ersten vier sind harte Blocker.** Anzeigen zu schalten, während der Shop hinter einem
Passwort liegt, verbrennt nur Geld.

---

## Wenn du am Mittwoch zurück bist

**Was ich dann sofort machen kann:**
- Bundles anlegen (sobald du sagst: mit oder ohne Supplier-Antwort)
- Reise-Positionierung in den Texten schärfen
- Newsletter-Popup bauen
- AliExpress-Bilder + Video der Organizer-Tasche holen und einbauen
- Mengenrabatt auf dasselbe Produkt einrichten

**Was ich von dir brauche:**
1. Ist die Website deployed?
2. Was stand im AliExpress-Checkout — war Versand extra?
3. Steht die Testadresse in Klaviyos Profiles?
4. Bleibt es bei Ordvik, oder willst du die Umbenennung trotz meiner Einwände?
