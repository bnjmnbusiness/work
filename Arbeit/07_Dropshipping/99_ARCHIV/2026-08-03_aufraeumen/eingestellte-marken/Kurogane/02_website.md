# Website — was gebaut ist, was noch fehlt

*Stand: 23.07.2026 · Die Site liegt in `website/`. **Nur dieser Unterordner geht ins Netz.***

---

## Was steht

Neun Seiten, komplett, deutsch, mit eigenem Warenkorb und Kassenkette zu Shopify.

| Datei | Was |
|---|---|
| `index.html` | Startseite: Hero, das eine Produkt, Zitatband, „Was noch kommt", Ehrlichkeits-Notiz |
| `katana-regenschirm.html` | Produktseite: Galerie, Kaufpanel, drei ehrliche Nachteile, Datenblatt, 7 FAQ, GPSR, Abschluss, mobile Kaufleiste |
| `impressum.html` · `datenschutz.html` · `agb.html` · `widerruf.html` · `versand.html` · `kontakt.html` | Rechtstexte |
| `404.html` | Fehlerseite (als einzige mit absoluten Pfaden — Netlify liefert sie unter beliebigen Tiefen aus) |

Dazu: `brand.css`, `cart.js`, `consent.js`, `app.js`, `favicon.svg`, `img/` (Tsuba, Siegel, Lockup),
`fonts/` (8 woff2 + Lizenz), `robots.txt`, `sitemap.xml`. Zusammen **383 KB**.

### Gestaltung

Farbwelt und Schriften aus `10_marke.md`, unverändert übernommen. Radius ist **0** — die Marke
heißt „schwarzes Eisen" und hat keine runden Ecken. Schriften liegen **selbst gehostet** in
`fonts/`; es geht kein Aufruf an Google, also auch keine Besucher-IP. Zen Old Mincho ist auf die
Teilmengen `latin` und `latin-ext` beschnitten: **15,5 KB statt mehrerer Megabyte Kanji.**

Logo als echte SVG-Geometrie, kein Canva: eine Tsuba (Schwertstichblatt) aus vier Kreisen und
einem Schlitz. Funktioniert einfarbig, in Graustufen und bei 16 px. Damit ist sie stick- und
druckfähig — anders als ein Canva-Export.

⚠️ **Ausnahme:** `img/lockup.svg` enthält die Wortmarke als `<text>`, nicht als Pfade. Für Web
reicht das. Vor dem ersten Druck oder einer Stickerei muss sie einmal in Pfade umgewandelt werden.

---

## 🔴 Platzhalter — vor dem Livegang ersetzen

Vollständig. Es gibt keinen weiteren.

| Wo | Was | Womit |
|---|---|---|
| `cart.js` Z. 44 | `PLATZHALTER-STORE` | echter Shopify-Handle |
| `cart.js` Z. 51 | `PLATZHALTER_VARIANTE` | echte Varianten-ID |
| `katana-regenschirm.html` (3×) | `PLATZHALTER_VARIANTE` | **dieselbe** ID |
| `datenschutz.html` | `[HOSTER EINTRAGEN]` | Hoster + Auftragsverarbeitungsvertrag |
| `datenschutz.html` | `[SHOPIFY-STORE EINTRAGEN]` | Shopify-Store |
| `consent.js` Z. 26/27 | leere Pixel-IDs | erst wenn Datensätze angelegt sind |
| `robots.txt` | `Disallow: /` | löschen |
| überall | Domain `kurogane.de` | falls eine andere gekauft wird |

**Solange die Platzhalter stehen, verhält sich die Seite ehrlich statt kaputt:**
`cart.js` erkennt sie selbst (`scharf === false`), zeigt statt des Kasse-Knopfes den Satz
*„Der Shop ist noch nicht eröffnet"* und merkt sich die Auswahl trotzdem. `consent.js` zeigt ohne
Pixel-IDs **kein Banner** und lädt nichts — das ist gewollt, kein Fehler. `robots.txt` hält die
halbfertige Seite aus dem Index.

⚠️ **Die Varianten-ID steht an vier Stellen und muss überall identisch sein.** Steht sie nur im
HTML, bricht `hinzufuegen()` kommentarlos ab und der Kunde sieht eine leere Schublade.
Danach in der Konsole `KuroganeCart.kasseUrl()` aufrufen und die Kette einmal ansehen.

---

## Was geprüft ist — und was nicht

**Geprüft, im Browser gemessen:**
- CSS lädt (229 Regeln), Zen Old Mincho und Inter sind aktiv, `document.fonts.status === "loaded"`
- Kauf-Knopf → Warenkorb öffnet, 1 Artikel drin, Kassenkette wird korrekt gebaut
  (`/cart/clear?return_to=/cart/add?id=…&quantity=1&return_to=/checkout`)
- Platzhalter-Wächter greift: kein Kasse-Knopf, stattdessen der Hinweis
- Mobile Kaufleiste ist im ausgeblendeten Zustand `inert`
- Kein Tracking aktiv, kein Cookie-Banner
- Startseite: **kein horizontaler Überlauf** bei 1265 px

**Statisch geprüft, über alle neun Seiten:**
- kein „inkl. MwSt." und keine andere Umsatzsteuer-Aussage, keine USt-IdNr.
- Lieferzeit **überall** „2 bis 3 Wochen", keine abweichende Angabe
- alle internen Links zeigen auf existierende Dateien
- jede benutzte CSS-Klasse ist in `brand.css` definiert
- Kopfzeile mit `<nav>`, `js`-Klasse und die drei Skripte auf **jeder** Seite
- Stammdaten identisch auf allen Seiten, keine fremde E-Mail
- JSON-LD ist gültiges JSON, `sitemap.xml` ist gültiges XML, Tag-Bilanz überall ausgeglichen
- keine Inline-Styles mehr

**NICHT geprüft — ehrlich gesagt:**
- Die **Produktseite** konnte ich nicht bei echter Fensterbreite auf Überlauf messen; der
  Vorschau-Pane war auf Breite 0 zusammengefallen und der echte Chrome nimmt keine
  `file://`-Adressen. Sie benutzt dieselben Container wie die Startseite, aber **beim ersten
  Deploy einmal auf dem Handy ansehen.**
- Wie die Seite **aussieht**. Ein Screenshot war in dieser Umgebung nicht möglich — ich habe
  Struktur, Farben und Schriften gemessen, aber das Ergebnis nicht gesehen.
- Rendern die Rechtsseiten sauber? Ihr HTML ist geprüft, ihr Aussehen nicht.

---

## Fehler, die ich beim Bauen gemacht und korrigiert habe

Damit sie nicht wiederkommen:

| Fehler | Wie er aufgefallen ist |
|---|---|
| `.auf-tinte a` (Spezifität 0,2,0) überschrieb die Schriftfarbe von `.btn` (0,1,0) — roter Knopf auf dunklem Grund bekam Papier statt Weiß | im Browser gemessen, nicht vermutet. Behoben mit `:not(.btn)` |
| Beim Auslagern der Inline-Styles per `sed` entstanden **vier doppelte `class`-Attribute**. Browser ignorieren das zweite stillschweigend — die Abstände wären weg gewesen | eigene Nachprüfung direkt nach dem Ersetzen |
| **Ich habe die richtigen Produktdaten „korrigiert" und dabei kaputtgemacht.** Ich prüfte 8 Rippen und „210T Nylon / Pongee" gegen `_recherche-markt.md`, fand dort 16 Rippen und keine Bespannung — und schrieb die Seite um. `_recherche-markt.md` beschreibt aber einen **anderen Artikel**: die Zweitquelle 1005008309210727, die obendrein IP-verseucht ist („Dämonentöter"). Der verifizierte Lieferant ist 1005008816954916 mit 8 Rippen. Alles zurückgestellt. | Abgleich gegen `00_FAKTEN.md` — zu spät |

**Die Lehre aus dem dritten Punkt ist die wichtigere:**

`00_FAKTEN.md` ist die Quelle der Wahrheit, und das steht sogar in der ersten Zeile der Datei.
Die `_recherche-*.md` sind Zwischenstände — sie enthalten verworfene Kandidaten, die neben den
gewählten stehen und genauso überzeugt klingen. Wer eine Produktzahl prüft, prüft sie **gegen
`00_FAKTEN.md`**, nicht gegen die Recherche.

Der Fehler war nicht harmlos: Hätte ich ihn nicht bemerkt, stünden auf der Produktseite die
Daten eines Artikels, der gar nicht verkauft wird — und der wegen des Anime-Bezugs nie
verkauft werden darf.

---

## Wie die Seite mit fehlenden Daten umgeht

Das Produkt liegt noch nicht vor. Statt zu raten, sagt die Seite es:

- **Fotos:** graue Felder mit „Produktfoto folgt, sobald das Muster da ist". Keine
  Lieferantenbilder — die haben eingebrannten Text, und TikTok drosselt weiterverwendetes
  Fremdmaterial.
- **Datenblatt:** fünf von zehn Zeilen stehen als „noch nicht gemessen" bzw. „Herstellerangabe,
  nicht nachgezählt". Darunter ein Satz, warum.
- **Sturmfestigkeit:** ausdrücklich kein Versprechen, kein Prüfbericht vorhanden.
- **Bewertungen:** ein eigener Abschnitt erklärt, warum keine dastehen.
- **Lieferzeit:** „2 bis 3 Wochen" mit dem offenen Hinweis, dass aus China versandt wird.

Das ist keine Notlösung, sondern die Marke. Der Ton aus `10_marke.md` lautet: das Produkt sieht
spektakulär aus, der Text bleibt ruhig.

---

## Deploy

```powershell
.\00_FIRMA\50_Skripte\deploy.ps1 -Marke _NEU_Katana
```

Vorher prüfen, ob das Skript mit dem Ordnernamen `_NEU_Katana` und der Struktur `website/`
zurechtkommt — das ist **ungeprüft**, weil der Kartierungs-Workflow abgebrochen wurde.

⚠️ **Niemals den Markenordner per Drag-and-Drop hochladen.** Daneben liegen
`20_produkte.md` mit Einkaufspreisen und die `_recherche-*.md` mit Lieferanten-IDs. Die wären
danach unter `kurogane.de/20_produkte.md` für jeden lesbar.

---

## Was als Nächstes ansteht

1. **Muster bestellen.** Der Lieferant ist verifiziert (Item `1005008816954916`, landed EK
   26,16 €, VK 44,95 €, DB 15,70 €). Ohne das Muster gibt es keine eigenen Fotos — und ohne
   eigene Fotos funktioniert der ganze TikTok-Plan nicht. Danach fallen die fünf „offen"-Zeilen
   im Datenblatt weg.
2. **Domain `kurogane.de` kaufen.** Sie war am 23.07. frei und steht bereits in `canonical`,
   `og:url` und `sitemap.xml`. Beachte das Restrisiko „Mame Kurogouchi" in `00_FAKTEN.md`:
   benutzen ja, beim DPMA anmelden vorerst nein.
3. **Shopify anlegen**, Produkt, Versandprofil (Lieferzeit **„2 bis 3 Wochen"**, wortgleich),
   Zahlungen. Dann die Platzhalter-Tabelle oben abarbeiten.
4. **Hoster festlegen** und in `datenschutz.html` eintragen — der Platzhalter steht dort schon
   samt Erklärung, warum er nicht leer bleiben darf.
5. **`robots.txt` freigeben** und den Ordner umbenennen: `_NEU_Katana` → `Kurogane`.
