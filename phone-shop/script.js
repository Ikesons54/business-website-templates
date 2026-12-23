/* ============================================================
   CONFIG — edit these values to make the site yours.
   Everything marked data-config, every WhatsApp link and the
   enquiry form are driven from here.
   Stack: Tailwind (layout) + vanilla JS (stock filter/search,
   trade-in estimator) + GSAP ScrollTrigger (below-fold reveals).
   No Alpine: its CDN build auto-starts in a microtask, before a
   later deferred script can register alpine:init components, which
   left chips/rows/search/estimator dead. Content is never hidden
   by default, so a CDN failure keeps the page readable.
   ============================================================ */
const CONFIG = {
  name: "Al Ras Mobile Exchange",
  phone: "+971 50 000 0000",          // placeholder — replace with the real number
  whatsapp: "971500000000",           // international format, digits only
  email: "hello@alrasmobile.example",
  address: "Baniyas Road, Al Ras, Deira, Dubai, UAE",
  hours: [
    ["Monday – Thursday", "10:00am – 10:00pm"],
    ["Friday", "2:00pm – 10:00pm"],
    ["Saturday", "10:00am – 10:00pm"],
    ["Sunday", "12:00pm – 10:00pm"]
  ]
};

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const waLink = msg => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);

/* --- CONFIG-driven content --- */
document.querySelectorAll("[data-config]").forEach(el => {
  const key = el.dataset.config;
  if (CONFIG[key]) el.textContent = CONFIG[key];
  if (el.dataset.configHref === "tel") el.href = "tel:" + CONFIG.phone.replace(/[^+\d]/g, "");
  if (el.dataset.configHref === "mailto") el.href = "mailto:" + CONFIG.email;
});
document.querySelectorAll("[data-wa]").forEach(el => { el.href = waLink(el.dataset.wa); el.target = "_blank"; el.rel = "noopener"; });
const hoursEl = document.querySelector("[data-config-hours]");
if (hoursEl) hoursEl.innerHTML = CONFIG.hours.map(([d, h]) => `<li><span>${d}</span><b>${h}</b></li>`).join("");
document.getElementById("year").textContent = new Date().getFullYear();

/* --- Mobile menu --- */
const menuBtn = document.getElementById("menuBtn"), mobileNav = document.getElementById("mobileNav");
menuBtn.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("hidden") === false;
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
mobileNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  mobileNav.classList.add("hidden"); menuBtn.setAttribute("aria-expanded", "false");
}));

/* --- Stock filter + search (vanilla; rows/chips are plain HTML) --- */
const stockRows = [...document.querySelectorAll("#stock tbody tr[data-cat]")];
const stockChips = [...document.querySelectorAll("#stock [data-filter]")];
const stockSearch = document.getElementById("stockSearch");
const stockEmpty = document.getElementById("stockEmpty");
const stockCount = document.getElementById("stockCount");
let stockFilter = "All";
function applyStockFilter() {
  const q = (stockSearch.value || "").trim().toLowerCase();
  let shown = 0;
  stockRows.forEach(row => {
    const ok = (stockFilter === "All" || row.dataset.cat === stockFilter) &&
               (!q || row.dataset.name.includes(q) || row.textContent.toLowerCase().includes(q));
    row.hidden = !ok;
    if (ok) shown++;
  });
  stockEmpty.hidden = shown !== 0;
  stockCount.textContent = shown === stockRows.length
    ? `Showing all ${shown} items in stock.`
    : `Showing ${shown} of ${stockRows.length} items.`;
}
stockChips.forEach(chip => chip.addEventListener("click", () => {
  stockFilter = chip.dataset.filter;
  stockChips.forEach(c => { c.classList.toggle("active", c === chip); c.setAttribute("aria-pressed", String(c === chip)); });
  applyStockFilter();
}));
stockSearch.addEventListener("input", applyStockFilter);
applyStockFilter();

/* --- Trade-in estimator (vanilla) --- */
const tradeModel = document.getElementById("tradeModel");
const tradeCondition = document.getElementById("tradeCondition");
const tradeRange = document.getElementById("tradeRange");
function estimateRange(base, factor) {
  if (!base) return null;
  const mid = base * factor;
  return [Math.round(mid * 0.9 / 10) * 10, Math.round(mid * 1.1 / 10) * 10];
}
function updateEstimate() {
  const r = estimateRange(Number(tradeModel.value), Number(tradeCondition.value));
  tradeRange.textContent = r
    ? "AED " + r[0].toLocaleString("en-AE") + " \u2013 " + r[1].toLocaleString("en-AE")
    : "Choose a model to see your range";
}
tradeModel.addEventListener("change", updateEstimate);
tradeCondition.addEventListener("change", updateEstimate);
updateEstimate();

/* --- Repair tabs (vanilla, keyboard friendly) --- */
const tabs = [...document.querySelectorAll("[data-tab]")];
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    next.focus(); selectTab(next);
  });
});
function selectTab(tab) {
  tabs.forEach(t => { t.classList.toggle("active", t === tab); t.setAttribute("aria-selected", String(t === tab)); });
  document.querySelectorAll("[data-panel]").forEach(p => { p.hidden = p.dataset.panel !== tab.dataset.tab; });
}

/* --- Spotlight cards: cursor-tracking radial (touch: gentle centre glow) --- */
document.querySelectorAll(".spotlight").forEach(card => {
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
    card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
  });
});

/* --- Magnetic buttons (fine pointers only) --- */
if (!reduced && window.matchMedia("(pointer:fine)").matches) {
  document.querySelectorAll(".magnetic").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .28}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

/* --- Ticker: duplicate for a seamless loop --- */
const track = document.getElementById("tickerTrack");
if (track && !reduced) track.innerHTML += track.innerHTML;

/* --- Number tickers (policy figures, animated once in view) --- */
const counters = document.querySelectorAll("[data-count]");
if ("IntersectionObserver" in window && !reduced) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return; io.unobserve(en.target);
    const target = +en.target.dataset.count, t0 = performance.now();
    (function step(t) {
      const p = Math.min((t - t0) / 1100, 1);
      en.target.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }), { threshold: .5 });
  counters.forEach(c => { c.textContent = "0"; io.observe(c); });
}

/* --- Canvas sparkles --- */
const canvas = document.getElementById("sparkles");
if (canvas && !reduced) {
  const ctx = canvas.getContext("2d"); let w, h, dots = [];
  const resize = () => {
    w = canvas.width = innerWidth; h = canvas.height = innerHeight;
    dots = Array.from({ length: Math.min(70, w / 18) }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.6 + .4,
      s: Math.random() * .35 + .08, o: Math.random() * Math.PI * 2
    }));
  };
  resize(); addEventListener("resize", resize);
  (function draw(t) {
    ctx.clearRect(0, 0, w, h);
    dots.forEach(d => {
      d.y -= d.s; if (d.y < -4) { d.y = h + 4; d.x = Math.random() * w; }
      const a = .25 + .55 * Math.abs(Math.sin(t / 900 + d.o));
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7);
      ctx.fillStyle = `rgba(103,232,249,${a})`; ctx.fill();
    });
    requestAnimationFrame(draw);
  })(0);
}

/* --- GSAP ScrollTrigger reveals (progressive enhancement) --- */
window.addEventListener("load", () => {
  if (reduced || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray("main section:not(#top) .reveal").forEach(el => {
    gsap.from(el, { y: 34, opacity: 0, duration: .8, ease: "power3.out", immediateRender: false,
      scrollTrigger: { trigger: el, start: "top 88%" } });
  });
});

/* --- WhatsApp enquiry form --- */
document.getElementById("enquiryForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [
    `Hello ${CONFIG.name}, I'm ${f.get("name")}.`,
    `I'd like to: ${f.get("intent")}`,
    f.get("model") && `Device: ${f.get("model")}`,
    f.get("area") && `Delivery area: ${f.get("area")}`,
    f.get("details") && `Details: ${f.get("details")}`
  ].filter(Boolean);
  window.open(waLink(lines.join("\n")), "_blank", "noopener");
});
