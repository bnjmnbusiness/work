/* Fokuwa Set-Box (buybox-ladder). Quelle: snippets/kk-staffel.liquid, seit 12.09.2026 als Asset (Tempo: cachebar, nicht mehr 104 KB inline je Seitenaufruf). */
(function () {
    if (customElements.get('buybox-ladder')) return;

    class BuyboxLadder extends HTMLElement {
      /* 🔴 Der Countdown laeuft bis MITTERNACHT der Ladenzeitzone, nicht bis zu
         einem festen Datum. Damit ist die Zahl jeden Tag wahr: Der Tag endet
         wirklich, und ein „24-Stunden-Deal" ist genau ein Tagesfenster.
         ⚠️ `Intl.DateTimeFormat` mit `timeZone` statt lokaler Geraetezeit —
         sonst sieht ein Kunde in Zuerich oder Wien eine andere Restzeit als
         der Shop meint. Die Zone kommt aus dem Theme, nicht aus dem Geraet.
         🔑 Kein `setInterval` im Sekundentakt ohne Abmeldung: Der Timer wird
         in `disconnectedCallback` geraeumt, sonst laeuft er nach jedem
         Variantenwechsel ein weiteres Mal — Horizon baut die Kaufbox jedes
         Mal neu auf. */
      dealUhrStarten() {
        // 🔴 Das Feld liegt AUSSERHALB von <buybox-ladder>, nicht darin.
        //    Der Kopfbereich des Blocks — Vertrauenspunkte, Deal-Band,
        //    Ueberschrift — wird vor dem Custom Element gerendert; das
        //    Element umfasst nur die Karten. `this.querySelector` hat das
        //    Feld deshalb nie gefunden, die Methode kehrte still zurueck und
        //    die Uhr blieb leer. Gemessen ueber `el.contains(feld)` = false.
        // 🔑 Ein Custom Element ist nicht der ganze Block. Wer aus ihm heraus
        //    auf Markup zugreift, das in derselben Liquid-Datei steht, muss
        //    pruefen, ob es wirklich ein Kind ist.
        const feld = this.querySelector('[data-kkdeal-uhr]')
                  || (this.parentElement || document).querySelector('[data-kkdeal-uhr]');
        if (!feld) return;
        const zone = 'Europe/Berlin';
        const tick = () => {
          const jetzt = new Date();
          // Aktuelle Uhrzeit IN der Ladenzone, unabhaengig vom Geraet.
          const teile = new Intl.DateTimeFormat('de-DE', {
            timeZone: zone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
          }).formatToParts(jetzt).reduce((o, t) => (o[t.type] = t.value, o), {});
          const h = Number(teile.hour) % 24;
          const m = Number(teile.minute);
          const s = Number(teile.second);
          const restSek = 86400 - (h * 3600 + m * 60 + s);
          const zz = (n) => String(n).padStart(2, '0');
          feld.textContent =
            zz(Math.floor(restSek / 3600)) + ':' +
            zz(Math.floor((restSek % 3600) / 60)) + ':' +
            zz(restSek % 60);
        };
        // 🔴 Der Timer haengt am FELD, nicht am Element — und wird vor dem
        //    Start immer geraeumt. Grund: Horizon baut die Kaufbox bei jedem
        //    Variantenwechsel neu auf, und `connectedCallback` lief dabei
        //    mehrfach, ohne dass `disconnectedCallback` dazwischen kam.
        //    Gemessen nach zwei Wechseln: die Uhr zaehlte ZWEI Sekunden pro
        //    Sekunde, weil zwei Intervalle in dasselbe Feld schrieben.
        // 🔑 Am Feld festgemacht ist es unabhaengig davon, wie oft und von
        //    wem gestartet wird: pro Feld laeuft genau ein Timer.
        if (feld.kkDealTimer) clearInterval(feld.kkDealTimer);
        tick();
        feld.kkDealTimer = setInterval(tick, 1000);
        this.dealTimer = feld.kkDealTimer;
      }

      connectedCallback() {
        this.dealUhrStarten();
        this.basis = Number(this.dataset.basis || 0);
        // 🔴 Seit 09.09.2026 werden beide Tabellen ueber die MENGE indiziert,
        //    nicht ueber die Stufennummer. Der Radio-Wert traegt die Menge,
        //    und `zeichnen()` schlaegt damit hier nach. Bei einer Stufe „2 + 2"
        //    ist die Menge 4 — `this.gratis[3]` haette dort nichts gefunden
        //    und still 0 geliefert, also gar keinen Rabatt angezeigt.
        const m2 = Number(this.dataset.m2 || 2);
        const m3 = Number(this.dataset.m3 || 3);
        this.prozent = { 1: 0 };
        this.prozent[m2] = Number(this.dataset.p2 || 0);
        this.prozent[m3] = Number(this.dataset.p3 || 0);
        // Anzahl geschenkter Koerbe je Stufe. Ueberstimmt den Prozentsatz,
        // weil Shopifys BXGY-Rabatt einen Artikel ganz gratis macht statt
        // ihn prozentual zu kuerzen.
        this.gratis = { 1: 0 };
        this.gratis[m2] = Number(this.dataset.g2 || 0);
        this.gratis[m3] = Number(this.dataset.g3 || 0);
        this.radios = this.querySelectorAll('.kkbb__radio');

        this.karte = {};
        try {
          const skript = this.closest('.kkbb')?.querySelector('[data-kk-varianten]');
          if (skript) this.karte = JSON.parse(skript.textContent);
          // Geschenk: eigenes Nachschlagewerk, eigenes Produkt.
          this.geschenk = {};
          try {
            const gs = (this.closest('.kkbb') || document).querySelector('[data-kk-geschenk]');
            if (gs) this.geschenk = JSON.parse(gs.textContent);
          } catch (e) {}
        } catch (e) {}

        // Preis je Varianten-ID. Wird gebraucht, sobald die Zeilen eines Bundles
        // verschiedene Groessen tragen — dann ist `basis` nur noch der Preis von
        // Zeile #1 und taugt nicht mehr fuer die Summe.
        // 📱 Unter 750 px stehen Farbe und Groesse nebeneinander in rund 299 px.
        //    "bis 3,5 kg · Ø 36 cm" allein braucht 154 px Text — zusammen mit der
        //    Farbe passt das nicht, und das Feld schnitt stumm auf "bis 3" ab.
        //    Deshalb zeigt die Auswahl dort nur den Teil vor dem Trenner. Der
        //    `value` bleibt unangetastet, die Variante also dieselbe.
        this.schmal = window.matchMedia('(max-width: 749px)');
        // 🔴 Eigene Schwelle fuer die KURZFORM der Ersparnis, seit 08.09.2026.
        //    Sie hing bis dahin an `schmal`, also an 749 px - das war die
        //    Grenze des Chip-Layouts, und im Chip passte „Geschenkt 79,95 € ·
        //    ein Korb gratis" (582 px gemessen) nicht in 96 px Innenraum.
        //    Seit die Karten untereinander stehen, hat auch ein 375-px-Geraet
        //    die volle Breite. Die lange Fassung ist die auffaelligere, also
        //    laeuft sie jetzt ueberall ausser auf sehr schmalen Geraeten.
        //    ⛔ Die frueher hier erwaehnte `groessenKuerzen()` gibt es seit dem
        //    10.09.2026 nicht mehr. Der Optionstext wird nicht mehr gekuerzt,
        //    sondern von `groessenBeschriften()` um Kuerzel und Preis ERGAENZT.
        this.sehrSchmal = window.matchMedia('(max-width: 359px)');
        // 🔴 Der Optionstext bleibt VOLLSTAENDIG (10.09.2026). Inhaber, mit
        //    Bild: „mach das wieder so hier: also die groessen und
        //    gewichtangabe" -- gemeint ist „bis 3,5 kg · Ø 36 cm".
        // ⛔ Die Kuerzung vom 20.08.2026 ist damit aufgehoben und geloescht.
        //    Sie hatte einen echten Grund: Damals standen Farbe und Groesse in
        //    einem 96-px-Chip, und die lange Groesse schnitt „Kaffeebraun" ab.
        // 🔑 Der Grund ist weg. Seit die Karten untereinander stehen, hat auch
        //    ein 375-px-Geraet die volle Breite; das Groessenfeld misst dort
        //    rund 245 px, der volle Text rund 150.
        // ⚠️ Wer wieder auf ein enges Layout umstellt, prueft das nach: ein
        //    `select` schneidet stumm ab, `scrollWidth` verraet dort nichts.
        // 🔴 Der Optionstext traegt Kuerzel, Mass und Preis (10.09.2026).
        //    Inhaber: „S · bis 3,5 kg · Ø 36 cm · 59,95 € … und M vorausgewaehlt".
        // ⛔ Der Preis wird NICHT in den Optionswert geschrieben, nur angezeigt.
        //    Der Optionswert ist ein Produktdatum und steht im Warenkorb, im
        //    Checkout, in der Bestellbestaetigung und auf der Rechnung. Eine
        //    Zahl, die dort einwaechst, ist beim naechsten Preiswechsel an fuenf
        //    Stellen falsch.
        // 🔑 `o.value` bleibt deshalb unangetastet — daran haengt die
        //    Variantenaufloesung ueber `this.karte`.
        this.groessenBeschriften = () => {
          const felder = this.querySelectorAll('select[data-teil="groesse"]');
          if (!felder.length) return;
          const werte = Array.from(felder[0].options).map((o) => o.value);

          // ⛔ S, M und L sind am 10.09.2026 ersatzlos entfernt worden
          //    (Inhaber: „entferne S M L die buchstaben der rest bleibt").
          //    Sie standen zusaetzlich zum Gewicht da und haben nichts erklaert.

          // Preis je Groesse: der guenstigste ueber alle Farben. Bei diesem
          // Sortiment kostet jede Farbe gleich, die Schleife haelt es trotzdem
          // richtig, falls sich das aendert.
          // 💶 Seit 26.09.2026 JE ZEILE: Zeile 2 und 3 zeigen die Preise ihres Folgeprodukts
          //    (Inhaber: „bei der Preisauswahl vom 2. Korb steht dann auf einmal immer noch
          //    Normalpreis, da muss dann der reduzierte stehen“).
          const preisJeFuer = (karte) => werte.map((w) => {
            const treffer = Object.keys(karte)
              .filter((k) => k.split('||')[0] === w)
              .map((k) => this.preise[String(karte[k])])
              .filter((p) => typeof p === 'number' && p > 0);
            return treffer.length ? Math.min.apply(null, treffer) : 0;
          });
          const zeileVon = (el) => Number((el && el.dataset.zeile) || 1);

          // ⚠️ Der Preis erscheint NUR, wenn die Groessen sich unterscheiden.
          //    Bei der Matte (44,95 € in beiden Groessen) waere dieselbe Zahl
          //    zweimal untereinander Rauschen, kein Argument.
          const zeigenFuer = (preisJe) => new Set(preisJe.filter(Boolean)).size > 1;

          // 🔴 Das GEWICHT fett (10.09.2026). Fett gesetzt wird der Teil vor
          //    dem ersten Trennzeichen — beim Korb das Gewicht, bei der Matte
          //    das Mass. Beides ist an seinem Produkt die tragende Angabe.
          // ⚠️ Fett heisst HTML, und HTML kann ein <option> nicht. Deshalb
          //    liegt die fertige Fassung als `data-html` an der Option, und nur
          //    Knopf und Karte lesen sie.
          const schuetzen = (t) =>
            String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          const fett = (voll) => {
            const teile = String(voll).split(' · ');
            const rest = teile.slice(1).join(' · ');
            return '<strong>' + schuetzen(teile[0]) + '</strong>' + (rest ? ' · ' + schuetzen(rest) : '');
          };

          // 💶 v42 (26.09.2026), Inhaber: „es soll eif nur 10% geben für 2 und 20% auf 3 stück dnan schreibst du da
          //    entsprechend hin was der 2. und was der 3. an sich kosten würde“. Jede Zeile zeigt den STUECKPREIS ihrer
          //    Stufe: bei 2 Koerben mit 10 %, bei 3 mit 20 %, je Stueck abgerundet wie Shopify. Vorher standen in
          //    Zeile 2 und 3 die Einzelpreise ohne Rabatt. Stufe 1 bleibt beim Einzelpreis.
          const stufeVon = (el) => Number((el && el.closest('.kkbb__auswahl[data-auswahl]')?.dataset.auswahl) || 1);

          felder.forEach((feld) => {
            const preisJe = preisJeFuer(this.karteFuer(zeileVon(feld)));
            const preiseZeigen = zeigenFuer(preisJe);
            const n = stufeVon(feld);
            Array.from(feld.options).forEach((o, i) => {
              if (!o.dataset.voll) o.dataset.voll = o.textContent.trim();
              const stueck = preisJe[i] ? this.mitStufenrabatt(preisJe[i], n) : 0;
              const teile = [o.dataset.voll];
              if (preiseZeigen && stueck) teile.push(this.geld(stueck));
              const txt = teile.join(' · ');
              if (o.textContent !== txt) o.textContent = txt;
              const html = fett(o.dataset.voll);
              if (o.dataset.html !== html) o.dataset.html = html;
              const pr = preiseZeigen && stueck ? this.geld(stueck) : '';
              if (o.dataset.preis !== pr) o.dataset.preis = pr;
            });
          });

          // 🔴 Die drei Knoepfe in der Auswahl (14.09.2026, vorher die Karten
          //    im Dialog). Der Preis steht bewusst NICHT im Liquid: Er kommt
          //    aus den echten Variantenpreisen und kann so nie veralten.
          this.querySelectorAll('.kkbb__groesse').forEach((knopf) => {
            const i = werte.indexOf(knopf.dataset.groesse);
            if (i < 0) return;
            const sel = knopf.closest('.kkbb__feld--groessen')?.querySelector('select[data-teil="groesse"]');
            const preisJe = preisJeFuer(this.karteFuer(zeileVon(sel)));
            const pr = knopf.querySelector('[data-groesse-preis]');
            const stueck = preisJe[i] ? this.mitStufenrabatt(preisJe[i], stufeVon(sel)) : 0;
            const txt = zeigenFuer(preisJe) && stueck ? this.geld(stueck) : '';
            if (pr && pr.textContent !== txt) pr.textContent = txt;
          });

          this.groessenKnopfZeigen();
        };

        // 🔴 Der GEWAEHLTE Knopf ist markiert, die anderen nicht (14.09.2026).
        //    Kaeuferauswertung: „unklar, ob die Auswahl angekommen ist". Der
        //    Zustand kommt immer aus dem <select> der Zeile, nie aus dem Klick:
        //    Horizon baut die Kaufbox bei jedem Variantenwechsel neu auf, und
        //    die Bruecke von Sternifys Feldern setzt das Select ohne Klick.
        // ⛔ Die frueheren Fassungen (Knopftext nur mit dem Gewicht am Handy,
        //    volle Zeile am Desktop) sind mit dem Dialog weggefallen.
        this.groessenKnopfZeigen = () => {
          this.querySelectorAll('.kkbb__feld--groessen').forEach((feld) => {
            const sel = feld.querySelector('select[data-teil="groesse"]');
            if (!sel) return;
            feld.querySelectorAll('.kkbb__groesse').forEach((knopf) => {
              const an = knopf.dataset.groesse === sel.value;
              if (knopf.getAttribute('aria-pressed') !== String(an)) {
                knopf.setAttribute('aria-pressed', an ? 'true' : 'false');
              }
            });
          });
        };

        // 🔴 Die Ersparniszeile hat zwei Textformen — auf dem Handy „−15 %", auf
        //    dem Desktop die ganze Zeile. Die Form wird in zeichnen() aus
        //    `this.schmal.matches` bestimmt. Ohne diesen Listener bliebe nach
        //    einer Geraetedrehung die Form des zuletzt gerenderten Zustands
        //    stehen, also die lange Zeile in einem 96-px-Chip.
        this.beiBreite = () => this.zeichnen();
        this.schmal.addEventListener('change', this.beiBreite);
        this.sehrSchmal.addEventListener('change', this.beiBreite);

        this.preise = {};
        try {
          const ps = document.querySelector('[type="application/json"][data-kk-preise]');
          if (ps) {
            // Tabelle liefert je Variante [Preis, Vergleichspreis]. Aeltere
            // Faelle mit blanker Zahl bleiben lesbar, damit ein halber Push
            // nichts zerlegt.
            const roh = JSON.parse(ps.textContent);
            this.vergleich = {};
            for (const [id, wert] of Object.entries(roh)) {
              if (Array.isArray(wert)) {
                this.preise[id] = wert[0];
                this.vergleich[id] = wert[1] || 0;
              } else {
                this.preise[id] = wert;
                this.vergleich[id] = 0;
              }
            }
          }
        } catch (e) {}

        // 💶 Folgekoerbe (26.09.2026): versteckte Produkte fuer den zweiten und dritten Korb mit eigenem
        //    Festpreis (Inhaber: „2er 5er billiger und dann der 3. nochmal 5er billiger als der 2.“).
        //    `this.folge[2|3] = { name, karte: {groesse||farbe: id}, preise: {id: [preis, vergleich]} }`.
        //    Ihre Preise kommen in dieselbe Tabelle wie die des Hauptprodukts; zeichnen() und der Kauf
        //    lesen dann ab Zeile 2 automatisch die richtige Variante und den richtigen Preis.
        this.folge = {};
        try {
          const fs = (this.closest('.kkbb') || document).querySelector('[data-kk-folge]');
          if (fs) this.folge = JSON.parse(fs.textContent) || {};
        } catch (e) { this.folge = {}; }
        this.vergleich = this.vergleich || {};
        Object.keys(this.folge).forEach((z) => {
          const tab = (this.folge[z] && this.folge[z].preise) || {};
          for (const [id, wert] of Object.entries(tab)) {
            this.preise[id] = Array.isArray(wert) ? wert[0] : wert;
            this.vergleich[id] = Array.isArray(wert) ? (wert[1] || 0) : 0;
          }
        });

        // Erst hier: `groessenBeschriften()` braucht `this.karte` UND
        // `this.preise`. Vor dem Aufbau der Tabelle faellt der Preis still weg.
        this.groessenBeschriften();

        this.radios.forEach((r) =>
          r.addEventListener('change', () => {
            // v35 (24.09.2026), Inhaber: „wenn man erst auf 2. korb klickt dann zurück auf einen wechselt
            // kann man nicht wieder 2 auswählen". Wer nach „Zweiter Korb" die erste Karte antippt, wechselt
            // ueber das Radio und nicht ueber stufeWechseln(); kkUpsell.offen und kkbb__wrap--popup-offen
            // blieben stehen und versteckten die Zeile „+ Zweiter Korb". Der Zustand folgt jetzt der Stufe.
            this.upsellZustand(Number(r.value) || 1);
            this.bestaetigungLeeren();
            this.mengeSetzen(Number(r.value));
            this.zeichnen();
            this.auswahlZeigen();
            // 🔴 KEIN automatisches Scrollen (10.09.2026). Inhaber:
            //    "immer wenn ich auf die korb auswahl druecke egal ob 1 2 oder 3
            //    scrollt der automatisch runter, so scrollt man weg von der
            //    groessen und farbauswahl".
            // ⛔ Die Gegenregel vom 01.09.2026 ("soll leicht runterscrollen,
            //    dass man den warenkorb knopf sieht") ist damit aufgehoben.
            // 🔑 Sein Einwand ist der staerkere, und der Grund ist baulich:
            //    Dieser Klick KLAPPT die Groessen- und Farbfelder AUF. Direkt
            //    danach nach unten zu scrollen schiebt genau die Felder aus dem
            //    Bild, die der Klick gerade erzeugt hat.
          })
        );

        // Zeile #1 folgt der Hauptauswahl und umgekehrt — sonst stehen zwei
        // Stellen fuer dieselbe Entscheidung nebeneinander und widersprechen sich.
        this.querySelectorAll('.kkbb__auswahl select').forEach((s) =>
          s.addEventListener('change', () => {
            // Eine Bestaetigung vom letzten Kauf gilt fuer die alte Auswahl.
            // ⚠️ Hier, nicht nur in beiVariante(): Auf der Sternify-Seite gibt
            //    es keinen Horizon-Variantenwaehler mehr, `shopify:product:select`
            //    feuert dort nicht. Am 14.09.2026 gemessen: Groesse gewechselt,
            //    Box blieb stehen.
            this.bestaetigungLeeren();
            if (s.dataset.zeile === '1') this.hauptAusZeileEins();
            // Der Knopf traegt den Text der Wahl -- nach jedem Wechsel neu.
            if (this.groessenKnopfZeigen) this.groessenKnopfZeigen();
            // 🎨 Die grosse Galerie springt auf die gewaehlte Farbe.
            //    Nur `farbe`, nicht `g-farbe`: Die Geschenkmatte hat ihre
            //    eigene Farbe und darf die Galerie des Korbs nicht bewegen.
            if (s.dataset.teil === 'farbe') this.galerieZurFarbe(s.value);
            // 🎉 Die Set-Matte gilt einmal je Bestellung, ihre Zeilen stehen
            //    aber in JEDEM Stufenkasten (nur der gewaehlte ist sichtbar).
            //    Damit Stufe 1 und Stufe 2 dieselbe Matte meinen, wird jede
            //    Aenderung an einem g-Feld in die Geschwister gespiegelt --
            //    ohne change-Ereignis, sonst spiegelt es sich endlos.
            if ((s.dataset.teil || '').indexOf('g-') === 0) {
              this.querySelectorAll('.kkbb__auswahl select[data-teil="' + s.dataset.teil + '"][data-gzeile="' + (s.dataset.gzeile || '1') + '"]').forEach((o) => {
                if (o !== s && o.value !== s.value) o.value = s.value;
              });
              this.geschenkZeigen();
            }
            // 🔴 Die verdeckten, noch nie geoeffneten Stufen spiegeln die sichtbare Auswahl
            //    (18.09.2026, Inhaber: „Warum steht da nen niedrigerer preis beim nächsten korb
            //    wenn ich aber nen größeren korb wähle"): Stufe 2 rechnete noch mit S + S, waehrend
            //    oben L gewaehlt war, und „Zweiter Korb für 31,97 €" stand unter dem groesseren
            //    Korb. Jetzt: Zeile r der verdeckten Stufe = Zeile min(r, n) der sichtbaren.
            if ((s.dataset.teil || '').indexOf('g-') !== 0) this.verdeckteSpiegeln();
            // 🔴 JEDE Zeile aendert die Summe, nicht nur die erste. Ohne diesen
            //    Ruf blieb der Preis auf dem Wert von Zeile #1 stehen: S + L
            //    zeigte 97,44 €, die Kasse nahm 104,94 €. Vom Inhaber gefunden.
            this.zeichnen();
          })
        );

        // Ausgangsstand der Hauptauswahl merken. Ohne den kann spaeter nicht
        // unterschieden werden, WELCHE Dimension sich geaendert hat.
        // 🔴 Die KLEINE Groesse ist vorgewaehlt (14.09.2026, Inhaber: „standardmäßig
        //    soll der kleine korb ausgewählt sein"). Das ist Shopifys erste
        //    Variante; die Vorauswahl auf M vom 10.09. ist damit aufgehoben.
        //    Der Block bleibt, damit Preis und Knopf beim Aufbau sofort auf
        //    der ersten Groesse stehen (`this.basis` aus `id1`, siehe unten).
        // ⚠️ Nur bei DREI Groessen. Bei zweien gibt es kein „M".
        // ⛔ Und nur, wenn die Adresse keine Variante vorgibt: Wer ueber einen
        //    Link mit `?variant=` kommt, hat seine Wahl schon getroffen.
        // 🔑 Das Flag am `window` ist Pflicht, nicht Vorsicht: Horizon baut die
        //    Kaufbox bei jedem Variantenwechsel neu auf, `connectedCallback`
        //    laeuft dann erneut — ohne Flag setzte sich die Auswahl bei jedem
        //    Klick auf S wieder auf M zurueck.
        if (!window.kkGroesseVorgewaehlt && !/[?&]variant=/.test(location.search)) {
          window.kkGroesseVorgewaehlt = true;
          const ersteZeile = this.querySelector('select[data-teil="groesse"][data-zeile="1"]');
          if (ersteZeile && ersteZeile.options.length === 3 && ersteZeile.selectedIndex === 0) {
            // 🔴 ALLE Zeilen, nicht nur die erste (10.09.2026).
            //    Vorher stand nur Zeile 1 der ersten Stufe auf M. Wer auf
            //    "2 Koerbe" klickte, sah dort zweimal S -- und der Preis fiel
            //    von 110,42 auf 101,92 zurueck, also genau der Sprung nach
            //    unten, den der Inhaber als Sprung nach oben gemeldet hatte.
            // ⚠️ `g-groesse` faellt heraus: Die Geschenkzeile hat einen eigenen
            //    Teilnamen und eigene Werte.
            this.querySelectorAll('select[data-teil="groesse"]').forEach((sz) => {
              // Seit 14.09.2026 bleibt es bei der ersten Groesse (S); vorher stand hier
              // `selectedIndex = 1` fuer M. Der Durchlauf bleibt, damit ein spaeterer
              // Wunsch nach einer anderen Vorauswahl genau eine Zeile ist.
              if (sz.options.length === 3 && sz.selectedIndex !== 0) sz.selectedIndex = 0;
            });
            // ⚠️ Der Knopf muss MIT. `groessenBeschriften()` laeuft beim Aufbau
            //    und damit VOR dieser Vorauswahl -- ohne diesen Ruf zeigte der
            //    Knopf weiter S, waehrend Formular und Preis schon auf M
            //    standen. Am 10.09.2026 genau so gemessen.
            if (this.groessenKnopfZeigen) this.groessenKnopfZeigen();

            // 🔴 Den Preis SOFORT auf die vorgewaehlte Groesse ziehen
            //    (10.09.2026, Inhaber: „es muss schneller sein, dass M
            //    vorausgewaehlt ist, man sieht erst den kleineren preis und
            //    sieht dann wie er hochgeht").
            // 🔑 `zeichnen()` rechnet mit `this.basis`, und das kam
            //    bisher aus dem FORMULAR -- das schreibt aber Horizon, und
            //    zwar erst nach dem Variantenwechsel. Bis dahin steht dort S,
            //    und der erste Durchlauf zeichnet 59,95 statt 64,95.
            //    `this.preise` und `this.karte` sind hier laengst fertig
            //    aufgebaut, es fehlte nur der Griff danach.
            const farbe1 = this.querySelector('select[data-teil="farbe"][data-zeile="1"]');
            const id1 = this.karte[ersteZeile.value + '||' + (farbe1 ? farbe1.value : '')];
            if (id1 && this.preise[String(id1)]) {
              this.varianteId = String(id1);
              this.basis = this.preise[String(id1)];
            }

            // ⚠️ Den Variantenwechsel sofort anstossen, nicht erst nach 60 ms.
            //    Der spaete Ruf bleibt als Netz: Hat Horizon die Kaufbox noch
            //    nicht gebaut, findet der fruehe keine Radios und tut nichts.
            //    Ein zweiter Wechsel auf dieselbe Variante ist folgenlos, es
            //    wird nur angeklickt, was noch nicht `checked` ist.
            try { this.hauptAusZeileEins(); } catch (e) {}
            setTimeout(() => {
              try { this.hauptAusZeileEins(); } catch (e) {}
              if (this.groessenKnopfZeigen) this.groessenKnopfZeigen();
            }, 60);
          }
        }

        this.letzteHaupt = this.hauptFelder();

        // 🔑 Ein echter Griff an die Hauptauswahl hebt die Sperre sofort auf.
        //    Ohne das haengt die Weitergabe an einem Zeitfenster: Wer Zeile #1
        //    aendert und gleich danach oben die Groesse antippt, bekaeme die
        //    Aenderung sonst nicht in alle Zeilen. Am Dokument lauschen, weil
        //    Horizon die Kaufbox bei jedem Wechsel neu einhaengt.
        this.beiHauptKlick = (ev) => {
          // ⛔ NICHT beim eigenen Klick. `hauptAusZeileEins()` tippt die
          //    Hauptauswahl selbst an — wuerde der als „echter Griff" zaehlen,
          //    haette die Sperre nie eine Wirkung.
          if (this.selbstKlick) return;
          if (!ev.target || !ev.target.closest) return;
          if (ev.target.closest('.kkbb')) return;
          if (ev.target.closest('.product-details variant-picker, .product-details .variant-option')) {
            this.vonZeileEins = false;
            clearTimeout(this.zeileEinsFrei);
          }
        };
        document.addEventListener('click', this.beiHauptKlick, { capture: true });

        // 🎨 Klick auf einen Bildknopf -> das versteckte <select> setzen und
        //    `change` ausloesen. Danach laeuft alles Weitere unveraendert:
        //    Zeile #1 zieht die Hauptauswahl nach, `zeichnen()` rechnet neu.
        // ⚠️ Ein Listener am Wurzelelement statt je Knopf: Horizon baut die
        //    Kaufbox bei jedem Variantenwechsel neu auf; einzeln gebundene
        //    Listener waeren danach weg.
        // 🎨 Farbe -> Bild. Aus denselben Karten gelesen, die im Pop-up stehen —
        //    eine Quelle, keine zweite Tabelle, die auseinanderlaufen koennte.
        // 🔴 Nur gesetzt, wenn das Produkt genau eine Variante hat.
        this.einzelvariante = this.dataset.einzelvariante || null;

        // 🎨 Farbe -> Bild. Seit dem 14.09.2026 aus den Kacheln in der Auswahl
        //    gelesen (vorher aus den Karten des Pop-ups): eine Quelle, keine
        //    zweite Tabelle, die auseinanderlaufen koennte.
        this.farbtabelle = {};
        const kkWurzel = this.closest('.kkbb');
        this.querySelectorAll('.kkbb__farbe[data-farbe]').forEach((k) => {
          const img = k.querySelector('img');
          if (img && !this.farbtabelle[k.dataset.farbe]) this.farbtabelle[k.dataset.farbe] = img.getAttribute('src');
        });
        this.farbbild = (wert) => this.farbtabelle[wert] || '';

        // 🎨 Klick auf eine Farbkachel setzt das versteckte <select> und loest
        //    `change` aus (14.09.2026, vorher Pop-up). Danach laeuft alles
        //    Weitere unveraendert: Zeile #1 zieht die Hauptauswahl nach,
        //    `zeichnen()` rechnet neu, die Galerie springt zur Farbe.
        // ⚠️ EIN Listener am Dokument statt je Knopf: Horizon baut die Kaufbox
        //    bei jedem Variantenwechsel neu auf; einzeln gebundene Listener
        //    waeren danach weg.
        this.beiFarbe = (ev) => {
          const ziel = ev.target && ev.target.closest ? ev.target : null;
          if (!ziel) return;
          const kachel = ziel.closest('.kkbb__farbe');
          if (!kachel || !this.contains(kachel)) return;
          ev.preventDefault();
          const feld = kachel.closest('.kkbb__feld--farbe');
          const wahl = feld ? feld.querySelector('select[data-teil="farbe"]') : null;
          if (!wahl) return;
          if (wahl.value !== kachel.dataset.farbe) {
            wahl.value = kachel.dataset.farbe;
            wahl.dispatchEvent(new Event('change', { bubbles: true }));
          }
          this.punkteFaerben();
        };
        document.addEventListener('click', this.beiFarbe);

        // 🔴 ZWEI Dialoge fuer das Geschenk (10.09.2026, Inhaberanweisung:
        //    „2 einzelne so pop ups nicht beides in einem!"). Der bestehende
        //    Groessendialog des Hauptprodukts kaeme nicht in Frage: Er zeigt
        //    die Groessen des Korbs, nicht die der Matte.
        this.geschenkdialog = kkWurzel ? kkWurzel.querySelector('[data-geschenkdialog]') : null;
        this.geschenkGroessendialog = kkWurzel ? kkWurzel.querySelector('[data-geschenk-groessendialog]') : null;
        this.offeneGeschenkzeile = null;

        // Merkt sich, welche Geschenkzeile den Dialog geoeffnet hat. Bei zwei
        // Gratismatten (Stufe 3) gibt es zwei Zeilen mit eigener Wahl.
        const zeileMerken = (oeffner) => {
          this.offeneGeschenkzeile = oeffner.closest('.kkbb__zeile--geschenk');
          return this.offeneGeschenkzeile;
        };

        this.beiGeschenk = (ev) => {
          const ziel = ev.target && ev.target.closest ? ev.target : null;
          if (!ziel) return;

          // ── Farbe oeffnen
          const fOeffner = ziel.closest('[data-geschenkwahl]');
          if (fOeffner && this.contains(fOeffner) && this.geschenkdialog) {
            ev.preventDefault();
            const zeile = zeileMerken(fOeffner);
            const fw = zeile ? zeile.querySelector('select[data-teil="g-farbe"]') : null;
            this.geschenkdialog.querySelectorAll('.kkbb__farbkarte').forEach((k) => {
              k.setAttribute('aria-pressed', fw && k.dataset.gFarbe === fw.value ? 'true' : 'false');
            });
            if (!this.geschenkdialog.open) this.geschenkdialog.showModal();
            return;
          }

          // ── Groesse oeffnen
          const gOeffner = ziel.closest('[data-geschenk-groessenwahl]');
          if (gOeffner && this.contains(gOeffner) && this.geschenkGroessendialog) {
            ev.preventDefault();
            const zeile = zeileMerken(gOeffner);
            const gw = zeile ? zeile.querySelector('select[data-teil="g-groesse"]') : null;
            this.geschenkGroessendialog.querySelectorAll('.kkbb__groessenkarte').forEach((k) => {
              k.setAttribute('aria-pressed', gw && k.dataset.gGroesse === gw.value ? 'true' : 'false');
            });
            if (!this.geschenkGroessendialog.open) this.geschenkGroessendialog.showModal();
            return;
          }

          const zeile = this.offeneGeschenkzeile;

          // ── Farbe waehlen
          if (this.geschenkdialog && this.geschenkdialog.contains(ziel)) {
            const karte = ziel.closest('[data-g-farbe]');
            if (karte && zeile) {
              ev.preventDefault();
              const fw = zeile.querySelector('select[data-teil="g-farbe"]');
              if (fw && fw.value !== karte.dataset.gFarbe) {
                fw.value = karte.dataset.gFarbe;
                fw.dispatchEvent(new Event('change', { bubbles: true }));
              }
              this.geschenkdialog.querySelectorAll('.kkbb__farbkarte').forEach((k) => {
                k.setAttribute('aria-pressed', k === karte ? 'true' : 'false');
              });
              this.geschenkZeigen();
              // 🔴 Schliesst jetzt. Inhaber, 10.09.2026: „wenn man raufklickt
              //    soll man zurueck ins menue gelangen und nicht bei der
              //    auswahl bleiben". Die frueher hier stehende Begruendung,
              //    die Farbe duerfe nicht schliessen, weil sonst der Dialog
              //    fuer die Groesse erneut geoeffnet werden muesse, ist mit
              //    den zwei getrennten Fenstern hinfaellig und geloescht.
              this.geschenkdialog.close();
              return;
            }
            if (ziel.closest('[data-geschenkdialog-zu]')) {
              ev.preventDefault();
              this.geschenkdialog.close();
            }
            return;
          }

          // ── Groesse waehlen
          if (this.geschenkGroessendialog && this.geschenkGroessendialog.contains(ziel)) {
            const karte = ziel.closest('[data-g-groesse]');
            if (karte && zeile) {
              ev.preventDefault();
              const gw = zeile.querySelector('select[data-teil="g-groesse"]');
              if (gw && gw.value !== karte.dataset.gGroesse) {
                gw.value = karte.dataset.gGroesse;
                gw.dispatchEvent(new Event('change', { bubbles: true }));
              }
              this.geschenkGroessendialog.querySelectorAll('.kkbb__groessenkarte').forEach((k) => {
                k.setAttribute('aria-pressed', k === karte ? 'true' : 'false');
              });
              this.geschenkZeigen();
              this.geschenkGroessendialog.close();
              return;
            }
            if (ziel.closest('[data-geschenk-groessendialog-zu]')) {
              ev.preventDefault();
              this.geschenkGroessendialog.close();
            }
          }
        };
        document.addEventListener('click', this.beiGeschenk);

        // 🔴 Groesse per Knopf (14.09.2026). Vorher (10.09. bis 14.09.) ein
        //    Dialog nach dem Muster der Farbe; Kaeufer haben ihn mehrfach
        //    geoeffnet und die Darstellung „verwirrend" genannt.
        // ⚠️ EIN Listener am Dokument, wie bei der Farbe: Horizon ersetzt die
        //    Kaufbox laufend, ein Listener am Knopf waere nach dem ersten
        //    Variantenwechsel weg.
        // 🔑 Der Knopf setzt NUR den Wert des unsichtbaren <select> und feuert
        //    `change`. Alles Weitere (Variante, Preis, Galerie, Kaufknopf,
        //    Markierung) haengt am Select und laeuft wie bisher.
        this.beiGroesse = (ev) => {
          const ziel = ev.target && ev.target.closest ? ev.target : null;
          if (!ziel) return;
          const knopf = ziel.closest('.kkbb__groesse');
          if (!knopf || !this.contains(knopf)) return;
          ev.preventDefault();
          const feld = knopf.closest('.kkbb__feld--groessen');
          const sel = feld ? feld.querySelector('select[data-teil="groesse"]') : null;
          if (!sel) return;
          if (sel.value !== knopf.dataset.groesse) {
            sel.value = knopf.dataset.groesse;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
          }
          this.groessenKnopfZeigen();
        };
        document.addEventListener('click', this.beiGroesse);

        // Klick auf den Hintergrund schliesst. Bei <dialog> trifft dieser Klick
        // das Dialogelement selbst, nicht seinen Inhalt.

        this.auswahlZeigen();

        this.preisNeuLesen();
        this.zeichnen();
        this.anwenden();

        // Upsell als Pop-up (11.09.2026). Muss NACH der M-Vorauswahl und nach
        // zeichnen() laufen: Die gemerkten Werte sind der Stand nach dem Laden,
        // erst eine Abweichung davon gilt als Wahl des Kunden.
        this.upsellPopupEinrichten();
        this.setEinrichten();

        // Horizon rendert die Kaufbox nach jedem Variantenwechsel neu. Ein einmal
        // geschriebener Preis verschwindet dabei — deshalb beobachten statt hoffen.
        // ⚠️ setTimeout(…, 30) statt requestAnimationFrame: rAF feuert, bevor
        //    Horizon das ersetzte HTML eingehaengt hat, und schreibt ins alte DOM.
        // ⛔ KEIN takeRecords(). Es sollte die eigenen Schreibvorgaenge aus der
        //    Schlange werfen, hat aber genau die Meldung verschluckt, die den
        //    Nachzug ausloesen musste: `basis` stand auf 6995, die Anzeige auf
        //    den S-Werten. Gegen die Endlosschleife hilft stattdessen, dass
        //    `zeichnen()` nur bei echter Aenderung schreibt.
        // ⛔ NICHT `.product-details` beobachten. Gemessen am 15.08.2026: Horizon
        //    ersetzt diesen Teilbaum beim Variantenwechsel, der beobachtete Knoten
        //    haengt danach im Nichts und meldet nichts mehr. Der Preis blieb auf
        //    5995 stehen, obwohl das Formular schon die M-Variante trug.
        //    `document.body` ueberlebt jeden Austausch.
        if ('MutationObserver' in window) {
          this.beobachter = new MutationObserver(() => {
            clearTimeout(this.nachzug);
            // Tempo (12.09.2026): 150 statt 30 ms, sonst zieht jeder Render-Schub der
            // Apps beim Laden ein Dutzend Mal nach (zeichnen/geld im CPU-Profil).
            this.nachzug = setTimeout(() => this.nachziehen(), 150);
          });
          this.beobachter.observe(document.body, { childList: true, subtree: true });
        }

        // Horizons quantity-selector initialisiert spaeter und setzt das Feld zurueck.
        // Deshalb mehrfach nachziehen und zusaetzlich unmittelbar vor dem Absenden.
        [0, 120, 400, 1200].forEach((ms) => setTimeout(() => this.anwenden(), ms));

        // Am Dokument lauschen statt am Formular: Horizon tauscht das Formular beim
        // Variantenwechsel gegen frisch gerendertes HTML aus, dabei gingen Listener
        // am alten Element verloren.
        this.beiSubmit = (ev) => {
          // ⚠️ Waehrend des zweiten, selbst ausgeloesten Klicks NICHT nachziehen.
          //    Sonst setzt anwenden() die Menge wieder auf die Stufe, und die
          //    erste Zeile landet n-mal im Warenkorb statt einmal — gemessen:
          //    2x Kaffeebraun + 1x Gruen statt 1 + 1.
          if (this.laeuft) return;
          const ziel = ev.target;
          if (!ziel || !ziel.closest) return;
          if (ev.type === 'submit') {
            if (!ziel.matches('form[action*="/cart/add"]')) return;
          } else if (!ziel.closest('[name="add"], .add-to-cart-button, button[type="submit"]')) {
            return;
          }
          this.anwenden();
        };
        document.addEventListener('submit', this.beiSubmit, { capture: true });
        document.addEventListener('click', this.beiSubmit, { capture: true });

        // Ab zwei Koerben kann jede Zeile eine andere Variante tragen. Alle
        // Varianten gehen deshalb in EINER Anfrage an Shopify. Erst wenn sowohl
        // /cart/add.js als auch die anschliessende Warenkorb-Antwort gueltig sind,
        // wird Horizons Warenkorb-Ereignis ausgeloest und der Drawer aktualisiert.
        this.beiKauf = async (ev) => {
          const ziel = ev.target;
          if (!ziel || !ziel.closest) return;

          const f = this.formular();
          if (!f) return;

          let knopf = null;
          if (ev.type === 'submit') {
            if (!ziel.matches('form[action*="/cart/add"]') || ziel !== f) return;
            knopf =
              ev.submitter && ev.submitter.closest
                ? ev.submitter.closest('[name="add"], .add-to-cart-button, .st_pi-atc')
                : f.querySelector('[name="add"], .add-to-cart-button, .st_pi-atc');
          } else {
            knopf = ziel.closest('[name="add"], .add-to-cart-button, .st_pi-atc');
            if (!knopf || knopf.closest('.kk-leiste__eigen')) return;
            if (knopf.closest('form[action*="/cart/add"]') !== f) return;
          }

          // Auch ein zweiter Klick oder Submit waehrend der Anfrage darf nicht
          // in Horizons normalen Einzelartikel-Weg durchfallen.
          if (this.laeuft) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            return;
          }

          const n = Number(this.querySelector('.kkbb__radio:checked')?.value || 1);

          // Bei EINEM Korb faellt der Kauf in Horizons normalen Weg, und dieser
          // Handler laeuft gar nicht. Das ist richtig so: Eine einzelne Variante
          // braucht keine eigene Artikelliste.
          // 🎉 AUSSER es haengt ein Geschenk an der ersten Stufe (Herbst-Set,
          //    11.09.2026): Dann muss auch der Einzelkorb ueber diese Liste
          //    gehen, sonst landet der Korb im Warenkorb und das versprochene
          //    Fummelbrett nicht. Gemessen vor dem Umbau: `n < 2` hat den Weg
          //    hier still abgebrochen, das Geschenk kam nie.
          const geschenkeHier = this.geschenkIds ? this.geschenkIds(n) : [];
          if (n < 2 && !geschenkeHier.length) return;

          ev.preventDefault();
          ev.stopImmediatePropagation();

          const ids = this.zeilenIds(n);
          if (ids.length !== n) {
            this.fehlerZeigen('Bitte wähle für jeden Korb eine verfügbare Größe und Farbe.');
            return;
          }

          // Gleiche Varianten zusammenfassen. So bleibt die Gesamtmenge auch
          // dann exakt, wenn zwei oder drei Koerbe identisch konfiguriert sind.
          const mengen = new Map();
          ids.forEach((id) => mengen.set(String(id), (mengen.get(String(id)) || 0) + 1));
          const artikel = Array.from(mengen, ([id, quantity]) => ({ id, quantity }));
          // 💶 Folgekoerbe (26.09.2026): Hauptkorb oben, zweiter und dritter darunter. Shopify zeigt die zuletzt
          //    gelegte Zeile zuoberst, also kommen die Folgekoerbe zuerst (dritter vor zweitem) in die Anfrage.
          const rang = (id) => {
            for (const z of Object.keys(this.folge || {})) {
              if (Object.values((this.folge[z] && this.folge[z].karte) || {}).map(String).includes(String(id))) return Number(z);
            }
            return 1;
          };
          artikel.sort((a, b) => rang(b.id) - rang(a.id));

          // 🔴 Das Geschenk als EIGENE Warenkorbzeile zu 0,00 EUR (10.09.2026).
          //    Kein Rabatt beteiligt: Die Zeile kostet nichts, weil die Variante
          //    nichts kostet. Deshalb beruehrt sie den Mengenrabatt auf die
          //    Koerbe nicht -- im Warenkorb gemessen: 2 Koerbe 110,42 EUR MIT
          //    den 15 %, Matte 0,00 EUR daneben.
          // ⚠️ Gleiche Geschenkvarianten zusammenfassen: Wer zweimal dieselbe
          //    Farbe und Groesse waehlt, bekommt EINE Zeile mit Menge 2.
          const gMengen = new Map();
          (this.geschenkIds ? this.geschenkIds(n) : []).forEach((id) => {
            gMengen.set(id, (gMengen.get(id) || 0) + 1);
          });
          // 🔴 Das Geschenk kommt VOR den Korb in die Liste (14.09.2026).
          //    Shopify zeigt im Warenkorb die zuletzt gelegte Zeile ZUOBERST,
          //    und innerhalb einer Anfrage gilt das letzte Element als zuletzt
          //    gelegt. Mit dem Korb vorn stand in der Schublade das
          //    Gratis-Fummelbrett „0,00 €" ganz oben und der gekaufte Korb
          //    darunter; wer nur die erste Zeile las, sah nicht, was er
          //    gerade gekauft hatte. Gemessen am 14.09.2026, live, 412 px.
          gMengen.forEach((menge, id) => {
            artikel.unshift({ id: id, quantity: menge, __geschenk: true });
          });

          const formularDaten = new FormData(f);
          const eigenschaften = {};
          for (const [name, value] of formularDaten.entries()) {
            const treffer = name.match(/^properties\[(.+)\]$/);
            if (treffer && typeof value === 'string' && value !== '') eigenschaften[treffer[1]] = value;
          }
          const hatEigenschaften = Object.keys(eigenschaften).length > 0;
          const verkaufsplan = formularDaten.get('selling_plan');
          artikel.forEach((item) => {
            // ⚠️ Das Geschenk bekommt die Formulareigenschaften NICHT. Sie
            //    gehoeren zum Korb, und eine Gravur oder Notiz am Geschenk
            //    waere eine Zusage, die niemand eingeloest hat.
            if (item.__geschenk) {
              delete item.__geschenk;
              item.properties = { 'Geschenk': 'Gratis zur Bestellung' };
              return;
            }
            if (hatEigenschaften) item.properties = { ...eigenschaften };
            const folge = this.folgeName(item.id);
            if (folge) item.properties = { ...(item.properties || {}), Angebot: folge };
            if (typeof verkaufsplan === 'string' && verkaufsplan !== '') item.selling_plan = verkaufsplan;
          });

          const abschnitte = [
            ...new Set(
              Array.from(document.querySelectorAll('cart-items-component[data-section-id]'))
                .map((element) => element.dataset.sectionId)
                .filter(Boolean)
            ),
          ].slice(0, 4);
          const anfrage = { items: artikel };
          // Sternify renders from its cart adapter; do not ask Shopify to render
          // the hidden Horizon drawer in the add response as well.
          if (abschnitte.length && !window._sternifyCartDrawerInitialized) {
            anfrage.sections = abschnitte.join(',');
            anfrage.sections_url = window.location.pathname;
          }
          // ⚡ v37 (25.09.2026): den ganzen Warenkorb als JSON-Sektion gleich mitliefern lassen
          //    (sections/kk-warenkorb-json.liquid), statt danach cart.json nachzuladen.
          anfrage.sections = anfrage.sections ? anfrage.sections + ',kk-warenkorb-json' : 'kk-warenkorb-json';
          if (!anfrage.sections_url) anfrage.sections_url = window.location.pathname;

          const warDeaktiviert = Boolean(knopf?.disabled);
          this.laeuft = true;
          // Give feedback before the async event-module import or network work.
          window.KKCartTempo?.showAdding();
          this.fehlerLeeren();
          this.bestaetigungLeeren();
          if (knopf) {
            knopf.disabled = true;
            knopf.setAttribute('aria-busy', 'true');
          }
          // 🔴 Der Tipp wird SOFORT beantwortet (14.09.2026). Kaeuferauswertung:
          //    Fuenf Kaeufer sahen nach dem Kaufklick „nichts" oder eine leere
          //    Schublade, tippten ein zweites Mal (doppelte Artikel) oder
          //    oeffneten das Warenkorb-Symbol mehrfach. Zwischen Klick und
          //    offener Schublade liegen drei Anfragen (add.js, cart.json,
          //    Sternifys Neuaufbau), am Handy gern zwei Sekunden, und der Knopf
          //    sah in der Zeit aus wie vorher. Jetzt sagt er, dass er arbeitet.
          this.knopfStatus(knopf, 'laeuft');

          // ⚡ v37 (25.09.2026), Inhaber: „es dauert viel zu lange, bis der Warenkorb geöffnet wird".
          //    Die Schublade geht SOFORT auf und zeigt „Wird in den Warenkorb gelegt …", bis der
          //    Neuaufbau da ist. Horizons cart-drawer.js oeffnet nach dem Hinzufuegen nur, wenn sie
          //    noch zu ist, deshalb faehrt sie nicht doppelt herein. Auf /cart bleibt alles wie es war.
          const schublade = document.getElementById('cart-drawer');
          const schubladeFrueh = Boolean(
            schublade && typeof schublade.open === 'function' && !document.querySelector('main[data-template="cart"]')
          );
          // ⚡ v40 (26.09.2026): Ladezustand ueber assets/kk-warenkorb.js (window.kkLaden). Die Vorschau zeigt
          //    die gewaehlten Koerbe sofort in der Schublade und blendet am Ende ueber. Ohne das Skript wie bisher.
          const kkLaden = window.kkLaden;
          const ladenAus = (sofort) => {
            if (!schublade) return;
            if (kkLaden) kkLaden.aus(schublade, sofort);
            else schublade.removeAttribute('data-kk-laedt');
          };
          if (schubladeFrueh) {
            if (kkLaden) {
              kkLaden.an(schublade, artikel.map((a) => ({ id: a.id, quantity: a.quantity, properties: a.properties })));
            } else {
              schublade.setAttribute('data-kk-laedt', '');
            }
            if (!schublade.isOpen) {
              try { schublade.open(); } catch (e) { ladenAus(true); }
            }
          }

          let ereignisse = null;
          let hinzugefuegt = false;
          try {
            // Vor der Warenkorb-Mutation laden: Wenn das Theme-Ereignismodul
            // fehlt, wird nichts hinzugefuegt, das anschliessend unsichtbar bliebe.
            // window.kkEvents kommt aus dem Inline-Modul in snippets/cart-drawer.liquid;
            // Shopifys Minifizierer kann ein import() in Assets zu require() umschreiben.
            ereignisse = window.kkEvents || (await import('@shopify/events'));

            const addUrl =
              typeof Theme !== 'undefined' && Theme.routes?.cart_add_url
                ? Theme.routes.cart_add_url
                : '/cart/add.js';
            const antwort = await fetch(addUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
              credentials: 'same-origin',
              body: JSON.stringify(anfrage),
            });
            const antwortText = await antwort.text();
            let ergebnis;
            try {
              ergebnis = JSON.parse(antwortText);
            } catch (fehler) {
              throw new Error('Der Warenkorb hat eine ungültige Serverantwort geliefert (HTTP ' + antwort.status + ').');
            }

            if (!antwort.ok || !ergebnis || ergebnis.status || ergebnis.errors) {
              throw new Error(this.warenkorbFehler(ergebnis, antwort.status));
            }
            hinzugefuegt = true;

            let warenkorb = null;
            const jsonSektion = ergebnis.sections && ergebnis.sections['kk-warenkorb-json'];
            if (typeof jsonSektion === 'string') {
              try {
                const roh = jsonSektion.slice(jsonSektion.indexOf('{'), jsonSektion.lastIndexOf('}') + 1);
                const gelesen = JSON.parse(roh);
                if (gelesen && Array.isArray(gelesen.items)) warenkorb = gelesen;
              } catch (e) {
                warenkorb = null;
              }
            }
            if (ergebnis.sections) delete ergebnis.sections['kk-warenkorb-json'];

            if (!warenkorb) {
              const cartUrl =
                typeof Theme !== 'undefined' && Theme.routes?.cart_url ? Theme.routes.cart_url + '.json' : '/cart.json';
              const cartAntwort = await fetch(cartUrl, {
                headers: { Accept: 'application/json' },
                credentials: 'same-origin',
              });
              const cartText = await cartAntwort.text();
              try {
                warenkorb = JSON.parse(cartText);
              } catch (fehler) {
                throw new Error('Die Auswahl wurde vollständig hinzugefügt, aber der Warenkorb konnte nicht gelesen werden. Bitte lade die Seite neu.');
              }
              if (!cartAntwort.ok || !warenkorb || !Array.isArray(warenkorb.items)) {
                throw new Error('Die Auswahl wurde vollständig hinzugefügt, aber der Warenkorb konnte nicht aktualisiert werden. Bitte lade die Seite neu.');
              }
            }

            const ergebnisVersprechen = Promise.resolve({
              cart: ereignisse.CartLinesUpdateEvent.createCartFromAjaxResponse(warenkorb),
              detail: {
                items: warenkorb.items,
                itemCount: warenkorb.item_count,
                productId: f.closest('product-form-component')?.dataset.productId,
                sections: ergebnis.sections,
                source: 'buybox-ladder',
                sourceId: this.id || '',
                didError: false,
              },
            });
            const warenkorbEreignis = new ereignisse.CartLinesUpdateEvent({
              action: 'add',
              context: 'product',
              lines: artikel.map((item) => ({ merchandiseId: String(item.id), quantity: item.quantity })),
              promise: ergebnisVersprechen,
            });

            this.fehlerLeeren();
            (this.isConnected ? this : document).dispatchEvent(warenkorbEreignis);
            if (schubladeFrueh) {
              let fertig = false;
              const beobachter = new MutationObserver(() => {
                if (fertig) return;
                fertig = true;
                beobachter.disconnect();
                // v40: gleich nach dem Umbau, der Hinweis blendet ueber (assets/kk-warenkorb.js, kkLaden.aus)
                ladenAus();
              });
              beobachter.observe(schublade, { childList: true, subtree: true, characterData: true });
              setTimeout(() => {
                if (fertig) return;
                fertig = true;
                beobachter.disconnect();
                ladenAus();
              }, 1500);
            }
            knopf?.closest('add-to-cart-component')?.animateAddToCart?.();
            // ✅ Bestaetigung: auf dem Knopf fuer drei Sekunden, unter dem Knopf
            //    bis zur naechsten Aenderung. Die Zeile bleibt auch dann, wenn
            //    die Schublade wieder zu ist, und sie nennt, WAS drin liegt.
            this.knopfStatus(knopf, 'fertig');
            this.bestaetigungZeigen(warenkorb, artikel);
          } catch (fehler) {
            if (!hinzugefuegt) window.KKCartTempo?.cancelAdding();
            if (schubladeFrueh) {
              ladenAus(true);
              if (!hinzugefuegt) {
                try { schublade.close(); } catch (e) {}
              }
            }
            const nachricht =
              hinzugefuegt
                ? fehler?.message ||
                  'Die Auswahl wurde vollständig hinzugefügt, aber die Warenkorb-Anzeige konnte nicht aktualisiert werden. Bitte lade die Seite neu.'
                : fehler?.message || 'Die Auswahl konnte nicht in den Warenkorb gelegt werden. Bitte versuche es erneut.';
            this.fehlerZeigen(nachricht);
            console.error('[buybox-ladder] Bundle konnte nicht verarbeitet werden:', fehler);

            if (ereignisse?.CartErrorEvent) {
              const fehlerEreignis = new ereignisse.CartErrorEvent({
                error: nachricht,
                code: hinzugefuegt ? 'SERVICE_UNAVAILABLE' : 'INVALID',
              });
              (this.isConnected ? this : document).dispatchEvent(fehlerEreignis);
            }
          } finally {
            this.laeuft = false;
            if (knopf) {
              knopf.removeAttribute('aria-busy');
              if (!warDeaktiviert) knopf.disabled = false;
              // Bei einem Fehler sofort zurueck auf den normalen Text; nach
              // Erfolg laeuft die Bestaetigung ihre drei Sekunden zu Ende.
              if (!hinzugefuegt) this.knopfStatus(knopf, '');
            }
            if (this.isConnected) this.anwenden();
          }
        };
        document.addEventListener('click', this.beiKauf, { capture: true });
        document.addEventListener('submit', this.beiKauf, { capture: true });

        // ⚠️ Verzoegert: `shopify:product:select` feuert beim Klick, das Formular
        //    traegt die neue Varianten-ID aber erst nach der Antwort. Sofort
        //    gelesen ergaebe der alte Preis.
        this.beiVariante = () => {
          // Eine Bestaetigung vom letzten Kauf gilt fuer die alte Auswahl.
          this.bestaetigungLeeren();
          // Gestaffelt statt einmalig: Horizon haengt das neue HTML je nach
          // Netzlaufzeit unterschiedlich spaet ein. Ein einzelner Schuss trifft
          // mal und mal nicht — gemessen: L gewaehlt, Anzeige blieb bei S.
          [30, 150, 400, 900].forEach((ms) => setTimeout(() => this.nachziehen(), ms));
          this.anwenden();
          this.hauptAufAlleZeilen();
        };
        // ⛔ 'variant:update' gibt es in diesem Theme nicht — der Listener war
        //    toter Code. Gemessen am 15.08.2026 durch Abhoeren von
        //    dispatchEvent beim Farbklick: Shopify sendet 'shopify:product:select'.
        //    Folgenlos war das nur, weil heute alle neun Varianten gleich viel
        //    kosten. Bei einem Aufpreis je Groesse haette die Staffel still
        //    mit dem alten Preis weitergerechnet.
        this.ereignisse = ['shopify:product:select', 'variant:update'];
        this.ereignisse.forEach((n) => document.addEventListener(n, this.beiVariante));
      }

      /* --- Upsell als Pop-up (11.09.2026) --------------------------------
         Inhaber: "mach mal so dass da nen pop up auftaucht wenn man farbe und
         groesse ausgewaehlt hat ... es soll nicht direkt dort stehen".
         🔑 Zustand am window, nicht am Element: Die Kaufbox kann neu
            aufgebaut werden, das Pop-up darf trotzdem nur EINMAL je Seite
            erscheinen, und ein angenommenes Upsell bleibt offen.
         🔑 Ausloeser ist eine ECHTE Aenderung: Wert von Farbe oder Groesse in
            Zeile 1 weicht vom gemerkten Stand ab. Die Bruecke zu Sternifys
            Optionsfeldern feuert beim Laden synthetische change-Ereignisse
            mit denselben Werten, die duerfen nichts ausloesen.
         ⛔ Kein Scrollen nach dem Ja (Regel vom 10.09.2026). Die zweite Karte
            erscheint direkt unter der ersten, wo der Blick ohnehin liegt. */
      upsellPopupEinrichten() {
        if (this.dataset.upsellPopup !== '1') return;
        const z = (window.kkUpsell = window.kkUpsell || { gezeigt: false, offen: false, werte: {} });
        if (z.offen) this.classList.add('kkbb__wrap--popup-offen');
        const felder = this.querySelectorAll('.kkbb__auswahl[data-auswahl="1"] select[data-zeile="1"]');
        felder.forEach((s) => {
          const teil = s.dataset.teil || '';
          if (!(teil in z.werte)) z.werte[teil] = s.value;
          s.addEventListener('change', () => {
            if (s.value === z.werte[teil]) return;
            z.werte[teil] = s.value;
            this.upsellAnstossen();
          });
        });
      }

      upsellAnstossen() {
        const z = window.kkUpsell;
        if (!z || z.gezeigt || z.offen) return;
        // Kurz warten: Wer Farbe UND Groesse nacheinander waehlt, soll nicht
        // zwischen beiden Klicks ein Fenster vor sich haben.
        clearTimeout(z.timer);
        z.timer = setTimeout(() => this.upsellZeigen(), 900);
      }

      upsellZeigen() {
        const z = window.kkUpsell;
        if (!z || z.gezeigt || z.offen) return;
        // Nie ueber ein anderes offenes Fenster legen (E-Mail-Pop-up, Cookie-
        // Dialog, Farb- oder Groessenwahl). Dann kurz warten und neu versuchen.
        if (document.querySelector('dialog[open]')) {
          z.versuche = (z.versuche || 0) + 1;
          if (z.versuche <= 6) z.timer = setTimeout(() => this.upsellZeigen(), 2500);
          return;
        }
        const el = document.querySelector('buybox-ladder[data-upsell-popup="1"]') || this;
        let dlg = document.querySelector('body > dialog[data-upsell-dialog]');
        if (!dlg) {
          dlg = document.querySelector('dialog[data-upsell-dialog]');
          if (!dlg || typeof dlg.showModal !== 'function') return;
          document.body.appendChild(dlg);
        }
        const stufen = el.querySelectorAll('.kkbb__stufe');
        const zwei = stufen[1];
        if (!zwei) return;
        const txt = (sel) => ((zwei.querySelector(sel) || {}).textContent || '').trim();
        const aufpreis = txt('[data-summe]').replace(/^\+\s*/, '');
        const voll = txt('[data-voll]');
        const sparen = txt('[data-sparen]');
        const vorlage = el.dataset.popupText || '';
        const text = vorlage.replace(/\{aufpreis\}/g, aufpreis).replace(/\{voll\}/g, voll).replace(/\{sparen\}/g, sparen);
        const setz = (sel, wert) => { const e = dlg.querySelector(sel); if (e) e.textContent = wert; };
        setz('[data-upsell-text]', text);
        setz('[data-upsell-aufpreis]', aufpreis ? '+ ' + aufpreis : '');
        setz('[data-upsell-voll]', voll);
        setz('[data-upsell-sparen]', sparen);
        const wahl1 = el.querySelector('.kkbb__auswahl[data-auswahl="1"] select[data-teil="farbe"][data-zeile="1"]');
        const quelle = wahl1 && el.farbbild ? el.farbbild(wahl1.value) : '';
        const bild = dlg.querySelector('[data-upsell-korb]');
        if (bild) bild.src = quelle || '';
        z.gezeigt = true;
        dlg.returnValue = '';
        // 🔴 Das Ja haengt DIREKT am Knopf, nicht nur am close-Ereignis
        //    (11.09.2026 gemessen). Chrome reiht `close` eines <dialog> als
        //    Animationsframe-Ereignis ein: In einem verdeckten Tab feuerte
        //    `toggle`, `close` dagegen nie, und das Ja verpuffte. Ein Kunde
        //    sieht den Tab zwar immer, aber ein Handler, der an der Rendering-
        //    Schleife haengt, ist einer zu viel. `upsellAnnehmen()` ist
        //    idempotent, deshalb darf der close-Handler zusaetzlich bleiben.
        const jaKnopf = dlg.querySelector('.kkbb__upsell-ja');
        if (jaKnopf && !jaKnopf.dataset.kkGebunden) {
          jaKnopf.dataset.kkGebunden = '1';
          jaKnopf.addEventListener('click', (ev) => {
            ev.preventDefault();
            this.upsellAnnehmen();
            try { dlg.close('ja'); } catch (e) {}
          });
        }
        dlg.addEventListener('close', () => {
          if (dlg.returnValue === 'ja') this.upsellAnnehmen();
        }, { once: true });
        dlg.addEventListener('click', (ev) => { if (ev.target === dlg) dlg.close('nein'); });
        try { dlg.showModal(); } catch (e) {}
      }

      upsellAnnehmen() {
        // 🔑 Legt den Zustand an, falls es kein Pop-up gab (Zeilen-Modus):
        //    `offen` muss den Neuaufbau der Kaufbox ueberleben.
        const z = (window.kkUpsell = window.kkUpsell || { gezeigt: true, offen: false, werte: {} });
        z.offen = true;
        const el = document.querySelector('buybox-ladder[data-upsell-popup="1"]') || this;
        el.classList.add('kkbb__wrap--popup-offen');
        const radio = el.querySelectorAll('.kkbb__radio')[1];
        if (radio && !radio.checked) radio.click();
      }

      /* --- Herbst-Set: die dezente Zeile fuer den zweiten Korb ----------
         (11.09.2026) Ein Klick auf die Zeile ist dasselbe wie das Ja im Pop-up:
         zweite Karte sichtbar, Radio 2 gewaehlt. Der Zustand liegt in
         window.kkUpsell und ueberlebt so den Neuaufbau der Kaufbox. */
      setEinrichten() {
        // v35 (24.09.2026): EIN Klick-Beobachter am Element statt einer an jedem Knopf. Die Knoepfe
        // entstehen beim Neuaufbau der Kaufbox neu, der Beobachter hier oben verliert sie nie. Das
        // Merkmal ist eine Eigenschaft, kein Attribut: Horizons DOM-Abgleich entfernt Attribute, die
        // nicht im Server-HTML stehen, und haette den Beobachter sonst doppelt angelegt.
        if (!this._kkSetKlick) {
          this._kkSetKlick = true;
          this.addEventListener('click', (ev) => {
            const ziel = ev.target.closest('[data-zweitkorb], [data-drittkorb], [data-zurueck], [data-zeile-summe]');
            if (!ziel || !this.contains(ziel)) return;
            ev.preventDefault();
            if (ziel.hasAttribute('data-drittkorb')) this.stufeWechseln(3);
            else if (ziel.hasAttribute('data-zweitkorb')) this.stufeWechseln(2);
            else if (ziel.hasAttribute('data-zurueck')) this.stufeWechseln(Number(ziel.dataset.zurueck) || 1);
            else {
              const z = ziel.closest('.kkbb__zeile');
              if (z) { z.classList.remove('kkbb__zeile--zu'); ziel.hidden = true; }
            }
          });
        }
        if (window.kkUpsell && window.kkUpsell.offen) this.classList.add('kkbb__wrap--popup-offen');
      }

      /* Zustand „zweiter Korb offen" (window.kkUpsell.offen und die Klasse) passend zur Stufe n. */
      upsellZustand(n) {
        const offen = n > 1;
        window.kkUpsell = window.kkUpsell || { gezeigt: true, werte: {} };
        window.kkUpsell.offen = offen;
        this.classList.toggle('kkbb__wrap--popup-offen', offen);
      }

      /* Stufe wechseln wie ein Mensch es erwartet: die schon gewaehlten Koerbe wandern mit
         (Zeile 1..n-1 der neuen Stufe = Zeilen der alten), die fertigen Zeilen klappen zu, die
         neue Zeile steht offen und wird unter den festen Kopf gescrollt. */
      stufeWechseln(ziel) {
        const radios = [...this.querySelectorAll('.kkbb__radio')];
        const alt = Number(this.querySelector('.kkbb__radio:checked')?.value || 1);
        const radio = radios.find((r) => Number(r.value) === ziel);
        if (!radio) return;
        const von = this.querySelector('.kkbb__auswahl[data-auswahl="' + alt + '"]');
        const nach = this.querySelector('.kkbb__auswahl[data-auswahl="' + ziel + '"]');
        // Werte der alten Stufe merken, bevor auswahlZeigen() die neue Stufe aus der Hauptauswahl vorbelegt
        const werte = {};
        if (von) von.querySelectorAll('select[data-zeile]').forEach((sel) => { werte[sel.dataset.zeile + ':' + sel.dataset.teil] = sel.value; });
        if (ziel === 1) { window.kkUpsell = window.kkUpsell || {}; window.kkUpsell.offen = false; this.classList.remove('kkbb__wrap--popup-offen'); }
        else { window.kkUpsell = window.kkUpsell || { gezeigt: true, werte: {} }; window.kkUpsell.offen = true; this.classList.add('kkbb__wrap--popup-offen'); }
        if (!radio.checked) radio.click(); else this.auswahlZeigen();
        if (nach) {
          this.gefuellt = this.gefuellt || {};
          this.gefuellt[ziel] = true;
          nach.querySelectorAll('select[data-zeile]').forEach((sel) => {
            const w = werte[sel.dataset.zeile + ':' + sel.dataset.teil];
            if (w && [...sel.options].some((o) => o.value === w)) sel.value = w;
            else if (ziel > alt) {
              // die neue Zeile startet mit der letzten gewaehlten Farbe und Groesse
              const letzte = werte[alt + ':' + sel.dataset.teil];
              if (letzte && [...sel.options].some((o) => o.value === letzte)) sel.value = letzte;
            }
          });
          try { this.verdeckteSpiegeln(); } catch (e) {}
          try { this.punkteFaerben(); } catch (e) {}
          try { this.groessenBeschriften(); } catch (e) {}
          try { this.zeichnen(); } catch (e) {}
          this.zeilenZuklappen(nach, ziel);
          if (ziel > 1) {
            const offen = nach.querySelector('.kkbb__zeile[data-zeile-nr="' + ziel + '"]') || nach;
            requestAnimationFrame(() => {
              const kopf = document.querySelector('header-component .header, .header-section');
              const h = (kopf ? kopf.getBoundingClientRect().height : 0) + 12;
              const sc = document.querySelector('.page-wrapper');
              // Angescrollt wird die Stand-Zeile („2 Körbe · …"), darunter die zugeklappte Zeile 1 und die offene neue Zeile
              const anker = nach.querySelector('[data-stand]') || offen;
              const y = anker.getBoundingClientRect().top;
              if (sc && getComputedStyle(sc).overflowY !== 'visible') sc.scrollTo({ top: sc.scrollTop + y - h, behavior: 'smooth' });
              else window.scrollTo({ top: window.scrollY + y - h, behavior: 'smooth' });
              offen.classList.add('kkbb__zeile--neu');
              setTimeout(() => offen.classList.remove('kkbb__zeile--neu'), 1800);
            });
          }
        }
        this.standSchreiben();
      }

      /* Verdeckte, noch nicht geoeffnete Stufen folgen der sichtbaren Auswahl, damit ihre Summe
         (und damit die Zeilen „Zweiter Korb für …" / „Dritter Korb für …") zur gewaehlten Groesse passt. */
      verdeckteSpiegeln() {
        const n = Number(this.querySelector('.kkbb__radio:checked')?.value || 1);
        const sichtbar = this.querySelector('.kkbb__auswahl[data-auswahl="' + n + '"]');
        if (!sichtbar) return;
        this.gefuellt = this.gefuellt || {};
        const wert = (zeile, teil) => {
          const sel = sichtbar.querySelector('select[data-teil="' + teil + '"][data-zeile="' + zeile + '"]');
          return sel ? sel.value : null;
        };
        this.querySelectorAll('.kkbb__auswahl').forEach((panel) => {
          const stufe = Number(panel.dataset.auswahl);
          if (stufe <= n || this.gefuellt[stufe]) return;
          panel.querySelectorAll('select[data-zeile]').forEach((sel) => {
            const teil = sel.dataset.teil;
            if (teil !== 'farbe' && teil !== 'groesse') return;
            const quelle = Math.min(Number(sel.dataset.zeile), n);
            const w = wert(quelle, teil);
            if (w && sel.value !== w && [...sel.options].some((o) => o.value === w)) sel.value = w;
          });
        });
      }

      /* Fertige Zeilen als eine Zeile Text („Kaffeebraun · bis 3,5 kg") mit „Ändern"; `offenNr` bleibt offen. */
      zeilenZuklappen(panel, offenNr) {
        panel.querySelectorAll('.kkbb__zeile[data-zeile-nr]').forEach((z) => {
          const nr = Number(z.dataset.zeileNr);
          const knopf = z.querySelector('[data-zeile-summe]');
          if (!knopf) return;
          if (offenNr && nr < offenNr) {
            const teile = [...z.querySelectorAll('select[data-zeile]')].map((sel) => {
              const o = sel.options[sel.selectedIndex];
              return o ? o.textContent.split(' · ')[0].trim() : '';
            }).filter(Boolean);
            const t = knopf.querySelector('[data-zeile-summe-text]');
            if (t) t.textContent = teile.join(' · ');
            knopf.hidden = false;
            z.classList.add('kkbb__zeile--zu');
          } else {
            knopf.hidden = true;
            z.classList.remove('kkbb__zeile--zu');
          }
        });
      }

      /* „2 Körbe · 101,92 € statt 179,90 €" aus der (unsichtbaren) Karte der gewaehlten Stufe. */
      standSchreiben() {
        this.querySelectorAll('[data-stand]').forEach((el) => {
          const stufe = Number(el.dataset.stand);
          const karte = this.querySelectorAll('.kkbb__stufe')[stufe - 1];
          if (!karte) return;
          const sEl = karte.querySelector('[data-summe]');
          const gesamt = sEl ? (sEl.dataset.gesamt || '') : '';
          // 💶 v40 (26.09.2026): „Du sparst“ wie im Warenkorb, also Regulaerpreise ALLER Koerbe minus Summe. Vorher
          //    kam der Wert aus der Karte, die im Zeilen-Modus nur die dazugelegten Koerbe rechnet: 2 Koerbe standen
          //    hier mit 25 €, im Warenkorb mit 45 € (Inhaber: „es ist verwirrend“).
          const v = Number(karte.dataset.kkVoll || 0);
          const s = Number(karte.dataset.kkSumme || 0);
          let sparen = '';
          if (s > 0 && v > s) {
            sparen = (this.dataset.sparen || 'Du sparst') + ' ' + this.geld(v - s);
          } else {
            const sparenEl = karte.querySelector('.kkbb__sparen');
            sparen = sparenEl && !sparenEl.hidden ? sparenEl.textContent.trim() : '';
          }
          const wort = (this.querySelector('.kkbb__nr')?.textContent || 'Korb').replace(/\s*\d+$/, '').trim();
          const mehrzahl = wort === 'Korb' ? 'Körbe' : (wort === 'Matte' ? 'Matten' : (wort === 'Brett' ? 'Bretter' : wort));
          let txt = stufe + ' ' + mehrzahl;
          if (gesamt) txt += ' · ' + gesamt;
          if (sparen) txt += ' · ' + sparen;
          if (el.textContent !== txt) el.textContent = txt;
        });
      }

      disconnectedCallback() {
        if (this.dealTimer) clearInterval(this.dealTimer);
        if (this.beobachter) this.beobachter.disconnect();
        if (this.beiGeschenk) document.removeEventListener('click', this.beiGeschenk);
        if (this.schmal && this.beiBreite) this.schmal.removeEventListener('change', this.beiBreite);
        if (this.sehrSchmal && this.beiBreite) this.sehrSchmal.removeEventListener('change', this.beiBreite);
        if (this.beiHauptKlick) document.removeEventListener('click', this.beiHauptKlick, { capture: true });
        if (this.beiFarbe) document.removeEventListener('click', this.beiFarbe);
        // 🔑 Pflicht, kein Schmuck: Horizon baut die Kaufbox bei jedem
        //    Variantenwechsel neu auf. Ohne das Raeumen haengt nach zehn
        //    Klicks zehnmal derselbe Listener am Dokument.
        if (this.beiGroesse) document.removeEventListener('click', this.beiGroesse);
        clearTimeout(this.zeileEinsFrei);
        clearTimeout(this.nachzug);
        (this.ereignisse || []).forEach((n) => document.removeEventListener(n, this.beiVariante));
        if (this.beiSubmit) {
          document.removeEventListener('submit', this.beiSubmit, { capture: true });
          document.removeEventListener('click', this.beiSubmit, { capture: true });
        }
        if (this.beiKauf) {
          document.removeEventListener('click', this.beiKauf, { capture: true });
          document.removeEventListener('submit', this.beiKauf, { capture: true });
        }
      }

      warenkorbFehler(daten, status) {
        const texte = [];
        const sammeln = (wert) => {
          if (typeof wert === 'string' && wert.trim()) texte.push(wert.trim());
          else if (Array.isArray(wert)) wert.forEach(sammeln);
          else if (wert && typeof wert === 'object') Object.values(wert).forEach(sammeln);
        };
        sammeln(daten?.description);
        sammeln(daten?.message);
        sammeln(daten?.errors);
        return texte[0] || 'Die Auswahl konnte nicht hinzugefügt werden (HTTP ' + status + ').';
      }

      fehlerZeigen(nachricht) {
        const produktForm = this.formular()?.closest('product-form-component');
        const meldung = produktForm?.querySelector('[ref="addToCartTextError"]');
        const liveRegion = produktForm?.querySelector('[ref="liveRegion"]');

        if (meldung) {
          let text = meldung.querySelector('[data-kk-bundle-fehler]');
          if (!text) {
            text = document.createElement('span');
            text.dataset.kkBundleFehler = '';
            meldung.appendChild(text);
          }
          text.textContent = nachricht;
          meldung.classList.remove('hidden');
        }
        if (liveRegion) {
          liveRegion.dataset.kkBundleFehler = 'true';
          liveRegion.textContent = nachricht;
        }
        if (!meldung && !liveRegion) window.alert(nachricht);
      }

      /* 🔴 Rueckmeldung auf dem Kaufknopf (14.09.2026).
         `laeuft`: „Wird in den Warenkorb gelegt …", `fertig`: „Liegt im
         Warenkorb" fuer drei Sekunden, '' : zurueck zum normalen Text.
         🔑 `data-kk-status` am aeusseren Knopf ist die Bremse fuer den
            Preisschreiber („Kaufknopf mitziehen", unten in dieser Datei): Der
            wuerde den Statustext sonst binnen eines Frames wieder in
            „Vorsilbe • Betrag" verwandeln. Solange das Attribut steht, laesst
            er den Knopf in Ruhe.
         ⚠️ Der Text steht im inneren Span (`.st_pi-atc-inner`), wenn es ihn
            gibt, sonst im Knopf selbst — dieselbe Stelle, die der
            Preisschreiber benutzt. */
      knopfStatus(knopf, zustand) {
        if (!knopf) return;
        const aussen = knopf.closest('.st_pi-atc') || knopf;
        const innen = aussen.querySelector('.st_pi-atc-inner') || aussen;
        clearTimeout(this.statusTimer);
        if (!zustand) {
          if (aussen.dataset.kkStatus) {
            delete aussen.dataset.kkStatus;
            if (aussen.dataset.kkText != null) innen.textContent = aussen.dataset.kkText;
            delete aussen.dataset.kkText;
          }
          return;
        }
        if (!aussen.dataset.kkStatus) aussen.dataset.kkText = innen.textContent;
        aussen.dataset.kkStatus = zustand;
        innen.textContent = zustand === 'fertig' ? '✓ Liegt im Warenkorb' : 'Wird in den Warenkorb gelegt …';
        if (zustand === 'fertig') this.statusTimer = setTimeout(() => this.knopfStatus(aussen, ''), 3000);
      }

      /* ✅ Bestaetigungszeile unter dem Kaufknopf (14.09.2026): nennt die
         gelegten Artikel und die Gesamtzahl, mit Link, der die Schublade
         oeffnet. Sie bleibt stehen, bis der Kunde die Auswahl aendert oder
         erneut kauft. Sternifys Schublade kann sie nicht ersetzen: Sie ist
         nach dem Schliessen weg, und in der Zeit zwischen Klick und
         Neuaufbau steht in ihrem Baum noch „Dein Warenkorb ist leer". */
      bestaetigungZeigen(warenkorb, artikel) {
        const f = this.formular();
        if (!f) return;
        let zeile = f.querySelector('[data-kk-bestaetigung]');
        if (!zeile) {
          zeile = document.createElement('p');
          zeile.className = 'kkbb__bestaetigung';
          zeile.dataset.kkBestaetigung = '';
          zeile.setAttribute('role', 'status');
          zeile.setAttribute('aria-live', 'polite');
          const knopf = f.querySelector('.st_pi-atc, [name="add"], .add-to-cart-button');
          const ziel = knopf ? knopf.closest('add-to-cart-component') || knopf : null;
          if (ziel && ziel.parentNode) ziel.parentNode.insertBefore(zeile, ziel.nextSibling);
          else f.appendChild(zeile);
        }
        const ids = new Set((artikel || []).map((a) => String(a.id)));
        const namen = [];
        (warenkorb && warenkorb.items ? warenkorb.items : []).forEach((it) => {
          if (!ids.has(String(it.variant_id))) return;
          if (it.properties && it.properties['Geschenk']) return;
          const titel = String(it.product_title || '').split(':')[0].trim();
          const var_ = it.variant_title ? ' (' + it.variant_title + ')' : '';
          const menge = it.quantity > 1 ? it.quantity + ' × ' : '';
          if (titel) namen.push(menge + titel + var_);
        });
        const anzahl = warenkorb && warenkorb.item_count ? warenkorb.item_count : 0;
        const was = namen.length ? namen.join(', ') : 'Deine Auswahl';
        zeile.innerHTML = '';
        const haken = document.createElement('span');
        haken.className = 'kkbb__bestaetigung-haken';
        haken.setAttribute('aria-hidden', 'true');
        haken.textContent = '✓';
        const text = document.createElement('span');
        text.textContent = was + ' liegt in deinem Warenkorb' + (anzahl ? ' (' + anzahl + (anzahl === 1 ? ' Artikel' : ' Artikel') + ').' : '.');
        const link = document.createElement('a');
        link.href = '/cart';
        link.className = 'kkbb__bestaetigung-link';
        link.textContent = 'Warenkorb ansehen';
        link.addEventListener('click', (ev) => {
          const oeffnen = window.SternifyCart && typeof window.SternifyCart.open === 'function'
            ? () => window.SternifyCart.open()
            : typeof window.openCart === 'function' ? () => window.openCart() : null;
          if (!oeffnen) return;
          ev.preventDefault();
          oeffnen();
        });
        zeile.append(haken, ' ', text, ' ', link);
        zeile.hidden = false;
      }

      bestaetigungLeeren() {
        const f = this.formular();
        const zeile = f ? f.querySelector('[data-kk-bestaetigung]') : null;
        if (zeile) zeile.hidden = true;
      }

      fehlerLeeren() {
        const produktForm = this.formular()?.closest('product-form-component');
        const meldung = produktForm?.querySelector('[ref="addToCartTextError"]');
        const eigenerFehler = meldung?.querySelector('[data-kk-bundle-fehler]');
        if (eigenerFehler) {
          eigenerFehler.remove();
          meldung.classList.add('hidden');
        }

        const liveRegion = produktForm?.querySelector('[ref="liveRegion"]');
        if (liveRegion?.dataset.kkBundleFehler === 'true') {
          liveRegion.textContent = '';
          delete liveRegion.dataset.kkBundleFehler;
        }
      }

      anwenden() {
        const gewaehlt = this.querySelector('.kkbb__radio:checked');
        if (gewaehlt) this.mengeSetzen(Number(gewaehlt.value));
      }

      /* --- Auswahl je Korb ------------------------------------------------ */

      auswahlZeigen() {
        const n = Number(this.querySelector('.kkbb__radio:checked')?.value || 1);
        this.gefuellt = this.gefuellt || {};
        this.querySelectorAll('.kkbb__auswahl').forEach((el) => {
          const stufe = Number(el.dataset.auswahl);
          el.hidden = stufe !== n;
          // Farbkacheln der Stufen 2 und 3 tragen `loading="lazy"`; ein Bild in
          // einem versteckten Kasten laedt der Browser nicht von selbst nach.
          if (!el.hidden) el.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
          // Eine Stufe wird genau EINMAL aus der Hauptauswahl vorbelegt, naemlich
          // wenn sie zum ersten Mal sichtbar wird. Danach gehoert sie dem Kunden.
          if (!el.hidden && !this.gefuellt[stufe]) {
            this.gefuellt[stufe] = true;
            this.zeilenAusHaupt(el);
          }
        });
      }

      hauptFelder() {
        const wurzel = document.querySelector('.product-details');
        if (!wurzel) return {};
        const an = [...wurzel.querySelectorAll('input[type="radio"]:checked')];
        const treffer = {};
        an.forEach((r) => {
          if (r.dataset.optionName) treffer[r.dataset.optionName] = r.value;
        });
        return treffer;
      }

      // Hauptauswahl -> Zeilen.
      //
      // ⛔ Ohne Bereich schreibt das in ALLE Zeilen. Genau das war der Fehler:
      //    Zeile #1 aendern -> Hauptauswahl folgt -> shopify:product:select ->
      //    und die Rueckschreibung setzte Zeile #2 gleich mit. Wer zwei Koerbe
      //    in zwei Farben will, konnte die zweite nicht behalten.
      // ➡️ `bereich` gesetzt = einmalige Vorbelegung einer ganzen Stufe.
      //    `bereich` weggelassen = nur Zeile #1 zieht nach.
      zeilenAusHaupt(bereich) {
        const h = this.hauptFelder();
        const namen = Object.keys(h);
        if (!namen.length) return;
        const groesse = h[namen.find((x) => /gewicht|gr/i.test(x))];
        const farbe = h[namen.find((x) => /farbe/i.test(x))];
        const felder = bereich
          ? bereich.querySelectorAll('select')
          : this.querySelectorAll('.kkbb__auswahl select[data-zeile="1"]');
        felder.forEach((s) => {
          const wert = s.dataset.teil === 'farbe' ? farbe : groesse;
          if (wert && [...s.options].some((o) => o.value === wert)) s.value = wert;
        });
        // 🔴 Farbpunkt NACH dem Zurückschreiben nachziehen. `zeichnen()` läuft nach
        //    Horizons Neuaufbau, aber DAVOR — es liest dann noch den servergelieferten
        //    Standardwert. Gemessen am 17.08.2026: Zeile #1 stand auf Grau, der Punkt
        //    blieb kaffeebraun. Reihenfolge ist hier alles.
        this.punkteFaerben();
      }

      // Hauptauswahl -> ALLE Zeilen. Wunsch des Inhabers vom 15.08.2026:
      // „wenn ich oben bei Katzengewicht & Korbgröße auswähle, sollen erstmal
      //  alle 3 bzw. 2 Varianten auf der Größe sein, nicht nur #1."
      //
      // 🔑 Uebertragen wird nur die Dimension, die sich WIRKLICH geaendert hat.
      //    Wer oben die Groesse wechselt, soll nicht nebenbei die Farbe von
      //    Zeile #2 zurueckdrehen, die er gerade auf Gruen gestellt hat.
      //
      // ⛔ Und der Grund fuer die Sperre `vonZeileEins`: Zeile #1 schreibt in die
      //    Hauptauswahl (damit Galerie und Preis mitgehen), die Hauptauswahl
      //    feuert `shopify:product:select` — ohne Sperre landete die Aenderung
      //    von Zeile #1 also postwendend in ALLEN Zeilen. Genau das war der
      //    Fehler, den der Inhaber vorher gemeldet hatte: zwei Koerbe in zwei
      //    Farben liessen sich nicht einstellen.
      hauptAufAlleZeilen() {
        const jetzt = this.hauptFelder();
        const vorher = this.letzteHaupt || {};
        this.letzteHaupt = jetzt;
        if (!Object.keys(vorher).length) return;
        // ⛔ Die Sperre wird hier NICHT verbraucht. Gemessen am 15.08.2026:
        //    Horizon feuert pro Klick MEHR ALS EIN `shopify:product:select`.
        //    Wer sie beim ersten Ereignis aufhebt, laesst das zweite durch —
        //    und genau das zog Zeile #2 doch wieder mit Zeile #1 mit.
        //    Aufgehoben wird sie nur durch einen echten Griff an die
        //    Hauptauswahl (`beiHauptKlick`) oder durch den Zeitablauf.
        if (this.vonZeileEins) return;

        let geaendert = false;
        Object.keys(jetzt).forEach((name) => {
          if (jetzt[name] === vorher[name]) return;
          const teil = /farbe/i.test(name) ? 'farbe' : 'groesse';
          this.querySelectorAll('.kkbb__auswahl select[data-teil="' + teil + '"]').forEach((s) => {
            if ([...s.options].some((o) => o.value === jetzt[name])) {
              s.value = jetzt[name];
              geaendert = true;
            }
          });
        });
        if (geaendert) this.zeichnen();
        // Auch ohne Änderung: der Punkt kann durch einen Neuaufbau leer sein.
        this.punkteFaerben();
      }

      // Zeile #1 -> Hauptauswahl, damit Galerie und Preis mitgehen.
      hauptAusZeileEins() {
        const wurzel = document.querySelector('.product-details');
        if (!wurzel) return;
        // Sperre setzen, BEVOR der Klick die Hauptauswahl aendert.
        this.vonZeileEins = true;
        clearTimeout(this.zeileEinsFrei);
        this.zeileEinsFrei = setTimeout(() => {
          this.vonZeileEins = false;
        }, 2000);
        // Eigener Klick — markieren, damit `beiHauptKlick` ihn nicht fuer den
        // Griff eines Kunden haelt und die Sperre sofort wieder aufhebt.
        this.selbstKlick = true;

        // 🔴 Scrollposition festhalten. Ein Klick auf ein Radio-Label gibt dem
        //    Feld den Fokus, und der Browser holt es dabei ins Bild — die Seite
        //    sprang beim Umstellen von Farbe oder Groesse in Zeile #1 ein Stueck
        //    nach oben. Vom Inhaber gemeldet.
        const standX = window.scrollX;
        const standY = window.scrollY;
        const zurueck = () => window.scrollTo(standX, standY);

        this.querySelectorAll('.kkbb__auswahl:not([hidden]) select[data-zeile="1"]').forEach((s) => {
          const treffer = [...wurzel.querySelectorAll('input[type="radio"]')].find(
            (r) => r.value === s.value && !r.checked
          );
          if (treffer) (treffer.closest('label') || treffer).click();
        });

        // Mehrfach zuruecksetzen: Horizon baut die Kaufbox nach der Antwort neu
        // ein, und dabei kann die Seite ein zweites Mal springen.
        zurueck();
        [0, 30, 120, 400].forEach((ms) => setTimeout(zurueck, ms));

        setTimeout(() => {
          this.selbstKlick = false;
        }, 0);
      }

      zeilenIds(n) {
        // 🔴 Produkte mit nur EINER Ausfuehrung haben keine Auswahlzeilen
        //    (Fummelbrett, 10.09.2026). Dann ist die Antwort n-mal dieselbe
        //    Variante. Ohne diesen Zweig gaebe es ein leeres Feld und der
        //    Kauf braeche mit „Bitte waehle eine Groesse und Farbe" ab --
        //    bei einem Produkt, das gar nichts zu waehlen hat.
        if (this.einzelvariante) {
          const eine = [];
          for (let z = 1; z <= n; z += 1) {
            const fk = z > 1 && this.folge && this.folge[z] ? Object.values(this.folge[z].karte || {})[0] : null;
            eine.push(fk || this.einzelvariante);
          }
          return eine;
        }
        const panel = this.querySelector('.kkbb__auswahl[data-auswahl="' + n + '"]');
        if (!panel) return [];
        const ids = [];
        for (let z = 1; z <= n; z++) {
          const farbe = panel.querySelector('select[data-teil="farbe"][data-zeile="' + z + '"]')?.value;
          const groesse = panel.querySelector('select[data-teil="groesse"][data-zeile="' + z + '"]')?.value;
          const id = this.karteFuer(z)[groesse + '||' + farbe];
          if (id) ids.push(id);
        }
        return ids;
      }

      // 💶 Nachschlagewerk Groesse||Farbe → Varianten-ID fuer Zeile z: ab Zeile 2 das Folgeprodukt, sonst das
      //    Hauptprodukt (26.09.2026).
      karteFuer(z) {
        const f = z > 1 && this.folge ? this.folge[z] : null;
        // ⚠️ Eine leere Karte (Folgeprodukt fehlt) darf das Hauptprodukt nicht verdecken, sonst findet der Kauf
        //    ab Zeile 2 keine Variante mehr.
        return f && f.karte && Object.keys(f.karte).length ? f.karte : (this.karte || {});
      }

      // 💶 Preis und Regulaerpreis der Zeile z in Stufe n, nur mit Folgeprodukt (sonst null). Vor dem ersten
      //    Oeffnen der Stufe: das Folgeprodukt in Groesse und Farbe von Zeile 1, also der aktuellen Wahl.
      folgePreisZeile(n, z) {
        const f = this.folge && this.folge[z];
        if (!f || !f.karte || !Object.keys(f.karte).length) return null;
        let id = null;
        if (this.gefuellt && this.gefuellt[n]) id = this.zeilenIds(n)[z - 1] || null;
        if (!id) {
          const schluessel = Object.keys(this.karte || {}).find((k) => String(this.karte[k]) === String(this.varianteId));
          id = schluessel ? f.karte[schluessel] : null;
        }
        if (!id || typeof this.preise[String(id)] !== 'number') return null;
        return { preis: this.preise[String(id)], voll: this.regulaer(String(id)) };
      }

      // 💶 Name der Folgezeile im Warenkorb („Zweiter Korb“), leer fuer das Hauptprodukt.
      //    v40 (26.09.2026): mit dem Nachlass gegen den ersten Korb („Zweiter Korb · 5 € günstiger“). Der Name
      //    steht als Eigenschaft „Angebot“ an der Zeile, damit auch in Schublade, Kasse und Bestellung.
      folgeName(id) {
        const s = String(id);
        for (const z of Object.keys(this.folge || {})) {
          const karte = (this.folge[z] && this.folge[z].karte) || {};
          const schluessel = Object.keys(karte).find((k) => String(karte[k]) === s);
          if (schluessel === undefined) continue;
          const name = this.folge[z].name || '';
          const rabatt = this.rabattZuSchluessel(z, schluessel);
          // v44: als Prozent („Zweiter Korb · 10 % Rabatt“, „Dritter Korb · 20 % Rabatt“), gerechnet aus den Preisen
          const haupt = this.preise[String((this.karte || {})[schluessel])];
          const satz = haupt > 0 && rabatt > 0 ? Math.round((rabatt * 100) / haupt) : 0;
          return name && satz > 0 ? name + ' · ' + satz + ' % Rabatt' : name;
        }
        return '';
      }

      // 💶 v40 (26.09.2026), Inhaber: „man muss den rabatt erkennen dafür dass man 2. korb holt unbedingt“.
      //    Nachlass der Folgezeile z gegen den ERSTEN Korb in derselben Groesse und Farbe, in Cent: Hauptprodukt
      //    minus Folgeprodukt (Korb: 5 € beim zweiten, 10 € beim dritten). Ohne Folgeprodukt (Matte, Fummelbrett
      //    rechnen noch mit Prozent) 0, dann bleibt jedes Schild leer.
      rabattZuSchluessel(z, schluessel) {
        const f = this.folge && this.folge[z];
        if (!f || !f.karte || schluessel == null) return 0;
        const haupt = this.preise[String((this.karte || {})[schluessel])];
        const folge = this.preise[String(f.karte[schluessel])];
        return typeof haupt === 'number' && typeof folge === 'number' && haupt > folge ? haupt - folge : 0;
      }

      // Nachlass fuer Zeile z in Stufe n: die dort gewaehlte Groesse und Farbe, vor dem ersten Oeffnen die Wahl
      // aus Zeile 1 (wie folgePreisZeile).
      folgeRabatt(n, z) {
        if (!this.folge || !this.folge[z]) return 0;
        let schluessel = null;
        if (this.gefuellt && this.gefuellt[n]) {
          const panel = this.querySelector('.kkbb__auswahl[data-auswahl="' + n + '"]');
          const farbe = panel && panel.querySelector('select[data-teil="farbe"][data-zeile="' + z + '"]');
          const groesse = panel && panel.querySelector('select[data-teil="groesse"][data-zeile="' + z + '"]');
          if (farbe && groesse) schluessel = groesse.value + '||' + farbe.value;
        }
        if (!schluessel) schluessel = Object.keys(this.karte || {}).find((k) => String(this.karte[k]) === String(this.varianteId));
        return this.rabattZuSchluessel(z, schluessel);
      }

      // 💶 v42: Stueckpreis in einer Stufe mit n Stueck: Preis minus Stufenrabatt (10 % bei 2, 20 % bei 3),
      //    je Stueck abgerundet, genau wie Shopify den automatischen Rabatt je Zeile abzieht.
      mitStufenrabatt(preis, n) {
        const satz = (this.prozent && this.prozent[n]) || 0;
        return preis > 0 && satz > 0 ? preis - Math.floor((preis * satz) / 100) : preis;
      }

      // 💶 v42: Variante, mit der Korb n startet, wenn man ihn dazulegt: Groesse und Farbe der Zeile davor
      //    (so belegt stufeWechseln() die neue Zeile vor). Korb 2 wie Korb 1, Korb 3 wie Korb 2.
      startVariante(n) {
        const panel = this.querySelector('.kkbb__auswahl[data-auswahl="' + (n - 1) + '"]');
        const g = panel && panel.querySelector('select[data-teil="groesse"][data-zeile="' + (n - 1) + '"]');
        const f = panel && panel.querySelector('select[data-teil="farbe"][data-zeile="' + (n - 1) + '"]');
        const id = g && f ? (this.karte || {})[g.value + '||' + f.value] : null;
        if (id) return String(id);
        return this.varianteId ? String(this.varianteId) : null;
      }

      // 💶 v44 (26.09.2026 abends), Inhaber: „der erste soll den Normalpreis haben, der zweite soll den 10% Rabattpreis
      //    haben und der dritte soll den 20% Rabattpreis haben … und so soll es auch dann am Ende im Warenkorb sein“.
      //    Angebot fuer Korb n: Stueck- und Regulaerpreis der Variante, mit der Korb n startet (Groesse und Farbe der
      //    Zeile davor). Mit Folgeprodukt dessen Festpreis (Korb 2 −10 %, Korb 3 −20 %; dann muessen tier2/3_prozent 0
      //    sein), sonst der Stufenrabatt je Stueck.
      angebotPreis(n) {
        const start = this.startVariante(n);
        if (!start) return null;
        let id = start;
        const f = this.folge && this.folge[n];
        if (f && f.karte && Object.keys(f.karte).length) {
          const schluessel = Object.keys(this.karte || {}).find((k) => String(this.karte[k]) === String(start));
          const fid = schluessel ? f.karte[schluessel] : null;
          if (fid) id = String(fid);
        }
        const preis = this.preise[id];
        if (typeof preis !== 'number' || preis <= 0) return null;
        return { preis: this.mitStufenrabatt(preis, n), voll: this.regulaer(id) };
      }

      // „5 € günstiger“: ganze Euro ohne Nachkommastellen, sonst mit.
      rabattText(cent) {
        const betrag = cent % 100 === 0 ? String(cent / 100) + ' €' : this.geld(cent);
        return betrag + ' günstiger';
      }

      rabattPille(el, cent) {
        const txt = cent > 0 ? this.rabattText(cent) : '';
        if (el.textContent !== txt) el.textContent = txt;
        if (el.hidden !== !txt) el.hidden = !txt;
      }

      formular() {
        return this.closest('form[action*="/cart/add"]') || document.querySelector('form[action*="/cart/add"]');
      }

      // Preis der gewaehlten Variante lesen und neu zeichnen. Die eigenen
      // Schreibvorgaenge werden danach aus der Beobachterschlange geworfen,
      // sonst weckt sich der Beobachter endlos selbst.
      nachziehen() {
        this.preisNeuLesen();
        this.zeichnen();
      }

      preisNeuLesen() {
        // 🔴 Die eigene Wahl schlaegt das Formular (10.09.2026).
        //    Diese Seite hat KEINEN Variantenwaehler des Themes mehr:
        //    `.product-details input[type="radio"]` liefert 0. Deshalb kann
        //    `hauptAusZeileEins()` nichts umstellen, und `input[name="id"]`
        //    bleibt auf der ersten Variante stehen -- hier S fuer 59,95, waehrend
        //    M vorgewaehlt ist. Genau daher kam der Preissprung nach oben.
        // 🔑 Der Warenkorb war nie betroffen: `zeilenIds()` baut die IDs
        //    aus denselben Selects, nicht aus dem Formularfeld.
        const s1 = this.querySelector('.kkbb__auswahl:not([hidden]) select[data-teil="groesse"][data-zeile="1"]');
        const f1 = this.querySelector('.kkbb__auswahl:not([hidden]) select[data-teil="farbe"][data-zeile="1"]');
        const eigen = s1 && f1 ? this.karte[s1.value + '||' + f1.value] : null;
        if (eigen && this.preise[String(eigen)]) {
          this.varianteId = String(eigen);
          this.basis = this.preise[String(eigen)];
          this.zeichnen();
          return;
        }
        const f = this.formular();
        if (!f) return;
        const id = f.querySelector('input[name="id"], select[name="id"]');
        if (!id) return;
        // Die ID der gewaehlten Variante merken — der Streichpreis haengt daran.
        this.varianteId = String(id.value);
        const neu = this.preise[this.varianteId];
        if (neu) {
          this.basis = neu;
          this.zeichnen();
        }
      }

      mengeSetzen(n) {
        const f = this.formular();
        if (!f) return;

        // Der Mengenblock ist in product.json abgeschaltet, deshalb rendert Horizon
        // gar kein input[name="quantity"]. Ohne dieses Feld traegt new FormData(form)
        // keine Menge und Shopify legt still ein einziges Stueck an.
        let feld = f.querySelector('input[name="quantity"]');
        if (!feld) {
          feld = document.createElement('input');
          feld.type = 'hidden';
          feld.name = 'quantity';
          f.appendChild(feld);
        }
        feld.value = String(n);
        feld.dispatchEvent(new Event('input', { bubbles: true }));
        feld.dispatchEvent(new Event('change', { bubbles: true }));

        // Zweiter Weg fuer den Fall, dass beim Klick noch ein Variantenwechsel
        // aussteht: dann liest Horizon die Menge nicht aus dem Formular, sondern
        // aus data-quantity-default am product-form-component.
        const pfc = f.closest('product-form-component') || document.querySelector('product-form-component');
        if (pfc) pfc.dataset.quantityDefault = String(n);

        // Die Kaufleiste am unteren Rand kauft ueber denselben Knopf, zeigt ihre
        // Stueckzahl aber aus einem eigenen Zaehler. Der haengt an diesem Ereignis.
        // Ohne den Ruf steht dort "In den Warenkorb", waehrend zwei Koerbe gewaehlt sind.
        const ev = new Event('quantity-selector:update', { bubbles: true });
        ev.detail = { quantity: n };
        document.dispatchEvent(ev);
      }

      geld(cent) {
        // Tempo Handy (26.09.2026): einmal gebauter Formatierer, gleiche Ausgabe wie toLocaleString.
        const f = window.__kkGeldFormat || (window.__kkGeldFormat = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
        return f.format(cent / 100) + ' €';
      }

      // 🎉 Regulaerer Preis einer Variante (14.09.2026): der Vergleichspreis,
      //    wenn er ueber dem Preis liegt, sonst der Preis selbst. Seit dem
      //    Jubilaeums-Special steckt der Nachlass im Variantenpreis
      //    (49,95 statt 64,95); `voll` und damit Streichpreis und Ersparnis
      //    rechnen aus dieser Zahl. Ohne gepflegten Vergleichspreis aendert
      //    sich nichts: dann ist regulaer == Preis, wie bisher.
      regulaer(id, rueckfall) {
        const p = this.preise[String(id)] || rueckfall || 0;
        const v = (this.vergleich && this.vergleich[String(id)]) || 0;
        return v > p ? v : p;
      }

      // Vorher-Preise je Groesse, aus dem Feld "uvp": "59.95::79.95|64.95::84.95".
      // ⚠️ Getrennt wird ausschliesslich mit dem senkrechten Strich, nicht mit
      //    Zeilenumbruechen — ein Textfeld liefert keine, und so bleibt das
      //    Parsen ohne regulaeren Ausdruck.
      uvpFuer(cent) {
        if (!this._uvp) {
          this._uvp = {};
          (this.dataset.uvp || '').split('|').forEach((zeile) => {
            const teile = zeile.split('::');
            if (teile.length !== 2) return;
            const preis = Math.round(parseFloat(teile[0].trim().replace(',', '.')) * 100);
            const uvp = Math.round(parseFloat(teile[1].trim().replace(',', '.')) * 100);
            if (preis > 0 && uvp > 0) this._uvp[preis] = uvp;
          });
        }
        return this._uvp[cent] || null;
      }

      // 🎨 Farbpunkt im Auswahlfeld. Ein natives <select> kann keine Farbflaeche
      //    zeigen — der Kunde laese sonst nur „Gruen" und saehe nichts.
      // ⚠️ Die Hexwerte sind aus den Produktfotos abgenommen und stehen genauso
      //    in `buybox-kopf.liquid`. Wer sie hier aendert, aendert sie dort mit.
      // ⚠️ Unbekannte Farbe -> Feld bleibt ohne Punkt, statt einen falschen zu
      //    zeigen. Ein erfundener Farbton waere schlimmer als keiner.
      punkteFaerben() {
        const TON = {
          Kaffeebraun: '#c48d52',
          Grau: '#b4ada3',
          'Grün': '#8b9873',
        };
        this.querySelectorAll('.kkbb__feld--farbe').forEach((feld) => {
          const wahl = feld.querySelector('select[data-teil="farbe"]');
          const punkt = feld.querySelector('.kkbb__punkt');
          if (wahl && punkt) {
            const ton = TON[wahl.value];
            punkt.style.background = ton || 'transparent';
            punkt.style.opacity = ton ? '1' : '0';
          }

          // 🔑 Die Kacheln werden hier mitgezogen, nicht in einem eigenen Lauf.
          //    `punkteFaerben()` wird bereits aus `zeichnen()`, aus
          //    `zeilenAusHaupt()` und aus `hauptAufAlleZeilen()` gerufen —
          //    also nach JEDER Aenderung, die die Farbe betreffen kann.
          //    Der Zustand kommt immer aus dem <select>, nie aus dem Klick.
          if (wahl) {
            feld.querySelectorAll('.kkbb__farbe').forEach((k) => {
              const an = k.dataset.farbe === wahl.value;
              if (k.getAttribute('aria-pressed') !== String(an)) k.setAttribute('aria-pressed', an ? 'true' : 'false');
            });
            const name = feld.querySelector('[data-farbe-name]');
            if (name && name.textContent !== wahl.value) name.textContent = wahl.value;
          }
        });

        // 🍂 Herbst-Set (11.09.2026): Die Korb-Kachel zeigt die Farbe aus
        //    Zeile 1 der ersten Stufe -- dieselbe Quelle wie das Farbfeld
        //    darunter, also nie eine zweite Wahrheit. Ohne Set-Box gibt es das
        //    Element nicht, dann passiert hier nichts.
        const setBild = this.querySelector('[data-set-korb]');
        if (setBild) {
          const wahl1 = this.querySelector('.kkbb__auswahl[data-auswahl="1"] select[data-teil="farbe"][data-zeile="1"]');
          const quelle = wahl1 && this.farbbild ? this.farbbild(wahl1.value) : '';
          if (quelle && setBild.getAttribute('src') !== quelle) setBild.setAttribute('src', quelle);
        }
      }

      // 🎨 Die Galerie folgt der Farbwahl (10.09.2026, Inhaberauftrag:
      //    „fuege noch die bilder fuer die matte bei der farbauswahl hinzu,
      //    sowie beim korb").
      // 🔑 Gesucht wird ueber den DATEINAMEN des Farbpunkts, nicht ueber den
      //    Farbnamen. Dieselbe Datei liegt als Punktbild in `farbbilder` UND
      //    als Foto in der Galerie. Ueber den Namen zu suchen bricht an jedem
      //    Umlaut („Olivgrün" gegen den Alt-Text „olivgruen"), ueber die Datei
      //    nie -- und es traegt bei beiden Produkten: `matte-farbe-*` und
      //    `z-farbwahl-*`.
      // ⚠️ Kein Treffer heisst: nichts tun. Eine Galerie, die auf die falsche
      //    Farbe springt, ist schlimmer als eine, die stehen bleibt. Genau so
      //    ist am 22.08.2026 ein grauer Korb in der Braun-Galerie gelandet.
      // ⚠️ `slideTo`, nicht `slideToLoop`: Die Galerie laeuft ohne Schleife
      //    (am 10.09.2026 gemessen, `loop: false`, 15 Folien). Mit Schleife
      //    waeren die Folien verdoppelt und der Index falsch.
      galerieZurFarbe(wert) {
        const quelle = this.farbbild ? this.farbbild(wert) : '';
        if (!quelle) return;
        const datei = quelle.split('?')[0].split('/').pop().replace(/\.[a-z0-9]+$/i, '');
        if (!datei) return;
        const bahn = document.querySelector('.st_pi-swiper');
        if (!bahn || !bahn.swiper) return;
        const folien = [].slice.call(bahn.querySelectorAll('.swiper-slide'));
        let ziel = -1;
        for (let i = 0; i < folien.length; i += 1) {
          const bild = folien[i].querySelector('img');
          // Folien ab der zweiten tragen ihr Bild seit 18.09.2026 in data-src (Swiper-Lazy), bis sie an der Reihe sind
          if (bild && ((bild.getAttribute('src') || '') + ' ' + (bild.getAttribute('data-src') || '')).indexOf(datei) >= 0) {
            ziel = i;
            break;
          }
        }
        if (ziel < 0 || ziel === bahn.swiper.activeIndex) return;
        bahn.swiper.slideTo(ziel);
      }

      // 🔴 Die beiden Geschenkfelder beschriften (10.09.2026).
      //    Das Farbbild kommt aus der Karte im Dialog, nicht aus einer zweiten
      //    Tabelle -- dort steht es ohnehin schon, und eine zweite Quelle waere
      //    eine zweite Wahrheit.
      geschenkZeigen() {
        const dlg = (this.closest('.kkbb') || document).querySelector('[data-geschenkdialog]');
        this.querySelectorAll('.kkbb__zeile--geschenk').forEach((zeile) => {
          const fw = zeile.querySelector('select[data-teil="g-farbe"]');
          const gw = zeile.querySelector('select[data-teil="g-groesse"]');
          if (fw) {
            const name = zeile.querySelector('.kkbb__farbfeld-name');
            const bild = zeile.querySelector('.kkbb__farbfeld-bild');
            if (name && name.textContent !== fw.value) name.textContent = fw.value;
            const karte = dlg ? dlg.querySelector('.kkbb__farbkarte[data-g-farbe="' + CSS.escape(fw.value) + '"] img') : null;
            const quelle = karte ? karte.getAttribute('src') : '';
            if (bild && quelle && bild.getAttribute('src') !== quelle) bild.setAttribute('src', quelle);
          }
          if (gw) {
            const txt = zeile.querySelector('.kkbb__groessenfeld-text');
            if (txt && txt.textContent !== gw.value) txt.textContent = gw.value;
          }
        });
      }

      // Die IDs aller gewaehlten Geschenkvarianten dieser Stufe.
      // ⚠️ Eine Liste, kein einzelner Wert: Stufe 3 traegt zwei Matten, und
      //    jede hat ihre eigene Farbe und Groesse.
      // Eintrag des Nachschlagewerks fuer eine Geschenkzeile: {id, p, c}.
      // 🔑 Ein Objekt, seit dem 11.09.2026 auch mit Preis und Streichpreis --
      //    die Set-Matte kostet etwas, und zeichnen() braucht die Zahl.
      geschenkEintrag(zeile) {
        const fw = zeile.querySelector('select[data-teil="g-farbe"]');
        const gw = zeile.querySelector('select[data-teil="g-groesse"]');
        if (!fw || !gw || !this.geschenk) return null;
        const e = this.geschenk[gw.value + '||' + fw.value];
        if (!e) return null;
        if (typeof e === 'object') return e;
        return { id: e, p: 0, c: 0 };
      }

      geschenkIds(n) {
        const ids = [];
        const panel = this.querySelector('.kkbb__auswahl[data-auswahl="' + n + '"]');
        // 🔴 Das ZWEITE Geschenk (10.09.2026): ein Produkt mit genau einer
        //    Ausfuehrung, deshalb ohne Auswahlzeile und ohne Nachschlagewerk.
        //    Es kommt UNABHAENGIG davon dazu, ob es eine Auswahl gibt.
        const zwei = this.dataset.geschenk2Id;
        const abStufe = Number(this.dataset.geschenk2Ab || 0);
        if (zwei && abStufe > 0 && n >= abStufe) ids.push(String(zwei));
        if (!panel) return ids;
        panel.querySelectorAll('.kkbb__zeile--geschenk').forEach((zeile) => {
          const e = this.geschenkEintrag(zeile);
          const id = e ? e.id : null;
          if (id) ids.push(String(id));
        });
        return ids;
      }

      zeichnen() {
        this.punkteFaerben();
        this.geschenkZeigen();

        // 🔴 Der grosse rote Preis im Block kk_kopf wird von Horizons Morph NICHT
        //    mitgefrischt. Gemessen am 15.08.2026: Klick auf M -> Abruf
        //    ?option_values=… liefert 200, das Formular wechselt korrekt auf
        //    54573063274833, die Staffel springt auf 69,95 € — und
        //    `.kkkopf__jetzt` steht weiter auf 64,95 €. Der Kunde sieht dann den
        //    Preis der kleinen Groesse ueber einer Kaufbox, die die grosse legt.
        // ➡️ Deshalb schreibt die Staffel ihn mit. Sie kennt den Preis der
        //    gewaehlten Variante ohnehin als `this.basis`.
        // 🔴 VERSCHOBEN ans Ende dieser Methode (24.08.2026).
        //    Hier stand `gross.textContent = this.geld(this.basis)` — und
        //    `this.basis` ist der Preis der gewaehlten VARIANTE, also immer ein
        //    Stueckpreis. Am Live-Theme gemessen: bei „2 Koerbe" stand oben
        //    54,95 € ueber der Zeile „Endpreis", waehrend der Knopf 93,42 €
        //    abbuchte.
        //    🔑 Der Zugriff war fuer den GROESSENwechsel gebaut, und dafuer war
        //    `basis` richtig. Als die Mengenstaffel dazukam, wurde er nie
        //    nachgezogen — eine Regel, die bei ihrer Entstehung stimmte und
        //    durch eine Aenderung woanders still falsch wurde.
        //    ➡️ Er steht jetzt unten, wo `gewaehlteSumme` fertig ist.

        // ⛔ Hier standen bis 23.08.2026 zwei weitere Zugriffe auf den Kopfblock:
        //    einer schrieb `.kkkopf__alt` (Streichpreis), einer `.kkkopf__aktion`
        //    (Prozent-Pille). Beide Elemente gibt es nicht mehr — der
        //    Vergleichspreis 84,95 € ist nach § 11 PAngV nicht belegbar, weil er
        //    nie 30 Tage lang verlangt wurde.
        // ⚠️ Der Zugriff auf `.kkkopf__jetzt` oben MUSS bleiben. Horizons Morph
        //    frischt den Kopfblock nicht auf; ohne ihn friert der Preis beim
        //    Größenwechsel auf der zuerst geladenen Größe ein.

        // Welche Stufe ist gewählt? Wird unten für die Kaufleiste gebraucht.
        const gewaehlteStufe = Number(this.querySelector('.kkbb__radio:checked')?.value || 1);
        let gewaehlteSumme = null;
        let gewaehlteVoll = null;
        // 🔴 UPSELL-MODUS (11.09.2026). Die zweite Karte zeigt den AUFPREIS
        //    gegenueber der ersten, nicht die Gesamtsumme: „+ 41,97 € statt
        //    59,95" statt „101,92 € statt 119,90". Der Kunde liest, was der
        //    zweite Korb IHN kostet. Inhaber: „bundle funktion entfernen da das
        //    so wirkt wie kauf kauf kauf ... dann aber nen upsell einfuegen".
        //    Dafuer merkt sich die Schleife die Werte der ersten Stufe.
        // ⚠️ Nur die ANZEIGE aendert sich. `gewaehlteSumme`, Kaufknopf,
        //    Warenkorb und Kasse rechnen weiter mit der echten Summe.
        const upsell = this.dataset.upsell === '1';
        const jubi = this.dataset.jubi === '1';
        let ersteSumme = null;
        let ersteVoll = null;

        this.querySelectorAll('.kkbb__stufe').forEach((stufe, i) => {
          // 🔴 Die Stufennummer kommt aus dem Radio, NICHT aus der DOM-Position.
          //    Seit Stufen ohne Titel uebersprungen werden, sitzt die einzige Karte
          //    an Position 0 und waere als Stufe 1 gerechnet worden: 79,95 statt
          //    39,98 je Korb, kein Streichpreis, keine Ersparnis.
          const n = Number(stufe.querySelector('.kkbb__radio')?.value || i + 1);
          // 🔴 Die Summe wird aus den TATSAECHLICH gewaehlten Zeilen gerechnet,
          //    nicht aus `basis × n`. Ab zwei Koerben darf jede Zeile eine eigene
          //    Groesse tragen, und die Groessen kosten seit 15.08.2026
          //    verschieden viel. Vorher bestimmte Zeile #1 allein den Preis:
          //    S in Zeile 1 und L in Zeile 2 zeigten 97,44 €, waehrend der
          //    Warenkorb 104,94 € nahm — die Anzeige war 7,50 € zu billig.
          // ⚠️ Nur fuer Stufen, die schon einmal sichtbar waren (`gefuellt`).
          //    Vorher stehen die Auswahlfelder auf ihrem ersten Eintrag und nicht
          //    auf dem, was der Kunde oben gewaehlt hat — die unausgewaehlten
          //    Karten zeigten sonst S-Preise, obwohl oben L steht.
          let einzel = null;
          let einzelVoll = null;
          if (n > 1 && this.gefuellt && this.gefuellt[n]) {
            const ids = this.zeilenIds(n);
            if (ids.length === n) {
              const werte = ids.map((id) => this.preise[String(id)]);
              if (werte.every((w) => typeof w === 'number' && w > 0)) {
                einzel = werte;
                einzelVoll = ids.map((id) => this.regulaer(String(id)));
              }
            }
          }
          if (!einzel) {
            einzel = [];
            einzelVoll = [];
            const basisVoll = this.regulaer(this.varianteId, this.basis);
            // 💶 Folgekoerbe (26.09.2026): auch VOR dem ersten Oeffnen einer Stufe gilt ab Zeile 2 der Preis des
            //    Folgeprodukts in Groesse und Farbe von Zeile 1. Sonst zeigte „Mehrere Katzen? Zweiter Korb für …“
            //    bis zum Klick den vollen Preis.
            const schluessel = Object.keys(this.karte || {}).find((k) => String(this.karte[k]) === String(this.varianteId));
            for (let k = 0; k < n; k++) {
              const fk = k > 0 && this.folge && this.folge[k + 1] ? this.folge[k + 1].karte : null;
              const fid = fk && schluessel ? fk[schluessel] : null;
              if (fid && typeof this.preise[String(fid)] === 'number') {
                einzel.push(this.preise[String(fid)]);
                einzelVoll.push(this.regulaer(String(fid)));
              } else {
                einzel.push(this.basis);
                einzelVoll.push(basisVoll);
              }
            }
          }

          // 🎉 `voll` ist die Summe der REGULAEREN Preise (Vergleichspreis, wenn
          //    gepflegt). Im Jubilaeums-Special ist das 64,95 je Korb, gezahlt
          //    werden 49,95: Streichpreis 64,95, Ersparnis 15,00, und ab zwei
          //    Koerben kommt der Mengenrabatt obendrauf (129,90 gegen 84,92).
          let voll = einzelVoll.reduce((a, b) => a + b, 0);

          // 🔴 GENAU SO RECHNET SHOPIFY, gemessen am 15.08.2026 im echten
          //    Warenkorb fuer alle drei Groessen und 1/2/3 Stueck:
          //    Rabatt JE STUECK, und dabei ABGERUNDET — nicht kaufmaennisch.
          //      S ×2: 5995 × 25 % = 1498,75 → 1498 je Stueck → 29,96 € Rabatt
          //    Wer stattdessen die Summe rundet (11990 × 0,75 = 8992,5 → 8993),
          //    zeigt 89,93 €, waehrend die Kasse 89,94 € nimmt. Ein Cent, aber
          //    genau die Sorte Abweichung, wegen der ein Kunde den Warenkorb
          //    wieder zumacht — und § 11 PAngV kennt keine Bagatellgrenze.
          // 🔴 GRATIS-MODUS, eingebaut 08.09.2026 fuer 'zahle 1, nimm 2'.
          //    Shopifys BXGY macht die GUENSTIGSTEN Artikel komplett gratis und
          //    kuerzt nicht prozentual. Am 08.09.2026 im echten Warenkorb gemessen:
          //      2x S  -> 79,95   (einer ganz gratis)
          //      3x S  -> 159,90  (einer ganz gratis, usesPerOrderLimit 1)
          //      S + L -> 89,95   (der GUENSTIGERE ist gratis, nicht der teure)
          //    Mit 50 Prozent je Stueck kaeme hier 79,96 heraus. Ein Cent daneben,
          //    und genau davor warnt der Kommentar oben.
          const satz = this.prozent[n] || 0;
          const gratisAnzahl = this.gratis[n] || 0;
          let summe;
          if (gratisAnzahl > 0) {
            const sortiert = einzel.slice().sort((a, b) => a - b);
            const geschenkt = sortiert
              .slice(0, gratisAnzahl)
              .reduce((a, b) => a + b, 0);
            summe = voll - geschenkt;
          } else {
            summe = einzel.reduce((s, preis) => s + preis - Math.floor((preis * satz) / 100), 0);
          }
          // Bei gemischten Groessen ist der Stueckpreis ein Mittelwert — anders
          // geht es nicht, wenn zwei Koerbe verschieden viel kosten.
          const je = Math.round(summe / n);
          // 🎉 DER ANKER DES SETS (11.09.2026): Das Gratis-Fummelbrett hebt den
          //    Streichwert (`voll`) um seinen echten Preis, in JEDER Stufe
          //    gleich. Die Summe bleibt der Korb. Weil beide Stufen denselben
          //    Anker tragen, bleibt der Aufpreis der zweiten Karte unberuehrt.
          const korbSumme = summe;
          const korbVoll = voll;
          // 💶 v40: Gesamtwerte der Stufe fuer die Stand-Zeile („Du sparst“ wie im Warenkorb, standSchreiben()).
          if (stufe.dataset.kkVoll !== String(korbVoll)) stufe.dataset.kkVoll = String(korbVoll);
          if (stufe.dataset.kkSumme !== String(korbSumme)) stufe.dataset.kkSumme = String(korbSumme);
          if (jubi) voll += Number(this.dataset.g2Voll || 0);
          const sparen = voll - summe;

          // Upsell: Werte der ersten Stufe merken, ab der zweiten als Aufpreis
          // anzeigen. Ersparnis dann in Euro, weil „15 %" neben „+ 41,97 statt
          // 59,95" die falsche Bezugsgroesse nennt (die 15 % gelten fuer beide).
          if (n === 1) { ersteSumme = summe; ersteVoll = voll; }
          let anzSumme = summe, anzVoll = voll, anzSparen = sparen, alsAufpreis = false;
          if (upsell && n > 1 && ersteSumme !== null) {
            anzSumme = summe - ersteSumme;
            anzVoll = voll - ersteVoll;
            anzSparen = anzVoll - anzSumme;
            alsAufpreis = true;
          }

          // 🔑 Nur schreiben, wenn sich der Text wirklich aendert. Damit erzeugt
          //    ein Neuzeichnen mit unveraenderten Werten KEINE Mutation — und der
          //    Beobachter kommt von selbst zur Ruhe, ohne takeRecords().
          //    Mit takeRecords() wurde genau die Meldung verschluckt, die den
          //    Nachzug haette ausloesen muessen: `basis` stand auf 6995, die
          //    Anzeige auf den S-Werten.
          // 🔴 Streichpreis JE KARTE. Er wird aus denselben Zeilen gerechnet wie
          //    die Summe — bei gemischten Groessen ist er sonst falsch, genau wie
          //    es die Summe frueher war (S in Zeile 1, L in Zeile 2).
          // ⚠️ `this.vergleich` kann fuer eine Variante 0 sein, wenn dort kein
          //    Vergleichspreis gepflegt ist. Dann faellt der Streichpreis auf der
          //    ganzen Karte weg, statt eine zu kleine Zahl zu zeigen.
          const setz = (el, txt) => {
            if (el && el.textContent !== txt) el.textContent = txt;
          };

          // 🎉 In der Set-Box zeigt die Korb-Kachel den KORB, nicht das Set.
          //    Die Gesamtsumme steht daneben als data-gesamt (Kaufknopf) und in
          //    der Wertaufstellung darunter.
          const kachelText = jubi && n === 1 && !alsAufpreis ? this.geld(korbSumme) : (alsAufpreis ? '+ ' : '') + this.geld(anzSumme);
          setz(stufe.querySelector('[data-summe]'), kachelText);
          if (jubi && n === 1) {
            // Wertaufstellung: Anker = Summe der heutigen Einzelpreise
            // (Korb + Fummelbrett), daneben der Set-Preis. Nachpruefbar, keine
            // erfundene UVP.
            const r = stufe.querySelector('[data-set-rechnung]');
            if (r) {
              const zeigen = voll > summe;
              if (r.hidden === zeigen) r.hidden = !zeigen;
              const txt = zeigen
                ? (r.dataset.vorlage || '').replace(/\{voll\}/g, this.geld(voll)).replace(/\{summe\}/g, this.geld(summe))
                : '';
              if (r.textContent !== txt) r.textContent = txt;
            }
          }
          // 🔴 Die ECHTE Summe steht daneben als Attribut. Kaufknopf und der
          //    grosse Preis oben lesen `data-gesamt`, nie den Kartentext -- sonst
          //    stuende im Upsell-Modus „In den Warenkorb • + 45,47 €" auf dem
          //    Knopf, waehrend die Kasse 110,42 € nimmt. Genau so in der
          //    Vorschau gesehen, bevor es live ging (11.09.2026).
          {
            const sEl = stufe.querySelector('[data-summe]');
            const gesamt = this.geld(summe);
            if (sEl && sEl.dataset.gesamt !== gesamt) sEl.dataset.gesamt = gesamt;
          }

          // 🔴 Streichpreis auf JEDER Karte (10.09.2026, Inhaber: „schreibe im
          //    banner dann den strichpreis"). Vorher trug ihn nur eine Karte, die
          //    wirklich spart -- die erste stand damit ohne da, obwohl auch sie
          //    unter dem gefuehrten Vorher-Preis liegt.
          // 🔑 Zwei Quellen, in dieser Reihenfolge:
          //    1. die gepflegte UVP-Tabelle aus dem Feld `uvp`, Zeile fuer Zeile
          //       ueber die tatsaechlich gewaehlten Groessen summiert. Bei
          //       gemischten Groessen ist das S-UVP plus L-UVP, nicht 2x eines.
          //    2. ohne gepflegte UVP die Summe der heutigen Einzelpreise ohne
          //       Mengenrabatt. Das ist der bisherige Wert und bleibt der
          //       Rueckfall, damit ein Produkt ohne UVP-Zeile nichts Falsches
          //       zeigt, sondern nur weniger.
          // ⚠️ `voll` und `sparen` bleiben unberuehrt. An ihnen haengen die
          //    Kaufleiste und `gewaehlteVoll`; wer sie hier umrechnet, verschiebt
          //    Betraege, die an ganz anderer Stelle geprueft worden sind.
          // 🔴 NUR wo wirklich ein Mengenrabatt greift (10.09.2026, Inhaber:
          //    „da ist eine falsche angabe man hat bei 1 korb keinen rabatt!").
          //    Er hat recht: Die Staffel beginnt bei zwei Stueck. Bei einem Korb
          //    ist 64,95 der regulaere Preis, und `compareAtPrice` steht an allen
          //    neun Varianten auf null -- es gibt also gar keinen frueheren Preis.
          // ⛔ Die Fassung vom selben Tag, die den Streichpreis aus der
          //    UVP-Tabelle holte, ist zurueckgenommen. Sie zeigte an der
          //    Einzelkarte 84,95 durchgestrichen und behauptete damit eine
          //    Preissenkung, die nicht stattfindet. Genau der Fall des § 11 PAngV.
          // 🔑 Was bleibt, ist belegbar: die Summe der HEUTE geltenden
          //    Einzelpreise ohne Mengenrabatt. Bei zwei Koerben 129,90 gegen
          //    110,42, und das sind exakt die 15 Prozent, die die Kasse abzieht.
          // 🧺 v45 (26.09.2026), Fummelbrett als normales Bundle, Inhaber: „1 fummelbrett oder 2 fummelbretter oder 3
          //    und bei 2 kriegt man 10% auf beide und bei 3 20% auf alle 3“. Klassische Karten (ohne Upsell, ohne
          //    Special): Streichpreis = heutiger Preis mal Anzahl, die Pille nennt genau den Staffelsatz. Karte 1 bleibt
          //    ohne Strich und ohne Pille, der Herbst-Preis steht schon in der Preiszeile darueber (keine Dopplung).
          const klassisch = !upsell && !jubi;
          const ohneStaffel = einzel.reduce((a, b) => a + b, 0);
          if (jubi && n === 1 && !alsAufpreis) {
            setz(stufe.querySelector('[data-voll]'), korbVoll > korbSumme ? this.geld(korbVoll) : '');
          } else if (klassisch) {
            setz(stufe.querySelector('[data-voll]'), (satz > 0 || gratisAnzahl > 0) && ohneStaffel > summe ? this.geld(ohneStaffel) : '');
          } else {
            setz(stufe.querySelector('[data-voll]'), anzSparen > 0 ? this.geld(anzVoll) : '');
          }

          // 🔴 Der Stueckpreis ist am 10.09.2026 entfernt worden, Inhaber:
          //    „entferne den 'preis pro korb' aus allen preisbannern".
          //    An seiner Stelle steht jetzt der Streichpreis, der dieselbe Frage
          //    beantwortet, ohne dass der Kunde eine dritte Zahl lesen muss.

          // 🔴 Die Ersparnis bezieht sich seit 23.08.2026 IMMER auf den aktuellen
          //    Einzelpreis mal Anzahl (`voll`) — nie mehr auf einen Streichpreis.
          //    Der Streichpreis ist von der Seite verschwunden, und eine
          //    Ersparnis, die sich auf eine nicht mehr sichtbare Zahl bezieht,
          //    kann niemand nachrechnen. Was man nicht nachrechnen kann, glaubt
          //    man nicht — und genau das war der Eindruck, den der Inhaber
          //    gemeldet hat.
          //    Gegenprobe S: 2 × 54,95 = 109,90 − 93,42 = 16,48 €.
          //                  3 × 54,95 = 164,85 − 123,66 = 41,19 €.
          setz(
            stufe.querySelector('[data-sparen]'),
            jubi && n === 1
              // 🎉 Im Special-Modus traegt die Korb-Kachel die Ersparnis als
              //    Pille („Du sparst 29 %"). Der Streichpreis steht daneben in
              //    `[data-voll]`; eine Sternify-Preiszeile gibt es auf der Seite nicht.
              //    In PROZENT (Inhaber, 14.09.2026: "gib das lieber in prozent an das
              //    wirkt besser"), kaufmaennisch gerundet: 20 von 69,95 sind 29 %.
              ? (this.dataset.special === '1' && sparen > 0 && voll > 0 ? (this.dataset.sparen || 'Du sparst') + ' ' + Math.round((sparen * 100) / voll) + ' %' : '')
              : alsAufpreis
              ? (anzSparen > 0 ? (this.dataset.sparen || 'Du sparst') + ' ' + this.geld(anzSparen) : '')
              : klassisch
              ? (ohneStaffel > summe
                  ? (this.dataset.sparen || 'Du sparst') + ' ' + (gratisAnzahl > 0 ? this.geld(ohneStaffel - summe) : satz + ' %')
                  : '')
              : sparen > 0
              ? (gratisAnzahl > 0
                  // 🔑 Im Gratis-Modus steht KEIN Prozentsatz da. 'Du sparst
                  //    79,95 · 50 % Mengenrabatt' waere zwar rechnerisch richtig,
                  //    beschreibt aber das falsche Angebot: verschenkt wird ein
                  //    ganzer Korb, nicht die Haelfte von zweien.
                  // 🔴 Am 08.09.2026 gekuerzt. Die lange Fassung lautete
                  //    'Du sparst 79,95 € · ein Korb gratis' und war damit
                  //    465 px breit — 86 Prozent der Karte. Eine Pille, die
                  //    fast die ganze Breite fuellt, IST ein Balken, egal
                  //    welche Farbe sie traegt. Genau das hat der Inhaber als
                  //    'zu aufdringlich' gemeldet.
                  // 🔑 Der zweite Teil war ohnehin doppelt: 'ein Korb gratis'
                  //    steht seit demselben Tag im Kartentitel
                  //    ('1 Korb + 1 Gratis'). Was der Titel sagt, muss die
                  //    Pille nicht wiederholen.
                  ? (this.dataset.sparen || 'Du sparst') + ' ' + this.geld(sparen)
                  // 🔴 Nur noch der Prozentsatz (10.09.2026, Inhaber: „zeige nur
                  //    'sparen sie ...%' unter '2 Koerbe'"). Der Eurobetrag war
                  //    doppelt, seit der Streichpreis in der Karte steht: 129,90
                  //    durchgestrichen neben 110,42 sagt dieselbe Zahl. Und die
                  //    lange Fassung brach auf 375 px zweizeilig um und fuellte
                  //    damit die halbe Karte.
                  //    ⚠️ Damit entfaellt auch die Kurzform fuer sehr schmale
                  //    Geraete: „Du sparst 15 %" misst rund 88 px und passt
                  //    ueberall, es gibt nichts mehr zu kuerzen.
                  : (this.dataset.sparen || 'Du sparst') + ' ' + satz + ' %')
              : ''
          );

          if (n === gewaehlteStufe) {
            gewaehlteSumme = summe;
            // `voll` ist die Summe der Einzelpreise OHNE Mengenrabatt — bei
            // gemischten Groessen also S+L und nicht 2×S. Genau deshalb wird sie
            // hier aus derselben Schleife genommen und nicht aus basis×n.
            gewaehlteVoll = voll;
          }
        });

        // 🔴 Die Kaufleiste am unteren Rand zeigt jetzt den RICHTIGEN Betrag.
        //    Ihr Preis war per CSS ausgeblendet, weil Horizon dort den
        //    Stückpreis rendert: „54,95 €" neben einem Knopf, der bei der
        //    Dreier-Stufe 123,66 € auslöst. Verstecken war die Notlösung;
        //    überschreiben ist die richtige. Auf dem Handy ist diese Leiste der
        //    Knopf, den die meisten wirklich drücken.
        // ⚠️ Horizons eigene Preis-Kinder werden per CSS ausgeblendet, NICHT aus
        //    dem DOM geworfen. Die Regel steht in `sections/product-information.liquid`
        //    bei `.sticky-add-to-cart__price:has([data-kk-leistenpreis])`.
        //    🔴 Bis zum 24.08.2026 stand sie NUR in diesem Kommentar. Wer hier etwas
        //    ändert, prüft dort nach — ein Kommentar ist keine Umsetzung. Ein innerHTML-Reset erzeugte bei jedem Neuaufbau
        //    eine Mutation, der Beobachter feuerte erneut, und die Schleife käme
        //    nie zur Ruhe. Angehängt wird nur, was noch fehlt.
        // 🔴 Der grosse Preis oben in der Kaufbox — er muss den Betrag zeigen,
        //    den der Kaufknopf ausloest, nicht den Stueckpreis. Direkt darunter
        //    steht „Endpreis · Versand nach Deutschland kostenlos"; eine Zahl,
        //    die so beschriftet ist und nicht abgebucht wird, ist keine
        //    Anzeigefrage mehr.
        // ⚠️ `this.basis` bleibt als Rueckfall: Kaeme `gewaehlteSumme` je als
        //    null zurueck, stuende die Kaufbox sonst ohne Preis da.
        // ⛔ Klassenname `.kkkopf__jetzt` NICHT aendern — Horizons Morph frischt
        //    den Kopfblock nicht auf, dieser Zugriff ist die einzige
        //    Aktualisierung, die er bekommt.
        const gross = document.querySelector('.kkkopf__jetzt');
        if (gross) {
          const betrag = gewaehlteSumme != null ? gewaehlteSumme : this.basis;
          const txt = this.geld(betrag);
          if (gross.textContent !== txt) gross.textContent = txt;
        }

        // 🔴 Streichpreis neben der Paketsumme: was dieselbe Menge OHNE
        //    Mengenrabatt kostet. Kein frueherer Preis, sondern der heute
        //    geltende Einzelpreis mal Anzahl — deshalb belegbar und kein
        //    Fall des § 11 PAngV.
        // ⚠️ Bei einer Stufe ohne Rabatt ist voll === summe. Dann MUSS der
        //    Leerstring geschrieben werden, sonst stuende derselbe Betrag
        //    zweimal nebeneinander, einmal durchgestrichen. `:empty` nimmt ihn
        //    dann aus dem Fluss.
        // 🔴 Bei GENAU EINEM Korb gibt es keine Paketsumme zum Durchstreichen —
        //    dort steht seit dem 06.09.2026 der Vorher-Preis der Groesse.
        //    Inhaberauftrag: "zeige diesen rabattpreis nur bei 1 korb".
        // ⚠️ Deshalb NICHT ueber compareAtPrice geloest: das wuerde den
        //    Streichpreis auch in der Warenkorb-Schublade und bei zwei und drei
        //    Koerben zeigen, und dort steht schon die Paketsumme.
        const altPreis = document.querySelector('.kkkopf__alt');
        if (altPreis) {
          let txt = '';
          if (gewaehlteVoll != null && gewaehlteSumme != null && gewaehlteVoll > gewaehlteSumme) {
            txt = this.geld(gewaehlteVoll);
          } else if (gewaehlteSumme != null && gewaehlteSumme === this.basis) {
            const uvp = this.uvpFuer(this.basis);
            if (uvp && uvp > this.basis) txt = this.geld(uvp);
          }
          if (altPreis.textContent !== txt) altPreis.textContent = txt;
        }

        // 🎉 Die dezente Zeile fuer den zweiten und dritten Korb: {aufpreis} ist der STUECKPREIS des Korbs, mit dem er
        //    danach in seiner Zeile und im Warenkorb steht, {voll} sein Regulaerpreis. Beide aus angebotPreis(n):
        //    Groesse und Farbe der Zeile davor, mit Folgeprodukt dessen Festpreis, sonst der Stufenrabatt.
        // 💶 v44 (26.09.2026 abends): vorher las der dritte Korb vor dem Oeffnen die Groesse von Korb 1
        //    (folgePreisZeile) bzw. rechnete eine Differenz der Stufensummen. Mit Korb 2 in 6–8 kg stand so
        //    „Dritter Korb für 20,96 € statt 79,95 €“ da.
        const zk = this.querySelector('[data-zweitkorb-titel]');
        const a2 = zk ? this.angebotPreis(2) : null;
        if (zk && a2) {
          const txt = (zk.dataset.vorlage || '')
            .replace(/\{aufpreis\}/g, this.geld(a2.preis))
            .replace(/\{voll\}/g, this.geld(a2.voll));
          if (zk.textContent !== txt) zk.textContent = txt;
        }
        const dk = this.querySelector('[data-drittkorb-titel]');
        const a3 = dk ? this.angebotPreis(3) : null;
        if (dk && a3) {
          const txt = (dk.dataset.vorlage || '')
            .replace(/\{aufpreis\}/g, this.geld(a3.preis))
            .replace(/\{voll\}/g, this.geld(a3.voll));
          if (dk.textContent !== txt) dk.textContent = txt;
        }
        // 💶 v44: keine gruenen Nachlass-Schilder mehr (Inhaber will „Zweiter Korb für … statt …“); rabattPille() mit 0
        //    haelt sie leer und versteckt, der Code bleibt fuer spaeter.
        this.querySelectorAll('[data-zweitkorb-rabatt], [data-drittkorb-rabatt], [data-zeile-rabatt]').forEach((el) => this.rabattPille(el, 0));

        try { this.standSchreiben(); } catch (e) {}

        const leistenPreis = document.querySelector('.sticky-add-to-cart__price');
        if (leistenPreis && gewaehlteSumme != null) {
          let ziel = leistenPreis.querySelector('[data-kk-leistenpreis]');
          if (!ziel) {
            ziel = document.createElement('span');
            ziel.setAttribute('data-kk-leistenpreis', '');
            leistenPreis.appendChild(ziel);
          }
          const txt = this.geld(gewaehlteSumme);
          if (ziel.textContent !== txt) ziel.textContent = txt;
        }
      }
    }

    customElements.define('buybox-ladder', BuyboxLadder);
  })();


  /* ═══ Kaufknopf mitziehen ══════════════════════════════════════════════
     Sternifys Knopf rechnet seine eigene Summe: Stueckpreis mal Menge, ohne
     Mengenrabatt. Bei zwei Koerben stand dort 139,90 EUR, in der Staffel
     118,92 EUR. Zwei Betraege auf einem Bildschirm, und der teurere steht auf
     dem Knopf, den man druecken soll.

     🔑 Die Staffel ist hier die Wahrheit, weil ihr Betrag der ist, den der
     Warenkorb am Ende zieht.
     ⚠️ Idempotent geschrieben: Der Beobachter haengt auch am Knopf, und ohne
     den Vergleich vor dem Schreiben wuerde er sich endlos selbst ausloesen.
     ⚠️ Die Vorsilbe wird aus dem vorhandenen Text gelesen, nicht gesetzt.
     Wer sie in Sternify aendert, soll sie behalten. */
  (function () {
    'use strict';

    function summe() {
      var r = document.querySelector('.kkbb__radio:checked');
      if (!r) return '';
      var stufe = r.closest('.kkbb__stufe');
      var s = stufe ? stufe.querySelector('.kkbb__summe') : null;
      // Erst die echte Summe aus dem Attribut, der Kartentext ist im
      // Upsell-Modus ein Aufpreis („+ 45,47 €") und darf nicht auf den Knopf.
      return s ? (s.dataset.gesamt || s.textContent.trim()) : '';
    }

    function knopf() {
      return document.querySelector('form[action*="/cart/add"] .st_pi-atc-inner')
          || document.querySelector('form[action*="/cart/add"] .st_pi-atc');
    }

    function schreiben() {
      var b = knopf();
      if (!b) return;
      // 🔴 Waehrend der Kaufklick laeuft oder die Bestaetigung steht, hat
      //    der Knopf einen Statustext (data-kk-status, gesetzt von
      //    knopfStatus() in buybox-ladder). Der darf nicht ueberschrieben werden.
      var aussen = b.closest('.st_pi-atc') || b;
      if (aussen.dataset && aussen.dataset.kkStatus) return;
      var betrag = summe();
      if (!betrag) return;
      var roh = b.textContent.trim();
      // 🍂 Nach dem Ende des Specials traegt #kk-staffel die Vorsilbe fest
      //    (data-kauf-vorsilbe): Der Sternify-Knopf sagt sonst weiter
      //    „Herbst-Set sichern", obwohl die Set-Box laengst weg ist.
      var w = document.querySelector('#kk-staffel');
      var fest = w && w.dataset ? w.dataset.kaufVorsilbe : '';
      var vorsilbe = fest || (roh.indexOf('•') > -1 ? roh.split('•')[0].trim() : roh);
      if (!vorsilbe) return;
      var soll = vorsilbe + ' • ' + betrag;
      if (roh !== soll) b.textContent = soll;
    }

    var beob = new MutationObserver(function () {
      window.requestAnimationFrame(schreiben);
    });

    function start() {
      var w = document.querySelector('#kk-staffel');
      if (!w) { setTimeout(start, 400); return; }
      schreiben();
      beob.observe(w, { subtree: true, childList: true, characterData: true,
                        attributes: true, attributeFilter: ['class', 'checked'] });
      var b = knopf();
      if (b) beob.observe(b, { subtree: true, childList: true, characterData: true });
      document.addEventListener('change', function () { setTimeout(schreiben, 60); }, true);
      document.addEventListener('click', function () { setTimeout(schreiben, 140); }, true);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', start);
    } else {
      start();
    }
  })();


  /* ═══ Brücke: Hauptauswahl auf die Staffelzeilen ═══════════════════════
     🔴 Fehler, gemessen am 09.09.2026 nach der Preisumstellung nach Groesse:
     Hauptauswahl auf Ø 46 gestellt, Stufe 1 sprang auf 74,95 EUR, Stufe 2
     blieb auf 110,42 EUR stehen. Der Kaufknopf folgte Stufe 2. Die Seite
     zeigte damit 110,42 EUR, die Kasse haette 127,42 EUR genommen.

     🔑 Kein Rechenfehler. Ab zwei Koerben rechnet zeichnen() aus den
     TATSAECHLICH gewaehlten Zeilen, nicht aus Basis mal Menge. Die Zeilen
     standen weiter auf Ø 36, weil `hauptAufAlleZeilen()` Horizons
     Bedienelemente sucht. Sternifys Optionsfelder heissen
     `st-pi-option-<sectionid>-0` fuer die Groesse und `-1` fuer die Farbe.

     ⚠️ Dieselbe Klasse Fehler wie beim Kaufknopf: portierter Code sucht die
     Selektoren seiner alten Umgebung. Wer diese Staffel in eine dritte
     Kaufbox haengt, prueft ZUERST, wie deren Bedienelemente heissen. */
  (function () {
    'use strict';

    function staffel() { return document.querySelector('buybox-ladder'); }

    function uebertragen(radio) {
      var el = staffel();
      if (!el || !radio || !radio.name) return;
      /* Der letzte Namensteil ist der Optionsindex: 0 Groesse, 1 Farbe. */
      var teil = /-0$/.test(radio.name) ? 'groesse' : (/-1$/.test(radio.name) ? 'farbe' : null);
      if (!teil) return;
      var wert = String(radio.value);
      var geaendert = false;
      el.querySelectorAll('.kkbb__auswahl select[data-teil="' + teil + '"]').forEach(function (s) {
        var passt = Array.prototype.some.call(s.options, function (o) { return o.value === wert; });
        if (passt && s.value !== wert) {
          s.value = wert;
          s.dispatchEvent(new Event('change', { bubbles: true }));
          geaendert = true;
        }
      });
      if (geaendert && typeof el.zeichnen === 'function') {
        [0, 120, 400].forEach(function (ms) { setTimeout(function () { el.zeichnen(); }, ms); });
      }
    }

    document.addEventListener('change', function (e) {
      var r = e.target;
      if (r && r.type === 'radio' && /st-pi-option/.test(r.name || '')) {
        [0, 1100, 1700].forEach(function (ms) { setTimeout(function () { uebertragen(r); }, ms); });
      }
    }, true);

    /* Sternify setzt die Auswahl teils per Klick auf ein Label, ohne dass ein
       change-Ereignis am Radio ankommt. Deshalb zusaetzlich nachfassen. */
    document.addEventListener('click', function (e) {
      /* 🔴 KEINE Bedingung auf ein umschliessendes <label>. Sternifys
         Optionsfelder liegen frei im Markup, ohne Label darum. Die frühere
         Fassung stieg deshalb bei jedem Klick sofort aus, und die Zeilen der
         Staffel folgten der Hauptauswahl nie. Gemessen: Variante wechselte,
         Zeilen blieben auf Ø 36, Stufe 2 fror auf 101,92 EUR ein. */
      if (!e.target || !e.target.closest) return;
      /* 🔴 Mehrfach und SPAET nachfassen. Die Staffel selbst zieht bei
         `shopify:product:select` gestaffelt nach (30, 150, 400, 900 ms) und
         setzt die Zeilen dabei auf ihren alten Stand zurueck. Ein einzelner
         Lauf nach 260 ms wurde davon ueberschrieben, und Stufe 2 blieb auf
         dem Preis der zuerst geladenen Groesse stehen.
         ⚠️ Der letzte Lauf MUSS nach 900 ms liegen, sonst gewinnt sie. */
      [260, 1100, 1700].forEach(function (ms) {
        setTimeout(function () {
          document.querySelectorAll('input[type="radio"]:checked').forEach(function (r) {
            if (/st-pi-option/.test(r.name || '')) uebertragen(r);
          });
        }, ms);
      });
    }, true);
  })();
