# Kurogane aufbauen — Prompt für eine neue Sitzung

⛔ **ÜBERHOLT — nicht mehr benutzen.** Der Name Kurogane ist am 06.08.2026 aufgegeben; das
Projekt läuft als **Fokuwa** weiter (Einstieg: `Fokuwa\CLAUDE.md`). Außerdem sind **Klaviyo und
Netlify am 07.08.2026 gekündigt und die Konten gelöscht** — die Deploy-Anweisungen unten
(`deploy.ps1`, Netlify-Upload) und die `cart.js`-Kette beschreiben einen Aufbau, den es nicht
mehr gibt. **Shopify ist das Frontend.**

**So benutzt du das:** Neue Sitzung im Ordner `10_MARKEN\Kurogane` öffnen, den Block unten
komplett kopieren und als erste Nachricht senden. Danach den AliExpress-Link schicken.

---

```
Baue die Marke Kurogane von null auf verkaufsfertig. Produkt: EIN Regenschirm, der
aussieht wie ein Katana. Zielmarkt Deutschland, alles auf Deutsch. Den
AliExpress-Link zum Produkt schicke ich in der nächsten Nachricht.

Ziel dieser Arbeit, in dieser Reihenfolge:
1. Marken- und Produktgrundlage klären (inkl. der Rechtsfrage unten — die kommt ZUERST)
2. Shopify-Store einrichten und das Produkt anlegen
3. Website bauen und live-fähig machen
4. Ampel-Prüfbericht, dann Freigabe

WAS DU ZUERST LESEN MUSST
- work\CLAUDE.md (Firmenrahmen, § 19 UStG, Launch-Gates, nicht verhandelbare Regeln)
- Arbeit\07_Dropshipping\CLAUDE.md (markenübergreifend, Arbeitsweise: selbst entscheiden
  statt fragen, Warenkorb-Regeln, Netlify-Regel)
- 10_MARKEN\Kurogane\ (was vom alten Stand noch da ist — der Ordner existiert, prüfe
  Inhalt und übernimm nur, was heute noch stimmt)
- Und lade diese Skills, sobald ihr Thema dran ist: namenspruefung, shopify-handgriffe,
  website-bauen, bilder-freistellen, launch-pruefung, ugc-video

⛔ DIE RECHTSFRAGE, DIE VOR ALLEM ANDEREN GEKLÄRT WERDEN MUSS
Ein Regenschirm in Katana-Form ist kein Spielzeug und keine Waffe — aber er sieht wie
eine aus, und genau daran hängen mehrere Punkte, die ich NICHT geraten haben will:
- § 42a WaffG (Führungsverbot für Anscheinswaffen und bestimmte Messer in der
  Öffentlichkeit): Trifft das eine Schirmhülle in Schwertform? Recherchiere das mit
  Quellen und schreibe die Antwort mit Belegen auf. Falls die Lage unklar ist, sage
  das ausdrücklich — und formuliere daraus einen Warnhinweis für die Produktseite
  statt einer Behauptung.
- Jugendschutz/Zielgruppe: keine Bewerbung an Minderjährige, kein „Cosplay-Waffe"-Framing.
- GPSR-Warnhinweise: spitze Form, Verletzungsgefahr, kein Spielzeug — auf Deutsch.
- Marken- und Urheberrecht: KEINE Anime-, Film- oder Spielebezüge (kein „Demon Slayer",
  kein Zoro, keine Logos, keine Lizenzmotive). Auch nicht in Hashtags oder Videotexten.
➡️ Wenn diese Prüfung ergibt, dass das Produkt in Deutschland nicht sauber verkäuflich
ist, sag es mir klar, bevor Arbeit in Website und Shopify fließt.

MARKENNAME
„Kurogane" ist noch NICHT als sauber geprüft dokumentiert. Führe die Namensprüfung nach
dem Skill namenspruefung durch (DPMA + TMview, beide stillen Falschnegativ-Fallen
beachten) und schreibe das Ergebnis mit Datum und Trefferzahl fest. Ohne bestandene
Prüfung wird keine Domain gekauft und kein Logo gebaut.

WAS SCHON GEKLÄRT IST
- LUCID: eingetragen (Inhaber-Angabe 06.08.2026) — trotzdem gegenprüfen, dass der
  MARKENNAME Kurogane dort steht, nicht nur eine Registrierung existiert. Suche über
  den Unternehmensnamen, nicht über das Feld „Markenname" (dokumentierte Falle).
- Keine Elektronik im Produkt → keine WEEE-Registrierung nötig. Bei jedem weiteren
  Produkt zuerst fragen: steckt Elektronik drin?
- Textilkennzeichnung: Schirme stehen in Anhang V der VO (EU) 1007/2011 — prüfe und
  belege, ob die Ausnahme greift. Nicht einfach annehmen.
- Firmenbezeichnung überall: „Kurogane – Inh. Benjamin Nino Zänker",
  Hindenburgdamm 135, 12203 Berlin, Kontakt support@kurogane.de (Muster: info@ intern,
  support@ kundenseitig, IONOS).

SHOPIFY
- Handle ist [OFFEN] — kläre, ob für Kurogane schon ein Store existiert, und schreibe
  Handle UND Anzeigename auf. ⚠️ Vor jeder Aktion an einem Store beides gegen die
  Absicht prüfen (bei Kelnora hat diese Verwechslung fast einen Store gekostet).
- Produkt anlegen: Steuer AUS (taxable:false), Inventar NICHT verfolgen, aktiv und
  veröffentlicht. Versand nur Deutschland, kostenlos, ehrliche Lieferzeit 10–15
  Werktage. EU- und International-Zonen löschen.
- Preisfeld: dreifach klicken → tippen → Tab (sonst greift Save den alten Wert).
- ⛔ In DSers NIEMALS „Push to Shopify" — hat schon einmal alle Varianten-IDs neu
  vergeben und Preise auf Einkaufspreise gesetzt.
- Varianten-ID notieren, BEVOR die Produktseite gebaut wird. Ohne echte ID keine Seite.

WEBSITE
- Vorbild ist Ordvik: `10_MARKEN\Ordvik\web\` (Astro, statisch, Shopify nur als
  Warenkorb und Kasse). Übernimm die Architektur, nicht die Texte.
- Die eine Wahrheit über das Produkt gehört in `web\src\data\produkte.ts` — Preis,
  Varianten-ID, Farben, Bilder, Maße mit `geprueft`-Kennzeichnung. Nie woanders.
- Kaufweg-Vertrag: cart.js-Kette `/cart/clear` → `/cart/add?…&properties[Farbe]=…`
  → `/checkout`. Kette live durchklicken, bevor irgendetwas als fertig gilt.
- Deploy ausschließlich über `.\00_FIRMA\50_Skripte\deploy.ps1 -Marke Kurogane`.
  Es muss FREIGABE melden. Nur der erzeugte Upload-Ordner geht zu Netlify, niemals
  der Markenordner (dort liegen Einkaufspreise).
- Optik: Kurogane heißt „Eisen/Stahl". Dunkel, reduziert, ein Akzent — aber KEIN
  Japan-Klischee-Baukasten und keine fremden Schriftzeichen, deren Bedeutung wir nicht
  belegen können.

RECHTSTEXTE
Aus dem Master ausrollen: `00_FIRMA\10_Recht\10_master-rechtstexte.md` — nicht aus
Ordvik kopieren, dort steht der ausgefertigte Ordvik-Text. Alle sechs Seiten müssen
LOKAL liegen und aus dem Fuß erreichbar sein; niemals auf Shopify-Policies verlinken
(bei Kelnora zeigten alle sechs Links auf einen passwortgeschützten Store).

NICHT VERHANDELBAR
- § 19 UStG: Preise sind Endpreise, kein „inkl. MwSt." auf der Seite.
- GPSR-Block auf der Produktseite: Herstellerrolle, Name, Anschrift, elektronische
  Adresse, Produktart, Modellbezeichnung, Warnhinweise auf Deutsch.
- Keine erfundenen Bewertungen, kein „Bekannt aus", keine Fake-Verknappung, kein
  Countdown, kein Streichpreis ohne echten 30-Tage-Bestpreis (Omnibus).
- Keine technische Zusage ohne Beleg („wasserabweisend", nicht „sturmfest").
- Keine Materialangabe ohne schriftliche Lieferantenbestätigung.
- Kein Abo, keine Zahlung, keine Anzeige und kein OAuth durch dich — vorbereiten bis
  zum letzten Klick, dann an mich übergeben.

ARBEITSWEISE
- In Phasen arbeiten, jede Phase endet mit einer Ergebnis-Checkliste, dann auf mein OK
  warten.
- Nicht fragen, welchen von drei Wegen du gehen sollst — nimm den besten, begründe ihn
  in einem Satz, dann bauen. Fragen nur, wenn es ohne Antwort unsicher wäre.
- Nichts erfinden. Lücken als [OFFEN: …] markieren.
- Deutsch, du-Form, anfängertauglich erklären, Ergebnisse vor Theorie.
- Am Ende: Ampel-Prüfbericht nach `plan\qa-review.md` (Skill launch-pruefung), erst bei
  komplett grün Freigabe.

ZUM SCHLUSS DIESER SITZUNG
Lege `Kurogane\CLAUDE.md` an (was gilt: IDs, Preise, Entscheidungen), `LOG.md` (was
passiert ist und warum) und `01_TODO.md`. Trage jede wiederkehrende Falle in den
passenden Skill ein, nicht ins LOG.
```

---

## Was ich dir zu Kurogane schon jetzt ehrlich sagen kann

**Die Rechtsfrage ist keine Formalie.** Ein Gegenstand, der wie ein Schwert aussieht, ist in
Deutschland ein anderes Thema als ein Packwürfel — deshalb steht sie im Prompt ganz oben und
vor jeder Bauarbeit. Wenn sich zeigt, dass der Verkauf unproblematisch ist (wahrscheinlich, es
ist ein Regenschirm), hast du eine sauber belegte Grundlage und einen ehrlichen Warnhinweis.
Wenn nicht, hast du zwei Tage Arbeit gespart.

**Ein Produkt allein ist ein dünner Shop.** Ordvik hat fünf Artikel und trotzdem zu kämpfen.
Plane von Anfang an einen zweiten und dritten Schirm oder ein passendes Zubehör ein — sonst gibt
es keinen Warenkorb über 30 € und keine Mengenstaffel, die bei Ordvik der wichtigste Marge-Hebel
ist.

**Was Kurogane gegenüber Ordvik voraushat:** Das Produkt ist ein *Blickfang*. Ein Schirm, der wie
ein Katana aussieht, ist von sich aus videotauglich — das Aufklappen ist der Hook, und man
braucht kein Problem zu erklären. Für organische Reichweite ist das deutlich leichter als
Packwürfel.
