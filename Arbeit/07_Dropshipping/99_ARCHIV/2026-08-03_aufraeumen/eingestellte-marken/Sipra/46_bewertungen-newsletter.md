# BEWERTUNGEN & NEWSLETTER — Sipra

*Stand: 2026-07-23 · Bewertungs-Automatik, E-Mail-Marketing, Rabattregeln*

---

## 1. ⛔ Keine erfundenen Bewertungen — das ist keine Vorsicht, das ist Gesetz

Der Wunsch, „für den Anfang" Bewertungen mit erfundenen Influencer-Namen zu setzen, ist
nachvollziehbar und in der Shopify-Szene verbreitet. Er ist trotzdem ausgeschlossen:

| Norm | Was sie sagt |
|---|---|
| **§ 5b Abs. 3 UWG** | Wer Verbraucherbewertungen zugänglich macht, muss angeben, **ob und wie** er sicherstellt, dass sie von echten Käufern stammen |
| **§ 5a Abs. 4 UWG / Anhang Nr. 23b, 23c** | Gefälschte Bewertungen und der Auftrag dazu sind **per se unlauter** — keine Einzelfallabwägung |
| **Art. 246d EGBGB** | Informationspflicht zur Echtheitsprüfung |
| **§ 22 KUG / Art. 6 DSGVO** | Erfundene Namen realer Influencer = zusätzlich Persönlichkeits- und Datenschutzverstoß |

Praktisch: Abmahnung durch Wettbewerber oder Wettbewerbszentrale, Unterlassungserklärung mit
Vertragsstrafe, im Wiederholungsfall Ordnungsgeld. Das trifft eine Marke ohne Rücklagen härter
als jeder entgangene Umsatz durch fehlende Bewertungen.

**Firmenweit steht das schon in `CLAUDE.md` Verbot 5 und in R8.** Diese Datei wiederholt es,
weil die Versuchung beim Launch am größten ist.

### Was stattdessen funktioniert — und schneller wirkt als gedacht

Der Engpass ist nicht die Menge, sondern die **erste** Bewertung. Ab etwa fünf echten
Bewertungen greift der Effekt. Fünf echte bekommt man in 2–3 Wochen, wenn die Automatik steht:

1. **Automatische Bewertungsanfrage** 3–5 Tage nach *Zustellung* (nicht nach Versand — bei
   10–15 Werktagen Lieferzeit wäre das viel zu früh).
2. **Foto-Bewertungen belohnen** — nicht mit Geld (das ist kennzeichnungspflichtig und färbt
   die Bewertung), sondern durch Sichtbarkeit: Kundenfotos auf der Produktseite.
3. **Die Creator aus `43_influencer-vertrag.md`** bekommen das Produkt ohnehin. Eine ehrliche
   Bewertung von ihnen ist zulässig — **muss aber als solche gekennzeichnet sein**, weil sie
   das Produkt gratis erhalten haben (§ 5b UWG, „Anreiz erhalten").

---

## 2. Bewertungs-App — Auswahl

⚠️ **Installation = OAuth-Freigabe = Nutzer-Aufgabe** (R7). Ich kann die App nicht installieren.

| App | Gratis-Umfang | Automatik-Mails | Bewertung |
|---|---|---|---|
| **Judge.me** | Gratis-Tarif mit **unbegrenzten** Bewertungsanfragen | ja, frei terminierbar | ⭐ **Empfehlung** — DSGVO-Ordner mit AVV, deutsche Übersetzung, Foto-Bewertungen im Gratis-Tarif |
| Loox | ab ~10 $/Monat, kein echter Gratis-Tarif | ja | schöner, aber kostet ab Tag 1 |
| Air Reviews | Gratis bis 50 Bewertungen/Monat | ja | brauchbare Alternative |
| ~~Shopify Product Reviews~~ | — | — | **eingestellt**, nicht mehr installierbar |

**Einstellungen, die beim Einrichten wichtig sind:**
- Anfrage-Zeitpunkt: **nach Zustellung + 4 Tage** (nicht nach Bestellung)
- Sprache Deutsch, Absender bnjmn.business0@gmail.com
- **Echtheits-Hinweis aktivieren** („Alle Bewertungen stammen von verifizierten Käufern") —
  das ist die Pflichtangabe nach § 5b Abs. 3 UWG, nicht Kosmetik
- Keine Vorab-Freigabe nur positiver Bewertungen — **selektives Veröffentlichen ist
  ebenfalls irreführend**. Filtern darf man nur Beleidigungen und Spam
- AVV mit dem Anbieter abschließen und die App in der Datenschutzerklärung nennen

`[OFFEN: App noch nicht installiert]`

---

## 3. Newsletter

### Rabattcode ist angelegt ✅

| Feld | Wert |
|---|---|
| Code | **`WILLKOMMEN5`** |
| Wirkung | **5 %** auf den gesamten Warenwert |
| Gilt für | alle Produkte |
| Mindestbestellwert | keiner |
| Nutzung | **einmal pro Kunde** |
| Kombinierbar | **nein** — weder mit Bestell-, Produkt- noch Versandrabatten |
| Angelegt | 2026-07-23, `gid://shopify/DiscountCodeNode/2294553805184` |

### ⚠️ Rabatt-Stapelung — so ist es jetzt geregelt

Shopify erlaubt **standardmäßig nur einen Code pro Bestellung**. Zusätzlich stehen bei
`WILLKOMMEN5` alle drei Kombinationsfelder auf „nein". Damit gilt:

> `WILLKOMMEN5` (5 %) **oder** ein Influencer-Code (10 %) — nie beides.

**Wenn später Influencer-Codes angelegt werden, müssen sie genauso gesetzt werden**
(`combinesWith` alles false). Sonst entsteht genau die Stapelung, die vermieden werden soll —
und schlimmer: Die Provisionsrechnung aus `41_influencer.md` stimmt nicht mehr, weil sie auf
dem „tatsächlich gezahlten Betrag nach 10 % Rabatt" beruht.

### Was noch fehlt — Anmeldeformular

Das Newsletter-Formular wurde am 23.07. bewusst **aus dem Footer entfernt**, weil es auf
Englisch war („Join our email list") und **ohne Einwilligungshinweis** lief. Bevor es
zurückkommt, muss es rechtssicher sein:

| Pflicht | Fundstelle |
|---|---|
| **Double-Opt-in** — Bestätigungsmail, erst danach Versand | § 7 Abs. 2 Nr. 2 UWG, BGH I ZR 218/07 |
| Protokollierung von Anmeldung und Bestätigung (Zeit, IP) | Beweislast liegt beim Versender |
| Hinweis auf Widerrufbarkeit **vor** dem Absenden | § 7 UWG |
| Abmeldelink in **jeder** Mail | § 7 Abs. 3 UWG |
| Verweis auf die Datenschutzerklärung am Formular | Art. 13 DSGVO |
| Keine Kopplung „Rabatt nur bei Werbeeinwilligung" ohne Hinweis | Transparenzgebot |

**Formulierung am Formular:**

> Melde dich für unseren Newsletter an und bekomme **5 % auf deine erste Bestellung**.
> Du erhältst gelegentlich E-Mails zu neuen Produkten und Aktionen. Abmeldung jederzeit über
> den Link in jeder E-Mail. Es gelten unsere [Datenschutzhinweise](/policies/privacy-policy).

⚠️ **Shopify Email versendet standardmäßig OHNE Double-Opt-in.** Das muss unter
*Kundenkonten → Marketing-Einwilligung* bzw. im E-Mail-Kanal aktiv umgestellt werden — sonst
ist jede Newsletter-Mail ein UWG-Verstoß. `[OFFEN: nicht geprüft]`

---

## 4. Reihenfolge

| # | Schritt | Wer |
|---|---|---|
| 1 | Judge.me installieren, Deutsch, Anfrage 4 Tage **nach Zustellung** | `[USER]` |
| 2 | Double-Opt-in in Shopify Email einschalten | `[USER]` |
| 3 | Newsletter-Formular mit Einwilligungstext in den Footer zurück | `[CLAUDE]` |
| 4 | `WILLKOMMEN5` in der Willkommensmail ausspielen | `[USER]` |
| 5 | Bewertungs-App + Newsletter-Anbieter in die Datenschutzerklärung | `[USER]` |
| 6 | Nach den ersten 5 echten Bewertungen: Sterne auf der Startseite zeigen | `[CLAUDE]` |
