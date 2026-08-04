#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Extrahiert die verifizierten Inhalte der alten Ordvik-Statikseiten nach app/src/data/site.json.
Einmalig ausfuehren: python app/scripts/extract.py"""
import json, re, sys
from pathlib import Path
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent.parent          # website/
OUT = ROOT / "app" / "src" / "data" / "site.json"

PDP_SLUGS = ["reise-spender", "packwuerfel", "kabel-organizer", "kulturbeutel",
             "organizer-tasche", "vakuum-reisebeutel", "faltbare-reisetasche",
             "bordtasche", "vakuum-koffer"]
LEGAL_SLUGS = ["impressum", "datenschutz", "agb", "widerruf", "versand", "kontakt"]

CART = {  # aus cart.js — unveraendert
    "54012517089623": {"cartName": "Organizer-Tasche", "preis": 54.95},
    "54019063710039": {"cartName": "Packwürfel-Set", "preis": 34.95},
    "54019075735895": {"cartName": "Kabel-Organizer", "preis": 29.95},
    "54019084714327": {"cartName": "Kulturbeutel", "preis": 29.95},
    "54111718015319": {"cartName": "Reise-Spender", "preis": 24.95},
}

def soup(f): return BeautifulSoup((ROOT / f).read_text(encoding="utf-8"), "html.parser")
def txt(el): return el.get_text(" ", strip=True) if el else None
def inner(el): return el.decode_contents().strip() if el else None

def parse_pdp(slug):
    s = soup(slug + ".html")
    d = {"slug": slug}
    d["metaTitle"] = txt(s.find("title"))
    md = s.find("meta", attrs={"name": "description"}); d["metaDescription"] = md.get("content") if md else None
    cn = s.find("link", rel="canonical"); d["canonical"] = cn.get("href") if cn else None
    info = s.select_one(".pdp-info")
    d["eyebrow"] = txt(info.select_one(".eyebrow")) if info else None
    h1 = info.select_one("h1") if info else None
    d["h1"] = inner(h1)
    d["lead"] = txt(info.select_one(".lead")) if info else None
    pr = info.select_one(".pdp-price") if info else None
    if pr:
        num = pr.find(id="priceNum")
        d["priceText"] = txt(num) if num else txt(pr)
        sm = pr.find("small"); d["priceSmall"] = txt(sm)
    # Varianten-ID aus dem Inline-Skript
    m = re.search(r"VAR\s*=\s*'(\d+)'", s.decode())
    d["variantId"] = m.group(1) if m else None
    if d["variantId"] and d["variantId"] in CART:
        d["cartName"] = CART[d["variantId"]]["cartName"]; d["price"] = CART[d["variantId"]]["preis"]
    # Farben
    d["colors"] = [{"name": b.get("data-val"), "sw": (b.get("style") or "").replace("--sw:", "").strip(),
                    "img": b.get("data-img")} for b in s.select("#pick button")]
    # Mengenstaffeln
    tiers = []
    for b in s.select("#qty .qtier"):
        h = b.select_one(".qt-h"); badge = h.select_one(".qt-badge") if h else None
        tiers.append({"q": int(b.get("data-q")), "h": txt(h).replace(txt(badge) or "", "").strip() if badge else txt(h),
                      "badge": txt(badge), "s": txt(b.select_one(".qt-s")),
                      "now": txt(b.select_one(".qt-now")), "was": txt(b.select_one(".qt-was")),
                      "unit": txt(b.select_one(".qt-unit")), "tipp": "tipp" in (b.get("class") or [])})
    d["tiers"] = tiers
    d["soon"] = bool(s.select_one(".btn.soon"))
    so = s.select_one(".btn.soon"); d["soonLabel"] = txt(so) if so else None
    cn2 = info.select_one(".colornote") if info else None; d["colornote"] = txt(cn2)
    d["trust"] = [txt(x) for x in s.select(".pdp-trust div")]
    d["pays"] = [txt(x) for x in s.select(".pdp-pays span")]
    # Galerie
    gal, main = [], s.select_one("#mainimg")
    if main: gal.append({"src": main.get("src"), "alt": main.get("alt")})
    for t in s.select(".pdp-thumbs img"):
        if not any(g["src"] == t.get("src") for g in gal): gal.append({"src": t.get("src"), "alt": t.get("alt")})
    d["gallery"] = gal
    d["galleryPlaceholder"] = bool(s.select_one(".pdp-main .ph"))
    # Video (Packwuerfel)
    v = s.find("video")
    if v: d["video"] = {"src": v.get("data-src") or (v.find("source").get("src") if v.find("source") else v.get("src")), "poster": v.get("poster"), "aria": v.get("aria-label")}
    # Features
    feats = []
    for f in s.select(".features .feature"):
        img = f.select_one(".fart img")
        feats.append({"num": txt(f.select_one(".num")), "h3": txt(f.select_one("h3")),
                      "p": inner(f.select_one("p:not(.fart-cap)")), "img": img.get("src") if img else None,
                      "alt": img.get("alt") if img else None, "cap": txt(f.select_one(".fart-cap")),
                      "phLabel": txt(f.select_one(".fart .ph"))})
    d["features"] = feats
    # Specs
    sp = s.select_one(".specs"); d["specsTitle"] = txt(sp.select_one("h2")) if sp else None
    d["specs"] = [[txt(r.find_all("td")[0]), txt(r.find_all("td")[1])] for r in s.select(".specs tr") if len(r.find_all("td")) == 2]
    # FAQ
    d["faq"] = [{"q": txt(x.select_one("summary")).replace("+", "").strip(), "a": txt(x.select_one("p"))}
                for x in s.select(".faq details")]
    # GPSR
    g = s.select_one(".gpsr")
    if g:
        cols = g.select(".cols > div")
        d["gpsr"] = {"product": inner(cols[1]) if len(cols) > 1 else None,
                     "safety": inner(cols[2]) if len(cols) > 2 else None,
                     "title": txt(g.select_one("h2")), "eyebrow": txt(g.select_one(".eyebrow"))}
    # Zusaetzliche Marketing-Sektionen (z.B. Farben-Sektion Packwuerfel)
    extra = []
    for sec in s.select("section.sec"):
        cls = sec.get("class") or []
        if any(c in cls for c in ("specs", "faq", "cross", "pdp")): continue
        extra.append(inner(sec))
    d["extraSections"] = extra
    # Cross-Sell
    cross = []
    for a in s.select(".cross a.pcard"):
        img = a.select_one("img"); href = a.get("href") or ""
        cross.append({"slug": href.replace(".html", ""), "h3": txt(a.select_one("h3")),
                      "sub": txt(a.select_one(".pcard-sub")), "price": txt(a.select_one(".pcard-price")),
                      "img": img.get("src") if img else None, "alt": img.get("alt") if img else None,
                      "soon": bool(a.select_one(".pcard-tag.soon"))})
    d["cross"] = cross
    return d

def parse_home():
    s = soup("index.html")
    h = {}
    hero = s.select_one(".hero-img")
    h["heroEyebrow"] = txt(hero.select_one(".eyebrow"))
    h["heroH1"] = inner(hero.select_one("h1"))
    h["heroLead"] = txt(hero.select_one("p"))
    h["heroCtas"] = [{"text": txt(a), "href": a.get("href"), "cls": " ".join(a.get("class") or [])}
                     for a in hero.select(".cta-row a")]
    st = s.select_one(".statement")
    h["statementEyebrow"] = txt(st.select_one(".eyebrow"))
    h["statement"] = inner(st.select_one(".big"))
    h["statementKw"] = [txt(x) for x in st.select(".kw span")]
    h["quote"] = inner(s.select_one(".qband blockquote"))
    h["quoteCite"] = txt(s.select_one(".qband cite"))
    sp = s.select_one(".spotlight")
    h["spotlight"] = {"eyebrow": txt(sp.select_one(".eyebrow")), "h2": txt(sp.select_one("h2")),
                      "lead": txt(sp.select_one(".lead")), "price": txt(sp.select_one(".price")),
                      "cta": txt(sp.select_one(".btn")), "href": sp.select_one(".btn").get("href"),
                      "img": sp.select_one("img").get("src"), "alt": sp.select_one("img").get("alt")}
    vals = []
    for v in s.select(".values .v"):
        vals.append({"b": txt(v.select_one("b")), "s": txt(v.select_one("span")),
                     "svg": inner(v.select_one("svg"))})
    h["values"] = vals
    sto = s.select_one(".story")
    h["storyEyebrow"] = txt(sto.select_one(".eyebrow"))
    h["storyH2"] = inner(sto.select_one("h2"))
    h["storyPs"] = [txt(p) for p in sto.select("p")]
    h["storySig"] = {"name": txt(sto.select_one(".sig-name")), "rolle": txt(sto.select_one(".sig-rolle")),
                     "mail": sto.select_one(".sig-mail").get("href")}
    h["storyImg"] = {"src": sto.select_one("img").get("src"), "alt": sto.select_one("img").get("alt"),
                     "srcsetWebp": (sto.select_one("source").get("srcset") if sto.select_one("source") else None),
                     "sizes": (sto.select_one("img").get("sizes"))}
    cb = s.select_one(".cta-band")
    h["ctaH2"] = txt(cb.select_one("h2")); h["ctaP"] = txt(cb.select_one("p"))
    h["ctaBtn"] = txt(cb.select_one(".btn")); h["ctaHref"] = cb.select_one(".btn").get("href")
    # Shop-Karten in Reihenfolge
    cards, heads = [], [txt(x.select_one("h2")) for x in s.select("#shop .sec-head")]
    h["shopHeadAvailable"] = heads[0] if heads else None
    h["shopLeadAvailable"] = inner(s.select("#shop .sec-head")[0].select_one(".lead")) if heads else None
    h["shopHeadSoon"] = heads[1] if len(heads) > 1 else None
    h["shopLeadSoon"] = inner(s.select("#shop .sec-head")[1].select_one(".lead")) if len(heads) > 1 else None
    for a in s.select("#shop a.pcard"):
        img = a.select_one("img"); tag = a.select_one(".pcard-tag")
        cards.append({"slug": (a.get("href") or "").replace(".html", ""), "h3": txt(a.select_one("h3")),
                      "sub": txt(a.select_one(".pcard-sub")), "price": txt(a.select_one(".pcard-price")),
                      "cta": txt(a.select_one(".pcard-cta")).strip(), "img": img.get("src") if img else None,
                      "alt": img.get("alt") if img else None, "tag": txt(tag),
                      "soon": "soon" in (tag.get("class") if tag else [])})
    h["cards"] = cards
    return h

def parse_legal(slug):
    s = soup(slug + ".html")
    parts = []
    for el in s.find_all(["section", "main"]):
        if el.select_one("footer"): continue
        parts.append(el.decode_contents().strip())
    body = "\n".join(parts)
    # Links auf .html-Seiten auf neue Routen umschreiben (index.html → /)
    body = re.sub(r'href="index\.html(#[a-z]+)?"', lambda m: f'href="/{m.group(1) or ""}"', body)
    body = re.sub(r'href="([a-z0-9-]+)\.html(#[a-z]+)?"', lambda m: f'href="/{m.group(1)}{m.group(2) or ""}"', body)
    return {"slug": slug, "metaTitle": txt(s.find("title")),
            "metaDescription": (s.find("meta", attrs={"name": "description"}) or {}).get("content") if s.find("meta", attrs={"name": "description"}) else None,
            "html": body}

data = {"products": [parse_pdp(x) for x in PDP_SLUGS],
        "home": parse_home(),
        "legal": [parse_legal(x) for x in LEGAL_SLUGS]}
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
print("OK ->", OUT)
for p in data["products"]:
    print(f'{p["slug"]:22s} var={p["variantId"]} farben={len(p["colors"])} tiers={len(p["tiers"])} feats={len(p["features"])} faq={len(p["faq"])} cross={len(p["cross"])} soon={p["soon"]}')
print("home cards:", len(data["home"]["cards"]), "| legal:", [l["slug"] for l in data["legal"]])
