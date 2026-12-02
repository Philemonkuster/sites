"""Génère un site vitrine à partir d'un fichier de configuration JSON.

Usage : python3 _outils/gen.py config.json
Le site est écrit dans /home/user/sites/<slug>/ ; les images doivent déjà
être dans /home/user/sites/<slug>/assets/img/.
Modèle : le-bailli/ (structure, CSS, JS).
"""
import json, re, sys, os, html
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TPL = os.path.join(ROOT, "le-bailli")
cfg = json.load(open(sys.argv[1], encoding="utf-8"))
OUT = os.path.join(ROOT, cfg["slug"])
IMG = os.path.join(OUT, "assets", "img")
e = html.escape


def size(name):
    w, h = Image.open(os.path.join(IMG, name + ".webp")).size
    return w, h


def img(name, alt, lazy=True, extra=""):
    w, h = size(name)
    l = ' loading="lazy" decoding="async"' if lazy else ' fetchpriority="high"'
    return f'<img src="assets/img/{name}.webp" alt="{e(alt)}" width="{w}" height="{h}"{l}{extra}>'


def h2(t, em):
    return f'{e(t)} <em>{e(em)}</em>' if em else e(t)


PHONE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>'
SOCIAL_SVG = {
    "Instagram": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2c-2.7 0-3 0-4.1.1C4.3 2.2 2.2 4.3 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.1 3.6 2.2 5.7 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.6-.1 5.7-2.2 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.1-3.6-2.2-5.7-5.8-5.8C15 2 14.7 2 12 2z"/></svg>',
    "Facebook": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.4V21z"/></svg>',
    "TikTok": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 3a4.6 4.6 0 0 0 4 4v3a7.6 7.6 0 0 1-4-1.2V15a6 6 0 1 1-6-6v3.1a3 3 0 1 0 3 3V3z"/></svg>',
    "Site": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-3a15.7 15.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4a14 14 0 0 1 1.9 4h-3.8A14 14 0 0 1 12 4zM4.3 14a8 8 0 0 1 0-4h3.4a16.5 16.5 0 0 0 0 4zm.8 2h3a15.7 15.7 0 0 0 1.4 3.6A8 8 0 0 1 5.1 16zm3-8h-3a8 8 0 0 1 4.4-3.6A15.7 15.7 0 0 0 8.1 8zM12 20a14 14 0 0 1-1.9-4h3.8A14 14 0 0 1 12 20zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4zm.3 5.6a15.7 15.7 0 0 0 1.4-3.6h3a8 8 0 0 1-4.4 3.6zM16.3 14a16.5 16.5 0 0 0 0-4h3.4a8 8 0 0 1 0 4z"/></svg>',
    "Réservation": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2zm-2 8h14v10H5z"/></svg>',
}

c = cfg
tel = c.get("phone_tel")
has_hours = bool(c.get("slots"))
status = '<span class="status" data-status>Horaires</span>' if has_hours else ""
import urllib.parse as _u
MAPQ = _u.quote(c["map_q"]) if c.get("map_q") else f'{c["lat"]},{c["lng"]}'
maps = f'https://www.google.com/maps/dir/?api=1&amp;destination={MAPQ}'
cta = c["cta"]  # {label, href, short}
cta_ext = ' target="_blank" rel="noopener"' if cta["href"].startswith("http") else ""

# ---------- sections ----------
hero_img = c["hero"]["img"]
hw, hh = size(hero_img)
sticker = f'<p class="hero-sticker" aria-hidden="true">{c["hero"]["sticker"]}</p>' if c["hero"].get("sticker") else ""
rating = f'<p class="hero-rating"><b>{e(c["rating"])}</b><span aria-hidden="true">★★★★★</span>Avis Google</p>' if c.get("rating") else ""
ticker = "".join(f"<span>{e(t)}</span><i>✦</i>" for t in c["ticker"])

steps = c["steps"]
geste_imgs = "\n".join(
    f'          <img{" class=\"is-active\"" if i == 0 else ""} src="assets/img/{s["img"]}.webp" alt="" width="{size(s["img"])[0]}" height="{size(s["img"])[1]}" loading="lazy" decoding="async">'
    for i, s in enumerate(steps["items"]))
geste_steps = "\n".join(f'''          <li data-step="{i}">
            <span class="num" aria-hidden="true">{i + 1:02d}</span>
            <h3>{e(s["title"])}</h3>
            <p>{s["text"]}</p>
          </li>''' for i, s in enumerate(steps["items"]))

cards = c["cards"]
def card(k):
    badge = ""
    if k.get("badge"):
        cls = "badge badge-new" if k.get("badge_new") else "badge"
        badge = f'<span class="{cls}">{e(k["badge"])}</span>'
    if k.get("img"):
        ph = f'<div class="ph">{img(k["img"], k["alt"])}{badge}</div>'
    else:
        ph = f'<div class="ph ph-type" aria-hidden="true"><span class="hand">{e(k.get("hand", ""))}</span><b>{e(k["title"])}</b><small>{e(k.get("sub", ""))}</small></div>'
    tag = f'\n          <p class="sizes"><span>{k["tag"]}</span></p>' if k.get("tag") else ""
    return f'''        <article class="dish-card reveal">
          {ph}
          <h3>{e(k["title"])}</h3>
          <p>{e(k["text"])}</p>{tag}
        </article>'''
cards_html = "\n".join(card(k) for k in cards["items"])

carte = c["carte"]
tabs = "\n".join(
    f'          <button role="tab" aria-selected="{"true" if i == 0 else "false"}" aria-controls="menu-list" data-tab="{t["id"]}">{e(t["label"])}</button>'
    for i, t in enumerate(carte["tabs"]))

dark = c["dark"]
slates = "\n".join(f'''        <div class="slate{" is-best" if s.get("best") else ""} reveal">
          <h3>{e(s["h"])}</h3>
          <p class="gamme-price">{e(s["big"])}{f" <small>{e(s['small'])}</small>" if s.get("small") else ""}</p>
          <p>{e(s["p"])}</p>
        </div>''' for s in dark["cards"])

st = c["story"]
story_ps = "\n".join(f"          <p>{p}</p>" for p in st["paragraphs"])
figures = "\n".join(f'        <div class="reveal"><strong>{e(a)}</strong><span>{e(b)}</span></div>' for a, b in st["figures"])

sv = c["savoir"]
sv_items = "\n".join(f"          <li><b>{b}</b><span>{t}</span></li>" for b, t in sv["items"])
sv_small = f'\n        <p class="small">{sv["small"]}</p>' if sv.get("small") else ""

gal = c["gallery"]
gallery = "\n".join(
    f'        <button type="button" data-full="assets/img/{n}.webp">{img(n, a)}</button>' for n, a in gal["items"])

inf = c["infos"]
if inf.get("hours"):
    rows = "\n".join(
        f'            <tr{f" data-day=\"{d}\"" if d is not None else ""}><th scope="row">{e(l)}</th><td>{e(v)}</td></tr>'
        for d, l, v in inf["hours"])
    hours_html = f'''          <h3>Horaires</h3>
          <table class="hours">
            <caption class="sr-only">Horaires d'ouverture</caption>
{rows}
          </table>'''
else:
    hours_html = "          <h3>Horaires</h3>"
hours_note = f'\n          <p class="hours-note">{inf["hours_note"]}</p>' if inf.get("hours_note") else ""
contact_lines = []
if tel:
    contact_lines.append(f'            <a class="tel" href="tel:{tel}">{e(c["phone"])}</a>')
for line in inf.get("contact_extra", []):
    contact_lines.append(f'            {line}')
contact_block = ("          <h3>Contact</h3>\n          <div class=\"contact-lines\">\n" + chr(10).join(contact_lines) + "\n          </div>") if contact_lines else ""
socials = c.get("socials", [])
socials_html = ""
if socials:
    socials_html = '\n          <div class="socials">\n' + "\n".join(
        f'            <a href="{u}" target="_blank" rel="noopener">{SOCIAL_SVG.get(k, SOCIAL_SVG["Site"])}{e(lbl)}</a>'
        for k, lbl, u in socials) + "\n          </div>"

foot_links = " · ".join(f'<a href="{u}" target="_blank" rel="noopener">{e(lbl)}</a>' for k, lbl, u in socials)
foot_tel = f' · <a href="tel:{tel}">{e(c["phone"])}</a>' if tel else ""
legal = f'\n  <p class="small"><em>{c["legal"]}</em></p>' if c.get("legal") else ""
credits_link = '\n  <p class="credits"><a href="credits.html">Crédits photos</a></p>' if c.get("credits") else ""

action_mid = f'''  <a href="{cta["href"]}"{cta_ext} class="call">
    {PHONE_SVG if cta["href"].startswith("tel:") else SOCIAL_SVG["Réservation"]}
    {e(cta["short"])}
  </a>'''

schema = {
    "@context": "https://schema.org", "@type": c.get("schema_type", "LocalBusiness"), "name": c["name"],
    "description": c["description"],
    "address": {"@type": "PostalAddress", "streetAddress": c["street"], "postalCode": c["postal"], "addressLocality": c["city"], "addressCountry": "FR"},
    "geo": {"@type": "GeoCoordinates", "latitude": c["lat"], "longitude": c["lng"]},
}
if tel:
    schema["telephone"] = tel
if socials:
    schema["sameAs"] = [u for _, _, u in socials]

page = f'''<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{e(c["title"])}</title>
  <meta name="description" content="{e(c["description"])}">
  <meta name="theme-color" content="{c["light"]["bg"]}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:title" content="{e(c["name"])} · {e(c["city"])}">
  <meta property="og:description" content="{e(c["description"])}">
  <meta property="og:image" content="assets/img/{hero_img}.webp">
  <link rel="icon" href="assets/img/favicon.png" type="image/png">
  <link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="{c["fonts_url"]}" rel="stylesheet">
  <link rel="preload" as="image" href="assets/img/{hero_img}.webp" fetchpriority="high">
  <link rel="stylesheet" href="assets/style.css?v=1">
  <script>
    (function () {{
      var d = document.documentElement, t;
      d.classList.add("js");
      try {{ t = localStorage.getItem("{c["slug"]}-theme"); }} catch (e) {{}}
      d.dataset.theme = (t === "dark") ? "dark" : "light";
    }})();
  </script>
  <script type="application/ld+json">
  {json.dumps(schema, ensure_ascii=False)}
  </script>
</head>
<body>
<a class="skip" href="#contenu">Aller au contenu</a>
<div class="progress" aria-hidden="true"></div>

<header class="topbar" id="top">
  <a href="#top" class="brand" aria-label="{e(c["name"])}, retour en haut"><span>{e(c["brand"])}<small>{e(c["brand_small"])}</small></span></a>
  <nav class="topnav" aria-label="Navigation principale">
    <a href="#journee">{e(c["nav"][0])}</a>
    <a href="#incontournables">{e(c["nav"][1])}</a>
    <a href="#carte">{e(c["nav"][2])}</a>
    <a href="#bon-a-savoir">{e(c["nav"][3])}</a>
    <a href="#infos">Nous trouver</a>
  </nav>
  {status}
  <button type="button" class="theme-toggle" data-theme-toggle aria-label="Passer en mode sombre">
    <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>
    <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
  </button>
  <a class="btn btn-red btn-sm topbar-call" href="{cta["href"]}"{cta_ext}>{e(cta["label"])}</a>
</header>

<main id="contenu">

  <section class="hero" aria-label="Bienvenue">
    <div class="hero-copy">
      <p class="kicker reveal">{e(c["hero"]["kicker"])}</p>
      <h1 class="reveal">
        <span class="hand">{e(c["hero"]["hand"])}</span>
        {e(c["hero"]["h1"])} <em>{e(c["hero"]["em"])}</em>
      </h1>
      <p class="hero-tag reveal">{c["hero"]["tag"]}</p>
      <div class="hero-actions reveal">
        <a class="btn btn-red" href="{cta["href"]}"{cta_ext}>
          {PHONE_SVG if cta["href"].startswith("tel:") else SOCIAL_SVG["Réservation"]}
          {e(cta["label"])}
        </a>
        <a class="btn btn-line" href="#carte">{e(c["hero"]["second"])}</a>
      </div>
      <p class="hero-note reveal">{status}{'<span class="sep" aria-hidden="true">·</span> ' if status else ""}{e(c["hero"]["note"])}</p>
    </div>
    <div class="hero-visual reveal">
      <div class="hero-disc">
        <img src="assets/img/{hero_img}.webp" alt="{e(c["hero"]["alt"])}" width="{hw}" height="{hh}" fetchpriority="high">
      </div>
      {sticker}
      {rating}
    </div>
  </section>

  <div class="ticker" aria-hidden="true">
    <div class="ticker-track">
      {ticker}
      {ticker}
    </div>
  </div>

  <aside class="tip-wrap" aria-label="Conseil">
    <div class="wrap">
      <p class="tip reveal">
        <span class="hand">{e(c["tip"]["hand"])}</span>
        {c["tip"]["text"]}
      </p>
    </div>
  </aside>

  <section class="sec" id="journee" aria-labelledby="geste-title">
    <div class="wrap">
      <header class="sec-head reveal">
        <p class="kicker">{e(steps["kicker"])}</p>
        <h2 class="h2" id="geste-title">{h2(steps["title"], steps["em"])}</h2>
        <p class="lead">{steps["lead"]}</p>
      </header>
      <div class="geste-track">
        <div class="geste-media" aria-hidden="true">
{geste_imgs}
          <p class="geste-count"><b data-geste-n>01</b> / {len(steps["items"]):02d}</p>
        </div>
        <ol class="geste-steps">
{geste_steps}
        </ol>
      </div>
    </div>
  </section>

  <section class="sec sec-tint" id="incontournables" aria-labelledby="sig-title">
    <div class="wrap">
      <header class="sec-head with-nav reveal">
        <div class="stack">
          <p class="kicker">{e(cards["kicker"])}</p>
          <h2 class="h2" id="sig-title">{h2(cards["title"], cards["em"])}</h2>
        </div>
        <div class="rail-nav" data-rail-nav="sig">
          <button type="button" data-dir="-1" aria-label="Précédent">←</button>
          <button type="button" data-dir="1" aria-label="Suivant">→</button>
        </div>
      </header>
      <div class="rail" id="sig" tabindex="0" aria-label="Faites défiler">
{cards_html}
      </div>
    </div>
  </section>

  <section class="sec" id="carte" aria-labelledby="carte-title">
    <div class="wrap">
      <header class="sec-head reveal">
        <p class="kicker">{e(carte["kicker"])}</p>
        <h2 class="h2" id="carte-title">{h2(carte["title"], carte["em"])}</h2>
      </header>
      <div class="carte-tools reveal">
        <div class="tabs" role="tablist" aria-label="Catégories">
{tabs}
        </div>
        <label class="search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
          <span class="sr-only">Chercher</span>
          <input type="search" placeholder="{e(carte["placeholder"])}" data-menu-search autocomplete="off">
        </label>
      </div>
      <div class="menu-paper">
        <ul class="menu" id="menu-list" role="tabpanel" aria-live="polite"></ul>
        <p class="menu-empty" hidden>{carte["empty"]}</p>
      </div>
      <div class="carte-foot">
        <p class="small">{carte["foot"]}</p>
        <a class="btn btn-red" href="{cta["href"]}"{cta_ext}>{e(cta["label"])}</a>
      </div>
    </div>
  </section>

  <section class="sec sec-olive" id="univers" aria-labelledby="gammes-title">
    <div class="wrap boissons">
      <div class="boissons-text reveal">
        <p class="kicker">{e(dark["kicker"])}</p>
        <h2 class="h2" id="gammes-title">{h2(dark["title"], dark["em"])}</h2>
        <p class="lead">{dark["lead"]}</p>
      </div>
      <div class="boissons-cards">
{slates}
      </div>
    </div>
  </section>

  <section class="sec" id="histoire" aria-labelledby="story-title">
    <div class="wrap">
      <div class="story">
        <figure class="story-photo reveal">
          {img(st["img"], st["alt"])}
          <figcaption class="hand">{e(st["caption"])}</figcaption>
        </figure>
        <div class="story-text reveal">
          <p class="kicker">{e(st["kicker"])}</p>
          <h2 class="h2" id="story-title">{h2(st["title"], st["em"])}</h2>
{story_ps}
        </div>
      </div>
      <div class="figures">
{figures}
      </div>
    </div>
  </section>

  <section class="sec sec-provence" id="bon-a-savoir" aria-labelledby="event-title">
    <div class="provence-bg" aria-hidden="true">{img(sv["bg"], "")}</div>
    <div class="wrap">
      <div class="event-card reveal">
        <p class="kicker">{e(sv["kicker"])}</p>
        <h2 class="h2" id="event-title">{h2(sv["title"], sv["em"])}</h2>
        <ul class="legal-list">
{sv_items}
        </ul>{sv_small}
        <a class="btn btn-red" href="{cta["href"]}"{cta_ext}>{e(cta["label"])}</a>
      </div>
    </div>
  </section>

  <section class="sec" id="galerie" aria-labelledby="gal-title">
    <div class="wrap">
      <header class="sec-head reveal">
        <p class="kicker">{e(gal["kicker"])}</p>
        <h2 class="h2" id="gal-title">{h2(gal["title"], gal["em"])}</h2>
      </header>
      <div class="gallery">
{gallery}
      </div>
    </div>
  </section>

  <section class="sec sec-tint" id="infos" aria-labelledby="infos-title">
    <div class="wrap">
      <header class="sec-head reveal">
        <p class="kicker">{e(inf["kicker"])}</p>
        <h2 class="h2" id="infos-title">{h2(inf["title"], inf["em"])}</h2>
      </header>
      <div class="infos">
        <div class="reveal">
{hours_html}{hours_note}
        </div>
        <div class="reveal">
          <h3>Adresse</h3>
          <address>{c["address_html"]}</address>
{contact_block}{socials_html}
          <a class="btn btn-line" href="{maps}" target="_blank" rel="noopener">Itinéraire</a>
        </div>
        <div class="map reveal">
          <iframe title="Plan d'accès à {e(c["name"])}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q={MAPQ}&amp;z=16&amp;output=embed"></iframe>
        </div>
      </div>
    </div>
  </section>
</main>

<footer class="footer">
  <p class="brand-foot">{e(c["brand"])}<small>{e(c["brand_small"])}</small></p>
  <p class="hand footer-hand">{e(c["footer_hand"])}</p>
  <p class="small">{e(c["street"])}, {e(c["postal"])} {e(c["city"])}{foot_tel}</p>
  {f'<p class="small">{foot_links}</p>' if foot_links else ""}{legal}{credits_link}
</footer>

<nav class="actionbar" aria-label="Actions rapides">
  <a href="#carte">{e(c["nav"][2])}</a>
{action_mid}
  <a href="{maps}" target="_blank" rel="noopener">Y aller</a>
</nav>

<dialog class="lightbox" id="lightbox">
  <img alt="">
  <button type="button" class="lightbox-close" aria-label="Fermer">×</button>
</dialog>

<script src="assets/app.js?v=1"></script>
</body>
</html>
'''
open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(page)

# ---------- JS ----------
js = open(os.path.join(TPL, "assets", "app.js"), encoding="utf-8").read()
js = js.replace("// Le Bailli · interactions", f"// {c['name']} · interactions")
a = js.index("const MENU = {"); b = js.index("const ALL = ")
menu = "const MENU = " + json.dumps(carte["items"], ensure_ascii=False, indent=2) + ";\n"
menu += "const PHOTOS = " + json.dumps(carte.get("photos", {}), ensure_ascii=False) + ";\n"
menu += "const LINKS = " + json.dumps(carte.get("links", {}), ensure_ascii=False) + ";\n"
menu += "const ICONS = " + json.dumps(carte.get("icons", {}), ensure_ascii=False) + ";\n"
menu += "const CAT_LABEL = " + json.dumps({t["id"]: t["label"] for t in carte["tabs"]}, ensure_ascii=False) + ";\n"
js = js[:a] + menu + js[b:]
old_li = '<li style="--i:${i}">\n      ${PHOTOS[name] ?'
assert old_li in js, "li anchor"
js = js.replace(old_li, '<li style="--i:${i}"${PHOTOS[name] || ICONS[cat] ? "" : " class=\\"no-ph\\""}>\n      ${PHOTOS[name] ?')
js = js.replace(': `<span class="pz-ph pz-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[cat] || ""}</svg></span>`}',
                ': (ICONS[cat] ? `<span class="pz-ph pz-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[cat]}</svg></span>` : "")}')
old_p = '${highlight(desc, q)}</p>'
assert old_p in js, "desc anchor"
js = js.replace(old_p, old_p + '${LINKS[name] ? `<a class="buy" href="${LINKS[name]}" target="_blank" rel="noopener">${esc(carte_buy)}</a>` : ""}'.replace("carte_buy", "BUY_LABEL"))
js = js.replace("const ICONS = ", "const BUY_LABEL = " + json.dumps(carte.get("buy_label", "Commander")) + ";\nconst ICONS = ", 1)
js = re.sub(r'let current = "[^"]*";', f'let current = "{carte["tabs"][0]["id"]}";', js)
a = js.index("// ---------- Ouvert / fermé"); b = js.index("const fmt = m =>")
slots = c.get("slots") or {str(i): [] for i in range(7)}
js = js[:a] + "// ---------- Ouvert / fermé (heure de Paris) ----------\nconst SLOTS = " + json.dumps(slots) + ";\n" + js[b:]
js = js.replace("updateStatus();\nsetInterval(updateStatus, 60000);",
                "if (Object.values(SLOTS).some(s => s.length)) {\n  updateStatus();\n  setInterval(updateStatus, 60000);\n}")
js = js.replace('"bailli-theme"', f'"{c["slug"]}-theme"').replace('"#111A14"', f'"{c["dark"]["bg"]}"' if False else f'"{c["darkc"]["bg"]}"').replace('"#F5F1E8"', f'"{c["light"]["bg"]}"')
open(os.path.join(OUT, "assets", "app.js"), "w", encoding="utf-8").write(js)

# ---------- CSS ----------
css = open(os.path.join(TPL, "assets", "style.css"), encoding="utf-8").read()
a = css.index(":root {"); b = css.index("*, *::before")
L, D = c["light"], c["darkc"]
def block(sel, t):
    return sel + " {\n" + "".join(f"  --{k}: {v};\n" for k, v in t.items()) + "}\n"
common = {"f-display": c["f_display"], "f-hand": c["f_display"], "f-text": c["f_text"], "gutter": "clamp(16px, 5vw, 48px)",
          "max": "1180px", "radius": "14px", "bar-h": "68px", "ease": "cubic-bezier(.2, .7, .2, 1)"}
tokens = block(":root", {**L, **common}) + block(':root[data-theme="dark"]', D) + "\n"
css = f"/* {c['name']} · généré depuis le modèle Le Bailli */\n" + tokens + css[b:]
for old, new in [("#F5F1E8", L["bg"]), ("#1C2B22", L["ink"]), ("#2F6A50", L["accent"]), ("#24493A", L["red"]),
                 ("#D9B25F", L["ochre"]), ("#2c3a31", L["ink"]), ("#22362A", D["card"])]:
    css = css.replace(old, new)
css = css.replace("/* ---------- Ajustements Le Bailli ---------- */", "/* ---------- Ajustements ---------- */")
if not c.get("h1_upper", False):
    css += "\n.hero h1 { text-transform: none; letter-spacing: -.01em; }\n.brand span, .footer .brand-foot { text-transform: none; letter-spacing: .02em; }\n"
css += "\n.menu li.no-ph { grid-template-columns: 1fr; }\n.buy { display: inline-block; margin-top: 6px; font-weight: 600; font-size: 14px; color: var(--accent); text-decoration: none; border-bottom: 1px solid currentColor; }\n"
css += c.get("css_extra", "")
open(os.path.join(OUT, "assets", "style.css"), "w", encoding="utf-8").write(css)

# ---------- crédits ----------
if c.get("credits"):
    lic = {"by": ("CC BY", "https://creativecommons.org/licenses/by/2.0/"), "by-sa": ("CC BY-SA", "https://creativecommons.org/licenses/by-sa/2.0/"),
           "cc0": ("CC0", ""), "pdm": ("domaine public", "")}
    lis = []
    for k in c["credits"]:
        l = lic.get(k["license"], (k["license"], ""))
        lt = f'<a href="{l[1]}" target="_blank" rel="noopener">{l[0]} {k.get("version", "")}</a>' if l[1] else l[0]
        lis.append(f'      <li><b>{e(k["file"])}</b> : photo de <a href="{k["url"]}" target="_blank" rel="noopener">{e(k["creator"] or "auteur inconnu")}</a>, {lt}.</li>')
    open(os.path.join(OUT, "credits.html"), "w", encoding="utf-8").write(f'''<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Crédits photos · {e(c["name"])}</title>
  <meta name="robots" content="noindex">
  <link rel="icon" href="assets/img/favicon.png" type="image/png">
  <style>
    body {{ margin: 0; background: {L["bg"]}; color: {L["ink"]}; font: 16px/1.6 system-ui, -apple-system, "Segoe UI", sans-serif; }}
    main {{ max-width: 720px; margin: 0 auto; padding: 48px 20px; }}
    h1 {{ font: 600 36px/1.1 Georgia, serif; margin: 0 0 20px; }}
    a {{ color: {L["accent"]}; }}
    li {{ margin: 6px 0; }}
  </style>
</head>
<body>
  <main>
    <p><a href="./">← Retour au site</a></p>
    <h1>Crédits photos</h1>
    <p>{c.get("credits_intro", "Photos d'illustration (ce ne sont pas des photos de l'établissement) :")}</p>
    <ul>
{chr(10).join(lis)}
    </ul>
  </main>
</body>
</html>
''')

# ---------- icône ----------
from PIL import ImageDraw, ImageFont
f = ImageFont.truetype("/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf", 300)
im = Image.new("RGBA", (512, 512), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
d.rounded_rectangle((0, 0, 511, 511), radius=110, fill=L["red"])
d.text((256, 268), c.get("icon_letter", c["name"][0]), font=f, fill=L["bg"], anchor="mm")
im.resize((180, 180), Image.LANCZOS).save(os.path.join(IMG, "apple-touch-icon.png"))
im.resize((64, 64), Image.LANCZOS).save(os.path.join(IMG, "favicon.png"))
print("ok", OUT)
