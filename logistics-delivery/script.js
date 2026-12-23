// ===== EDIT YOUR BUSINESS DETAILS HERE =====
const CONFIG = {
  businessName: "DuneLink Logistics",
  phoneDisplay: "+971 50 123 4568",      // placeholder — replace before publishing
  phoneHref: "tel:+971501234568",
  whatsapp: "971501234568",               // placeholder, digits only, country code first
  email: "ops@dunelink.example",
  address: "Al Quoz Industrial Area 3, Dubai",
  hours: "Sat–Thu 8am–8pm · Friday closed",
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-config]").forEach((el) => {
  const k = el.dataset.config;
  if (k === "phone") { el.textContent = CONFIG.phoneDisplay; el.href = CONFIG.phoneHref; }
  else if (k === "email") { el.textContent = CONFIG.email; el.href = "mailto:" + CONFIG.email; }
  else if (CONFIG[k]) el.textContent = CONFIG[k];
});
document.querySelectorAll("[data-wa-link]").forEach((a) => {
  a.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" +
    encodeURIComponent("Hello " + CONFIG.businessName + " dispatch, I have a shipment to book.");
});

const menuBtn = document.querySelector("[data-menu-btn]"), nav = document.getElementById("nav");
menuBtn?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
nav?.addEventListener("click", (e) => { if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });

// WhatsApp quote form
document.querySelector("[data-wa-form]")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [
    "Hello " + CONFIG.businessName + ", I would like a confirmed quote.",
    "Name/company: " + (f.get("name") || ""),
    "Pickup: " + (f.get("pickup") || ""),
    "Delivery: " + (f.get("dropoff") || ""),
    f.get("kg") ? "Weight: " + f.get("kg") + " kg" : "",
    f.get("parcels") ? "Parcels: " + f.get("parcels") : "",
    "Service: " + (f.get("service") || ""),
    f.get("notes") ? "Contents/notes: " + f.get("notes") : "",
  ].filter(Boolean);
  open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
});

// Route-map pulses pause for reduced motion (SMIL)
const routeMap = document.querySelector("[data-route-map]");
if (routeMap && reduced && routeMap.pauseAnimations) routeMap.pauseAnimations();

// Canvas dust/route particles in the hero
const canvas = document.getElementById("dust");
if (canvas && !reduced) {
  const ctx = canvas.getContext("2d");
  let w, h, pts = [];
  const resize = () => {
    w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight;
    pts = Array.from({ length: Math.min(70, w / 16) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: .25 + Math.random() * .7, vy: (Math.random() - .5) * .25,
      r: .8 + Math.random() * 1.8,
    }));
  };
  resize(); addEventListener("resize", resize);
  (function frame() {
    ctx.clearRect(0, 0, w, h); ctx.fillStyle = "rgba(255,178,94,.55)";
    pts.forEach((p) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x > w + 4) { p.x = -4; p.y = Math.random() * h; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
    });
    requestAnimationFrame(frame);
  })();
}

// Spotlight cards + magnetic button (hover devices only)
if (matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".spot").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  });
  if (!reduced) document.querySelectorAll(".magnetic").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .28}px)`;
    });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });
}

// Number ticker (count of rate zones on this page). The final value is the
// HTML text, so it reads correctly with no JS, reduced motion, or before
// triggering; the count-up runs once, pre-triggered before the hero fact
// enters on small screens, and settles on the exact value in 550ms.
function tick(el) {
  const end = +el.dataset.ticker;
  if (!Number.isFinite(end) || el.dataset.done) return;
  el.dataset.done = "1";
  if (reduced) { el.textContent = end; return; }
  const t0 = performance.now();
  (function step(t) {
    const p = Math.min(1, (t - t0) / 550);
    el.textContent = p === 1 ? end : Math.round(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}
if ("IntersectionObserver" in window && !reduced) {
  const tio = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { tick(en.target); tio.unobserve(en.target); }
  }), { threshold: 0, rootMargin: "0px 0px 15% 0px" });
  document.querySelectorAll("[data-ticker]").forEach((el) => tio.observe(el));
}

// Chart.js: 5 kg standard cost per zone, from the same RATES table
const chartEl = document.getElementById("rateChart");
if (chartEl && window.Chart && window.RATES) {
  const zones = Object.values(window.RATES);
  new Chart(chartEl, {
    type: "bar",
    data: {
      labels: zones.map((z) => z.label.replace(" (", "\n(")),
      datasets: [{
        label: "5 kg, 1 parcel, incl. VAT (AED)",
        data: zones.map((z) => +((z.base + 4 * z.perKg) * 1.05).toFixed(2)),
        backgroundColor: zones.map((_, i) => i === 0 ? "#ff6b1a" : "rgba(255,178,94,.75)"),
        borderRadius: 6,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      animation: reduced ? false : { duration: 900 },
      plugins: { legend: { labels: { color: "#c9c0b2" } },
        tooltip: { callbacks: { label: (c) => " AED " + c.parsed.y.toFixed(2) } } },
      scales: {
        x: { ticks: { color: "#c9c0b2", maxRotation: 55, minRotation: 35, font: { size: 10 } }, grid: { color: "rgba(255,255,255,.05)" } },
        y: { ticks: { color: "#c9c0b2", callback: (v) => "AED " + v }, grid: { color: "rgba(255,255,255,.08)" } },
      },
    },
  });
}

// GSAP scroll reveals (content is visible without it — no hidden default state)
if (window.gsap && window.ScrollTrigger && !reduced) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray(".sec-head, .bento-card, .steps li, .photo-row figure, .faq details").forEach((el, i) => {
    gsap.from(el, {
      y: 14, opacity: 0, duration: .45, ease: "power3.out",
      delay: (i % 3) * .04,
      scrollTrigger: { trigger: el, start: "top 94%", once: true },
    });
  });
}
