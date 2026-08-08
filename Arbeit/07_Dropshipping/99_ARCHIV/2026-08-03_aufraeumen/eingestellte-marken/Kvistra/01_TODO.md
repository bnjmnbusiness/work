# TODO — Kvistra

*Stand: 2026-07-23 · Nur Zukunft. Erledigtes wird gelöscht, nicht abgehakt.*
*`[USER]` = Sicherheitsgrenze, macht nur der Inhaber. `[CLAUDE]` = mache ich.*

---

## 🚦 GATE 0 — bevor irgendetwas anderes passiert

Die gesamte Doku dieser Marke ist aus älteren Notizen zusammengetragen und **nie am
Live-System geprüft** (siehe Kopf von `00_FAKTEN.md`). Alles Weitere baut darauf auf.

| | Aufgabe | Wer |
|---|---|---|
| ☐ | Alle drei Produkte über `kvistra.myshopify.com/admin/products/<id>.json` gegenlesen: Varianten-IDs, Preise, `taxable`, Inventar, Titel — Abweichungen sofort in `00_FAKTEN.md` §2 | `[CLAUDE]` |
| ☐ | Rabattcode `LUNADUO` im Rabatte-Bereich bestätigen — **wenn er fehlt, ist der Duo-Button eine Preislüge**, weil die Seite 55,90 € anzeigt und der Warenkorb 69,90 € berechnet | `[CLAUDE]` |
| ☐ | Versandprofil prüfen: nur Zone Deutschland, nur „Kostenloser Versand", 10–15 Werktage | `[CLAUDE]` |
| ☐ | Meta-Pixel `3605610142948985` im Events-Manager wiederfinden und Status der Verbindung Shopify↔Meta bestätigen | `[USER]` |

## 🚦 GATE 1 — bevor der Shop öffentlich wird

| | Aufgabe | Wer |
|---|---|---|
| ☐ | Zahlungen aktivieren: Shopify Payments steht auf „Setup abschließen", PayPal auf „Setup unvollständig" — **größter Blocker der Marke**, ohne Zahlungsanbieter kann niemand kaufen | `[USER]` |
| ☐ | Geschäftsadresse hinterlegen — hat bei den Schwestermarken die Shop-Eröffnung blockiert | `[USER]` |
| ☐ | `website\` erstmals zu Netlify deployen — **vorher `deploy.ps1 -Marke Kvistra`**, es geht nur der Unterordner hoch | `[USER]` |
| ☐ | **Cross-Sell auf `heatless-curls.html` Z. 145–154 korrigieren:** Kissenbezug und Scrunchie-Set stehen dort als „Bald" mit Platzhalterkachel „Foto folgt", obwohl beide echte Produkte mit Varianten-IDs sind. Zusätzlich steht „6er-Set" statt korrekt 5 Stück — **falsche Mengenangabe, § 5 UWG** | `[CLAUDE]` |
| ☐ | §19-Hinweis an den Preis jeder PDP setzen (steht bisher nur im Footer) → `50_recht.md` §4 | `[CLAUDE]` |
| ☐ | Wirkaussagen entschärfen: „weniger Frizz, weniger Haarbruch" ist ein Vergleich, der belegt sein muss → Ersatzformulierungen in `50_recht.md` §1 | `[CLAUDE]` |
| ☐ | Google-Fonts-Einbindung aus allen vier HTML-Dateien entfernen (Schriften lokal ausliefern) — der Hotlink überträgt die IP jedes Besuchers vor jeder Einwilligung → `50_recht.md` §6 | `[CLAUDE]` |
| ☐ | 🔴 **`namensrecherche.md` anlegen — TMview gegen „Kvistra" in Nizza-Klasse 3/26/44.** Eine Websuche vom 2026-07-13 nannte einen Treffer im Bereich **Haar und Perücken**, also in der eigenen Warenklasse. Die Marke musste schon einmal umbenannt werden (LunaLocks). **Vor jeder weiteren Ausgabe** — Standard §2 verlangt die Datei ohnehin, und `50_recht.md` §8 sagt „vor jeder Investition". Stand bisher fälschlich in Gate 3 | `[CLAUDE]` |
| ☐ | `assets\00_BILDQUELLEN.md` anlegen (Standard §2 zwingend) — Herkunft und Lizenzstand jedes Bildes. `50_recht.md` §2 hält fest, dass das Nutzungsrecht an den Lieferantenbildern nie geklärt wurde | `[CLAUDE]` |
| ☐ | Rechtstexte gegenlesen und freigeben (Impressum, AGB, Widerruf) | `[USER]` |
| ☐ | Marke „Kvistra" in der bestehenden LUCID-Registrierung eintragen — fehlt sie, droht Vertriebsverbot | `[USER]` |
| ☐ | Passwortschutz ausschalten | `[USER]` |

### ⚖️ Rechtsbefunde aus der Fleet (23.07.) — vor Live abarbeiten

| | Aufgabe | Wer |
|---|---|---|
| ☐ | **W-IdNr. beim BZSt prüfen** → falls zugeteilt, ins Impressum (§ 5 Abs. 1 Nr. 6 DDG; wahrscheinlichster neuer Abmahnpunkt 2026) | `[USER]` |
| ☐ | **Checkout-Button live prüfen:** muss „Zahlungspflichtig bestellen"/„Kaufen" heißen, nicht englisch (BGH I ZR 159/24: falscher Button = kein Vertrag) | `[USER]` |
| ☐ | Shopifys Datenschutz-Automatik auf einen **OS-Plattform-Link** absuchen — die Plattform ist seit 2025-07-20 abgeschaltet, der Link abmahnbar | `[CLAUDE]` |
| ☐ | Eigene Datenschutzerklärung, die Meta-Pixel, Netlify und Shopify namentlich nennt — die Automatik nennt keinen davon, und diese Marke hat als einzige einen aktiven Pixel | `[USER]` |
| ☐ | GPSR-Kennzeichnung am **physischen Produkt** klären (Name, Anschrift, Charge) — Muster aus Fokuwa | `[USER]` |

## 🚦 GATE 2 — bevor der erste Werbe-Euro fließt

| | Aufgabe | Wer |
|---|---|---|
| ☐ | Muster aller drei Artikel bestellen — ohne Muster keine eigenen Fotos und kein Videomaterial | `[USER]` |
| ☐ | **Lieferanten-Versandkosten in Euro messen** und in `20_produkte.md` eintragen — solange sie fehlen, ist jede CPA-Grenze eine Obergrenze, keine Zahl | `[CLAUDE]` |
| ☐ | Eigene Produktfotos: Curler im Haar, Kissenbezug auf echtem Bett, Scrunchies am Handgelenk. **Größter offener Hebel der Marke** | `[USER]` |
| ☐ | Alle Produktbilder von alicdn-Hotlinks auf eigene oder Shopify-CDN-Adressen umstellen — derzeit hängen alle vier Seiten an `ae01.alicdn.com`, das jederzeit ausfallen oder das Bild tauschen kann | `[CLAUDE]` |
| ☐ | Lieferantenbilder in `assets\lieferantenbilder\` umbenennen (heißen noch nach der alten Marke) und dabei die Zuordnung alicdn-Adresse → Datei dokumentieren | `[CLAUDE]` |
| ☐ | Werbekonto: Portfolio 1391439959572545 hat 0 eigene Werbekonten → eines anlegen, Zahlungsmittel hinterlegen | `[USER]` |
| ☐ | Facebook-Seitenname prüfen — vermutlich als „Kvsitra" vertippt | `[USER]` |
| ☐ | TikTok-Pixel anlegen, ID → `00_FAKTEN.md` §5 (Platzhalter in `consent.js` Z. 6) | `[USER]` |
| ☐ | Testkauf: Duo-Link mit Rabattcode, Farbwahl beim Kissenbezug, Bestätigungsmail | `[USER]` |

## 🚦 GATE 3 — laufender Betrieb

| | Aufgabe | Wer |
|---|---|---|
| ☐ | AliExpress-Konto in DSers verbinden (Setting → Account → Link AliExpress) — bis dahin wird jede Bestellung manuell ausgelöst | `[USER]` |
| ☐ | DSers-Support bitten, den eingefrorenen Store `idgfpn-54` zwangsweise zu entfernen — er blockiert einen der drei Free-Slots | `[USER]` |
| ☐ | Kissenbezug und Scrunchie-Set in DSers importieren und mappen (beide sind dort noch gar nicht angelegt) | `[CLAUDE]` |
| ☐ | Shopify-Plan vor 2026-10-14 entscheiden — danach endet der Aktionspreis und Basic kostet regulär ~36,00 € im Monat | `[USER]` |
| ☐ | Umsatz in `..\..\00_FIRMA\20_Finanzen\2026\00_JAHRESUEBERSICHT.md` eintragen (§19-Grenze gilt über alle Marken zusammen) | `[CLAUDE]` |

## Zurückgestellt — bewusst nicht jetzt

| Was | Warum |
|---|---|
| Domain `kvistra.de` kaufen | Erst nach der Markenprüfung. Eine Domain für einen Namen zu kaufen, der in derselben Klasse belegt sein könnte, ist Geld auf einen ungeprüften Namen |
| Eigenes Logo | Die Wortmarke in Fraunces trägt. Ein schlechtes Logo schadet mehr als keines |
| Rabatt auf Kissenbezug und Scrunchies | Beim Kissenbezug frisst ein Rabatt über die Hälfte des Deckungsbeitrags, siehe `20_produkte.md`. Diese Artikel arbeiten als Warenkorb-Erhöher, nicht als Angebot |
| Meta-Ads starten | Zahlungsanbieter fehlt, Seite ist nicht deployt, Fotos sind Lieferantenbilder. Werbung auf diesen Zustand ist bezahlte Absprungrate |
| Weitere Produkte | Drei reichen. Das Sortiment ist bereits breiter als der Beweis, dass eines davon verkauft |

## Entschieden

**Farbe bleibt eine Warenkorb-Eigenschaft, keine echte Shopify-Variante.** Die Frage war, ob
der Kissenbezug sechs echte Varianten bekommen sollte, damit DSers sauber mappen kann. Sie
hat sich erledigt: Echte Varianten bedeuten sechs Varianten-IDs, und jede davon ist eine
Bruchstelle, die ein DSers-Push zerstören kann — genau das ist dieser Marke am 2026-07-13
schon einmal passiert, damals mit acht neu erzeugten Varianten und einer toten Landingpage.
Eine ID pro Produkt ist die kleinere Angriffsfläche. Der Preis ist Handarbeit im Fulfillment:
Die Farbe steht als Eigenschaft in der Bestellung und muss beim Lieferanten von Hand gewählt
werden. Solange ohnehin manuell bestellt wird, kostet das nichts. Rückfalloption bleibt: Wenn
Auto-Fulfillment über DSers läuft und das Mapping an der Eigenschaft scheitert, wird der
Kissenbezug auf echte Varianten umgebaut — dann aber mit vollständiger Abarbeitung von
`00_FAKTEN.md` §3.
