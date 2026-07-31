# DIE ERSTE TIKTOK-ANZEIGE — Bauanleitung mit KI-Darsteller

*Angelegt 24.07.2026 · gehört zu `45_ki-videotools.md` (Toolvergleich) und
`47_bildsprache-ki-prompts.md` (Bildregeln). Hier steht nur: was konkret zu tun ist.*

---

## Der Kernfehler, den fast jeder mit KI-Darstellern macht

Ein KI-Avatar, der sagt *„Ich benutze die seit drei Monaten"* oder *„Mein Glasstrohhalm
ist mir im Spülbecken zerbrochen"*, ist eine **erfundene Verbrauchermeinung**.

- **§ 5b Abs. 3 UWG** — Bewertungen und Erfahrungsberichte müssen echt sein.
- **Anhang Nr. 23b/23c UWG** — erfundene Erfahrungsberichte sind *per se* unlauter,
  ohne dass eine Irreführung im Einzelfall nachgewiesen werden muss.

Ein Hinweis „KI-generiert" heilt das **nicht**. Gekennzeichnet oder nicht — die Aussage
bleibt eine Erfahrung, die niemand gemacht hat.

**Die Grenze verläuft so:**

| ❌ Nicht sagen lassen | ✅ Stattdessen |
|---|---|
| „Ich benutze die seit …" | „Sipra-Halme sehen aus wie Glas." |
| „Meiner ist zerbrochen." | „Glasstrohhalme können splittern." |
| „Ich liebe die total." | „Deshalb gibt es Sipra." |
| „Kann ich nur empfehlen." | „5er-Set 19,95 €, Versand kostenlos." |

Der Avatar ist **Sprecher der Marke**, nicht Kundin. Wer das trennt, ist auf der sicheren
Seite — und die Anzeige verliert dadurch nichts, weil der Hook ohnehin aus der
Produktaussage kommt, nicht aus einer behaupteten Biografie.

---

## Was der Avatar nicht kann, und wie man es umgeht

KI-Darsteller scheitern zuverlässig daran, ein **konkretes reales Produkt** in der Hand
zu halten: Der Halm verformt sich, die Finger verschmelzen, die Lichtbrechung springt.
Bei einem transparenten Produkt ist das der schwerste Fall überhaupt (`45_ki-videotools.md` § 4).

**Deshalb wird getrennt:**

- **Avatar spricht** — Brustbild, neutraler Hintergrund, kein Produkt in der Hand.
- **Produkt kommt aus unseren echten Fotos** — als Schnittbild dazwischen, mit langsamem
  Zoom (Ken-Burns). Das sind echte Aufnahmen, keine KI, und sie zeigen das, was geliefert wird.

Das ist nicht der Kompromiss, es ist die bessere Anzeige: Der Zuschauer sieht das reale
Produkt statt einer KI-Halluzination davon.

---

## Aufbau, 15 Sekunden, 9:16

| Zeit | Bild | Ton |
|---|---|---|
| 0–2 s | Avatar, Brustbild | **Hook** |
| 2–6 s | Produktfoto Trinkhalme, langsamer Zoom | Nutzenaussage |
| 6–10 s | Produktfoto Riffelglas mit Eiskaffee | zweite Aussage |
| 10–13 s | Avatar | Preis + Versand |
| 13–15 s | Standbild Produkt + Schriftzug | **CTA** |

**Dauerhaft im Bild:** kleiner Schriftzug **„KI-generiert"**, unten, gut lesbar.
Dazu in TikTok den **AIGC-Schalter** setzen und in der Caption `#KIgeneriert` schreiben.
Warum dreifach: Der Schalter deckt die Plattformregel ab, der Schriftzug den AI Act
(Art. 50 Abs. 4 verlangt „bei der erster Wahrnehmung"), die Caption ist der Beleg,
wenn jemand die Kennzeichnung bestreitet. Kostet nichts.

---

## Fertiges Sprechskript (deutsch, ~15 s)

Drei Hooks — **alle drei produzieren und gegeneinander testen**, das ist der eigentliche
Zweck der ersten Kampagne. Der Rest des Skripts bleibt identisch.

> **Hook A (Kategorie-Problem)**
> „Glasstrohhalme sehen gut aus. Bis einer im Spülbecken bricht."
>
> **Hook B (direkte Ansprache)**
> „Wenn dein Strohhalm hübsch sein soll, aber nicht aus Glas — kurz herhören."
>
> **Hook C (Neugier)**
> „Der Trick an durchsichtigen Strohhalmen ist nicht die Optik."

**Danach für alle drei gleich:**

> „Sipra-Halme sehen aus wie Glas. Splittern aber nicht wie Glas.
> Dreißig Zentimeter, wiederverwendbar, Reinigungsbürste liegt bei —
> damit du auch siehst, ob er innen sauber ist.
> Fünferset neunzehn fünfundneunzig, Versand kostenlos.
> Link ist im Profil."

Jeder Satz ist gegen `50_recht.md` geprüft: keine Materialaussage, kein
Sicherheitsversprechen, kein Streichpreis, keine erfundene Erfahrung.
**„Splittert nicht wie Glas" ist der einzige zugelassene Sicherheitsvergleich** — genau
so, nicht „bruchsicher", nicht „unzerbrechlich".

---

## Werkzeuge, in dieser Reihenfolge

**1. Pippit** (ByteDance, Gratis-Stufe) — hat KI-Avatare *und* ist TikTok-nah.
Damit anfangen, weil es nichts kostet und das Format direkt richtig ausgibt.
⚠️ Vorbehalt aus `45_ki-videotools.md`: ByteDance räumte sich in der Vergangenheit weite
Lizenzen an hochgeladenen Inhalten ein — die Bedingungen vor dem Foto-Upload lesen.

**2. Creatify** (39 $/Monat) — erst, wenn Pippits Avatare zu steif wirken.
1.500 Darsteller, URL → UGC-Anzeige.

**3. Arcads** — erst bei laufendem Ad-Budget, für Massentests von Hooks.

**Nicht nötig für die erste Anzeige:** Kling und Veo. Die sind für Produktbewegung da.
Für Anzeige Nummer eins reichen Standbilder mit Zoom.

---

## Reihenfolge, in der es funktioniert

1. **Website live** (Netlify + Domain) — sonst zeigt die Anzeige ins Leere.
2. **TikTok-Pixel** anlegen, ID in `website/consent.js` (`var TIKTOK = …`).
   Ohne Pixel misst die Kampagne nichts und lernt nichts.
3. Drei Videos bauen (Hook A/B/C), jeweils mit KI-Kennzeichnung.
4. **Erst organisch posten.** Kostet null und zeigt in 24 h, welcher Hook hält.
   Der Gewinner wird die bezahlte Anzeige — nicht umgekehrt.
5. Dann Kampagne im TikTok Ads Manager, ein Ad-Set, drei Creatives.

Schritte 1, 2 und 5 sind `[USER]` — Login, Zahlung, Vertragsannahme (R7).

---

## Vor dem Hochladen: sechs Punkte prüfen

1. Sagt der Avatar irgendwo „ich" über eine **Erfahrung**? → raus.
2. Fällt, prallt oder zerbricht irgendetwas im Bild? → raus (`47_bildsprache-ki-prompts.md`).
3. Spülmaschine, Dampf, heißes Getränk im Bild? → raus.
4. Hat die KI ein **Siegel oder Logo erfunden** (BPA-frei-Symbol, Glas-Gabel)? Sie tut das
   unaufgefordert. Jeden Frame prüfen.
5. Steht „KI-generiert" sichtbar im Video **und** ist der TikTok-Schalter gesetzt?
6. Stimmen Preis und Versandaussage mit dem Shop überein?

---

## Hook C ersetzt — der Bezug auf das virale Video (24.07.2026)

Der Inhaber wollte einen dritten Hook, der das kursierende Video aufgreift, in dem jemand
nach einem gebrochenen Glasstrohhalm im Krankenhaus landet: *„hier macht das damit das nicht
passiert oder so"*.

**Kommerziell ist das die stärkste Richtung** — es ist der Anlass, aus dem die Marke
überhaupt entstanden ist. **Ein Satz darin ist aber gesperrt.**

### Wo genau die Grenze verläuft

„Damit dir das nicht passiert" ist ein **Sicherheitsversprechen über unser Produkt**.
`50_recht.md` § 3 erlaubt ausschließlich die Materialaussage „splittert nicht wie Glas" —
nicht „schützt vor Verletzung". Rechtlich zählt der Gesamteindruck: Die Verknüpfung
*Krankenhaus → deshalb Sipra* **ist** diese Aussage, auch wenn das Wort „sicher" nie fällt.

Zwei weitere Gründe, unabhängig davon:
- **R5.** Das Video ist uns nicht verifiziert. Auf einen konkreten fremden Krankheitsfall
  Bezug zu nehmen, den wir nicht geprüft haben, ist eine unbelegte Tatsachenbehauptung —
  bei identifizierbaren Personen zusätzlich § 22 KUG und Persönlichkeitsrecht.
- **TikTok lehnt es ab.** Anzeigen, die mit Verletzungsangst arbeiten, verstoßen gegen die
  Werberichtlinien. Die Anzeige liefe gar nicht erst aus.

### Die Lösung: auf den Diskurs verweisen, nicht auf die Verletzung

Dass über etwas geredet wird, ist eine überprüfbare Tatsache. Was in dem Video passiert,
ist eine Behauptung. **Der Zuschauer ergänzt den Rest ohnehin selbst — und was er selbst
denkt, wirkt stärker als das, was man ihm sagt.**

| | Hook C |
|---|---|
| **C1 · Empfehlung** | „Du weißt genau, welches Video ich meine. Reden wir über das, was man stattdessen nimmt." |
| C2 | „Ein Video reicht. Und du guckst deinen Glasstrohhalm plötzlich anders an." |
| C3 | „Nach dem Video ist die Frage nicht mehr, ob Glas schön aussieht. Sondern was man stattdessen nimmt." |

**C1** trifft null Aussage und erzeugt maximale Komplizenschaft: Wer das Video kennt, fühlt
sich gemeint; wer es nicht kennt, will wissen, was gemeint ist. Beide bleiben dran.
**C2** beschreibt, was im Zuschauer vorgeht, statt was Glas anrichtet — spricht über *ihn*
statt über das Produkt und ist damit unangreifbar.

### ⛔ Sätze, die nie ins Skript dürfen

- „damit das nicht passiert" / „damit dir das nicht passiert"
- „bevor du im Krankenhaus landest"
- „sicher", „bruchsicher", „unzerbrechlich", „verletzungsfrei"
- jede Nachstellung eines Bruchs, einer Wunde oder einer Verletzung im Bild

### Vortrag

Ruhig und beiläufig, **nicht dramatisch**. Der Kontrast zwischen schwerem Anlass und
gelassenem Ton ist genau das, was die Marke von Panikmache trennt — und was Leute
stehenbleiben lässt. Passt zur Tonvorgabe aus `10_marke.md`: *„gewinnt, indem sie einen
echten Nachteil von Glas benennt — nicht, indem sie Angst verkauft."*

---

## Hook C, zweite Überarbeitung — Spezifität ohne Namensnennung (24.07.2026)

Rückfrage des Inhabers: ob der Hook nicht konkreter sein müsse, *„so du hast das Video
gesehen von blabla oder so"*. Das Anliegen ist richtig — „irgendein Video" ist schwach.

### ⛔ Einen realen Creator zu nennen, ist gesperrt

Ein fremder Name in einer Werbeanzeige ist **kommerzielle Nutzung der Person**:
§ 12 BGB (Namensrecht), § 22 KUG, allgemeines Persönlichkeitsrecht. Ohne Einwilligung
abmahnbar. Zusätzlich suggeriert es eine Empfehlung, die nicht existiert (§ 5 UWG) —
und bei einer Person, die verletzt wurde, kommt die Verwertung eines fremden
Gesundheitsschadens zu Werbezwecken dazu.

### ✅ Die stärkere Spezifität gehört uns selbst

> **„Sipra gibt es wegen eines Videos. Du hast es wahrscheinlich auch gesehen."**

Warum das mehr trägt als ein Name:
- Es benennt eine **Ursache** statt einer Andeutung — das ist die Spezifität, die gesucht war.
- Es ist **wahr**: Genau so steht die Gründungsgeschichte auf `index.html`
  („Ende 2025 ging ein Video über splitternde Glasstrohhalme viral").
  Wir berichten unsere eigene, veröffentlichte Markengeschichte — keine fremde Behauptung.
- **Null Sicherheitsaussage.** Der Zuschauer denkt beim zweiten Satz an das Video, das *er*
  gesehen hat. Seine eigene Erinnerung wirkt stärker als jede Behauptung von uns.
- „wahrscheinlich" ist die ehrliche Einschränkung — sie macht den Satz glaubwürdig
  statt anbiedernd.

### Am Sprechtext geändert

| vorher | nachher | Grund |
|---|---|---|
| „Reinigungsbürste liegt bei — damit du auch siehst, ob er innen sauber ist" | „mit Reinigungsbürste. **Du siehst, ob er innen sauber ist.**" | 3 Wörter kürzer (Video lag über 15 s) und die Aussage handelt jetzt vom Zuschauer statt von einem Zubehörteil |
| Hook 2,0 s | **Hook 4,5 s, eine Einstellung** | Der Hook hat eine Pause in der Mitte; der erste Satz muss landen, bevor der zweite kommt |

### Am Prompt ergänzt (fehlte vorher)

1. **Erstes Bild definiert** — Sprecherin bereits im Bild, mitten im ersten Wort. Das erste
   Bild wird zum Thumbnail und entscheidet über einen großen Teil der Views. Ohne Vorgabe
   setzt Pippit ein Logo- oder Schwarzbild davor.
2. **Verbot von Fremdmaterial** — Pippit schiebt sonst eigenes Stock-Archivmaterial zur
   Überbrückung ein. Dieses Material kennt keine unserer Bildregeln (§ 5.4
   `45_ki-videotools.md`): fallende Gläser, dampfende Tassen, Spülmaschinen.
   Anweisung: lieber ein Foto länger stehen lassen.
3. **Untertitel-Vorgabe** (weiß auf dunklem Balken, max. zwei Zeilen) statt Pippit-Vorgabe.
4. **Tonvorgabe** — keine Musik über der Stimme, kein Trend-Sound. Der ruhige Ton ist das
   Markenmerkmal gegenüber Panikmache.
5. **Wortverbotsliste erweitert um „Tritan"** — rutscht sonst rein, sobald der Lieferant es
   erwähnt hat. Erlaubt erst mit schriftlicher Materialbestätigung (`50_recht.md` § 1).
6. **„Keine Namen realer Personen oder Creator"** ausdrücklich in die Verbotsliste.

➡️ Der vollständige, einsetzbare Prompt steht im Chatverlauf vom 24.07. und wird bei der
ersten echten Produktion hier als Codeblock nachgetragen.
