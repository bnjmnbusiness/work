/* ═══════════════════════════════════════════════════════════════════════════
   DIE EINZIGE WAHRHEIT ÜBER DIE PRODUKTE
   ═══════════════════════════════════════════════════════════════════════════

   WARUM DIESE DATEI EXISTIERT — der Grund ist gemessen, nicht behauptet:
   Am 05.08.2026 mussten fünf Preise geändert werden. Sie standen an
   30 Stellen in 10 HTML-Dateien plus in cart.js: Hauptpreise, Kaufleisten,
   Meta-Descriptions, 30 Querverweis-Kacheln und vier Mengenstaffeln mit
   gerechneten Werten. Nötig war ein Perl-Skript, das zweimal beinahe die
   falschen Produkte umpreiste — „29,95 €" war gleichzeitig der Preis eines
   aktiven und eines noch nicht bestellbaren Artikels.

   ➡️ Ab jetzt: Preis hier ändern. Alles andere rechnet sich daraus.
      Seiten, Kacheln, Staffeln, Meta-Angaben, Warenkorb, JSON-LD.

   ⛔ NIE einen Preis oder eine Varianten-ID woanders hinschreiben.
   ═══════════════════════════════════════════════════════════════════════════ */

/** Angabe, die vom Vorlieferanten stammt und NICHT selbst nachgemessen wurde.
 *  Solche Werte dürfen auf der Seite nur mit Vorbehalt erscheinen — Ordvik ist
 *  GPSR-Hersteller und haftet für jede Zusage. Beim ersten Wareneingang prüfen
 *  und dann auf `geprueft: true` setzen. */
export type Angabe = {
  wert: string;
  geprueft: boolean;
};

export type Farbe = {
  name: string;
  /** Bilddatei in /img, die beim Wechsel gezeigt wird */
  bild: string;
  /** Für das Farbfeld im Picker */
  hex: string;
};

export type Staffel = {
  menge: number;
  /** Überschrift der Stufe, z. B. „Für die Familie" */
  hinweis: string;
};

export type Produkt = {
  /** Dateiname und URL-Segment, z. B. „kulturbeutel" → /kulturbeutel */
  slug: string;
  name: string;
  /** Kurzform für Kacheln und Warenkorb */
  kurz: string;
  /** Shopify */
  produktId: string;
  variantenId: string;
  /** Preise in Euro. `bezugspreis` ist der niedrigste Preis der letzten
   *  30 Tage nach § 11 PAngV — nur setzen, wenn ein Sale läuft. */
  preis: number;
  bezugspreis?: number;
  /** Einkauf beim Lieferanten inkl. Versand, OHNE die 3 € Zoll.
   *  Nur für interne Rechnungen — erscheint NIE auf der Seite. */
  ekNetto: number;
  /** Staffelpreise des Lieferanten: Menge → Gesamtpreis in Euro, inkl.
   *  Versand, ohne Zoll. Quelle: Preisliste vom 05.08.2026 (USD × 0,876). */
  ekStaffel: Record<number, number>;

  /** Ein Satz, der das Problem benennt — steht VOR der Beschreibung.
   *  Bestes Textwerkzeug der Seite: trifft den Einwand, statt zu loben. */
  problem: string;
  beschreibung: string;
  /** Drei bis vier Merkmale für die Registerzeile. Nur Belegtes. */
  merkmale: string[];

  bild: string;
  bildAlt: string;
  /** Weitere Aufnahmen für die Galerie der Produktseite */
  galerie: { bild: string; alt: string }[];

  farben?: Farbe[];
  /** Feldname der Warenkorb-Eigenschaft. Bei Ordvik immer „Farbe",
   *  bei Schwestermarken teils „Größe" — deshalb hier und nicht in cart.js. */
  eigenschaft?: 'Farbe' | 'Größe';

  staffel: Staffel[];

  /** Technische Angaben. Alles hier ist Lieferantenangabe, bis geprueft:true. */
  daten: Record<string, Angabe>;

  /** Produktvideo (optional). Lädt erst beim Klick aufs Standbild — die
   *  MP4 (2,9 MB) darf die Seite nicht von allein beschweren. */
  video?: {
    datei: string;
    poster: string;
    titel: string;
    text: string;
  };

  /** false = „Bald verfügbar", kein Kaufknopf, keine Varianten-ID im Kaufweg */
  bestellbar: boolean;
};

/* ─────────────────────────────────────────────────────────────────────────
   AKTIONSZEITRAUM
   Nach diesem Datum verschwinden ALLE Streichpreise automatisch — die
   Komponente <Preis> prüft es. Damit kann kein Fake-Rabatt stehen bleiben,
   nur weil niemand daran gedacht hat (§ 11 PAngV).
   ───────────────────────────────────────────────────────────────────────── */
export const SALE_BIS = '2026-08-31';

export function saleLaeuft(heute = new Date()): boolean {
  return heute.toISOString().slice(0, 10) <= SALE_BIS;
}

/** Fixkosten je Bestellung: Zollpauschale + Transaktionsgrundgebühr.
 *  Die 150-€-Freigrenze ist seit 01.07.2026 weg; Ersatz sind 3 € je
 *  Warenkategorie, einmal je SENDUNG — deshalb wirkt die Mengenstaffel so
 *  stark und deshalb ist Preissenken unter ~15 € unsauber. */
export const ZOLL_JE_SENDUNG = 3.0;
export const GEBUEHR_FEST = 0.25;
export const GEBUEHR_PROZENT = 0.019;

/** Mengenrabatt, den Shopify über den Code BUNDLE20 gewährt: ab 2 Stück
 *  DESSELBEN Produkts 20 %. Die Staffelanzeige muss damit rechnen, sonst
 *  verspricht die Seite etwas, das die Kasse nicht einlöst. */
export const BUNDLE_AB = 2;
export const BUNDLE_RABATT = 0.2;

export const PRODUKTE: Produkt[] = [
  {
    slug: 'organizer-tasche',
    name: 'Organizer-Tasche',
    kurz: 'Organizer-Tasche',
    produktId: '10989791150423',
    variantenId: '54012517089623',
    preis: 44.95,
    bezugspreis: 54.95,
    ekNetto: 14.78,
    ekStaffel: { 1: 14.78, 2: 24.68, 3: 35.36, 4: 45.53, 5: 55.86 },
    problem: 'Die Tasche, in der du dreimal wühlst, bevor du den Schlüssel findest.',
    beschreibung:
      'Fünfzehn Fächer geben allem einen festen Platz — vom Laptop bis zum Lippenstift. ' +
      'Du greifst einmal rein und hast es.',
    merkmale: ['15 Fächer', 'Laptopfach bis 14 Zoll', 'gepolstert', '2 Farben'],
    bild: 'organizer-tasche.webp',
    bildAlt: 'Schwarze Organizer-Tasche mit aufgeklapptem Fächereinsatz',
    galerie: [
      /* KI-Szene (06.08.2026, Referenzbild-Verfahren — Herkunft in ASSETS.md).
         Produkt darin 1:1 vom echten Foto, nur das Umfeld ist erzeugt. */
      { bild: 'organizer-tasche-buero.webp', alt: 'Die Organizer-Tasche auf einem Schreibtisch, daneben Laptop und Kaffeetasse — Sonnenbrille und Telefon stecken in den Außenfächern' },
      { bild: 'organizer-tasche-faecher.webp', alt: 'Die fünfzehn Fächer der Tasche, leer und aufgeklappt' },
      { bild: 'organizer-tasche-faecher-gefuellt.webp', alt: 'Dieselben Fächer, gefüllt mit Kabeln, Notizbuch und Zubehör' },
      { bild: 'organizer-tasche-bepackt.webp', alt: 'Die Tasche geschlossen und bepackt, am Schultergurt getragen' },
    ],
    /* Creme am 06.08.2026 aus Toms Katalog (Anweisung des Inhabers).
       Schwarz bleibt ZUERST — Hauptbild-Regel. */
    farben: [
      { name: 'Schwarz', bild: 'organizer-tasche.webp', hex: '#26241f' },
      { name: 'Creme', bild: 'organizer-tasche-creme.webp', hex: '#ddd8d0' },
    ],
    eigenschaft: 'Farbe',
    staffel: [
      { menge: 1, hinweis: 'Für dich' },
      { menge: 2, hinweis: 'Eine für die Arbeit, eine für die Reise' },
    ],
    daten: {
      'Fächer': { wert: '15, inkl. gepolstertem Laptopfach', geprueft: false },
      'Laptopfach': { wert: 'bis 14 Zoll', geprueft: false },
      'Maße (B × H × T)': { wert: '36 × 26 × 14 cm', geprueft: false },
      'Gewicht': { wert: '0,65 kg', geprueft: false },
      'Material': { wert: 'dicht gewebtes Nylon', geprueft: false },
      'Farbe': { wert: 'Schwarz oder Creme', geprueft: true },
      'Verschluss': { wert: 'Reißverschluss', geprueft: true },
    },
    bestellbar: true,
  },

  {
    slug: 'packwuerfel',
    name: 'Packwürfel-Set',
    kurz: 'Packwürfel-Set',
    produktId: '10991521431895',
    variantenId: '54019063710039',
    preis: 32.95,
    bezugspreis: 34.95,
    ekNetto: 8.91,
    ekStaffel: { 1: 8.91, 2: 13.81, 3: 18.81, 4: 23.71, 5: 28.62 },
    problem: 'Der Koffer, auf den du dich setzen musst, damit er zugeht.',
    /* Text-Audit 06.08.: „Vier Würfel" war falsch — das Set sind DREI Würfel
       plus Schuhbeutel (gegen das Produktfoto gezählt, so steht es auch in
       den Bildtexten). „4-teilig" bleibt richtig. */
    beschreibung:
      'Drei Würfel und ein Schuhbeutel teilen das Gepäck in Zonen — Oberteile, Hosen, ' +
      'Wäsche, Schuhe. Ein zweiter Reißverschluss drückt die Luft heraus und schafft ' +
      'Platz. Und am Ziel ist alles da, wo du es eingepackt hast.',
    /* „Netz-Oberseite" stand hier bis 07.08.2026 — vom Inhaber verneint
       („es gibt keine netzseite auf den packwürfeln"), beide Produktfotos
       zeigen geschlossene Stoffdeckel. Die Angabe stammte aus dem
       Lieferanten-Listing. ⛔ Nicht wieder eintragen. */
    merkmale: ['4-teilig', 'komprimierbar', 'Schuhbeutel inklusive', '4 Farben'],
    bild: 'packwuerfel.webp',
    bildAlt: 'Vierteiliges Packwürfel-Set in Beige, gestapelt',
    galerie: [
      /* KI-Szene (Referenzbild-Verfahren): quadratischer Zuschnitt des
         Startseiten-Bands — das Set korrekt 4-teilig im offenen Koffer.
         Drei der vier generierten Varianten flogen raus (Netz-Deckel bzw.
         falsche Teilezahl erfunden). Herkunft in ASSETS.md. */
      { bild: 'packwuerfel-koffer.webp', alt: 'Aufsicht in einen offenen Koffer: die drei Packwürfel gestapelt, daneben der Schuhbeutel' },
      { bild: 'packwuerfel-vorher-nachher.webp', alt: 'Vergleich: lose gestapelte Kleidung neben derselben Menge in Packwürfeln' },
      { bild: 'packwuerfel-4.webp', alt: 'Geöffneter Packwürfel mit gerollten Kleidungsstücken' },
      { bild: 'packwuerfel-5.webp', alt: 'Alle vier Größen des Sets nebeneinander' },
    ],
    /* Grau + Mint am 06.08.2026 aus Toms Katalog aufgenommen (Anweisung des
       Inhabers, Katalogfotos auf Creme freigestellt). ⚠️ Die Kachel-Fotos
       stammen aus Toms WhatsApp-Katalog — bei Gelegenheit Originalauflösung
       anfordern, die Vorlagen waren nur ~500 px breit. */
    farben: [
      { name: 'Beige', bild: 'packwuerfel.webp', hex: '#d8cbb4' },
      { name: 'Rosé', bild: 'packwuerfel-rose.webp', hex: '#d9b3ac' },
      { name: 'Grau', bild: 'packwuerfel-grau.webp', hex: '#75777b' },
      { name: 'Mint', bild: 'packwuerfel-mint.webp', hex: '#b0dbd1' },
    ],
    eigenschaft: 'Farbe',
    staffel: [
      { menge: 1, hinweis: 'Für einen Koffer' },
      { menge: 2, hinweis: 'Zwei Koffer, beide sortiert' },
      { menge: 3, hinweis: 'Für die Familie' },
    ],
    daten: {
      'Teile': { wert: '4, in gestaffelten Größen', geprueft: false },
      'Kompression': { wert: 'zweiter Reißverschluss', geprueft: false },
      'Gewicht': { wert: 'ca. 0,28 kg', geprueft: false },
      'Material': { wert: 'wasserabweisendes Gewebe', geprueft: false },
    },
    /* Das Video zeigt den Kompressions-Vorgang real — der stärkste Beleg im
       Sortiment. Bei der Astro-Migration verloren gegangen (Phase-0-Befund),
       am 06.08.2026 wiederhergestellt. */
    video: {
      datei: 'packwuerfel-video.mp4',
      poster: 'packwuerfel-video-poster.webp',
      titel: 'So funktioniert die Kompression.',
      text:
        'Kleidung rein, zweiten Reißverschluss zuziehen — der Würfel wird ' +
        'flach gedrückt. Kein Trick, keine Pumpe: genau so sieht es aus.',
    },
    bestellbar: true,
  },

  {
    slug: 'kulturbeutel',
    name: 'Kulturbeutel',
    kurz: 'Kulturbeutel',
    produktId: '10991530672471',
    variantenId: '54019084714327',
    preis: 24.95,
    bezugspreis: 29.95,
    ekNetto: 6.63,
    ekStaffel: { 1: 6.63, 2: 9.08, 3: 11.54, 4: 14.16, 5: 16.62 },
    problem: 'Das Hotelbad, in dem es keine Ablage gibt.',
    beschreibung:
      'Aufklappen, Haken an die Tür, fertig. Alles steht aufrecht und sichtbar — ' +
      'die Ablage bleibt frei.',
    merkmale: ['hängend, mit Haken', 'wasserabweisende Außenseite', '7 Farben'],
    /* Hauptbild am 05.08.2026 getauscht: zeigt jetzt offen MIT Inhalt und
       geschlossen daneben — das erklärt das Produkt ohne einen Satz Text.
       ⚠️ Deshalb steht Dunkelblau AUCH als erste Farbe: Das Hauptbild zeigt
       Dunkelblau, und die Farbwahl ist auf die erste Farbe vorbelegt. Stimmen
       beide nicht überein, sieht der Kunde Dunkelblau und legt Grau in den
       Korb — genau der Fehler, der bei den Packwürfeln schon einmal passiert
       ist. Hauptbild und erste Farbe gehören immer zusammen. */
    bild: 'kulturbeutel-dunkelblau-offen.webp',
    bildAlt:
      'Hängender Kulturbeutel in Dunkelblau: links aufgeklappt mit gefüllten ' +
      'Netzfächern, Zahnbürste und Zahnpasta, rechts zusammengeklappt mit Tragegriff',
    galerie: [
      /* KI-Szene ersetzt das alte Türbild (kulturbeutel-3): zeigt den USP
         „hängend" in echter Badumgebung. Herkunft in ASSETS.md. */
      { bild: 'kulturbeutel-bad.webp', alt: 'Der Kulturbeutel in Dunkelblau, aufgeklappt an einer Badezimmertür hängend, alle Fächer gefüllt' },
      { bild: 'kulturbeutel.webp', alt: 'Der Kulturbeutel in Grau, aufgehängt' },
    ],
    /* Weinrot/Blau/Lila/Beige am 06.08.2026 aus Toms Katalog (Anweisung des
       Inhabers). Dunkelblau bleibt ZUERST — Hauptbild-Regel. */
    farben: [
      { name: 'Dunkelblau', bild: 'kulturbeutel-dunkelblau-offen.webp', hex: '#2f3a4c' },
      { name: 'Grau', bild: 'kulturbeutel-grau.webp', hex: '#8d8b86' },
      { name: 'Schwarz', bild: 'kulturbeutel-schwarz.webp', hex: '#26241f' },
      { name: 'Weinrot', bild: 'kulturbeutel-weinrot.webp', hex: '#601e20' },
      { name: 'Blau', bild: 'kulturbeutel-blau.webp', hex: '#377db5' },
      { name: 'Lila', bild: 'kulturbeutel-lila.webp', hex: '#543249' },
      { name: 'Beige', bild: 'kulturbeutel-beige.webp', hex: '#d5c6b0' },
    ],
    eigenschaft: 'Farbe',
    staffel: [
      { menge: 1, hinweis: 'Für eine Person' },
      { menge: 2, hinweis: 'Einer bleibt im Bad, einer im Koffer' },
      { menge: 3, hinweis: 'Für die Familie' },
    ],
    daten: {
      'Aufhängung': { wert: 'Haken', geprueft: false },
      'Material': { wert: 'wasserabweisendes Oxford-Gewebe', geprueft: false },
      'Gewicht': { wert: 'ca. 0,16 kg', geprueft: false },
      /* Aus Toms Katalogblatt (06.08.2026) — beim Wareneingang nachmessen. */
      'Maße (geschlossen)': { wert: 'ca. 23 × 19 cm, geöffnet ca. 40 cm hoch', geprueft: false },
    },
    bestellbar: true,
  },

  {
    slug: 'kabel-organizer',
    name: 'Kabel-Organizer',
    kurz: 'Kabel-Organizer',
    produktId: '10991525921111',
    variantenId: '54019075735895',
    preis: 26.95,
    bezugspreis: 29.95,
    ekNetto: 7.86,
    ekStaffel: { 1: 7.86, 2: 11.62, 3: 15.3, 4: 19.25, 5: 23.01 },
    problem: 'Der Knäuel im Rucksack, den du am Gate entwirren darfst.',
    beschreibung:
      'Doppellagig, mit Gummischlaufen und Netzfächern. Jedes Kabel sitzt einzeln, ' +
      'nichts verheddert sich unterwegs.',
    merkmale: ['doppellagig', 'Gummischlaufen', 'Doppel-Reißverschluss', '3 Farben'],
    bild: 'kabel-organizer.webp',
    bildAlt: 'Geöffneter Kabel-Organizer mit Gummischlaufen und Netzfach',
    galerie: [
      /* KI-Szene (Referenzbild-Verfahren, ZWEI Referenzen: außen + innen —
         der erste Versuch mit nur dem Außenbild erfand ein schwarzes
         Innenleben und flog raus). Herkunft in ASSETS.md. */
      { bild: 'kabel-organizer-rucksack.webp', alt: 'Der geöffnete Kabel-Organizer in Grau auf einem Rucksack: Kabel in den Gummischlaufen, Netzfächer im Deckel' },
      { bild: 'kabel-organizer-lifestyle.webp', alt: 'Kabel-Organizer mit einsortierten Kabeln und Adaptern' },
      { bild: 'kabel-organizer-2.webp', alt: 'Nahaufnahme der Gummischlaufen mit Ladekabeln' },
      { bild: 'kabel-organizer-3.webp', alt: 'Die zweite Lage mit Netzfach für Powerbank' },
    ],
    /* ⚠️ Grau steht ZUERST, weil das Hauptbild (kabel-organizer.webp) GRAU
       zeigt — Hauptbild und vorbelegte Farbe gehören zusammen (dieselbe
       Falle wie beim Kulturbeutel dokumentiert). Bis 06.08.2026 stand
       Schwarz vorn: Der Kunde sah die graue Tasche, in den Warenkorb ging
       „Schwarz" — Launch-Prüfung, roter Befund. */
    farben: [
      { name: 'Grau', bild: 'kabel-organizer.webp', hex: '#8d8b86' },
      { name: 'Schwarz', bild: 'kabel-organizer-schwarz.webp', hex: '#26241f' },
      { name: 'Blau', bild: 'kabel-organizer-blau.webp', hex: '#33455e' },
    ],
    eigenschaft: 'Farbe',
    staffel: [
      { menge: 1, hinweis: 'Für eine Tasche' },
      { menge: 2, hinweis: 'Einer für den Rucksack, einer für den Koffer' },
      /* Text-Audit 06.08.: „Rechnerisch günstigster Stückpreis" war falsch —
         der Rabatt ist ab 2 Stück pauschal 20 %, der Stückpreis bei 3 ist
         derselbe wie bei 2. Jetzt ein ehrlicher Anlass statt Rechenclaim. */
      { menge: 3, hinweis: 'Rucksack, Koffer und Büro' },
    ],
    daten: {
      'Aufbau': { wert: 'doppellagig, Gummischlaufen und Netzfächer', geprueft: false },
      'Verschluss': { wert: 'Doppel-Reißverschluss', geprueft: false },
    },
    bestellbar: true,
  },

  {
    slug: 'reise-spender',
    name: 'Reise-Spender 4-in-1',
    kurz: 'Reise-Spender',
    produktId: '11014273302871',
    variantenId: '54111718015319',
    preis: 19.95,
    bezugspreis: 24.95,
    ekNetto: 8.38,
    ekStaffel: { 1: 8.38, 2: 12.59, 3: 16.88, 4: 21.17, 5: 25.64 },
    problem: 'Vier Fläschchen im Beutel, von denen eines immer ausläuft.',
    /* ⛔ Korrektur 07.08.2026, Inhaber: „Sprühflaschen" war durchgehend FALSCH.
       Es gab nie eine Sprühfunktion — beide Farben haben Druckflaschen. Belegt
       durch Makro-Screenshots aus drei echten Produktvideos, siehe
       `_BILD-AUFTRAEGE\spender-referenzen\31-alle-vier-laschen-makro.png`:
       cremefarbene Drucklasche, kurze Ausgusstülle, geriffelter Schraubkragen.
       Der geriffelte Kragen war der Irrtum — er sieht auf kleinen Bildern wie
       ein Pumpkopf aus, ist aber das Gewinde des Flaschenoberteils.
       ⚠️ Der frühere Kommentar hier hielt genau die Gegenentscheidung fest
       („Begriff jetzt überall: Sprühflaschen"). Eine falsche Festlegung mit
       Begründung ist zählebiger als eine ohne — deshalb steht sie hier, statt
       gelöscht zu werden.
       ⚠️ „Verschraubt" stimmt nur für die FLASCHENOBERTEILE, nie für das
       Gehäuse. Das Gehäuse wird nicht zugeschraubt; die Flaschen werden oben
       herausgezogen. */
    beschreibung:
      'Vier nachfüllbare Druckflaschen in einem Gehäuse. Oben vier Viertelsegmente, ' +
      'auf jedem eine eigene Drucklasche — herunterdrücken wie einen Seifenspender. ' +
      'Statt vier loser Fläschchen, die Platz fressen, ein Griff — und alles ist dabei.',
    merkmale: ['4 Druckflaschen', '4 einzelne Drucklaschen', 'nachfüllbar', 'handgepäcktauglich'],
    bild: 'reise-spender.webp',
    bildAlt: 'Reise-Spender mit vier Drucklaschen auf der Oberseite',
    galerie: [
      /* KI-Szene (Referenzbild-Verfahren) — zeigt Gehäuse UND die vier
         Innenflaschen mit Messskala zusammen. Herkunft in ASSETS.md. */
      { bild: 'reise-spender-bad.webp', alt: 'Der grüne Reise-Spender auf einer Badablage, daneben die vier Innenflaschen mit Messskala und ein Handtuch' },
      { bild: 'reise-spender-2.webp', alt: 'Der Spender von oben, die vier Innenflaschen sichtbar' },
      { bild: 'reise-spender-3.webp', alt: 'Nahaufnahme einer Drucklasche' },
      { bild: 'reise-spender-4.webp', alt: 'Der geschlossene Spender in der Hand, Größenvergleich' },
    ],
    farben: [
      { name: 'Grün', bild: 'reise-spender.webp', hex: '#9aa88c' },
      { name: 'Weiß', bild: 'reise-spender-2.webp', hex: '#e8e5df' },
    ],
    eigenschaft: 'Farbe',
    staffel: [
      { menge: 1, hinweis: 'Für eine Person' },
      { menge: 2, hinweis: 'Zwei Reisende, zwei Spender' },
      { menge: 3, hinweis: 'Für die Familie' },
      { menge: 5, hinweis: 'Rechnerisch einer geschenkt' },
    ],
    daten: {
      'Druckflaschen': { wert: '4, getrennt befüllbar', geprueft: true },
      'Dosierung': { wert: 'Drucklasche je Flasche', geprueft: true },
      'Nachfüllbar': { wert: 'ja', geprueft: true },
    },
    bestellbar: true,
  },

  /* ── Noch nicht bestellbar ────────────────────────────────────────────────
     ⛔ KEINE Varianten-ID eintragen, solange bestellbar:false. Die alten
     HTML-Seiten trugen hier die ID des KULTURBEUTELS aus der Vorlage — wer
     einen Kaufknopf eingebaut hätte, hätte dem Kunden stillschweigend einen
     Kulturbeutel verkauft. Die Zeile bleibt leer, bis der echte Wert da ist. */
  {
    slug: 'vakuum-reisebeutel',
    name: 'Vakuum-Reisebeutel',
    kurz: 'Vakuum-Reisebeutel',
    produktId: '',
    variantenId: '',
    preis: 29.95,
    ekNetto: 0,
    ekStaffel: {},
    problem: 'Der Koffer, der beim Rückflug nicht mehr zugeht.',
    /* Text-Audit 06.08.: „Halbiert das Volumen" war eine unbelegte
       Zahlbehauptung — gegen das eigene Versprechen „Nur belegte Angaben". */
    beschreibung: 'Drückt die Luft aus der Kleidung — ohne Pumpe.',
    merkmale: ['ohne Pumpe', 'wiederverwendbar'],
    bild: 'hero.webp',
    bildAlt: 'Vakuum-Reisebeutel — Produktfoto folgt',
    galerie: [],
    staffel: [{ menge: 1, hinweis: '' }],
    daten: {},
    bestellbar: false,
  },
];

/* ─────────────────────────────────────────────────────────────────────────
   Abgeleitete Werte — hier zentral, damit keine Komponente selbst rechnet
   ───────────────────────────────────────────────────────────────────────── */

export const AKTIV = PRODUKTE.filter((p) => p.bestellbar);

export function nachSlug(slug: string): Produkt | undefined {
  return PRODUKTE.find((p) => p.slug === slug);
}

/** Höchster Nachlass in Prozent, gerundet — Grundlage für „bis zu X %".
 *  Gerechnet, nicht behauptet: Eine Aussage „bis zu 20 %" ist nur zulässig,
 *  wenn mindestens ein Produkt sie erreicht. */
export function maxNachlassProzent(): number {
  const werte = AKTIV.filter((p) => p.bezugspreis).map(
    (p) => (1 - p.preis / p.bezugspreis!) * 100
  );
  return werte.length ? Math.round(Math.max(...werte)) : 0;
}

/** Preisspanne für die Kennzeile der Startseite */
export function spanne(): { von: number; bis: number } {
  const p = AKTIV.map((x) => x.preis);
  return { von: Math.min(...p), bis: Math.max(...p) };
}

/** Was eine Bestellung von n Stück dieses Produkts kostet und einbringt.
 *  NUR für interne Auswertung — nie auf der Seite ausgeben. */
export function deckungsbeitrag(p: Produkt, menge = 1) {
  const brutto = p.preis * menge;
  const rabatt = menge >= BUNDLE_AB ? brutto * BUNDLE_RABATT : 0;
  const umsatz = brutto - rabatt;
  const ware = p.ekStaffel[menge] ?? p.ekNetto * menge;
  const gebuehr = umsatz * GEBUEHR_PROZENT + GEBUEHR_FEST;
  return {
    umsatz,
    kosten: ware + ZOLL_JE_SENDUNG + gebuehr,
    db: umsatz - ware - ZOLL_JE_SENDUNG - gebuehr,
  };
}
