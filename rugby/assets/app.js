// =========================================================
// La Vie Rêvée du Rugby · interactions (sans dépendance)
// =========================================================
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Matériel ----------
// [nom, mention, description]
const MENU = {
  "humour": [
    [
      "T-shirt rugby amateur \"BE HAPPY, BE RUGBY\"",
      "21,90 €",
      "T-shirt imprimé, dessin original de La Vie Rêvée du Rugby."
    ],
    [
      "T-shirt rugby \"RUCK'N RULL\"",
      "21,90 €",
      "T-shirt imprimé, dessin original de La Vie Rêvée du Rugby."
    ],
    [
      "T-shirt rugby Avants \"L'AVANTURE C'EST L'AVENTURE\"",
      "21,90 €",
      "T-shirt imprimé, dessin original de La Vie Rêvée du Rugby."
    ],
    [
      "T-shirt \"RUGBY ÉVOLUTION\"",
      "21,90 €",
      "T-shirt imprimé, dessin original de La Vie Rêvée du Rugby."
    ],
    [
      "T-shirt \"BEACH RUGBY\"",
      "21,90 €",
      "T-shirt imprimé, dessin original de La Vie Rêvée du Rugby."
    ],
    [
      "T-shirt rugby \"TROISIÈME MI-TEMPS\"",
      "21,90 €",
      "T-shirt imprimé, dessin original de La Vie Rêvée du Rugby."
    ],
    [
      "T-shirt rugby homme \"ET PIS C'EST TOUT !\"",
      "21,90 €",
      "T-shirt imprimé, dessin original de La Vie Rêvée du Rugby."
    ],
    [
      "T-shirt rugby humour \"QUÉ MALHEUR !\"",
      "21,90 €",
      "T-shirt imprimé, dessin original de La Vie Rêvée du Rugby."
    ],
    [
      "T-shirt rugby rêvé \"I BELIEVE I CAN FLY\"",
      "21,90 €",
      "T-shirt imprimé, dessin original de La Vie Rêvée du Rugby."
    ],
    [
      "T-shirt \"LE SUPPORTER DE RUGBY\"",
      "21,90 €",
      "T-shirt imprimé, dessin original de La Vie Rêvée du Rugby."
    ]
  ],
  "postes": [
    [
      "T-shirt \"ENTRAINEUR\" de rugby",
      "23,90 €",
      "Un t-shirt pour chaque poste, avec sa devise."
    ],
    [
      "T-shirt \"SOIGNEUR\" du rugby",
      "23,90 €",
      "Un t-shirt pour chaque poste, avec sa devise."
    ],
    [
      "T-shirt PILIER",
      "23,90 €",
      "Un t-shirt pour chaque poste, avec sa devise."
    ],
    [
      "T-shirt TALONNEUR",
      "23,90 €",
      "Un t-shirt pour chaque poste, avec sa devise."
    ],
    [
      "T-shirt DEUXIÈME LIGNE",
      "23,90 €",
      "Un t-shirt pour chaque poste, avec sa devise."
    ],
    [
      "T-shirt TROISIÈME LIGNE",
      "23,90 €",
      "Un t-shirt pour chaque poste, avec sa devise."
    ],
    [
      "T-shirt DEMI DE MÊLÉE",
      "23,90 €",
      "Un t-shirt pour chaque poste, avec sa devise."
    ],
    [
      "T-shirt DEMI D'OUVERTURE",
      "23,90 €",
      "Un t-shirt pour chaque poste, avec sa devise."
    ],
    [
      "T-shirt CENTRE",
      "23,90 €",
      "Un t-shirt pour chaque poste, avec sa devise."
    ],
    [
      "T-shirt AILIER",
      "23,90 €",
      "Un t-shirt pour chaque poste, avec sa devise."
    ]
  ],
  "polos": [
    [
      "Polo rugby \"1845\"",
      "29,90 €",
      "Chic et décontracté, brodé « Be Happy Be Rugby »."
    ],
    [
      "Polo rugby manches longues \"1845\"",
      "34,90 €",
      "Chic et décontracté, brodé « Be Happy Be Rugby »."
    ],
    [
      "Polo \"BE HAPPY BE RUGBY\"",
      "29,90 €",
      "Chic et décontracté, brodé « Be Happy Be Rugby »."
    ],
    [
      "Sweat rugby \"1845\"",
      "32,90 €",
      "Chic et décontracté, brodé « Be Happy Be Rugby »."
    ],
    [
      "Sweat Rugby Smart Grey",
      "32,90 €",
      "Chic et décontracté, brodé « Be Happy Be Rugby »."
    ],
    [
      "Sweat rugby \"BIG BE HAPPY\"",
      "32,90 €",
      "Chic et décontracté, brodé « Be Happy Be Rugby »."
    ]
  ],
  "femmes": [
    [
      "T-shirt \"RUGBY GIRL\"",
      "21,90 €",
      "Pour les rugbywomen et les rugbymen en herbe."
    ],
    [
      "T-shirt rugby femme \"TALONS & CRAMPONS\"",
      "23,90 €",
      "Pour les rugbywomen et les rugbymen en herbe."
    ],
    [
      "Polo rugby femme \"TALONS & CRAMPONS\"",
      "29,90 €",
      "Pour les rugbywomen et les rugbymen en herbe."
    ],
    [
      "Polo \"RUGBY FÉMININ\"",
      "29,90 €",
      "Pour les rugbywomen et les rugbymen en herbe."
    ],
    [
      "T-shirt Rugby Enfant \"Copains\"",
      "17,90 €",
      "Pour les rugbywomen et les rugbymen en herbe."
    ],
    [
      "T-shirt Enfant\"Ecole\"",
      "17,90 €",
      "Pour les rugbywomen et les rugbymen en herbe."
    ],
    [
      "T-shirt Rugby Enfant \"Banane\"",
      "17,90 €",
      "Pour les rugbywomen et les rugbymen en herbe."
    ],
    [
      "Sweat Rugby Enfant",
      "31,90 €",
      "Pour les rugbywomen et les rugbymen en herbe."
    ]
  ],
  "outdoor": [
    [
      "Casquette Rugby Be Happy",
      "21,90 €",
      "Pour le stade, le bar et la cuisine."
    ],
    [
      "Bonnet rugby Be Happy",
      "21,90 €",
      "Pour le stade, le bar et la cuisine."
    ],
    [
      "Polaire rugby",
      "40,90 €",
      "Pour le stade, le bar et la cuisine."
    ],
    [
      "Echarpe Rugby",
      "21,90 €",
      "Pour le stade, le bar et la cuisine."
    ],
    [
      "Planche à apéro rugby",
      "29,90 €",
      "Pour le stade, le bar et la cuisine."
    ],
    [
      "Tablier de cuisine rugby",
      "25,90 €",
      "Pour le stade, le bar et la cuisine."
    ],
    [
      "Dessous de verre \"Be Happy\"",
      "10,90 €",
      "Pour le stade, le bar et la cuisine."
    ]
  ],
  "livres": [
    [
      "Une Saison Vécue de Rugby Rêvé",
      "14,90 €",
      "Les livres humour de Jef « Teigneux », le rugby vécu."
    ],
    [
      "Dictionnaire Vécu du Rugby Rêvé",
      "12,90 €",
      "Les livres humour de Jef « Teigneux », le rugby vécu."
    ],
    [
      "Le Petit Gros Livre de La Vie Rêvée du Rugby",
      "12,90 €",
      "Les livres humour de Jef « Teigneux », le rugby vécu."
    ],
    [
      "Traité de Rugbygologie",
      "12,90 €",
      "Les livres humour de Jef « Teigneux », le rugby vécu."
    ],
    [
      "La Coupe des Mondes du Rugby",
      "14,90 €",
      "Les livres humour de Jef « Teigneux », le rugby vécu."
    ],
    [
      "365 DATES QUI ONT FAIT L'HISTOIRE DU RUGBY",
      "27,90 €",
      "Les livres humour de Jef « Teigneux », le rugby vécu."
    ],
    [
      "Livre Histoire du Rugby - Le Tournoi",
      "17,90 €",
      "Les livres humour de Jef « Teigneux », le rugby vécu."
    ]
  ]
};
const PHOTOS = {"T-shirt rugby amateur \"BE HAPPY, BE RUGBY\"": "p00", "T-shirt rugby \"RUCK'N RULL\"": "p01", "T-shirt rugby Avants \"L'AVANTURE C'EST L'AVENTURE\"": "p02", "T-shirt \"RUGBY ÉVOLUTION\"": "p03", "T-shirt \"BEACH RUGBY\"": "p04", "T-shirt rugby \"TROISIÈME MI-TEMPS\"": "p05", "T-shirt rugby homme \"ET PIS C'EST TOUT !\"": "p06", "T-shirt rugby humour \"QUÉ MALHEUR !\"": "p07", "T-shirt rugby rêvé \"I BELIEVE I CAN FLY\"": "p08", "T-shirt \"LE SUPPORTER DE RUGBY\"": "p09", "T-shirt \"ENTRAINEUR\" de rugby": "p10", "T-shirt \"SOIGNEUR\" du rugby": "p11", "T-shirt PILIER": "p12", "T-shirt TALONNEUR": "p13", "T-shirt DEUXIÈME LIGNE": "p14", "T-shirt TROISIÈME LIGNE": "p15", "T-shirt DEMI DE MÊLÉE": "p16", "T-shirt DEMI D'OUVERTURE": "p17", "T-shirt CENTRE": "p18", "T-shirt AILIER": "p19", "Polo rugby \"1845\"": "p20", "Polo rugby manches longues \"1845\"": "p21", "Polo \"BE HAPPY BE RUGBY\"": "p22", "Sweat rugby \"1845\"": "p27", "Sweat Rugby Smart Grey": "p28", "Sweat rugby \"BIG BE HAPPY\"": "p29", "T-shirt \"RUGBY GIRL\"": "p23", "T-shirt rugby femme \"TALONS & CRAMPONS\"": "p24", "Polo rugby femme \"TALONS & CRAMPONS\"": "p25", "Polo \"RUGBY FÉMININ\"": "p26", "T-shirt Rugby Enfant \"Copains\"": "p34", "T-shirt Enfant\"Ecole\"": "p35", "T-shirt Rugby Enfant \"Banane\"": "p36", "Sweat Rugby Enfant": "p37", "Casquette Rugby Be Happy": "p30", "Bonnet rugby Be Happy": "p31", "Polaire rugby": "p32", "Echarpe Rugby": "p33", "Planche à apéro rugby": "p45", "Tablier de cuisine rugby": "p46", "Dessous de verre \"Be Happy\"": "p47", "Une Saison Vécue de Rugby Rêvé": "p38", "Dictionnaire Vécu du Rugby Rêvé": "p39", "Le Petit Gros Livre de La Vie Rêvée du Rugby": "p40", "Traité de Rugbygologie": "p41", "La Coupe des Mondes du Rugby": "p42", "365 DATES QUI ONT FAIT L'HISTOIRE DU RUGBY": "p43", "Livre Histoire du Rugby - Le Tournoi": "p44"};
const LINKS = {"T-shirt rugby amateur \"BE HAPPY, BE RUGBY\"": "https://www.laviereveedurugby.com/product-page/t-shirt-rugby-amateur", "T-shirt rugby \"RUCK'N RULL\"": "https://www.laviereveedurugby.com/product-page/t-shirt-ruck-n-rull", "T-shirt rugby Avants \"L'AVANTURE C'EST L'AVENTURE\"": "https://www.laviereveedurugby.com/product-page/t-shirt-rugby-avants", "T-shirt \"RUGBY ÉVOLUTION\"": "https://www.laviereveedurugby.com/product-page/t-shirt-rugby-evolution", "T-shirt \"BEACH RUGBY\"": "https://www.laviereveedurugby.com/product-page/t-shirt-beach-rugby", "T-shirt rugby \"TROISIÈME MI-TEMPS\"": "https://www.laviereveedurugby.com/product-page/t-shirt-rugby-troisi%C3%A8me-mi-temps", "T-shirt rugby homme \"ET PIS C'EST TOUT !\"": "https://www.laviereveedurugby.com/product-page/t-shirt-rugby-homme", "T-shirt rugby humour \"QUÉ MALHEUR !\"": "https://www.laviereveedurugby.com/product-page/t-shirt-rugby-humour", "T-shirt rugby rêvé \"I BELIEVE I CAN FLY\"": "https://www.laviereveedurugby.com/product-page/t-shirt-rugby-r%C3%AAv%C3%A9", "T-shirt \"LE SUPPORTER DE RUGBY\"": "https://www.laviereveedurugby.com/product-page/t-shirt-le-supporter-de-rugby", "T-shirt \"ENTRAINEUR\" de rugby": "https://www.laviereveedurugby.com/product-page/t-shirt-entraineur-de-rugby", "T-shirt \"SOIGNEUR\" du rugby": "https://www.laviereveedurugby.com/product-page/t-shirt-soigneur-du-rugby", "T-shirt PILIER": "https://www.laviereveedurugby.com/product-page/t-shirt-pilier-rugby", "T-shirt TALONNEUR": "https://www.laviereveedurugby.com/product-page/t-shirt-talonneur-rugby", "T-shirt DEUXIÈME LIGNE": "https://www.laviereveedurugby.com/product-page/t-shirt-deuxi%C3%A8me-ligne-rugby", "T-shirt TROISIÈME LIGNE": "https://www.laviereveedurugby.com/product-page/t-shirt-troisi%C3%A8me-ligne-rugby", "T-shirt DEMI DE MÊLÉE": "https://www.laviereveedurugby.com/product-page/t-shirt-demi-de-m%C3%AAl%C3%A9e-rugby", "T-shirt DEMI D'OUVERTURE": "https://www.laviereveedurugby.com/product-page/t-shirt-demi-d-ouverture-rugby", "T-shirt CENTRE": "https://www.laviereveedurugby.com/product-page/t-shirt-centre-rugby", "T-shirt AILIER": "https://www.laviereveedurugby.com/product-page/t-shirt-ailier-rugby", "Polo rugby \"1845\"": "https://www.laviereveedurugby.com/product-page/polo-rugby-1845", "Polo rugby manches longues \"1845\"": "https://www.laviereveedurugby.com/product-page/polo-rugby-manches-longues", "Polo \"BE HAPPY BE RUGBY\"": "https://www.laviereveedurugby.com/product-page/polo-rugby", "Sweat rugby \"1845\"": "https://www.laviereveedurugby.com/product-page/sweat-rugby-1845", "Sweat Rugby Smart Grey": "https://www.laviereveedurugby.com/product-page/sweat-rugby-homme", "Sweat rugby \"BIG BE HAPPY\"": "https://www.laviereveedurugby.com/product-page/sweat-rugby", "T-shirt \"RUGBY GIRL\"": "https://www.laviereveedurugby.com/product-page/t-shirt-femme", "T-shirt rugby femme \"TALONS & CRAMPONS\"": "https://www.laviereveedurugby.com/product-page/t-shirt-rugby-femme-talons-crampons", "Polo rugby femme \"TALONS & CRAMPONS\"": "https://www.laviereveedurugby.com/product-page/polo-rugby-femme-talons-crampons", "Polo \"RUGBY FÉMININ\"": "https://www.laviereveedurugby.com/product-page/polo-rugby-f%C3%A9minin", "T-shirt Rugby Enfant \"Copains\"": "https://www.laviereveedurugby.com/product-page/t-shirt-enfant-rugby", "T-shirt Enfant\"Ecole\"": "https://www.laviereveedurugby.com/product-page/t-shirt-ecole-de-rugby", "T-shirt Rugby Enfant \"Banane\"": "https://www.laviereveedurugby.com/product-page/t-shirt-rugby-enfant", "Sweat Rugby Enfant": "https://www.laviereveedurugby.com/product-page/sweat-rugby-enfant", "Casquette Rugby Be Happy": "https://www.laviereveedurugby.com/product-page/casquette-rugby", "Bonnet rugby Be Happy": "https://www.laviereveedurugby.com/product-page/bonnet-rugby", "Polaire rugby": "https://www.laviereveedurugby.com/product-page/polaire-rugby", "Echarpe Rugby": "https://www.laviereveedurugby.com/product-page/echarpe-rugby", "Planche à apéro rugby": "https://www.laviereveedurugby.com/product-page/planche-ap%C3%A9ro-rugby", "Tablier de cuisine rugby": "https://www.laviereveedurugby.com/product-page/tablier-cuisine-rugby", "Dessous de verre \"Be Happy\"": "https://www.laviereveedurugby.com/product-page/dessous-de-verre-be-happy", "Une Saison Vécue de Rugby Rêvé": "https://www.laviereveedurugby.com/product-page/saison-rugby-livre", "Dictionnaire Vécu du Rugby Rêvé": "https://www.laviereveedurugby.com/product-page/livre-dictionnaire-rugby", "Le Petit Gros Livre de La Vie Rêvée du Rugby": "https://www.laviereveedurugby.com/product-page/petit-livre-rugby", "Traité de Rugbygologie": "https://www.laviereveedurugby.com/product-page/livre-trait%C3%A9-rugby", "La Coupe des Mondes du Rugby": "https://www.laviereveedurugby.com/product-page/livre-monde-rugby", "365 DATES QUI ONT FAIT L'HISTOIRE DU RUGBY": "https://www.laviereveedurugby.com/product-page/livre-dates-rugby", "Livre Histoire du Rugby - Le Tournoi": "https://www.laviereveedurugby.com/product-page/livre-histoire-rugby"};
const BUY_LABEL = "Commander";
const ICONS = {};
const CAT_LABEL = {"humour": "T-shirts humour", "postes": "T-shirts postes", "polos": "Polos & sweats", "femmes": "Femmes & enfants", "outdoor": "Accessoires", "livres": "Livres"};
const ALL = Object.entries(MENU).flatMap(([cat, items]) => items.map(p => [...p, cat]));

const list = document.getElementById("menu-list");
const empty = document.querySelector(".menu-empty");
const search = document.querySelector("[data-menu-search]");
const tabs = [...document.querySelectorAll("[data-tab]")];
let current = "humour";

const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function highlight(text, q) {
  if (!q) return esc(text);
  const i = norm(text).indexOf(q);
  if (i < 0) return esc(text);
  return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
}
function renderMenu() {
  const q = norm(search.value.trim());
  const items = q ? ALL.filter(p => norm(p[0] + " " + p[2]).includes(q)) : ALL.filter(p => p[3] === current);
  list.innerHTML = items.map(([name, tag, desc, cat], i) => {
    return `
    <li style="--i:${i}"${PHOTOS[name] || ICONS[cat] ? "" : " class=\"no-ph\""}>
      ${PHOTOS[name] ? `<button type="button" class="pz-ph" data-full="assets/img/${PHOTOS[name]}.webp" aria-label="Voir la photo : ${esc(name)}"><img src="assets/img/${PHOTOS[name]}.webp" alt="" width="300" height="300" loading="lazy" decoding="async"></button>` : (ICONS[cat] ? `<span class="pz-ph pz-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[cat]}</svg></span>` : "")}
      <div class="pz-body">
        <div class="row row-1">
          <h4>${highlight(name, q)}</h4>
          <span class="price">${esc(tag)}</span>
        </div>
        <p>${q ? `<span class="base">${CAT_LABEL[cat]} · </span>` : ""}${highlight(desc, q)}</p>${LINKS[name] ? `<a class="buy" href="${LINKS[name]}" target="_blank" rel="noopener">${esc(BUY_LABEL)}</a>` : ""}
      </div>
    </li>`;
  }).join("");
  empty.hidden = items.length > 0;
}
tabs.forEach(btn => btn.addEventListener("click", () => {
  tabs.forEach(b => b.setAttribute("aria-selected", b === btn));
  current = btn.dataset.tab;
  search.value = "";
  tabs.forEach(b => b.classList.remove("is-dim"));
  renderMenu();
}));
document.querySelector(".tabs").addEventListener("keydown", e => {
  if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
  const i = tabs.indexOf(document.activeElement);
  if (i < 0) return;
  const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
  next.focus(); next.click();
});
search.addEventListener("input", () => {
  tabs.forEach(b => b.classList.toggle("is-dim", !!search.value));
  renderMenu();
});
renderMenu();

// ---------- Ouvert / fermé (heure de Paris) ----------
const SLOTS = {"0": [], "1": [], "2": [], "3": [], "4": [], "5": [], "6": []};
const fmt = m => `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, "0") : ""}`;
function parisNow() {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = t => p.find(x => x.type === t).value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, min: +get("hour") * 60 + +get("minute") };
}
function updateStatus() {
  const { day, min } = parisNow();
  const open = SLOTS[day].find(([a, b]) => min >= a && min < b);
  let text;
  if (open) text = `Ouvert · jusqu'à ${fmt(open[1])}`;
  else {
    const later = SLOTS[day].find(([a]) => a > min);
    if (later) text = `Ouvre à ${fmt(later[0])}`;
    else {
      let d = (day + 1) % 7, n = 1;
      while (!SLOTS[d].length) { d = (d + 1) % 7; n++; }
      const names = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
      text = `Ouvre ${n === 1 ? "demain" : names[d]} à ${fmt(SLOTS[d][0][0])}`;
    }
  }
  document.querySelectorAll("[data-status]").forEach(el => { el.textContent = text; el.classList.toggle("is-open", !!open); });
  document.querySelectorAll("[data-day]").forEach(tr => tr.classList.toggle("today", +tr.dataset.day === day));
}
if (Object.values(SLOTS).some(s => s.length)) {
  updateStatus();
  setInterval(updateStatus, 60000);
}

// ---------- Le savoir-faire : la photo suit l'étape lue ----------
(() => {
  const imgs = document.querySelectorAll(".geste-media img");
  const n = document.querySelector("[data-geste-n]");
  const steps = document.querySelectorAll(".geste-steps li");
  if (!("IntersectionObserver" in window) || !imgs.length) return;
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const k = +e.target.dataset.step;
    imgs.forEach((img, i) => img.classList.toggle("is-active", i === k));
    steps.forEach((s, i) => s.classList.toggle("is-current", i === k));
    n.textContent = String(k + 1).padStart(2, "0");
  }), { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach(s => io.observe(s));
  steps[0]?.classList.add("is-current");
})();

// ---------- Rails horizontaux ----------
document.querySelectorAll("[data-rail-nav]").forEach(nav => {
  const rail = document.getElementById(nav.dataset.railNav);
  nav.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    const card = rail.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 20 : 300;
    rail.scrollBy({ left: step * +b.dataset.dir, behavior: reduceMotion ? "auto" : "smooth" });
  }));
});

// ---------- Galerie ----------
const lb = document.getElementById("lightbox");
document.querySelectorAll(".gallery button").forEach(b => b.addEventListener("click", () => {
  const img = lb.querySelector("img");
  img.src = b.dataset.full;
  img.alt = b.querySelector("img").alt;
  lb.showModal();
}));
lb.addEventListener("click", () => lb.close());
list.addEventListener("click", e => {
  const b = e.target.closest(".pz-ph[data-full]");
  if (!b) return;
  const img = lb.querySelector("img");
  img.src = b.dataset.full;
  img.alt = b.getAttribute("aria-label").replace("Voir la photo de ", "Pizza ");
  lb.showModal();
});

// ---------- Barre du haut, barre d'action, progression ----------
(() => {
  const bar = document.querySelector(".topbar");
  const action = document.querySelector(".actionbar");
  const hero = document.querySelector(".hero");
  const prog = document.querySelector(".progress");
  let ticking = false;
  const update = () => {
    bar.classList.toggle("is-solid", scrollY > 8);
    action.classList.toggle("is-shown", scrollY > hero.offsetHeight * 0.55);
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.setProperty("--p", max > 0 ? (scrollY / max).toFixed(4) : 0);
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();
})();

// ---------- Titres découpés en mots ----------
document.querySelectorAll(".h2").forEach(h => {
  let i = 0;
  const split = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(" "); return; }
        const w = document.createElement("span");
        w.className = "w";
        w.innerHTML = `<span style="--wi:${i++}"></span>`;
        w.firstChild.textContent = part;
        frag.append(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) split(n);
  });
  split(h);
  if (!h.closest(".reveal")) h.classList.add("reveal");
});

// ---------- Apparition douce au défilement ----------
(() => {
  const items = document.querySelectorAll(".reveal");
  document.querySelectorAll(".rail, .figures, .infos, .boissons-cards").forEach(group => {
    [...group.querySelectorAll(":scope > .reveal")].forEach((el, i) => el.style.setProperty("--d", `${Math.min(i, 4) * 0.08}s`));
  });
  document.querySelectorAll(".hero .reveal").forEach((el, i) => el.style.setProperty("--d", `${0.1 + i * 0.1}s`));
  if (!("IntersectionObserver" in window)) { items.forEach(el => el.classList.add("is-in")); return; }
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("is-in");
    io.unobserve(e.target);
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  items.forEach(el => io.observe(el));
})();

// ---------- Thème jour / soir ----------
(() => {
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const btn = document.querySelector("[data-theme-toggle]");
  const apply = t => {
    root.dataset.theme = t;
    if (meta) meta.content = t === "dark" ? "#0D1628" : "#F5F7F4";
    btn?.setAttribute("aria-label", t === "dark" ? "Passer en mode clair" : "Passer en mode sombre");
  };
  apply(root.dataset.theme || "light");
  btn?.addEventListener("click", () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    apply(t);
    try { localStorage.setItem("rugby-theme", t); } catch (e) {}
  });
})();

// ---------- Chiffres qui comptent ----------
(() => {
  const els = [...document.querySelectorAll(".figures strong")].filter(el => /^\d+(,\d+)?$/.test(el.textContent.trim()));
  if (!("IntersectionObserver" in window) || reduceMotion) return;
  els.forEach(el => { el.dataset.target = el.textContent; el.textContent = el.textContent.includes(",") ? "0,0" : "0"; });
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    // gère aussi les décimales à la française (ex. « 5,0 »)
    const el = e.target, raw = el.dataset.target, dec = raw.includes(",") ? 1 : 0;
    const target = parseFloat(raw.replace(",", ".")), t0 = performance.now(), dur = 1300;
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(dec).replace(".", ",");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  els.forEach(el => io.observe(el));
})();

// ---------- Menu du haut : section en cours ----------
(() => {
  const links = [...document.querySelectorAll(".topnav a")];
  if (!links.length || !("IntersectionObserver" in window)) return;
  const byId = new Map(links.map(a => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle("is-active", a === byId.get(e.target.id)));
  }), { rootMargin: "-45% 0px -50% 0px" });
  byId.forEach((a, id) => { const sec = document.getElementById(id); if (sec) io.observe(sec); });
})();

// photos plus bas : fondu à l'arrivée
document.querySelectorAll('img[loading="lazy"]').forEach(img => {
  if (img.closest(".geste-media")) return;
  if (img.complete && img.naturalWidth) return;
  img.classList.add("fade-in");
  const done = () => img.classList.add("is-loaded");
  img.addEventListener("load", done, { once: true });
  img.addEventListener("error", done, { once: true });
});
