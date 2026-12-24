// ===== EDIT YOUR BUSINESS DETAILS HERE =====
// Change these values and the page updates itself: every element with a
// data-config attribute shows the matching value, and the WhatsApp links
// and quote form use the number below. Numbers are placeholders.
const CONFIG = {
  businessName: "Meridian Works Contracting LLC",
  phone: "+971 50 000 0000",
  whatsapp: "971500000000", // digits only, with country code
  email: "projects@meridianworks.example",
  address: "Warehouse 14, Al Quoz Industrial Area 3, Dubai",
  hours: "Mon–Sat, 8:00–18:00",
};

document.documentElement.classList.add("js");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---- CONFIG wiring ---- */
const derived = {
  phoneHref: "tel:+" + CONFIG.phone.replace(/\D/g, ""),
  emailHref: "mailto:" + CONFIG.email,
};
document.querySelectorAll("[data-config]").forEach((el) => {
  const key = el.getAttribute("data-config");
  if (CONFIG[key]) el.textContent = CONFIG[key];
});
document.querySelectorAll("[data-config-href]").forEach((el) => {
  const key = el.getAttribute("data-config-href");
  if (derived[key]) el.setAttribute("href", derived[key]);
});
const waFloat = document.getElementById("waFloat");
if (waFloat) {
  waFloat.href = "https://wa.me/" + CONFIG.whatsapp +
    "?text=" + encodeURIComponent("Hello " + CONFIG.businessName + ", I would like to discuss a project.");
}

/* ---- Mobile menu ---- */
const menuBtn = document.getElementById("menuBtn");
const siteNav = document.getElementById("siteNav");
if (menuBtn && siteNav) {
  menuBtn.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  siteNav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      siteNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
}

/* ---- Reveal on scroll (blur/fade, staggered) ---- */
const revealEls = document.querySelectorAll(".reveal");
if (reduced || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("in"));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = Math.min(i * 70, 280) + "ms";
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  revealEls.forEach((el) => { if (!el.closest(".hero")) io.observe(el); });
}

/* ---- Scroll progress bar ---- */
const scrollBar = document.getElementById("scrollBar");
const processTrack = document.getElementById("processTrack");
const processFill = document.getElementById("processFill");
const stages = document.querySelectorAll(".stage");
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (scrollBar) scrollBar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    if (processTrack && processFill) {
      const r = processTrack.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (innerHeight * 0.72 - r.top) / r.height));
      processFill.style.height = progress * 100 + "%";
      stages.forEach((stage) => {
        stage.classList.toggle("active", stage.getBoundingClientRect().top < innerHeight * 0.72);
      });
    }
  });
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---- GSAP enhancement (optional layer; page works without it) ---- */
if (!reduced && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.fromTo(".hero-fig .fig-frame",
    { clipPath: "inset(0 0 10% 0)" },
    { clipPath: "inset(0 0 0% 0)", duration: 0.45, ease: "power3.out" });
  gsap.utils.toArray(".stage").forEach((stage) => {
    gsap.fromTo(stage, { x: 24 }, {
      x: 0, duration: 0.7, ease: "power2.out",
      scrollTrigger: { trigger: stage, start: "top 82%" },
    });
  });
}

/* ---- Number tickers (payment percentages) ---- */
const tickers = document.querySelectorAll("[data-ticker]");
function runTicker(el) {
  const target = Number(el.getAttribute("data-ticker")) || 0;
  if (reduced || target === 0) { el.textContent = target; return; }
  el.textContent = "0";
  const start = performance.now(), dur = 650;
  (function frame(now) {
    const p = Math.min(1, (now - start) / dur);
    el.textContent = p < 1 ? Math.round(target * (1 - Math.pow(1 - p, 3))) : target;
    if (p < 1) requestAnimationFrame(frame);
  })(start);
}
if ("IntersectionObserver" in window) {
  const tio = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { runTicker(e.target); tio.unobserve(e.target); } });
  }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
  tickers.forEach((el) => tio.observe(el));
} else {
  tickers.forEach(runTicker);
}

/* ---- Project index: cursor-following preview (desktop),
        tap / Enter toggles inline thumbnail (touch + keyboard) ---- */
const preview = document.getElementById("cursorPreview");
const previewImg = preview ? preview.querySelector("img") : null;
document.querySelectorAll(".project-row").forEach((row) => {
  if (finePointer && !reduced && preview) {
    row.addEventListener("mouseenter", () => {
      previewImg.src = row.getAttribute("data-img");
      previewImg.alt = row.getAttribute("data-alt") || "";
      preview.classList.add("show");
    });
    row.addEventListener("mouseleave", () => preview.classList.remove("show"));
  }
  row.addEventListener("click", () => {
    const wasOpen = row.classList.contains("open");
    document.querySelectorAll(".project-row.open").forEach((r) => r.classList.remove("open"));
    if (!wasOpen) row.classList.add("open");
  });
  row.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); row.click(); }
  });
});
if (finePointer && !reduced && preview) {
  addEventListener("mousemove", (e) => {
    preview.style.left = e.clientX + "px";
    preview.style.top = e.clientY + "px";
  }, { passive: true });
}

/* ---- Filter fallback if Alpine CDN is unavailable ---- */
setTimeout(() => {
  if (!window.Alpine) {
    const map = ["all", "fitout", "villa", "mep"];
    document.querySelectorAll(".filter-btn").forEach((btn, i) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const f = map[i];
        document.querySelectorAll(".project-row").forEach((row) => {
          const show = f === "all" || (row.getAttribute("x-show") || "").includes("'" + f + "'");
          row.style.display = show ? "" : "none";
        });
      });
    });
  }
}, 1200);

/* ---- Spotlight cards + magnetic buttons ---- */
if (finePointer && !reduced) {
  document.querySelectorAll(".spot-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    });
  });
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.18 + "px," +
        (e.clientY - r.top - r.height / 2) * 0.28 + "px)";
    });
    btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
  });
}

/* ---- Hero dust particles (canvas, blueprint sparks) ---- */
const canvas = document.getElementById("heroDust");
if (canvas && !reduced) {
  const ctx = canvas.getContext("2d");
  let w, h, parts = [], raf;
  function size() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
    parts = Array.from({ length: Math.min(70, w / 16) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.8 + 0.4, s: Math.random() * 0.35 + 0.08,
      drift: (Math.random() - 0.5) * 0.2, a: Math.random() * 0.5 + 0.15,
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    parts.forEach((p) => {
      p.y -= p.s; p.x += p.drift;
      if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(125,211,252," + p.a + ")";
      ctx.fill();
    });
    raf = requestAnimationFrame(draw);
  }
  size(); draw();
  addEventListener("resize", size);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf); else draw();
  });
}

/* ---- Marquee: duplicate track for a seamless loop ---- */
const track = document.getElementById("marqueeTrack");
if (track && !reduced) track.innerHTML += track.innerHTML;

/* ---- Quote form -> WhatsApp ---- */
const form = document.getElementById("quoteForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const get = (id) => document.getElementById(id).value.trim();
    const name = get("qName"), phone = get("qPhone"), type = get("qType");
    const error = document.getElementById("formError");
    if (!name || !phone || !type) {
      error.textContent = "Please add your name, phone number and the type of work so we can reply with a useful quote.";
      error.hidden = false;
      return;
    }
    error.hidden = true;
    const lines = [
      "Hello " + CONFIG.businessName + ", I would like a quotation.",
      "",
      "Name: " + name,
      "Phone: " + phone,
      "Type of work: " + type,
    ];
    if (get("qArea")) lines.push("Location: " + get("qArea"));
    if (get("qSize")) lines.push("Approx. size: " + get("qSize"));
    if (get("qBudget")) lines.push("Budget range: " + get("qBudget"));
    if (get("qStart")) lines.push("Target start: " + get("qStart"));
    if (get("qNotes")) lines.push("", "About the job: " + get("qNotes"));
    window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" +
      encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });
}
