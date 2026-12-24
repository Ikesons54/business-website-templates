// ===== EDIT YOUR BUSINESS DETAILS HERE =====
// Change these values and the page updates itself: every element with a
// data-config attribute shows the matching value, and the WhatsApp links
// and enquiry form use the number below. Numbers are placeholders.
const CONFIG = {
  businessName: "Kwame Asante Photography",
  phone: "+233 24 000 0000",
  whatsapp: "233240000000", // digits only, with country code
  email: "hello@kwameasante.example",
  address: "Osu, Oxford Street, Accra",
  hours: "Mon–Sat, 9:00–18:00",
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
    "?text=" + encodeURIComponent("Hello " + CONFIG.businessName + ", I would like to check a date.");
}

/* ---- Header solid on scroll + mobile menu ---- */
const head = document.getElementById("siteHead");
const menuBtn = document.getElementById("menuBtn");
const siteNav = document.getElementById("siteNav");
function onScrollHead() {
  if (head) head.classList.toggle("solid", scrollY > innerHeight * 0.72);
}
addEventListener("scroll", onScrollHead, { passive: true });
onScrollHead();
if (menuBtn && siteNav) {
  menuBtn.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open && head) head.classList.add("solid");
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
        entry.target.style.transitionDelay = Math.min(i * 80, 320) + "ms";
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  revealEls.forEach((el) => { if (!el.closest(".hero")) io.observe(el); });
}

/* ---- Hero parallax ---- */
const heroImg = document.getElementById("heroImg");
if (heroImg && !reduced) {
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      if (scrollY < innerHeight) {
        heroImg.style.transform = "translateY(" + scrollY * 0.22 + "px) scale(1.04)";
      }
    });
  }, { passive: true });
}

/* ---- Hero sparkles (canvas) ---- */
const canvas = document.getElementById("heroSparkles");
if (canvas && !reduced) {
  const ctx = canvas.getContext("2d");
  let w, h, parts = [], raf;
  function size() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
    parts = Array.from({ length: Math.min(80, w / 15) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 2 + 0.5, s: Math.random() * 0.4 + 0.1,
      phase: Math.random() * Math.PI * 2, speed: Math.random() * 0.03 + 0.01,
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    parts.forEach((p) => {
      p.y -= p.s; p.phase += p.speed;
      if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
      const a = 0.18 + Math.abs(Math.sin(p.phase)) * 0.55;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,214,140," + a + ")";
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

/* ---- Film strip: duplicate for seamless loop ---- */
const filmTrack = document.getElementById("filmTrack");
if (filmTrack && !reduced) filmTrack.innerHTML += filmTrack.innerHTML;

/* ---- Expanding accordion: hover (fine pointer), tap, focus, keys ---- */
const panels = Array.from(document.querySelectorAll(".panel"));
function activate(panel) {
  panels.forEach((p) => p.classList.toggle("active", p === panel));
}
panels.forEach((panel, i) => {
  panel.addEventListener("click", () => activate(panel));
  panel.addEventListener("focus", () => activate(panel));
  if (finePointer && !reduced) {
    panel.addEventListener("mouseenter", () => activate(panel));
  }
  panel.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(panel); }
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = panels[(i + 1) % panels.length];
      next.focus(); activate(next);
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = panels[(i - 1 + panels.length) % panels.length];
      prev.focus(); activate(prev);
    }
  });
});

/* ---- Swiper gallery (optional layer; stacked fallback without it) ---- */
if (window.Swiper) {
  document.documentElement.classList.add("swiper-ready");
  new Swiper("#gallerySwiper", {
    loop: true,
    speed: reduced ? 0 : 750,
    autoplay: reduced ? false : { delay: 4600, disableOnInteraction: true, pauseOnMouseEnter: true },
    pagination: { el: ".swiper-pagination", clickable: true },
    navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
    keyboard: { enabled: true },
    a11y: { enabled: true },
  });
}

/* ---- Spotlight package cards + magnetic buttons ---- */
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

/* ---- Package CTA pre-selects the form field ---- */
document.querySelectorAll("[data-package]").forEach((link) => {
  link.addEventListener("click", () => {
    const select = document.getElementById("ePackage");
    if (select) select.value = link.getAttribute("data-package");
  });
});

/* ---- Days-to-date countdown feedback ---- */
const dateInput = document.getElementById("eDate");
const countdown = document.getElementById("countdown");
if (dateInput && countdown) {
  dateInput.min = new Date().toISOString().split("T")[0];
  dateInput.addEventListener("change", () => {
    if (!dateInput.value) { countdown.hidden = true; return; }
    const days = Math.round(
      (new Date(dateInput.value + "T12:00:00") - new Date()) / 86400000);
    countdown.hidden = false;
    countdown.textContent = days < 0
      ? "That date has passed — pick the real one and I'll check it."
      : days === 0
        ? "That's today. Call me — if I'm free, I'll come."
        : days === 1
          ? "Tomorrow. Send it now and I'll confirm tonight."
          : days + " days to go. Good dates in Accra go early — let's lock yours in.";
  });
}

/* ---- Enquiry form -> WhatsApp ---- */
const form = document.getElementById("enquireForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const get = (id) => document.getElementById(id).value.trim();
    const name = get("eName"), phone = get("ePhone"),
          type = get("eType"), date = get("eDate");
    const error = document.getElementById("formError");
    if (!name || !phone || !type || !date) {
      error.textContent = "Please add your name, phone number, event type and date so I can check availability properly.";
      error.hidden = false;
      return;
    }
    error.hidden = true;
    const prettyDate = new Date(date + "T12:00:00").toLocaleDateString("en-GB", {
      weekday: "long", day: "numeric", month: "long", year: "numeric",
    });
    const lines = [
      "Hello " + CONFIG.businessName + ", I would like to check a date.",
      "",
      "Name: " + name,
      "Phone: " + phone,
      "Event: " + type,
      "Date: " + prettyDate,
    ];
    if (get("eVenue")) lines.push("Venue / town: " + get("eVenue"));
    if (get("ePackage")) lines.push("Package: " + get("ePackage"));
    if (get("eNotes")) lines.push("", "About the day: " + get("eNotes"));
    window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" +
      encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });
}
