// ===== EDIT YOUR BUSINESS DETAILS HERE =====
const CONFIG = {
  businessName: "Safa Living Properties",
  phoneDisplay: "+971 50 123 4567",      // placeholder — replace before publishing
  phoneHref: "tel:+971501234567",
  whatsapp: "971501234567",               // placeholder, digits only, country code first
  email: "hello@safaliving.example",
  address: "Bay Avenue, Business Bay, Dubai",
  hours: "Sat–Thu 9am–7pm · Friday closed",
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Fill CONFIG values + WhatsApp links
document.querySelectorAll("[data-config]").forEach((el) => {
  const k = el.dataset.config;
  if (k === "phone") { el.textContent = CONFIG.phoneDisplay; el.href = CONFIG.phoneHref; }
  else if (k === "email") { el.textContent = CONFIG.email; el.href = "mailto:" + CONFIG.email; }
  else if (CONFIG[k]) el.textContent = CONFIG[k];
});
document.querySelectorAll("[data-wa-link]").forEach((a) => {
  a.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" +
    encodeURIComponent("Hello " + CONFIG.businessName + ", I am looking for a home in Dubai.");
});

// Mobile menu
const menuBtn = document.querySelector("[data-menu-btn]"), nav = document.getElementById("nav");
menuBtn?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
nav?.addEventListener("click", (e) => { if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });

// Listing link pre-selects the booking form
const select = document.querySelector("[data-listing-select]");
document.querySelectorAll("[data-listing]").forEach((a) => a.addEventListener("click", () => {
  if (select) select.value = a.dataset.listing;
}));

// WhatsApp inspection form
document.querySelector("[data-wa-form]")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [
    "Hello " + CONFIG.businessName + ", I would like to book an inspection.",
    "Name: " + (f.get("name") || ""),
    "Home: " + (f.get("listing") || ""),
    f.get("day") ? "Preferred day: " + f.get("day") : "",
    "Time: " + (f.get("time") || ""),
    f.get("notes") ? "Notes: " + f.get("notes") : "",
  ].filter(Boolean);
  open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
});

// Spotlight cards (cursor-tracking radial; touch devices simply skip it)
if (matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".spot").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  });
  // Magnetic buttons
  if (!reduced) document.querySelectorAll(".magnetic").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .28}px)`;
    });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });
}

// Reveals + number tickers (counts are of things on this page).
// Final ticker values are the HTML text, so they read correctly with no JS,
// reduced motion, or before triggering. Tickers are observed directly —
// not via a .reveal ancestor — pre-triggered before entering, run once,
// and settle on the exact final value in 550ms.
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduced) {
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0, rootMargin: "0px 0px 12% 0px" });
  revealEls.forEach((el, i) => { el.style.transitionDelay = (i % 3) * 40 + "ms"; io.observe(el); });
} else revealEls.forEach((el) => el.classList.add("in"));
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

// Gentle hero parallax
const heroImg = document.querySelector(".hero-media img");
if (heroImg && !reduced) addEventListener("scroll", () => {
  const y = Math.min(scrollY, 600);
  heroImg.style.transform = `scale(1.06) translateY(${y * .06}px)`;
}, { passive: true });

// Swiper featured gallery (graceful if the CDN fails: slides stay readable)
if (window.Swiper) new Swiper("[data-swiper]", {
  loop: true, speed: reduced ? 0 : 650, spaceBetween: 16,
  autoplay: reduced ? false : { delay: 5200, disableOnInteraction: true },
  pagination: { el: ".swiper-pagination", clickable: true },
  navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
  keyboard: { enabled: true },
});
