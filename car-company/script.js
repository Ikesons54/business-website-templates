// ===== EDIT YOUR BUSINESS DETAILS HERE =====
const CONFIG = {
  businessName: "Adenta Autohaus",
  phoneDisplay: "+233 30 200 0000",      // placeholder — replace before publishing
  phoneHref: "tel:+233302000000",
  whatsapp: "233200000000",               // placeholder, digits only, country code first
  email: "sales@adentaautohaus.example",
  address: "Spintex Road, near Manet Junction, Accra",
  hours: "Mon–Sat 8am–6pm · Sunday by appointment",
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmt = (n) => "GH₵ " + Math.round(n).toLocaleString("en-GH");
const wa = (msg) => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);

// Fill CONFIG values + generic WhatsApp links
document.querySelectorAll("[data-config]").forEach((el) => {
  const k = el.dataset.config;
  if (k === "phone") { el.textContent = CONFIG.phoneDisplay; el.href = CONFIG.phoneHref; }
  else if (k === "email") { el.textContent = CONFIG.email; el.href = "mailto:" + CONFIG.email; }
  else if (CONFIG[k]) el.textContent = CONFIG[k];
});
document.querySelectorAll("[data-wa-link]").forEach((a) => {
  a.href = wa("Hello " + CONFIG.businessName + ", I am looking for a car. Please share what is available.");
});
document.querySelectorAll("[data-car-wa]").forEach((a) => {
  a.href = wa("Hello " + CONFIG.businessName + ", I am interested in the " + a.dataset.carWa +
    " listed at " + a.dataset.carPrice + ". Is it still available? I would like to come and inspect it.");
});

// Mobile menu
const menuBtn = document.querySelector("[data-menu-btn]"), nav = document.getElementById("nav");
menuBtn?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
nav?.addEventListener("click", (e) => {
  if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
});

// ---------- Inventory filters + search ----------
const cards = [...document.querySelectorAll(".car")];
const state = { body: "all", fuel: "all", gear: "all", band: "all", q: "" };
const countEl = document.querySelector("[data-result-count]");
const emptyEl = document.querySelector("[data-empty]");
function inBand(price, band) {
  if (band === "all") return true;
  const [lo, hi] = band.split("-").map(Number);
  return price >= lo && (hi === 0 || price < hi);
}
// GSAP's scroll-reveal (gsap.from below) renders cards at opacity:0 until
// their ScrollTrigger fires. Filtering moves matching cards up the page
// without those triggers firing, leaving a blank grid — so any card shown
// by a user filter/search is forced to its revealed state immediately.
function forceCardVisible(c) {
  c.classList.add("in");
  c.dataset.revealed = "1";
  if (window.gsap) {
    window.gsap.killTweensOf(c);
    window.gsap.set(c, { clearProps: "opacity,transform" });
  }
  if (window.ScrollTrigger) {
    window.ScrollTrigger.getAll().forEach((st) => { if (st.trigger === c) st.kill(); });
  }
  c.style.opacity = "";
  c.style.transform = "";
}
function applyFilters(forceReveal = false) {
  let shown = 0;
  cards.forEach((c) => {
    const ok = (state.body === "all" || c.dataset.body === state.body) &&
      (state.fuel === "all" || c.dataset.fuel === state.fuel) &&
      (state.gear === "all" || c.dataset.gear === state.gear) &&
      inBand(Number(c.dataset.price), state.band) &&
      (state.q === "" || c.dataset.search.toLowerCase().includes(state.q));
    c.hidden = !ok;
    c.style.display = ok ? "" : "none";
    if (ok) {
      shown++;
      if (forceReveal) forceCardVisible(c);
    }
  });
  if (countEl) countEl.textContent = shown + " of " + cards.length + " cars";
  // Empty state has no reveal/GSAP state; .show alone controls it.
  emptyEl?.classList.toggle("show", shown === 0);
  // Grid height changed; keep remaining ScrollTriggers (hero parallax,
  // not-yet-shown cards) aligned with the new layout.
  if (forceReveal && window.ScrollTrigger) {
    requestAnimationFrame(() => window.ScrollTrigger.refresh());
  }
}
document.querySelectorAll("[data-filter-group]").forEach((group) => {
  const key = group.dataset.filterGroup;
  group.querySelectorAll(".chip").forEach((chip) => chip.addEventListener("click", () => {
    group.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
    chip.setAttribute("aria-pressed", "true");
    state[key] = chip.dataset.value;
    applyFilters(true);
  }));
});
document.querySelector("[data-search]")?.addEventListener("input", (e) => {
  state.q = e.target.value.trim().toLowerCase();
  applyFilters(true);
});
applyFilters();

// ---------- Compare drawer (up to 3) ----------
const compare = new Map();
const bar = document.querySelector("[data-compare-bar]");
const drawer = document.querySelector("[data-compare-drawer]");
function renderCompare() {
  bar?.classList.toggle("show", compare.size > 0);
  const label = document.querySelector("[data-compare-label]");
  if (label) label.textContent = compare.size + (compare.size === 1 ? " car" : " cars") + " to compare";
  const table = document.querySelector("[data-compare-table]");
  if (!table) return;
  const rows = [["Price", "priceText"], ["Year", "year"], ["Mileage", "mileage"], ["Body", "bodyLabel"],
    ["Fuel", "fuelLabel"], ["Gearbox", "gearLabel"], ["Condition", "condition"], ["Duty", "duty"]];
  const cars = [...compare.values()];
  table.innerHTML = "<thead><tr><th scope='col'>Spec</th>" +
    cars.map((c) => "<th scope='col'>" + c.name + "</th>").join("") + "</tr></thead><tbody>" +
    rows.map(([label2, key]) => "<tr><td>" + label2 + "</td>" +
      cars.map((c) => "<td>" + c[key] + "</td>").join("") + "</tr>").join("") + "</tbody>";
}
document.querySelectorAll("[data-compare]").forEach((btn) => btn.addEventListener("click", () => {
  const card = btn.closest(".car"), id = card.dataset.id;
  if (compare.has(id)) { compare.delete(id); btn.setAttribute("aria-pressed", "false"); btn.textContent = "Compare"; }
  else {
    if (compare.size >= 3) { btn.textContent = "Max 3"; setTimeout(() => btn.textContent = "Compare", 1400); return; }
    compare.set(id, { name: card.dataset.name, priceText: fmt(Number(card.dataset.price)), year: card.dataset.year,
      mileage: card.dataset.mileage, bodyLabel: card.dataset.bodyLabel, fuelLabel: card.dataset.fuelLabel,
      gearLabel: card.dataset.gearLabel, condition: card.dataset.condition, duty: card.dataset.duty });
    btn.setAttribute("aria-pressed", "true"); btn.textContent = "Added";
  }
  renderCompare();
}));
document.querySelector("[data-compare-open]")?.addEventListener("click", () => {
  renderCompare(); drawer?.classList.add("open"); drawer?.querySelector("[data-compare-close]")?.focus();
});
document.querySelector("[data-compare-close]")?.addEventListener("click", () => drawer?.classList.remove("open"));
addEventListener("keydown", (e) => { if (e.key === "Escape") drawer?.classList.remove("open"); });

// ---------- Finance calculator ----------
const fin = { price: document.querySelector("[data-fin-price]"), dep: document.querySelector("[data-fin-dep]"),
  term: document.querySelector("[data-fin-term]"), rate: document.querySelector("[data-fin-rate]") };
let displayedMonthly = null;
function animateMoney(el, to) {
  if (!el) return;
  if (reduced || displayedMonthly === null) { el.textContent = fmt(to); displayedMonthly = to; return; }
  const from = displayedMonthly, start = performance.now(), dur = 380;
  const tick = (t) => {
    const p = Math.min(1, Math.max(0, (t - start) / dur));
    const v = from + (to - from) * (1 - Math.pow(1 - p, 3));
    el.textContent = fmt(Math.max(0, v));
    if (p < 1) requestAnimationFrame(tick); else { el.textContent = fmt(to); displayedMonthly = to; }
  };
  requestAnimationFrame(tick);
}
function calcFinance() {
  if (!fin.price) return;
  const price = Number(fin.price.value), depPct = Number(fin.dep.value),
    months = Number(fin.term.value), annual = Number(fin.rate.value);
  const deposit = price * depPct / 100, loan = Math.max(0, price - deposit);
  const r = annual / 100 / 12;
  const monthly = r > 0 ? loan * r / (1 - Math.pow(1 + r, -months)) : loan / months;
  const set = (sel, txt) => { const el = document.querySelector(sel); if (el) el.textContent = txt; };
  set("[data-fin-price-out]", fmt(price));
  set("[data-fin-dep-out]", depPct + "% · " + fmt(deposit));
  set("[data-fin-term-out]", months + " months");
  set("[data-fin-rate-out]", annual.toFixed(1) + "% / year");
  set("[data-fin-loan]", fmt(loan));
  set("[data-fin-total]", fmt(deposit + monthly * months));
  set("[data-fin-interest]", fmt(Math.max(0, monthly * months - loan)));
  animateMoney(document.querySelector("[data-fin-monthly]"), monthly);
  const cta = document.querySelector("[data-fin-wa]");
  if (cta) cta.href = wa("Hello " + CONFIG.businessName + ", I used your finance calculator: car price " +
    fmt(price) + ", deposit " + depPct + "% (" + fmt(deposit) + "), " + months + " months at " +
    annual.toFixed(1) + "% — about " + fmt(monthly) + " a month. Please confirm what I qualify for.");
}
Object.values(fin).forEach((el) => el?.addEventListener("input", calcFinance));
calcFinance();

// Clicking a car's finance link loads its price into the calculator
document.querySelectorAll("[data-finance-price]").forEach((a) => a.addEventListener("click", () => {
  if (fin.price) { fin.price.value = a.dataset.financePrice; calcFinance(); }
}));

// ---------- Trade-in estimator (indicative only) ----------
const ti = { year: document.querySelector("[data-ti-year]"), km: document.querySelector("[data-ti-km]"),
  cond: document.querySelector("[data-ti-cond]"), out: document.querySelector("[data-ti-out]") };
function calcTradeIn() {
  if (!ti.year || !ti.out) return;
  const age = Math.max(0, 2026 - Number(ti.year.value));
  const km = Number(ti.km.value);
  let base = 420000 * Math.pow(0.86, age);              // indicative saloon/SUV curve
  base *= Math.max(0.55, 1 - Math.max(0, km - 60000) / 900000);
  base *= { excellent: 1.08, good: 1, fair: 0.82, rough: 0.62 }[ti.cond.value] || 1;
  const lo = Math.max(18000, base * 0.88), hi = Math.max(lo + 5000, base * 1.05);
  ti.out.textContent = fmt(lo) + " – " + fmt(hi);
}
[ti.year, ti.km, ti.cond].forEach((el) => el?.addEventListener("input", calcTradeIn));
calcTradeIn();

// ---------- Spotlight cards ----------
if (matchMedia("(hover: hover)").matches && !reduced) {
  document.querySelectorAll(".car,.svc").forEach((card) => card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
    card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
  }));
}

// ---------- Reveal + counters (final values already in HTML) ----------
const io = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (!en.isIntersecting) return;
  en.target.classList.add("in");
  en.target.querySelectorAll?.("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count), suffix = el.dataset.suffix || "";
    if (reduced || el.dataset.done) { el.textContent = target.toLocaleString("en-GH") + suffix; return; }
    el.dataset.done = "1";
    const start = performance.now(), dur = 700;
    const tick = (t) => {
      const p = Math.min(1, Math.max(0, (t - start) / dur));
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-GH") + suffix;
      if (p < 1) requestAnimationFrame(tick); else el.textContent = target.toLocaleString("en-GH") + suffix;
    };
    requestAnimationFrame(tick);
  });
  io.unobserve(en.target);
}), { rootMargin: "0px 0px 12% 0px", threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---------- Lenis + GSAP (guarded; page works without them) ----------
if (!reduced && window.Lenis) {
  const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -84 }); }
  }));
}
if (!reduced && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.to(".hero-media img", { yPercent: 8, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.utils.toArray(".car").forEach((card, i) => {
    gsap.from(card, { y: 26, opacity: 0, duration: .55, delay: (i % 3) * .07, ease: "power2.out",
      scrollTrigger: { trigger: card, start: "top 92%", once: true } });
  });
}

// ---------- Test-drive form → WhatsApp ----------
document.querySelector("[data-wa-form]")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [
    "Hello " + CONFIG.businessName + ", I would like to book a test drive.",
    "Name: " + (f.get("name") || ""),
    "Car: " + (f.get("car") || ""),
    f.get("day") ? "Preferred day: " + f.get("day") : "",
    "Time: " + (f.get("time") || ""),
    f.get("tradein") ? "Trade-in: " + f.get("tradein") : "",
    f.get("notes") ? "Notes: " + f.get("notes") : "",
  ].filter(Boolean);
  open(wa(lines.join("\n")), "_blank", "noopener");
});
document.querySelectorAll("[data-testdrive]").forEach((a) => a.addEventListener("click", () => {
  const sel = document.querySelector("[data-car-select]");
  if (sel) sel.value = a.dataset.testdrive;
}));
