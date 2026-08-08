# Was die 30.000 Views wirklich sind — gemessen am 06.08.2026, nachts

*Direkt aus den Konten abgelesen, nicht geschätzt. Anlass: die Frage des Inhabers, warum aus
„fast 30.000 Views" maximal ~10 Website-Besucher wurden.*

---

## 1. TikTok `@ordvik.de` — 13 Videos, **8.058 Views**

| | |
|---|---|
| Views gesamt | **8.058** |
| Median je Video | **329** |
| Follower | **25** |
| Likes gesamt | **126** |

**Verteilung:** 1.662 · 1.313 · 1.044 · 903 · 809 · 390 · 329 · 283 · 281 · 275 · 268 · 255 · 246

🔴 **Acht von dreizehn Videos stehen zwischen 246 und 390 Views.** Das ist keine Zufallsstreuung,
das ist TikToks **Testpublikum**: Ein neues Video wird einigen hundert Menschen gezeigt, und nur
wenn Haltequote und Interaktion stimmen, wird weiter ausgespielt. Acht Videos haben diesen Test
**nicht bestanden** — der Algorithmus hat sie angesehen und gestoppt.

➡️ **Was daraus folgt:** Der Engpass dieser acht Videos liegt **nicht** am fehlenden Link. Sie
haben nie ein Publikum erreicht, das klicken könnte. Der Hebel ist die **erste Sekunde**, nicht
der Kaufweg.

**Interaktionsrate:** 126 Likes / 8.058 Views = **1,56 %**. Ein tragendes TikTok liegt bei 5–10 %.
**Folgerate:** 25 / 8.058 = **0,31 %**.

⚠️ **Und ein Muster in den Aufhängern, das aus den Vorschaubildern sichtbar ist:** „Koffer packen
2015 😬" · „Kulturbeutel 1967 😬" · „Deine Zahnbürste im Koffer 2015" · „Dein Hotelbadezimmer
2015 😬" · „Deine Reisetasche 2020 😬" · „Deine Skincare im Hotel 😬". **Acht Videos, ein einziger
Witz** — „[Ding] + Jahreszahl + 😬". Der Gag macht sich über die Lage des Zuschauers lustig und
nennt in Sekunde 1 keinen Nutzen. Wer die Serie nicht kennt, versteht die Jahreszahl nicht.

---

## 2. YouTube Shorts — ~13.500 Views, **davon ~13.200 an ein Kinderpublikum**

Aus dem Befund vom 06.08.2026: die drei stärksten Shorts hatten **10.205 · 1.616 · 1.352** Aufrufe
und standen **auf „speziell für Kinder"**. Folge: Kommentare deaktiviert, Benachrichtigungen aus,
Ausspielung an ein Kinderpublikum.

🔴 **Das ist der größte Einzelposten der 30.000 — und er war von Anfang an wertlos.** Kinder kaufen
keine Reise-Organizer, konnten nicht kommentieren, und Links in Shorts-Beschreibungen sind seit
2023 ohnehin gesperrt. Inzwischen umgestellt, aber die Views sind verbraucht.

---

## 3. Instagram `ordvik.de` — 13 Beiträge, **10 Follower**

Bio-Link ist gesetzt und trägt die Messmarkierung: `ordvik.de/?utm_source=instagram` ✅

🔴 **Bei 10 Followern ist die organische Reichweite praktisch null.** Instagram ist damit
**der einzige Kanal mit funktionierendem Link — und der mit der geringsten Reichweite.**

⚠️ Die Profilkategorie lautet **„KI-Creator"**. Das erfüllt zwar Transparenz, positioniert aber
die ganze Marke als KI-Kanal statt als Reisezubehör-Shop. Die Kennzeichnung gehört an den
**einzelnen Beitrag**, nicht in die Kategorie der Marke.

---

## 4. Die Rechnung, die alles erklärt

| Kanal | Views | Klickbarer Weg? | Publikum brauchbar? |
|---|---|---|---|
| YouTube Shorts | ~13.500 | ⛔ nein (Beschreibungslinks tot) | ⛔ **~13.200 an Kinder** |
| TikTok | **8.058** | ⛔ nein (Link erst ab 1.000 Followern) | 🟡 ja, aber 8 Videos im Testpool erstickt |
| Instagram | wenige hundert | ✅ **ja** | ✅ ja — nur fast niemand da |
| Facebook | unbekannt, klein | ✅ ja | 🟡 |

🔑 **Die 30.000 sind nie 30.000 interessierte Erwachsene gewesen.** Es waren rund 13.200 Aufrufe
an ein Kinderpublikum, rund 8.000 an ein Publikum ohne jeden klickbaren Weg, und ein paar hundert
auf dem einen Kanal, auf dem der Link funktioniert.

➡️ **Deshalb sind ~10 Besucher kein Rätsel.** Reichweite und Klickweg lagen auf
**verschiedenen Kanälen**. Das ist behebbar, ohne ein einziges Produkt anzufassen.

---

## 5. Was gemessen und ausdrücklich NICHT kaputt ist

**Die Messung selbst ist geprüft und funktioniert.** Getestet am 06.08.2026 auf der Live-Seite:
`mess.js` lädt, `window.umami` ist vorhanden, und ein Ereignis an
`cloud.umami.is/api/send` wird mit **HTTP 200** angenommen — die Antwort enthält ein Token mit der
richtigen Website-ID `a0e65629-…`. **Die Zahl „~10 Besucher" ist also echt, kein Messfehler.**

⚠️ **Ein Vorbehalt bleibt und ist eine echte Untergrenze:** `cloud.umami.is` ist eine
Fremddomain. Safari mit strenger Tracking-Sperre, Brave, Firefox-Streng-Modus und Inhalts-Blocker
verwerfen solche Aufrufe. Die echte Zahl liegt also **etwas höher als 10, aber nicht bei 200** —
die Größenordnung stimmt.
⬜ **Möglicher Ausbau:** Umami über die eigene Domain spiegeln (Netlify-Proxy `/u/script.js` →
`cloud.umami.is`), dann greift keine Fremddomain-Sperre mehr.
⚠️ **Vorher prüfen, nicht blind umstellen:** Beim Spiegeln sieht Umami unter Umständen die IP des
Netlify-Randservers statt die des Besuchers. Wenn `x-forwarded-for` nicht korrekt durchgereicht
wird, verschmelzen alle Besucher zu **einer** Sitzung und die Statistik wird schlechter statt
besser. Erst umstellen, dann im Umami-Konto gegenprüfen, ob Länder und Sitzungen sich noch
unterscheiden.

ℹ️ **Ein Testereignis von mir liegt in den Daten:** ein Seitenaufruf auf `/messtest-diagnose` sowie
Aufrufe mit `utm_source=messtest` und `utm_source=messtest2`. Beim Auswerten ignorieren.

---

## 6. Was daraus als Prüfregel bleibt

**Reichweite ohne Klickweg auf demselben Kanal ist verlorene Arbeit.** Vor jedem weiteren Video
die Frage stellen: *Auf welchem Kanal poste ich, und gibt es dort einen Weg zur Website?*
Wenn nein, ist das Video ein Reichweiten-Aufbau für später — und dann muss es auf **Follower**
optimiert sein, nicht auf Klicks.
