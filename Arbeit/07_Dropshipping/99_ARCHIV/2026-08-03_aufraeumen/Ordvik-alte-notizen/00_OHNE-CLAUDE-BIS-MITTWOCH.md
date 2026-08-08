# Was du bis Mittwoch allein machen kannst

> ⚠️ **ALT — vom 20.07.2026. Nicht als Aufgabenliste benutzen.**
> Zwei Wochen alt und in Teilen überholt. **Die aktuelle Liste ist `00_LAUNCH-CHECKLISTE.md`.**
> Diese Datei bleibt nur als Verlauf liegen; nachgetragene Korrekturen sind mit ⛔ markiert.

*Erstellt 20.07.2026 (Montag). Alles hier braucht mich nicht — es sind genau die Dinge,
die ich ohnehin nicht darf (Logins, Zahlungen, Identität) oder nicht kann (Datei-Upload).*

**Reihenfolge ist bewusst gewählt.** Punkt 1 und 2 zuerst, der Rest danach in beliebiger Folge.

---

## 1️⃣ DIE TESTBESTELLUNG — heute noch, alles andere kann warten

**Warum ganz oben:** Sie dauert 10–15 Werktage. Jeder Tag, den du wartest, verschiebt alles
Weitere nach hinten. Und sie beantwortet mit einem einzigen Vorgang fünf Fragen, an denen
gerade das halbe Projekt hängt:

| Was sie klärt | Warum das wichtig ist |
|---|---|
| Sind die **6,30 € Lieferantenversand** im Einkaufspreis schon drin? | Die folgenreichste ungeprüfte Zahl im Projekt. Entscheidet über alle vier Deckungsbeiträge. |
| Wer zahlt die **neuen 3 € Zoll**? | Zahlst du sie — oder wird dein Kunde beim Zusteller zur Kasse gebeten? Letzteres wäre ein Rechtsproblem, weil wir „kostenloser Versand" und Endpreis versprechen. |
| Stimmen **Maße und Gewicht**? | Unsere Angaben sind alle aus Lieferanten-Listings abgeschrieben. Falsche Maße sind ein belegter Grund für 3-Sterne-Bewertungen. |
| **Geruch, Knicke, Verarbeitung** | Genau die Punkte, über die sich Amazon-Käufer bei vergleichbarer Ware beschweren. |
| **Eigene Fotos** | Ohne die ist weder der Preis durchsetzbar noch ein marktübliches Werbemotiv baubar. |

**So machst du es:**
1. Auf AliExpress die **Organizer-Tasche** bestellen — Item `1005011812226310` (Bagsac Store).
   Das ist unser Startprodukt, also das, dessen Zahlen zuerst stimmen müssen.
2. **An deine eigene Adresse** liefern lassen, nicht an eine Testadresse.
3. **Versand: AliExpress Standard nach Deutschland** wählen — dieselbe Option, die später
   deine Kunden bekommen. Sonst misst du etwas anderes als den Echtbetrieb.
4. **Screenshot vom Checkout machen**, bevor du bezahlst. Darauf muss sichtbar sein:
   Artikelpreis, Versandkosten, Steuern/Abgaben, Gesamtsumme.
5. Bei Lieferung: **Zustellbeleg und Verpackung aufheben.** Falls der Zusteller Geld
   verlangt, ist das die wichtigste Information des ganzen Monats.

💰 Kosten: unter 50 €. ⏱ Aufwand: 10 Minuten.

**Wenn du magst, gleich zwei Stück derselben Tasche bestellen.** Dann siehst du nebenbei,
ob zwei gleiche Artikel wirklich nur einmal Versand kosten — das ist unser einziger echter
Hebel für einen höheren Warenkorbwert, und bisher ist es nur eine Annahme.

---

## 2️⃣ WEBSITE HOCHLADEN (Netlify) — 5 Minuten, macht drei Tage Arbeit erst wirksam

Alles, was seit dem letzten Upload passiert ist, ist bei deinen Kunden **noch nicht sichtbar**.
Das ist inzwischen eine lange Liste:

- Rechtlich: **GPSR-Herstellerangabe** auf allen 4 Produktseiten (heute entschieden)
- Rechtlich: Datenschutzerklärung um Klaviyo, Meta-Pixel und Cookies ergänzt
- Fehler behoben: Kulturbeutel stand auf zwei Seiten fälschlich als „Bald"
- Fehler behoben: „4 Farben" an fünf Stellen, obwohl es drei sind
- Fehler behoben: „wasserdicht" statt „wasserabweisend" in Titel und Teilen-Vorschau
- Fehler behoben: **Teilen-Vorschaubilder fehlten komplett** (relative Bildpfade)
- Neu: Newsletter-Anmeldung, Hinweis auf getrennte Pakete, ehrliche FAQ zu Geruch und Knicken
- Neu: Fehlerseite (404), `robots.txt`, `sitemap.xml`, `_headers`
- Handy: Kopfzeile entquetscht, Footer-Links antippbar, Warenkorb zeigt das richtige Farbfoto
- Tempo: Startseite **1.279 → 368 KB**, Packwürfel-Seite 6,4 MB → 128 KB

**So geht's:** app.netlify.com → Site „ordvik" → Deploys → den Ordner
`Ordvik/website/` per Drag & Drop ins Feld ziehen. **Den ganzen Ordner**, nicht einzelne Dateien —
es sind neue dazugekommen.

⚠️ **Nur `website/` hochladen, nie den Projektordner.** Sonst wären `CLAUDE.md`, die
Launch-Checkliste und deine Einkaufspreise öffentlich im Netz lesbar.

**Danach kurz prüfen:** `ordvik.netlify.app` öffnen, auf eine Produktseite gehen, runterscrollen
bis zum grauen GPSR-Kasten. Steht dort „Hersteller & Verantwortlicher (EU)"? Dann hat es geklappt.

---

## 3️⃣ SHOPIFY: GESCHÄFTSADRESSE — blockiert aktuell den ganzen Shop

Shopify zeigt: *„Um deinen Shop zu eröffnen, zu verkaufen und bezahlt zu werden, musst du
deine Geschäftsadresse angeben."* Solange das offen ist, kommst du an mehrere Einstellungen
gar nicht heran.

Einstellungen → Allgemein → Geschäftsadresse. Deine Daten, das dauert zwei Minuten.

**Direkt danach:** Einstellungen → Onlineshop → **Passwortschutz ausschalten.**
Aktuell leitet `ordvik-store.myshopify.com` auf eine Passwortseite um — auch der Warenkorb.

⚠️ **Sobald der Passwortschutz weg ist, mach bitte einen Testkauf** (2 Artikel, verschiedene
Farben, bis zur Kasse durchklicken — nicht bezahlen). Prüf, ob beide Positionen mit der
richtigen Farbe im Shopify-Checkout ankommen. Die Warenkorb-Kette konnte ich nie unter
Echtbedingungen testen, weil der Passwortschutz jeden `/cart`-Aufruf abgefangen hat.

---

## 4️⃣ LUCID / VERPACKUNGSREGISTER — 15 Minuten, kostenlos, aber wichtig

**Warum das dringlich ist:** Grundsätzlich ist der *Versender* registrierungspflichtig. Sitzt der
außerhalb der EU und ist nicht registriert — und vier chinesische AliExpress-Verkäufer sind das
mit hoher Wahrscheinlichkeit nicht — dann greift **§ 9 Abs. 5 VerpackG: Vertriebsverbot für dich.**

**Der pragmatische Weg:** Nicht klären, sondern erledigen.
1. `lucid.verpackungsregister.org` → registrieren (kostenlos, ~15 Min)
2. Versandverpackung bei einem dualen System lizenzieren (Kleinstmenge, grob 18–150 €/Jahr)

Das beseitigt das Risiko unabhängig davon, wie die Zuständigkeitsfrage juristisch ausginge —
und ist billiger als jede Klärung.

📅 Vor dem **12.08.2026** nochmal draufschauen: Die neue EU-Verpackungsverordnung könnte an
dieser Konstellation etwas ändern.

---

## 5️⃣ GEWERBE + STEUERNUMMER — falls noch nicht erledigt

Ohne Gewerbeanmeldung darfst du nicht verkaufen. Berlin geht online über das Gewerbeamt.
Dazu die Steuernummer beim Finanzamt (Fragebogen zur steuerlichen Erfassung, ELSTER).

⚠️ Beim Fragebogen die **Kleinunternehmerregelung § 19 UStG** ankreuzen — darauf ist die
ganze Preisgestaltung aufgebaut (keine MwSt., Preise sind Endpreise).

---

## 6️⃣ FACEBOOK-SEITE „ORDVIK" — 5 Minuten

Ohne Seite läuft keine Meta-Anzeige. Im Konto existiert bisher nur eine Seite namens „Kvistra".

`facebook.com/pages/create` → Name **Ordvik** → Kategorie **„Gepäck- und Taschengeschäft"**
(nicht Beauty!) → danach im Portfolio „Zänker Brands" hinzufügen.

⚠️ **Nicht die Kvistra-Seite umbenennen** — das nähme Kvistra seine Seite samt Verknüpfung.
Eine neue anzulegen dauert genauso lang.

---

## 7️⃣ Wenn noch Zeit ist

| Was | Wo | Dauer |
|---|---|---|
| ~~Shopify ↔ Meta verbinden~~ | ⛔ **NICHT MEHR MACHEN — erledigt und überholt.** Am 01.08.2026 im eingeloggten Konto geprüft: Der Kanal ist verbunden, es gibt genau **einen** Datensatz „Ordvik" `2475060593004232`, der alte Pixel `1695156551761856` existiert nicht mehr. **Eine Neuverbindung oder Pixel-Zuordnung würde jetzt kaputt machen, was läuft.** | — |
| **AliExpress-Konto in DSers** | DSers → Setting → Account → Link AliExpress. Voraussetzung für automatische Bestellungen. | 5 Min |
| **Klaviyo: deutsche Seiten** | Lists & Segments → Email List → Consent pages → „Customize for this List". Aktuell sind Bestätigungs- und Abmeldeseite englisch. | 15 Min |
| **Checkout-Logo** | Shopify → Einstellungen → Checkout → Branding → Logo. Dateien liegen in `assets/brand-kit/png/`. | 5 Min |

---

## ⛔ Was du NICHT tun solltest

**Keine Werbung schalten.** Nicht aus Prinzip, sondern aus Rechnung:

- Klickpreis Deutschland liegt im Mittel bei **0,91 €** → 20 €/Tag ergeben ~22 Klicks.
- Damit ein Verkauf 19,50 € kostet (unser bester Deckungsbeitrag), müsste die Seite **4 %
  der Besucher zu Käufern machen**. Üblich bei kaltem Werbeverkehr sind 0,5–2,1 %.
- Realistische Erwartung: **3–8 Verkäufe im Monat, 420–530 € Verlust.**

Dazu kommt: Ohne verbundenen Meta-Kanal feuert kein Kauf-Ereignis — Meta kann gar nicht auf
Käufe optimieren. Du zahlst dann für Klicks und rätst.

**Das heißt nicht „nie".** Es heißt: erst Testbestellung, eigene Fotos, funktionierende Messung.
Dann ist derselbe Euro deutlich mehr wert.

---

## Wenn ich am Mittwoch wieder da bin

Am meisten bringt es, wenn du mir dann sagen kannst:
1. Ist die Website oben? (dann kann ich live gegenprüfen)
2. Was stand im AliExpress-Checkout — war Versand extra?
3. Ist der Shop offen, und hat der Testkauf funktioniert?

Damit kann ich die Unit Economics endlich mit echten Zahlen füllen statt mit Annahmen —
und das ist die Grundlage für alles Weitere.
