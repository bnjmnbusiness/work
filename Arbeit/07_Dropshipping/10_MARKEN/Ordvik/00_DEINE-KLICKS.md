# Deine Klicks — alles vorbereitet, nur noch auslösen

*Stand 06.08.2026, 22:10. Alles darunter ist fertig vorbereitet. Was hier steht, kann ich
technisch nicht selbst auslösen (Datei-Dialoge, Mobil-Apps, fremde Konten).*

---

## 1 · ~~Netlify-Upload~~ — ⛔ entfallen am 07.08.2026

**Es gibt keinen Netlify-Upload mehr.** Netlify ist gekündigt, das Konto gelöscht, die
selbstgebaute Website ist aufgegeben — Shopify ist ab jetzt das Frontend. Die zwei Fehler, die
dieser Upload beheben sollte (404 im Cookie-Banner, tote Warenkorb-Links auf den
Ratgeber-Seiten), betrafen Dateien der alten Seite und sind damit gegenstandslos.

🔴 **Was stattdessen zählt:** ordvik.de ist derzeit **gar nicht erreichbar** — die Domain hing
per DNS an Netlify. Der eine Klick heißt jetzt: **Domain auf Shopify umstellen** (Punkt U1 in
`00_LAUNCH-CHECKLISTE.md`, inklusive der MX-Records für `support@ordvik.de`).

---

## 2 · Google Search Console — ✅ erledigt (06.08.2026)

**Property `https://ordvik.de/` ist bestätigt, die Sitemap eingereicht.** Nichts zu tun.

| | |
|---|---|
| Bestätigungsmethode | **HTML-Datei** `googlece274cdb4e67d655.html` — automatisch erkannt |
| Sitemap | `/sitemap.xml`, Status **Erfolgreich**, **17 Seiten erkannt** |
| Indexierung beantragt für | Startseite · `/ratgeber` · alle drei Ratgeber-Artikel |

⛔ **Weder die Datei noch das Meta-Tag entfernen.** Google prüft die Bestätigung regelmäßig nach;
fällt der Nachweis weg, verliert das Konto den Zugriff auf die Suchdaten. Beides liegt in
`web\public\googlece274cdb4e67d655.html` bzw. in `Basis.astro`.

**Was du davon hast:** Du siehst ab jetzt, für welche Suchbegriffe ordvik.de gefunden wird. Bis
jetzt war das Blindflug. Erste Daten nach 2–3 Tagen, aussagekräftig nach 2–4 Wochen.

⚠️ **Ein Fund am Rand, den nur du beantworten kannst:** Im Konto liegt eine **angefangene, nicht
abgeschlossene Property für `ordvik.com`** — nicht `.de`. Ich habe sie nicht angefasst. Wenn die
Domain dir nicht gehört, lösch den Eintrag; sonst bestätigt sich dort nie etwas und du wartest auf
Daten, die nicht kommen.

---

## 3a · ZUERST: zwei fehlende Pinnwände anlegen — 2 Minuten

🔴 **Es sind nur zwei der vier Pinnwände da.** Im Konto nachgesehen: `Koffer packen & Packwürfel`
und `Handgepäck & Reisegrößen` existieren, die anderen zwei nicht. (`Soziales` mit 11 Pins ist die
Instagram-Automatik, keine der vier.)

**Warum das VOR dem Upload passieren muss:** Pinterest legt eine fehlende Pinnwand beim Upload
**lautlos neu an** — keine Fehlermeldung, keine Beschreibung. 6 der 15 Pins, also 40 %, landeten
auf zwei nackten Pinnwänden, und der ganze Zweck der suchoptimierten Namen wäre weg.

**Erstellen → Pinnwand erstellen**, zweimal. Namen **zeichengenau** — inklusive `&`, Bindestrich
und Umlauten, sonst passt die CSV nicht:

```
Kulturbeutel & Bad unterwegs
```
> Kulturbeutel zum Aufhängen, Badtaschen und Reisegrößen für Hotel und Camping.

```
Taschen- & Kabel-Organisation
```
> Ordnung in Handtasche und Rucksack: Fächer, Kabel-Organizer, Technik unterwegs.

⛔ **Beide öffentlich lassen** (nicht „geheim") — eine geheime Pinnwand erscheint in keiner Suche,
und dann war die ganze Arbeit umsonst.

*Ich wollte das selbst anlegen, aber Pinterest hat mir nach der Recherche nur noch leere Seiten
ausgeliefert. Zwei Minuten von Hand ist schneller als warten.*

---

## 3b · Pinterest: 15 Pins auf einmal — 1 Datei-Dialog

🔑 **Der Punkt liegt NICHT unter „Erstellen", und er heißt auch nicht „Massenerstellung".**
Deshalb findest du ihn dort nicht. Der Weg, am 06.08.2026 in deinem Konto durchgeklickt:

1. Oben rechts auf den **Pfeil nach unten (⌄)** klicken — ganz rechts, neben dem Profilbild
2. Im Menü unter der Überschrift **„Inhalt"** auf **„Inhalte importieren"**
   *(nicht auf „Einstellungen" — „Inhalte importieren" steht direkt im Menü)*
3. Dritter Kasten von oben: **„Eine .csv- oder .txt-Datei, hochladen"** → Knopf **„Hochladen →"**
4. Jetzt heißt die Seite **„Bulk-Upload von Pins"**. Auf
   **„Deine CSV-Datei hier ablegen oder zum Hochladen klicken"** und die Datei wählen:
   ```
   C:\Users\benin\Downloads\pinterest-massenupload.csv
   ```

⚠️ **Die Adresse `de.pinterest.com/settings/bulk-create-pins/` direkt eintippen funktioniert
NICHT** — getestet, Pinterest wirft dich aufs Profil zurück. Der Weg über das Menü ist der
einzige, der trägt.

Danach kommt eine **Bestätigungs-E-Mail** von Pinterest. Veröffentlichung nach Plan:
**07.–12.08., 2–3 Pins pro Tag**, 12 auf Produkte, 3 auf die Ratgeber-Artikel. Bis zu 200 Bilder
gehen pro Datei — 15 sind also unkritisch.

⚠️ **Voraussetzung ist Schritt 3a.** Erst die zwei fehlenden Pinnwände, dann der Upload.

🔴 **Neue Voraussetzung seit dem 07.08.2026: erst die Domain, dann die Pins.** Die Ziel-URLs in
der CSV zeigen auf ordvik.de — die Seite ist bis zur Domainumstellung auf Shopify nicht
erreichbar, und die alten Pfade (z. B. `/ratgeber/…`) stammen von der aufgegebenen Website.
`[OFFEN: alle 15 Ziel-URLs gegen die neuen Shopify-URLs prüfen, bevor die CSV hochgeladen wird]`

🔴 **Zwei Formfehler in der CSV sind dabei aufgefallen und behoben** (die Datei in `Downloads` ist
die korrigierte):
- Das **Datum** stand als `2026-08-07 09:00`. Pinterest verlangt `2026-08-07T07:00:00` und schreibt
  ausdrücklich: falsch formatiert → Fehler, der Pin wird **nicht** veröffentlicht. Das betraf
  **15 von 15 Zeilen** — der Upload wäre komplett ins Leere gelaufen.
- Pinterest rechnet die Uhrzeit in **UTC**. Die Zeiten waren als deutsche Ortszeit gedacht, also
  sind jetzt zwei Stunden abgezogen. Sonst wären aus 9, 13 und 19 Uhr 11, 15 und 21 Uhr geworden.
- Dazu die beiden fehlenden Spalten ergänzt: `Thumbnail` (bei Bildern leer, so verlangt) und
  `Keywords` (aus den Hashtags der jeweiligen Beschreibung, nichts dazuerfunden).

⚠️ **Zwei Dinge, die auf der Upload-Seite verunsichern, aber in Ordnung sind:**
- Dort steht „Verwende eine CSV-Datei, um mehrere **Video**-Pins auf einmal zu erstellen" — ein
  stehengebliebener alter Text. Der Einleitungssatz derselben Seite und die Zeile in den
  Einstellungen sagen beide **„Bild- und Video-Pins"**. Bilder sind gedeckt.
- Es kommt keine sofortige Erfolgsmeldung, sondern eine **E-Mail**. Bei Formproblemen meldet sich
  Pinterest ebenfalls per Mail.

⛔ **Lade nicht `pinterest-massenupload_vor-spec-fix.csv` hoch** — das ist die Sicherung des alten,
fehlerhaften Stands, die daneben liegt.

### Rückfallebene, falls der Upload einen Fehler meldet

**Erstellen → Pin erstellen**, dort im Upload-Feld **alle 15 Bilder auf einmal** markieren
(`Strg+A` im Ordner `Ordvik\web\public\pin` — ⚠️ `web\` soll gelöscht werden, die 15 Pin-Bilder
vorher nach `assets\pinterest\` sichern) — Pinterest legt daraus Entwürfe an. Titel,
Beschreibung, Link, Pinnwand und Termin stehen in der Reihenfolge der Eingabefelder in
**`assets\pinterest\00-PIN-ABTIPPEN.md`**, inklusive der Angabe, welche **5 Pins** den Schalter
**„Als KI-modifiziert markieren"** brauchen (die Szenenbilder — Pflicht nach AI Act Art. 50).

⚠️ **Dabei die Grenze beachten: es dürfen nur 10 Pins gleichzeitig geplant sein.** Also 10
terminieren, die restlichen 5 als Entwurf stehen lassen und ab dem 10.08. nachterminieren. Und:
**Entwürfe verfallen nach 30 Tagen, sind nicht geräteübergreifend bearbeitbar**, und das **Bild
lässt sich nach dem Planen nicht mehr tauschen** — nur Text, Link, Pinnwand und Datum.
➡️ Deshalb ist das die Rückfallebene und nicht der erste Weg: Der CSV-Upload kennt diese Grenze
nicht und kann zusätzlich das Feld `Keywords`, das es im Formular gar nicht gibt.

⛔ **Nicht über „Von URL merken" gehen.** Dort ist die Ziel-URL des Pins nicht änderbar — der Pin
würde auf die Bilddatei zeigen statt auf die Produktseite.

---

## 4 · Instagram — ✅ nichts zu tun

**Bio-Link ist gesetzt UND trägt die Messmarkierung** (Inhaber, 06.08.2026). Damit ist der
Kanal vollständig eingerichtet — hier steht nichts offen.

**Das Einzige, was hier noch Wirkung bringt, ist Gewohnheit statt Einrichtung:** nach jedem
Reel **eine Story mit Link-Sticker**. Der Sticker ist für jedes Konto verfügbar, egal wie viele
Follower — und er ist der direkteste klickbare Weg, den du derzeit hast. Der Bio-Link kostet
einen Umweg über das Profil, der Sticker nicht.

---

## 5 · Micro-Creator anschreiben — 5× kopieren und senden

Der belegte Fall aus deiner Konkurrenzanalyse: **Bagsmart × ein einziger Micro-Creator —
170.000 Views, 110 verkaufte Sets.** Kosten für dich: **6–15 € Einkaufspreis** je Person, kein
Werbebudget. Und der Vorteil, den du selbst nie hast: **Sie dürfen sagen „ich hab das benutzt".**

**Wen ansprechen:** deutsche Reise-, Ordnungs- oder Familien-Accounts mit **1.000–10.000
Followern**, die selbst filmen (keine Repost-Seiten). Kleine Accounts antworten, große nicht.

**Nachricht 1 — die Anfrage (per Instagram-DM):**
```
Hi [Name],

ich bin Benjamin und habe dieses Jahr Ordvik gestartet — eine kleine Marke aus Berlin für
Reise-Organizer (Packwürfel, Kulturbeutel, Reiseflaschen).

Ich habe kein Werbebudget, aber Produkte. Ich würde dir gern eins schicken, das du behalten
kannst — ohne Gegenleistung und ohne Vertrag. Wenn es dir gefällt und du etwas dazu machst,
freut mich das. Wenn nicht, ist das auch völlig okay, und du darfst auch sagen, was dir nicht
gefällt.

Falls du magst: Welches wäre für dich am nützlichsten — Packwürfel-Set, hängender Kulturbeutel
oder der 4-in-1 Reise-Spender? Dann schick ich es dir zu.

Viele Grüße
Benjamin
ordvik.de
```

**Nachricht 2 — wenn jemand zusagt:**
```
Super, danke! Ich brauche nur eine Lieferadresse, dann geht es raus (Versand kostenlos,
10–15 Werktage — kommt direkt vom Hersteller).

Drei Dinge, damit alles saubere Bahnen hat:
1. Wenn du etwas postest, muss es als Werbung gekennzeichnet sein — das ist in Deutschland
   Pflicht, auch wenn du nur ein Produkt bekommst und kein Geld.
2. Sag ehrlich, was du denkst. Auch Kritik. Ich will keine gekaufte Meinung.
3. Wenn du magst, verlink ordvik.de — kein Muss.

Und falls du Fragen zum Produkt hast, schreib einfach.
```

⛔ **Nicht verhandelbar dabei:** Kennzeichnung als Werbung ist Pflicht (§ 5a UWG) — auch bei
reinen Produktgeschenken. Und **niemals eine positive Bewertung zur Bedingung machen**: Das
wäre gekaufter Social Proof und damit genau das, was wir uns selbst verbieten. Der Satz
„auch Kritik ist okay" ist deshalb kein Höflichkeitsfloskel, sondern die rechtlich saubere
Variante — und sie wirkt glaubwürdiger als jede Vorgabe.

---

## Zusammengezählt

| Schritt | Aufwand | Wirkung |
|---|---|---|
| 1 ~~Netlify~~ | ⛔ entfallen 07.08.2026 | kein Hosting mehr — stattdessen Domain auf Shopify umstellen (U1) |
| 2 Search Console | ✅ erledigt | Property bestätigt, Sitemap drin, 17 Seiten |
| 3a Zwei Pinnwände | **2 Minuten** | ohne sie landen 40 % der Pins auf nackten Boards |
| 3b Pinterest-CSV | **1 Datei-Dialog** | 15 Pins — erst nach Domainumstellung und URL-Prüfung |
| 4 Instagram | ✅ erledigt | Link + Messmarkierung stehen |
| 5 Creator-DMs | **5× kopieren** | der Kanal mit dem belegten Fall |

**Offen: die Domainumstellung (U1), die zwei Pinnwände, die Pinterest-CSV, die fünf DMs.**

**Reihenfolge ist nicht beliebig:** Erst die Domain auf Shopify — solange ordvik.de nicht
erreichbar ist, schickst du Pinterest-Besucher ins Leere. Danach die zwei Pinnwände, dann die
CSV mit geprüften Ziel-URLs. Die DMs gehen jederzeit.
