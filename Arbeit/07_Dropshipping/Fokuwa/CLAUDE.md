# Fokuwa — was gilt

*Stand: 06.08.2026. Diese Datei beschreibt den **heutigen** Zustand. Was wann passiert
ist, steht in `LOG.md`. Was noch zu tun ist, in `01_TODO.md`.*

Firmendaten, § 19 UStG, Launch-Gates und die nicht verhandelbaren Regeln stehen in
`work\CLAUDE.md` und `Arbeit\07_Dropshipping\CLAUDE.md` und gelten hier unverändert.

---

## ⚠️ Fokuwa ist umgewidmet worden

**Fokuwa verkauft seit dem 06.08.2026 EIN Produkt: einen Regenschirm in Katana-Form.**

Das alte Sortiment (Fokus- und Produktivitätsartikel, Elektro, WEEE-abhängig) wird
**nicht** weitergeführt. Entscheidung des Inhabers am 06.08.2026, Begründung: die
Domain `fokuwa.de` und der Shopify-Store waren bereits bezahlt.

⛔ **Die Dateien `BRIEFING.md`, `PLAN.md`, `TODO.md` und `_web-alt-statisch/` beschreiben
das ALTE Sortiment.** Sie sind Historie, keine Anweisung. Wer dort „Ohrstöpsel",
„Timer-Box" oder „Fokus-Würfel" liest: das gibt es nicht mehr. Maßgeblich sind diese
Datei, `01_TODO.md` und `plan/qa-review.md`.

⚠️ Das frühere Bearbeitungsverbot für Fokuwa (19.07.2026) ist damit gegenstandslos —
Fokuwa ist wieder ein aktives Projekt in dieser Sitzungskette.

---

## Marke

| | |
|---|---|
| Name | **Fokuwa** |
| Domain | `fokuwa.de` + `.com` — bei IONOS, **bereits registriert** |
| E-Mail | `support@fokuwa.de` kundenseitig, `info@fokuwa.de` intern (IONOS) |
| Firmenbezeichnung überall | **Fokuwa – Inh. Benjamin Nino Zänker**, Hindenburgdamm 135, 12203 Berlin |
| Rechnungskürzel | `FOK` |
| Modellcode-Präfix | `FW-` |
| Logo | Brand-Kit in `assets/brand-kit/`. Für den Schirm wird der **Schwarz-Weiß-Satz** aus `archiv-schwarz-rot/` benutzt — das grün-goldene Kit gehört zum alten Fokus-Sortiment |
| Farben Website | Tinte `#121212` · Papier `#FAF9F7` · Stahl `#E5E5E5` · Rot `#B3261C` |
| Schrift | Manrope, selbst gehostet in `web/public/fonts/` |

🔴 **Der Name ist für Klasse 18 NICHT geprüft.** Die DPMA-Identitätssuche
`(marke="Fokuwa")` ergab am 06.08.2026 **0 Treffer** über alle drei Datenbestände. Die
Ähnlichkeitssuche mit Platzhaltern steht aus. Die frühere Fokuwa-Prüfung galt dem
Elektro-Sortiment — **Regenschirme sind Klasse 18, und die ist ungeprüft.** Genau an
dieser Lücke ist OVANDA gescheitert. Skill `namenspruefung` laden und nachholen.

⚠️ **Das Rot des Bildzeichens (`#F0402C`) taugt nicht für Text.** Mit weißer Schrift
ergibt es 3,5:1, WCAG AA verlangt 4,5:1. Deshalb `--rot: #B3261C` für alles
Interaktive — derselbe Farbton, nur tiefer.

---

## Produkt 1 — Katana-Regenschirm

| | |
|---|---|
| Modellbezeichnung | **FW-RS01** (= Shopify-SKU, GPSR-Label, Ryans Auftragsliste) |
| Shopify-Produkt-ID | **11004021440849** |
| **Varianten-ID** | **54511034859857** |
| Verkaufspreis | **44,95 €** — Endpreis, § 19 UStG, keine MwSt-Ausweisung |
| Streichpreis | ⛔ **keiner.** Es gibt keinen 30-Tage-Bestpreis → wäre ein Fake-Rabatt |
| Rabatt | **Duo-Rabatt: 10 € ab 2 Schirmen**, automatisch (kein Code). Liegt an DREI Stellen, die zusammen geändert werden müssen: Shopify `DiscountAutomaticNode/1829280547153` → `cart.js` (DUO_AB/DUO_BETRAG) → `produkte.ts` (DUO) |
| Bewertungen | ⛔ **keine auf der Seite.** AliExpress-Bewertungen sind keine Fokuwa-Käufe (§ 5b Abs. 3 UWG) — erst nach echten Bestellungen einsammeln, bis dahin auch kein `aggregateRating` im JSON-LD |
| Farben | Schwarz, Rot — als **Warenkorb-Eigenschaft**, nicht als Shopify-Variante |
| Lieferzeit | **3 bis 4 Wochen** — steht wortgleich auf allen 9 Seiten und im Warenkorb |
| Quelle | AliExpress **1005008248052590**, Verkäufer „Mai Sword Katana Chioce Store" |
| Landed EK | **18,69 €** (Aktionspreis, Versand frei) — ⚠️ Aktion lief am 07.08.2026 aus |
| Zweitquelle | AliExpress **1005008816954916** (AJWD Store), 21,99 € + 2,55 € Versand, vollautomatisch, 8 Streben, Lieferung 9–18 Tage |

**Technische Daten** (alle Lieferantenangabe, nichts nachgemessen): Gesamtlänge ca. 94 cm,
16 Streben, Gestell Eisen, Bezug Polyestergewebe, Schirmkopf und Griff ABS, **manuelle**
Öffnung. Lieferumfang: 1 Schirm mit Hülle — **der abgebildete Ständer gehört nicht dazu.**

🔴 **Beschaffungsrisiko:** Am 06.08.2026 lagen beim verlinkten Angebot nur **2 Stück
Schwarz** auf Lager (Navy 2, Silber 3, Rot 66). Ein zweites Angebot desselben Verkäufers
ist auf **1 Stück pro Kunde** begrenzt. Vor dem ersten Werbeeuro klären.

🔴 **Kein EU-Lager.** Am 06.08.2026 mit dem AliExpress-Filter „Versand von: Deutschland"
geprüft: **null** Treffer für Katana-Schirme. Jede Bestellung kommt aus China.
➡️ **Deshalb darf „10–15 Werktage" nirgends stehen**, auch nicht aus dem Rechtstext-Master.

---

## Shopify

| | |
|---|---|
| Store-Handle | **`w1yc0q-6q`** |
| Anzeigename | **Fokuwa** |
| Plan | Basic |

⚠️ **Vor jeder Aktion Handle UND Anzeigename gegen die Absicht prüfen.** Bei Kelnora hat
genau diese Verwechslung fast einen Store gekostet.

Gesetzt und per API zurückgelesen: `taxable: false`, `inventoryItem.tracked: false`,
`inventoryPolicy: CONTINUE`, Status `ACTIVE`, veröffentlicht im Kanal „Onlineshop".
Versandprofil: eine Zone **Deutschland**, eine Methode **Kostenloser Versand 0,00 €** —
EU- und International-Zonen existierten nie, es war nichts zu löschen.

🔴 **DER STORE IST PASSWORTGESCHÜTZT.** `/`, `/products/…`, `/cart/add` und `/checkout`
leiten alle auf `/password` um. **Der Kaufweg ist damit tot.** Nachweis:

```bash
curl -s -o /dev/null -w "%{http_code} -> %{redirect_url}\n" https://w1yc0q-6q.myshopify.com/
```

Muss `200` liefern. Liefert am 06.08.2026 `302 -> /password`.
Abschalten unter **Vertriebskanäle → Onlineshop → Einstellungen → Passwortschutz**.

⛔ **In DSers niemals „Push to Shopify"** — hat schon einmal alle Varianten-IDs neu
vergeben und die Preise auf Einkaufspreise gesetzt. DSers ist für Fokuwa noch **nicht**
verbunden.

---

## Website

🔴 **Seit 07.08.2026: Shopify ist das Frontend, nicht mehr nur Warenkorb und Kasse.**
Das Netlify-Konto ist gekündigt und gelöscht — es gibt **kein Hosting-Ziel und keinen
Deploy mehr**. `deploy.ps1 -Marke Fokuwa` läuft ins Leere und wird nicht mehr benutzt.
`fokuwa.de` wird auf den Store `w1yc0q-6q` gelegt.
`[OFFEN: ob der Astro-Ordner web/ als Shopify-Theme neu aufgesetzt oder ersatzlos
gelöscht wird — nicht entschieden]`

Der folgende Abschnitt beschreibt den Astro-Aufbau in `web/`. Er gilt nur noch, solange
dieser Ordner überhaupt weiterverwendet wird — als Beschreibung des Bestands, nicht als
Bauanweisung.

Liegt in `web/`. Astro, statisch, Architektur von Ordvik übernommen.

**Die eine Wahrheit über das Produkt steht in `web/src/data/produkte.ts`** — Preis,
Varianten-ID, Farben, Bilder, Maße mit `geprueft`-Kennzeichnung. Nirgends sonst.

Zwei technisch nötige Ausnahmen, die bei jeder Preisänderung mitgezogen werden müssen:
1. `web/public/cart.js` (`PRODUKTE` und `FARBBILD`)
2. Shopify selbst

**Kaufweg-Vertrag** — nicht ändern, ohne `cart.js` zu ändern:
`/cart/clear` → `/cart/add?id=…&quantity=…&properties[Farbe]=…` → `/checkout`.
Die Farbe ist eine Warenkorb-Eigenschaft. Der kurze Sammel-Link `/cart/id:1,id:1` kann
sie **nicht** übertragen.

⚠️ **Drei Stellen, an denen `cart.js` stillschweigend auf das CSS und das Markup
angewiesen ist** (alle drei am 06.08.2026 im Browser aufgefallen, keine davon in einem
Build-Log oder grep sichtbar):
- Die Kopfzeile braucht `class="kopf site"` — `cart.js` sucht `header.site nav`
- Der **geschlossene** Zustand der Schublade lebt in `brand.css` (`.cartwrap` ohne
  `.offen`), nicht im Skript. Ohne die Regel steht der Warenkorb beim Laden offen
- Die Kinder von `.ci-txt` sind inline und brauchen `display: block`

⛔ **Es gibt keinen Deploy mehr** (Netlify-Konto gelöscht 07.08.2026). Die alte Regel
„zu Netlify gehört nur `web/`" ist damit gegenstandslos. Der Grundsatz dahinter bleibt:
**der Markenordner darf nie veröffentlicht werden** — daneben liegen Einkaufspreise,
Lieferantenquellen und interne Notizen.

---

## Recht

**WaffG: grün.** Verkauf und Führen sind zulässig. „Anscheinswaffe" erfasst nach Anlage 1
Abschn. 1 **Unterabschn. 1** Nr. 1.6 WaffG ausschließlich Schusswaffen-Nachbildungen;
Hieb- und Stoßwaffe ist der Schirm nicht, weil Anlage 1 Abschn. 1 Unterabschn. 2 Nr. 1.1
auf die **Zweckbestimmung** abstellt, nicht auf das Aussehen. Keine Altersgrenze aus dem
WaffG.

🔴 **Textilkennzeichnung greift — die gegenteilige Annahme war falsch.**
Art. 2 Abs. 2 lit. b VO (EU) 1007/2011 nennt **Schirmbezüge ausdrücklich** und stellt sie
den Textilerzeugnissen gleich. **Anhang V enthält keine Position für Schirme.** Die
80-%-Schwelle bezieht sich auf den **Bezug**, nicht auf den ganzen Schirm.
➡️ Faserzusammensetzung in Prozent ist Pflicht — am Produkt und im Online-Angebot vor
Kaufabschluss. Der Lieferant nennt bisher nur „hochdichtes Polyestergewebe" **ohne
Prozentangabe**. Das reicht nicht.

**GPSR:** Fokuwa ist **Hersteller** nach Art. 3 Nr. 8 VO (EU) 2023/988, weil unter eigener
Marke vertrieben wird — nicht bloß Händler. Seit dem 19.02.2026 bußgeldbewehrt. Der Block
auf der Produktseite ist Pflicht und darf nicht weggeklappt werden (Art. 19).
⚠️ Art. 9 hat **13** Absätze, nicht 11. Abs. 12 verlangt ein internes
**Beschwerdeverzeichnis** — das ist über § 28 Abs. 2 Nr. 12 ProdSG bußgeldbewehrt (bis
10.000 €) und wird in fast jeder Checkliste übersehen.

**WEEE und BattG:** nicht nötig, keine Elektronik. ⚠️ Bei **jedem** weiteren Produkt
zuerst fragen: steckt Elektronik drin?

⛔ **Keine Anime-, Film- oder Spielebezüge.** Der Lieferanten-Listingtitel enthält
„Dämonentöter", „kimetsu no yaiba" und „Tanjirou". Nichts davon darf in Produkttexte,
Metadaten, Hashtags oder Videotexte — auch nicht abgewandelt.

⚠️ **Waffenverbotszonen:** Der Schirm fällt nicht unter den Wortlaut, aber § 42c WaffG
erlaubt dort verdachtsunabhängige Kontrollen — in Berlin seit 17.07.2025 im **gesamten
ÖPNV**. Daraus wurden Warnhinweise auf der Seite, keine Beschwichtigung.

---

## Marketing

🔴 **Bezahlte Werbung ist für dieses Produkt voraussichtlich gesperrt.** Meta und TikTok
führen „Schwerter" in der Verbotsliste, und die Vorprüfung läuft **bildbasiert** — eine
Beschreibung als „Regenschirm" hilft dem Klassifikator nicht.

⚠️ Diese Aussage stammt aus der Vorrecherche vom 23.07.2026 und ist **nicht neu belegt**
(der Prüfstrang lief am 06.08. in ein Sitzungslimit). Als Warnung behandeln, nicht als
Befund.

🔴 **Das Risiko ist das Konto, nicht die Anzeige.** Das Werbekonto hängt am Portfolio
„Zänker Brands" (`1391439959572545`) zusammen mit Ordvik und Kelnora. Wiederholte
Verstöße lösen ein Review auf **Kontoebene** aus.

**Pixel:** Für Fokuwa ist **keine** ID hinterlegt, `consent.js` steht auf Platzhaltern.
⛔ Nicht die Ordvik-ID `2475060593004232` eintragen — das würde beide Datensätze
wertlos machen.
