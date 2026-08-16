---
name: launch-pruefung
description: Ampel-Prüfbericht vor dem Launch einer Marke — Recht, Register, Technik, Zahlen, jede Produktseite. Enthält die Prüfbefehle, mit denen sich das meiste mechanisch nachweisen lässt, statt es zu glauben. Laden vor jedem Livegang, vor dem ersten Werbeeuro, bei QA, Freigabe oder wenn gefragt wird „können wir starten?".
---

# Launch-Prüfung — der Ampel-Bericht

`work\CLAUDE.md` verlangt vor jedem Launch einen vollständigen Prüfbericht. **Ergebnis als
`qa-review.md` in den Markenordner. Erst wenn alles grün ist, Freigabe.**

🔑 **Das Grundprinzip: prüfen, nicht glauben.** Jeder Punkt unten ist schon einmal als „erledigt"
in einer Doku gestanden und war es nicht. Wo ein Befehl dabeisteht, wird der Befehl ausgeführt.

## ⛔ Aber: ein HTTP-Status ist nur bei STATISCHEN Dateien ein Beweis

**Der teuerste Prüffehler ist nicht der fehlende Beleg, sondern der falsche.** Bei
Single-Page-Apps — Pinterest, Instagram, TikTok, Shopify-Admin, Meta — liefert der Server seine
Hülle für **jeden** Pfad aus und entscheidet erst im Browser, ob es den Inhalt gibt.

**Gemessen am 06.08.2026 an einem Pinterest-Konto**, nachdem in der `CLAUDE.md` vier Wochen
„4 Pinnwände angelegt, per HTTP-Abfrage gegengeprüft, alle 200" gestanden hatte:

| Abfrage | Status | Wirklichkeit |
|---|---|---|
| `/<konto>/diese-pinnwand-gibt-es-garantiert-nicht-xyz123/` | **200** | gibt es nicht |
| `/<konto>/eine-nie-angelegte-pinnwand/` | **200** | gibt es nicht |
| `/<konto>/pinnwand-mit-umlaut-körbe/` | **400** | **gibt es** |

Der Status war also nicht bloß nichtssagend, sondern **gegenläufig**: Er meldete die zwei
fehlenden Pinnwände als vorhanden und die zwei vorhandenen als kaputt (400 wegen des rohen Umlauts
in der URL). Auf einer normalen Website dagegen liefert eine fehlende Datei ehrlich 404 — dort
bleibt `curl` der richtige Beleg.

➡️ **Regel für den Bericht:** Existenz von Konten, Pinnwänden, Produkten, Kampagnen, Rabattcodes
wird **in der Anwendung** geprüft (eingeloggte Übersicht, oder das Auswahlfeld, das die App selbst
befüllt) oder **per API**. Lädt die Oberfläche nicht, geht es am Browser vorbei über das
serverseitig gelieferte HTML:
```bash
curl -sL -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36" \
  "https://de.pinterest.com/<konto>/" | grep -oE '"name":"[^"]{3,60}"' | sort -u
```
🔴 **Und ein 🟢, dessen Beleg ein SPA-Statuscode ist, wird zu ⬜** — nicht geprüft.

---

## 1. Recht — hier liegen die Launch-Blocker

### Rechtstexte müssen **lokal und erreichbar** sein
```bash
cd <marke>/website
# Existieren sie überhaupt?
for f in impressum agb widerruf datenschutz versand kontakt; do [ -f "$f.html" ] || echo "FEHLT: $f.html"; done
# Zeigen die Fußzeilen-Links irgendwohin nach draußen?
grep -rho 'href="[^"]*"' *.html | grep -iE "policies|myshopify" | sort -u
```
🔴 **Ein Fund vom 03.08.2026:** Alle sechs Links zeigten auf
`<store>.myshopify.com/policies/…` — und der Store ist **passwortgeschützt**. Impressum, AGB und
Widerruf waren für Besucher **nicht erreichbar.** § 5 DDG verlangt „leicht erkennbar, unmittelbar
erreichbar und ständig verfügbar".
⚠️ Zusätzlich verlinkte der **Consent-Banner** dorthin — die nach Art. 13 DSGVO und § 25 TDDDG
**vor** der Einwilligung geschuldete Information lief ins Leere.

### Firmenbezeichnung
Impressum und Rechnungen müssen **„<Marke> – Inh. Benjamin Nino Zänker"** nennen. Ohne
Handelsregistereintrag ist der Markenname allein keine Firma im Rechtssinn und abmahnfähig.

### § 19 UStG
```bash
grep -rio "inkl\. mwst\|zzgl\. mwst\|umsatzsteuer" *.html | grep -v "keine Umsatzsteuer"
```
Preise sind Endpreise. **Kein „inkl. MwSt."** auf der Seite, in Shopify je Produkt
`taxable:false`.

### GPSR — auf **jeder** Produktseite
Name + Anschrift + **elektronische** Adresse des Herstellers · Produktart und Modellbezeichnung ·
Warnhinweise **auf Deutsch**. Seit 19.02.2026 bußgeldbewehrt (novelliertes ProdSG, bis 10.000 €
je Verstoß, § 6 ProdSG schreibt Deutsch fest).
```bash
for f in <produktseiten>; do grep -q "Hersteller" "$f" || echo "GPSR fehlt: $f"; done
```

### Textilkennzeichnung — nur bei Textilien am Körper
**Trifft Bekleidung und Heimtextilien** — Reiseartikel sind z. B. nach Anhang V Nr. 16
ausgenommen. Vor der Prüfung klären, ob das Sortiment überhaupt darunter fällt.
VO (EU) 1007/2011: **Faserzusammensetzung in Prozent**, nur zulässige Faserbezeichnungen aus
Anhang I, Angabe **vor Vertragsschluss** auf der Produktseite.
```bash
grep -rhoE "<td>Material</td><td>[^<]*" *.html
```
⛔ **„Korallfleece", „Plüsch", „Satin", „Chenille", „Fleece" sind keine Fasern**, sondern Waren-
oder Webartbezeichnungen. Und **keine Angabe ohne schriftliche Lieferantenbestätigung** — bei
einer Prüfung am 03.08. waren sieben von sieben Angaben unbestätigt.

### Die Verbote, die keine Prüfsoftware findet
- ⛔ erfundene Bewertungen, „Bekannt aus", Verkaufszähler
- ⛔ Streichpreis ohne echten 30-Tage-Bestpreis (Omnibus)
- ⛔ Fake-Knappheit, Countdown
- ⛔ „Versand aus Deutschland" bei Dropshipping aus China
- ⛔ Zusagen, die die Lieferzeit bricht („rechtzeitig zum Urlaub")
- ⛔ technische Zusagen ohne Beleg („wasserdicht" statt „wasserabweisend")
- ⛔ Heilversprechen, Wärme-/Gesundheits-/Heizkostenaussagen
- ⛔ **KI-Inhalte unmarkiert** — Transparenzpflicht AI Act Art. 50 seit 02.08.2026

---

## 2. Register — das echte Vertriebsverbot

**LUCID:** Ist die **Marke namentlich** in der Registrierung eingetragen? Nicht nur: existiert
eine Registrierung.
⚠️ **Immer über den Unternehmensnamen suchen** — das Suchfeld „Markenname" liefert nachweislich
falsche Negative (am 01.08.2026 an einem eingetragenen Namen belegt).
Registrierung `DE1283151979821`. Stand 03.08.2026 eingetragen: **Fokuwa** — dazu zwei Namen
aufgegebener Marken, die in der Registrierung stehen bleiben. Die Registrierung ist eine
Aufzeichnung und wird nicht bereinigt.

⛔ Fehlt die Marke, greift **§ 9 Abs. 5 S. 2 VerpackG** — das einzige echte gesetzliche
Verkaufsverbot in diesem Geschäft. Das Register ist öffentlich; ein Mitbewerber sieht den Verstoß
in 30 Sekunden ohne Testkauf, und **Ads erzeugen genau diese Sichtbarkeit.**

**Duales System:** Mengen für die Marke gemeldet und lizenziert?

**Namensprüfung:** bestanden und dokumentiert? → Skill `namenspruefung`.

---

## 3. Technik

⛔ **Der frühere Block mit Deploy- und HTML-Prüfbefehlen ist gestrichen.** Er prüfte den
`website/`-Ordner einer selbstgebauten Seite und rief `deploy.ps1` auf. Beides gibt es seit dem
**07.08.2026** nicht mehr: Netlify ist gekündigt und das Konto gelöscht, `deploy.ps1` ist
gelöscht, die eigenen Seiten sind aufgegeben — **Shopify ist das Frontend.** Ein Prüfbefehl auf
einen Ordner, den niemand mehr veröffentlicht, beweist nichts.

`[OFFEN: Prüfbefehle für den Shopify-Storefront — noch keine erarbeitet. Bis dahin von Hand prüfen.]`

**Was im Shopify-Storefront von Hand geprüft wird:**
- **Jede Produktseite im Browser aufgemacht** — Preis, Bilder, Beschreibung, keine Platzhalter
- **Alle Footer-Links durchgeklickt** — Impressum, AGB, Widerruf, Datenschutz, Versand
- ⛔ **alicdn-Hotlinks** — jedes Bild muss in Shopify hochgeladen sein, nicht verlinkt
- ⛔ **Keine internen Daten im Store** — EK-Preise, Lieferantennamen, Item-IDs
- **Pixel lädt erst nach Einwilligung**, Platzhalter wird abgefangen
- **Eigener Pixel je Marke** — nie der einer anderen
- **Bestandsverfolgung aus** bei jedem Produkt (sonst stiller Verkaufsstopp)
- **Passwortschutz aus** — aber erst, wenn Recht und Register grün sind
- **Kaufweg live durchklicken:** 2 Artikel, Farbe, Summe, Rabatt

---

## 4. Zahlen

- **Die Unit-Economics-Datei der Marke aktuell?** (Katzenkorb: `13_UNIT-ECONOMICS.md`.)
  Datum prüfen und gegen die Beschaffungslage halten.
  🔴 Am 01.08.2026 war so eine Datei **vier Tage überholt**, obwohl sie „einzige Quelle" heißt —
  der Deckungsbeitrag stand um 16 € zu niedrig, und daraus folgte die falsche Aussage „Werbung
  rechnet sich nicht".
- **Deckungsbeitrag je Produkt positiv?** Und trägt er eine Retoure?
  Ein Artikel lag auf einem der geprüften Beschaffungswege bei **1,54 €** — das ist kein Geschäft.
- **Reverse Charge eingerechnet?** § 13b UStG gilt für Kleinunternehmer ausdrücklich mit.
  ⚠️ Und nicht nur für Meta: **Shopify rechnet ebenfalls aus Irland ab.**
- **Fixkosten gedeckt?** Shopify ab 14.10.2026 **36 €/Monat** je Store.

---

## 5. Der Bericht

Nach `qa-review.md` im Markenordner, Ampel je Bereich, **jede Produktseite einzeln**.

| Ampel | Bedeutung |
|---|---|
| 🟢 | geprüft und belegt — mit Befehl oder Screenshot |
| 🟡 | funktioniert, aber mit benannter Einschränkung |
| 🔴 | blockiert den Launch |
| ⬜ | **nicht geprüft** — zählt wie 🔴, nicht wie grün |

⚠️ **„Steht so in der Doku" ist kein 🟢.** Der Eintrag „PDP-Kopfblock am Handy" stand vier Tage
als offener Punkt und war beim Nachmessen keiner — die H1 lag über der Falz und es gab eine feste
Kaufleiste. Zwei Minuten Messen haben eine Stunde Umbau erspart. **Umgekehrt gilt dasselbe:** Die
fehlenden Rechtstexte aus dem Fund oben standen in **keiner** Datei als offener Punkt.

**Am Ende die Gegenprobe:** Was habe ich für grün erklärt, ohne es gesehen zu haben?

---

## 🔴 Der Prüfbefehl, der einmal gefehlt hat

**Ist der Shopify-Store noch passwortgeschützt?** Solange er es ist, laufen
`/cart/clear`, `/cart/add` und `/checkout` auf die Passwortseite — der gesamte Kaufweg ist
tot, und alle Links auf Shopify-Inhalte gehen ins Leere. In einem Store zeigten deshalb alle
sechs Rechtstext-Links auf eine Wand. Bei Fokuwa am 06.08.2026 vor dem Livegang gefunden.

```bash
curl -s -o /dev/null -w "%{http_code} -> %{redirect_url}\n" https://<handle>.myshopify.com/
```

- `200` → offen, in Ordnung
- `302 -> …/password` → **roter Punkt, keine Freigabe**

Abschalten unter **Vertriebskanäle → Onlineshop → Einstellungen → Passwortschutz**.
Das kann nur der Inhaber; danach den Befehl wiederholen.

⚠️ Der Befehl gehört **vor** den Klicktest des Kaufwegs. Sonst sucht man den Fehler in
cart.js, obwohl das Skript korrekt ist.

## Weitere Nachweise, die sich mechanisch führen lassen

Alle gegen den **gebauten** Stand (`dist/`), nicht gegen die Quellen:

```bash
# Einkaufspreise oder Lieferantenquellen im Auslieferordner? Muss 0 sein.
grep -ril "ekNetto\|aliexpress\|einkaufspreis" dist/ | wc -l

# Link auf Shopify-Richtlinien statt auf eigene Seiten? Muss leer sein.
grep -rn "myshopify.com/policies\|/policies/" dist/

# MwSt-Ausweisung trotz § 19 UStG? Muss leer sein.
grep -rni "inkl\. mwst\|zzgl\. mwst\|inklusive mehrwertsteuer" dist/

# Die sechs Rechtsseiten wirklich vorhanden?
for f in impressum datenschutz agb widerruf versand kontakt; do
  [ -f "dist/$f.html" ] && echo "OK  $f" || echo "FEHLT $f"
done

# Varianten-ID auf der Produktseite = die in Shopify?
grep -o 'data-cart-add="[0-9]*"' dist/*.html | sort -u

# Lieferzeit überall gleich — auch in cart.js, nicht nur im HTML
grep -rn "Werktage\|Wochen" dist/ | grep -v "\.html"
```

⚠️ **`dist/` prüfen, nicht `src/`.** Ein Wert kann in der Quelle richtig und im gebauten
Stand falsch sein, wenn er an zweiter Stelle noch einmal hartkodiert ist — genau so stand
die alte Lieferzusage bei Fokuwa noch in `cart.js`.
