// =========================================================
// Le Bailli · interactions (sans dépendance)
// =========================================================
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Matériel ----------
// [nom, mention, description]
const MENU = {
  table: [
    ["Burger maison & frites", "la spécialité", "Le burger qui fait la réputation du Bailli, servi avec ses frites."],
    ["Salades composées", "selon saison", "Fraîches et copieuses, idéales pour un déjeuner en terrasse."],
    ["Plat du jour", "à l'ardoise", "Une cuisine de brasserie généreuse et fraîche, qui change chaque jour."],
    ["Assiette de fromages", "à partager", "Pour finir le repas ou accompagner l'apéro."],
    ["Desserts maison", "à l'ardoise", "La petite douceur de fin de repas."],
    ["À emporter", "sur demande", "Commandez par téléphone et passez récupérer votre repas."],
  ],
  bar: [
    ["Café & petit-déjeuner", "dès 6h30", "Le café du matin au comptoir ou en terrasse."],
    ["Bières pression", "au comptoir", "La pinte entre amis, sur la place Gambetta."],
    ["Vins de Provence", "au verre ou en bouteille", "Rosés, rouges et blancs pour l'apéro et le repas."],
    ["Cocktails", "le soir", "Pour les soirées et les apéros d'été."],
    ["Softs & sirops", "toute la journée", "Pour les petits et les grands."],
  ],
  soirees: [
    ["Retransmissions sportives", "les soirs de match", "Les grandes affiches sur écran, dans l'ambiance du bar."],
    ["Soirées DJ", "selon programme", "Pour finir la semaine en musique."],
    ["Karaoké", "selon programme", "À vous le micro !"],
    ["Privatisation & groupes", "sur demande", "Anniversaire, pot entre amis : contactez-nous pour organiser votre soirée."],
  ],
};
// Photo de chaque élément de la carte (assets/img/<nom>.webp)
const PHOTOS = {"Burger maison & frites": "burger", "Salades composées": "salade", "Plat du jour": "assiette", "Assiette de fromages": "fromages", "Desserts maison": "desserts", "À emporter": "cheeseburger", "Café & petit-déjeuner": "cafe", "Bières pression": "pinte", "Vins de Provence": "vins", "Cocktails": "cocktails", "Softs & sirops": "softs", "Retransmissions sportives": "match", "Soirées DJ": "dj", "Karaoké": "karaoke", "Privatisation & groupes": "groupe"};
const ICONS = {
  table: '<path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M8 7c0-1 1-1 1-2M12 7c0-1 1-1 1-2M16 7c0-1 1-1 1-2"/>',
  bar: '<path d="M6 3h12l-1 8a5 5 0 0 1-10 0z"/><path d="M12 16v5M8 21h8"/>',
  soirees: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
};
const CAT_LABEL = { table: "À table", bar: "Au bar", soirees: "Les soirées" };
const ALL = Object.entries(MENU).flatMap(([cat, items]) => items.map(p => [...p, cat]));

const list = document.getElementById("menu-list");
const empty = document.querySelector(".menu-empty");
const search = document.querySelector("[data-menu-search]");
const tabs = [...document.querySelectorAll("[data-tab]")];
let current = "table";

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
    <li style="--i:${i}">
      ${PHOTOS[name] ? `<button type="button" class="pz-ph" data-full="assets/img/${PHOTOS[name]}.webp" aria-label="Voir la photo : ${esc(name)}"><img src="assets/img/${PHOTOS[name]}.webp" alt="" width="300" height="300" loading="lazy" decoding="async"></button>` : `<span class="pz-ph pz-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[cat] || ""}</svg></span>`}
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
// Lun 6h30–13h · mar–jeu 6h30–15h / 17h–20h · ven–sam 6h30–15h / 17h–21h · dim 8h–13h
const M = 390, LUNCH = [390, 900];
const SLOTS = { 0: [[480, 780]], 1: [[M, 780]], 2: [LUNCH, [1020, 1200]], 3: [LUNCH, [1020, 1200]], 4: [LUNCH, [1020, 1200]], 5: [LUNCH, [1020, 1260]], 6: [LUNCH, [1020, 1260]] };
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
updateStatus();
setInterval(updateStatus, 60000);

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
    if (meta) meta.content = t === "dark" ? "#111A14" : "#F5F1E8";
    btn?.setAttribute("aria-label", t === "dark" ? "Passer en mode clair" : "Passer en mode sombre");
  };
  apply(root.dataset.theme || "light");
  btn?.addEventListener("click", () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    apply(t);
    try { localStorage.setItem("bailli-theme", t); } catch (e) {}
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
