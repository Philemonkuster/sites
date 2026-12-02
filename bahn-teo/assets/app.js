// =========================================================
// Bahn Téo · interactions (sans dépendance)
// =========================================================
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Matériel ----------
// [nom, mention, description]
const MENU = {
  "entrees": [
    [
      "5 nems au porc",
      "7 €",
      "Croustillants, avec salade et menthe."
    ],
    [
      "5 nems aux crevettes",
      "7 €",
      "Croustillants, avec salade et menthe."
    ],
    [
      "5 raviolis frits",
      "7 €",
      "Dorés et croustillants."
    ],
    [
      "4 samoussas au bœuf",
      "8 €",
      "Le triangle croustillant farci au bœuf."
    ],
    [
      "5 beignets de crevettes",
      "9 €",
      "En pâte légère."
    ],
    [
      "Assiette « Bahn Téo »",
      "18 €",
      "2 nems porc, 2 nems crevettes, 2 beignets de crevettes, 2 samoussas, 2 raviolis frits et salade de poulet."
    ],
    [
      "Ha cao",
      "7 €",
      "5 raviolis vapeur aux crevettes."
    ],
    [
      "Xiu mai",
      "7 €",
      "5 raviolis vapeur au porc."
    ],
    [
      "Assortiment vapeurs",
      "8 €",
      "3 raviolis crevettes et 3 raviolis porc."
    ]
  ],
  "salades": [
    [
      "Salade vietnamienne au poulet",
      "8 €",
      "Crudités, herbes fraîches et poulet."
    ],
    [
      "Salade vietnamienne aux crevettes",
      "9 €",
      "Crudités, herbes fraîches et crevettes."
    ],
    [
      "Rouleau de printemps aux crevettes",
      "5 €",
      "Frais, à la menthe."
    ],
    [
      "Bun nem",
      "9 €",
      "Vermicelles et nem."
    ],
    [
      "Ananas frais et fruits de mer",
      "10 €",
      "Salade sucrée-salée."
    ],
    [
      "Salade thaï au bœuf",
      "10 €",
      "Bœuf, herbes et sauce relevée."
    ],
    [
      "Salade thaï aux fruits de mer",
      "11 €",
      "Fruits de mer et herbes fraîches."
    ],
    [
      "Banh xeo",
      "12 €",
      "La crêpe vietnamienne croustillante."
    ],
    [
      "Bun bo nem",
      "13 €",
      "Vermicelles, bœuf et nem."
    ],
    [
      "Soupe vermicelles et poulet",
      "9 €",
      "Bouillon parfumé."
    ],
    [
      "Soupe raviolis aux crevettes",
      "9 €",
      "Bouillon et raviolis."
    ],
    [
      "Soupe saïgonnaise",
      "9 €",
      "Porc laqué et crevettes."
    ],
    [
      "Pho",
      "11 €",
      "Bœuf et pâtes de riz."
    ],
    [
      "Tom yum",
      "12 €",
      "La soupe thaïe piquante."
    ]
  ],
  "plats": [
    [
      "Pâtes thaï aux tofus",
      "12 €",
      "Nouilles de riz sautées."
    ],
    [
      "Pâtes thaï aux légumes",
      "12 €",
      "Nouilles de riz sautées."
    ],
    [
      "Pâtes thaï au poulet",
      "13 €",
      "Le pad thaï au poulet."
    ],
    [
      "Pâtes thaï aux crevettes",
      "14 €",
      "Le pad thaï aux crevettes."
    ],
    [
      "Pâtes thaï mixte",
      "15 €",
      "Poulet et crevettes."
    ],
    [
      "Légumes sautés aux tofus",
      "12 €",
      "Wok de légumes."
    ],
    [
      "Brochettes de poulet",
      "13 €",
      "Sauf le vendredi et le samedi soir."
    ],
    [
      "Seiche ananas frais",
      "13 €",
      "Sucré-salé."
    ],
    [
      "Mieng xao",
      "14 €",
      "Vermicelles sautés aux crevettes."
    ],
    [
      "Mi xao au bœuf",
      "14 €",
      "Nouilles croustillantes au bœuf."
    ],
    [
      "Brochettes de crevettes",
      "14 €",
      "Grillées."
    ],
    [
      "Mi xao aux fruits de mer",
      "16 €",
      "Nouilles croustillantes aux fruits de mer."
    ],
    [
      "Moules sauce thaï",
      "16 €",
      "Au curry rouge."
    ],
    [
      "Fruits de mer flambés",
      "16 €",
      "Flambés en salle."
    ],
    [
      "Étouffé de gambas aux vermicelles",
      "17 €",
      "Mijoté parfumé."
    ],
    [
      "Marmite aux fruits de mer",
      "17 €",
      "Généreuse et parfumée."
    ],
    [
      "Gambas au tamarin",
      "18 €",
      "Sauce aigre-douce au tamarin."
    ]
  ],
  "classiques": [
    [
      "Poulet",
      "12 €",
      "Curry, champignons noirs, gingembre, ananas, citronnelle, thaï, aigre-doux, piquant ou caramel."
    ],
    [
      "Porc",
      "12 €",
      "Caramel, aigre-doux ou sauce piquante."
    ],
    [
      "Crevettes",
      "13 €",
      "Curry, ananas frais, aigre-doux ou sauce piquante."
    ],
    [
      "Bœuf",
      "14 €",
      "Luc lac, thaï, saté, aux légumes ou aux oignons."
    ],
    [
      "Canard",
      "16 €",
      "Laqué, ananas, saté ou sauce piquante."
    ],
    [
      "Nouilles sautées",
      "16 €",
      "Poulet, bœuf ou crevettes."
    ],
    [
      "Riz nature",
      "3 €",
      "Accompagnement."
    ],
    [
      "Nouilles sautées (accompagnement)",
      "4,50 €",
      "Accompagnement."
    ],
    [
      "Riz cantonnais",
      "5 €",
      "Accompagnement."
    ],
    [
      "Légumes sautés",
      "5,50 €",
      "Accompagnement."
    ],
    [
      "Riz thaï aux crevettes",
      "6 €",
      "Accompagnement."
    ],
    [
      "Nouilles sautées aux légumes",
      "6 €",
      "Accompagnement."
    ]
  ],
  "desserts": [
    [
      "Coupe de litchis",
      "5 €",
      ""
    ],
    [
      "Gingembre confit",
      "5 €",
      ""
    ],
    [
      "Nougats durs ou mous",
      "6 €",
      ""
    ],
    [
      "Salade de fruits frais",
      "6 €",
      ""
    ],
    [
      "Beignets de banane, d'ananas ou de pomme",
      "6 €",
      "Par deux."
    ],
    [
      "Bananes caramélisées et flambées",
      "6 €",
      ""
    ],
    [
      "½ ananas frais ou flambé",
      "6 €",
      ""
    ],
    [
      "Perles de coco",
      "6 €",
      "Par deux."
    ],
    [
      "Nems banane",
      "6 €",
      "Par trois."
    ],
    [
      "Mochis",
      "6 €",
      "Par deux, parfum au choix."
    ],
    [
      "2 boules de glace",
      "4 €",
      "Au choix."
    ],
    [
      "Colonel vietnamien",
      "5 €",
      ""
    ],
    [
      "Coupe « Bahn Téo »",
      "8 €",
      "Salade de fruits, 2 boules de glace et chantilly."
    ]
  ],
  "boissons": [
    [
      "Cocktail maison",
      "4 €",
      "Avec ou sans alcool (8 cl)."
    ],
    [
      "Bières asiatiques",
      "5 €",
      "Tsingtao, Saïgon, Singha ou Chang (33 cl)."
    ],
    [
      "Vin en pichet (Vignoble du Roy René)",
      "dès 3 €",
      "Rouge, rosé ou blanc : 3 € le verre, 5 € le quart, 8 € le demi."
    ],
    [
      "Jus de litchi, de coco ou exotique",
      "4,50 €",
      ""
    ],
    [
      "Sodas",
      "3,50 €",
      "Coca, Orangina, Oasis, Fanta, Ice Tea (33 cl)."
    ],
    [
      "Eaux",
      "dès 3,50 €",
      "Evian, Badoit, San Pellegrino."
    ],
    [
      "Apéritifs",
      "dès 3,50 €",
      "Pastis, whisky, Martini, porto."
    ],
    [
      "Café",
      "2 €",
      ""
    ],
    [
      "Thé",
      "4 €",
      ""
    ]
  ]
};
const PHOTOS = {"Assiette « Bahn Téo »": "entrees", "5 nems au porc": "nems", "5 nems aux crevettes": "nems", "4 samoussas au bœuf": "samoussas", "Ha cao": "ha-cao", "Salade thaï aux fruits de mer": "salade-thai", "Bun bo nem": "bo-bun", "Pho": "pho", "Tom yum": "tom-yum", "Pâtes thaï aux crevettes": "pad-thai-2", "Pâtes thaï au poulet": "pad-thai", "Brochettes de crevettes": "brochettes-crevettes", "Mi xao au bœuf": "mi-xao", "Moules sauce thaï": "moules", "Bœuf": "luc-lac", "Crevettes": "curry-crevettes", "Poulet": "curry", "Perles de coco": "perles-coco", "Cocktail maison": "cocktail", "Pâtes thaï mixte": "boeuf-basilic"};
const ICONS = {};
const CAT_LABEL = {"entrees": "Entrées & vapeurs", "salades": "Salades & soupes", "plats": "Pâtes thaï & spécialités", "classiques": "Plats au choix", "desserts": "Desserts", "boissons": "Boissons"};
const ALL = Object.entries(MENU).flatMap(([cat, items]) => items.map(p => [...p, cat]));

const list = document.getElementById("menu-list");
const empty = document.querySelector(".menu-empty");
const search = document.querySelector("[data-menu-search]");
const tabs = [...document.querySelectorAll("[data-tab]")];
let current = "entrees";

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
        <p>${q ? `<span class="base">${CAT_LABEL[cat]} · </span>` : ""}${highlight(desc, q)}</p>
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
const SLOTS = {"0": [[690, 840], [1110, 1320]], "1": [[690, 840], [1110, 1320]], "2": [[690, 840], [1110, 1320]], "3": [], "4": [[690, 840], [1110, 1320]], "5": [[690, 840], [1110, 1380]], "6": [[690, 840], [1110, 1380]]};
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
    if (meta) meta.content = t === "dark" ? "#120E0A" : "#F7F1E6";
    btn?.setAttribute("aria-label", t === "dark" ? "Passer en mode clair" : "Passer en mode sombre");
  };
  apply(root.dataset.theme || "light");
  btn?.addEventListener("click", () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    apply(t);
    try { localStorage.setItem("bahn-teo-theme", t); } catch (e) {}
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
