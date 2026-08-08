/* ═══════════════════════════════════════════════════════════════════════════
   DIE EINZIGE WAHRHEIT ÜBER DAS PRODUKT
   ═══════════════════════════════════════════════════════════════════════════

   Preis, Varianten-ID, Farben, Bilder und Maße stehen HIER und nirgends sonst.
   Seite, Meta-Angaben und JSON-LD rechnen sich daraus.

   ⛔ NIE einen Preis oder eine Varianten-ID woanders hinschreiben.

   Zwei Ausnahmen, die technisch nötig sind — bei jeder Preisänderung mitziehen:
     1. public/cart.js  (PRODUKTE + FARBBILD)
     2. Shopify selbst  (Produkt 11004021440849)
   ═══════════════════════════════════════════════════════════════════════════ */

/** Angabe, die vom Vorlieferanten stammt und NICHT selbst nachgemessen wurde.
 *  Solche Werte dürfen auf der Seite nur mit Vorbehalt erscheinen — Fokuwa ist
 *  GPSR-Hersteller (Art. 3 Nr. 8 VO (EU) 2023/988) und haftet für jede Zusage.
 *  Beim ersten Wareneingang nachmessen und dann auf `geprueft: true` setzen. */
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

export type Produkt = {
  /** Dateiname und URL-Segment → /katana-regenschirm */
  slug: string;
  name: string;
  kurz: string;
  /** Modellbezeichnung nach der Hauskonvention [KÜRZEL]-[Typ][Nr.].
   *  Identisch als Shopify-SKU, auf dem GPSR-Label und in Ryans Auftragsliste. */
  modell: string;
  /** Shopify */
  produktId: string;
  variantenId: string;

  /** Preis in Euro. Endpreis — § 19 UStG, keine MwSt-Ausweisung.
   *  `bezugspreis` wäre der niedrigste Preis der letzten 30 Tage (§ 11 PAngV).
   *  ⛔ Bleibt undefined, solange es keinen echten 30-Tage-Bestpreis gibt.
   *  Ein Streichpreis ohne Bezugspreis ist ein Fake-Rabatt (Omnibus-Richtlinie). */
  preis: number;
  bezugspreis?: number;

  /** Einkauf beim Lieferanten inkl. Versand. NUR intern — erscheint NIE auf
   *  der Seite. Deshalb geht auch nur web/ zu Netlify, nie der Markenordner. */
  ekNetto: number;

  /** Ein Satz, der den Einwand trifft, statt zu loben. Steht VOR der
   *  Beschreibung. */
  problem: string;
  beschreibung: string;
  /** Merkmale für die Kurzzeile. Nur Belegtes — keine technische Zusage
   *  ohne Beleg. „winddicht" und „sturmfest" stehen bewusst NICHT hier. */
  merkmale: string[];

  bild: string;
  bildAlt: string;
  galerie: { bild: string; alt: string }[];

  farben: Farbe[];
  /** Feldname der Warenkorb-Eigenschaft — siehe Kaufweg.astro und cart.js.
   *  Die Farbe ist KEINE Shopify-Variante, sondern eine Eigenschaft. */
  eigenschaft: 'Farbe' | 'Größe';

  /** Technische Angaben. Alles Lieferantenangabe, bis geprueft:true. */
  daten: Record<string, Angabe>;

  /** GPSR Art. 9 und Art. 19: Warnhinweise auf Deutsch, sichtbar vor dem Kauf. */
  warnhinweise: string[];

  bestellbar: boolean;
};

/* ─────────────────────────────────────────────────────────────────────────
   LIEFERZEIT — an EINER Stelle, weil sie an fünf Orten gleich lauten muss:
   Produktseite, Startseite, AGB § 5, Versandbedingungen, Kontaktseite.

   ⚠️ NICHT „10–15 Werktage" aus dem Rechtstext-Master übernehmen. Der
   Lieferant nannte am 06.08.2026 für dieses Produkt „Zustellung: Um Aug 27–30",
   also 21–24 Kalendertage. Es gibt für diesen Artikel KEIN EU-Lager (am
   06.08.2026 mit dem AliExpress-Filter „Versand von: Deutschland" geprüft:
   null Treffer). Jede Bestellung kommt aus China.
   ➡️ Eine Zusage von 10–15 Werktagen wäre nicht haltbar.
   ───────────────────────────────────────────────────────────────────────── */
export const LIEFERZEIT = '3 bis 4 Wochen';

/** Dasselbe Fenster in Kalendertagen — für das im BROWSER berechnete
 *  Zustelldatum auf der Produktseite („voraussichtlich 28. Aug. – 4. Sep.").
 *  ⚠️ Absichtlich clientseitig gerechnet: Ein beim Bauen erzeugtes Datum
 *  veraltet still, sobald die Seite ein paar Tage nicht neu gebaut wird —
 *  dann stünde ein Zustelltermin in der Vergangenheit auf der Seite.
 *  Ohne JavaScript bleibt der ehrliche Text „3 bis 4 Wochen" stehen. */
export const LIEFER_TAGE = { min: 21, max: 28 } as const;

/** Duo-Rabatt: 10 € ab 2 Schirmen, seit 06.08.2026.
 *  Liegt als AUTOMATISCHER Rabatt in Shopify (DiscountAutomaticNode/1829280547153)
 *  und wird in cart.js (DUO_AB/DUO_BETRAG) für die Warenkorb-Anzeige gespiegelt.
 *  ⛔ Änderungen immer an allen DREI Stellen: Shopify → cart.js → hier.
 *  ⚠️ Bewusst ein Mengenrabatt und KEIN Streichpreis: Für einen Streichpreis
 *  fehlt der 30-Tage-Bestpreis (§ 11 PAngV) — der wäre ein Fake-Anker. */
export const DUO = { ab: 2, betrag: 10 } as const;

/* Firmenangaben für Impressum, GPSR-Block und Rechtstexte. Eine Quelle. */
export const FIRMA = {
  marke: 'Fokuwa',
  bezeichnung: 'Fokuwa – Inh. Benjamin Nino Zänker',
  inhaber: 'Benjamin Nino Zänker',
  strasse: 'Hindenburgdamm 135',
  ort: '12203 Berlin',
  land: 'Deutschland',
  mail: 'support@fokuwa.de',
  domain: 'fokuwa.de',
} as const;

export const PRODUKTE: Produkt[] = [
  {
    slug: 'katana-regenschirm',
    name: 'Katana-Regenschirm',
    kurz: 'Katana-Regenschirm',
    modell: 'FW-RS01',
    produktId: '11004021440849',
    variantenId: '54511034859857',

    preis: 44.95,
    // bezugspreis: bewusst nicht gesetzt — kein 30-Tage-Bestpreis vorhanden.
    ekNetto: 18.69,

    problem:
      'Die meisten Regenschirme sehen aus wie ein Notbehelf, den man peinlich berührt zusammenfaltet.',
    beschreibung:
      'Dieser hier ist geschlossen ein schlanker schwarzer Stab mit gewickeltem Griff und ' +
      'Stichblatt — und geöffnet ein Schirm mit 16 Streben, der breit genug ist, dass die ' +
      'Schultern trocken bleiben. Ein Alltagsgegenstand, der aussieht, als hätte jemand ' +
      'darüber nachgedacht.',
    merkmale: ['16 Streben', 'Gestell aus Eisen', 'Gesamtlänge ca. 94 cm', '2 Farben'],

    bild: 'katana-schwarz.webp',
    bildAlt:
      'Geöffneter schwarzer Regenschirm mit 16 Streben, daneben der geschlossene Schirm in schwertförmiger Hülle',
    galerie: [
      {
        bild: 'katana-schwarz.webp',
        alt: 'Geöffneter schwarzer Katana-Regenschirm mit 16 Streben',
      },
      {
        bild: 'katana-huelle.webp',
        alt: 'Geschlossener Schirm neben der schwertförmigen Hülle, aufrecht stehend',
      },
      {
        bild: 'katana-griff.webp',
        alt: 'Nahaufnahme des gewickelten Griffs mit rundem Stichblatt',
      },
      {
        bild: 'katana-rot.webp',
        alt: 'Geöffneter roter Katana-Regenschirm mit 16 Streben',
      },
    ],

    farben: [
      { name: 'Schwarz', bild: 'katana-schwarz.webp', hex: '#1A1A1A' },
      { name: 'Rot', bild: 'katana-rot.webp', hex: '#8E1420' },
    ],
    eigenschaft: 'Farbe',

    /* ⚠️ ALLES Lieferantenangabe (AliExpress-Listing 1005008248052590, abgerufen
       06.08.2026). Nichts davon ist nachgemessen — deshalb steht überall
       geprueft: false, und das Datenblatt schreibt das sichtbar dazu.

       Die Faserzusammensetzung ist KEINE freiwillige Angabe: Nach Art. 2 Abs. 2
       lit. b VO (EU) 1007/2011 sind Schirmbezüge den Textilerzeugnissen
       gleichgestellt, und Schirme stehen NICHT in Anhang V (Ausnahmekatalog).
       Der Lieferant schreibt nur „hochdichtes Polyestergewebe" ohne
       Prozentangabe — das reicht für die Kennzeichnung NICHT.
       ➡️ [OFFEN: Faserzusammensetzung in Prozent schriftlich vom Lieferanten
          bestätigen lassen, bevor die Seite live geht.] */
    daten: {
      'Gesamtlänge': { wert: 'ca. 94 cm', geprueft: false },
      'Streben': { wert: '16', geprueft: false },
      'Gestell': { wert: 'Eisen', geprueft: false },
      'Bezug': { wert: 'Polyestergewebe — Faserzusammensetzung in Prozent liegt noch nicht vor', geprueft: false },
      'Schirmkopf und Griff': { wert: 'ABS-Kunststoff', geprueft: false },
      'Öffnung': { wert: 'manuell', geprueft: false },
      'Lieferumfang': { wert: '1 Regenschirm mit Hülle. Der abgebildete Ständer gehört nicht dazu.', geprueft: false },
      'Modellbezeichnung': { wert: 'FW-RS01', geprueft: true },
    },

    /* Grundlage: Rechtsprüfung vom 06.08.2026, Ergebnis in plan/qa-review.md.
       Der WaffG-Teil ist grün (Verkauf und Führen zulässig), der Zonen- und
       Polizeiteil ist gelb — daraus werden Hinweise, keine Behauptungen. */
    warnhinweise: [
      'Kein Spielzeug. Nicht für Kinder unter 14 Jahren.',
      'Gebrauchsgegenstand in Schwertoptik — keine Waffe, keine Klinge enthalten.',
      'Nicht drohend, demonstrativ oder auf Personen gerichtet führen.',
      'In Waffenverbotszonen und im öffentlichen Personenverkehr nicht offen führen. Transport in der mitgelieferten Hülle empfohlen.',
      'Das Schirmende kann Verletzungen verursachen. Nicht als Gehstock oder Stützhilfe verwenden.',
      'Bei Gewitter nicht im Freien verwenden — das Gestell besteht aus Metall.',
    ],

    bestellbar: true,
  },
];

export const PRODUKT = PRODUKTE[0];

/** Preis deutsch formatiert: 44,95 € */
export function euro(n: number): string {
  return n.toFixed(2).replace('.', ',') + ' €';
}
