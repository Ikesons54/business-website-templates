/* ============================================================
   CONFIG — edit these values to make the site yours.
   Everything marked data-config, every WhatsApp link and the
   booking form are driven from here.
   Stack: GSAP ScrollTrigger (kinetic type) + Alpine.js
   (price tabs + visit estimator). Content stays visible if a
   CDN fails.
   ============================================================ */
const CONFIG = {
  name: "Osu Fade & Braid Co.",
  phone: "+233 24 000 0000",          // placeholder — replace with the real number
  whatsapp: "233240000000",           // international format, digits only
  email: "book@osufadebraid.example",
  address: "Oxford Street, Osu, Accra, Ghana",
  hours: [
    ["Monday – Saturday", "8:00am – 9:00pm"],
    ["Sunday", "12:00pm – 6:00pm"]
  ]
};

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const waLink = msg => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);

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

/* Mobile menu */
const menuBtn = document.getElementById("menuBtn"), mobileNav = document.getElementById("mobileNav");
menuBtn.addEventListener("click", () => {
  const open = mobileNav.hidden;
  mobileNav.hidden = !open;
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
mobileNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  mobileNav.hidden = true; menuBtn.setAttribute("aria-expanded", "false");
}));

/* Alpine estimator (price tabs use inline x-data in the HTML) */
document.addEventListener("alpine:init", () => {
  Alpine.data("estimator", () => ({
    base: 80, extras: [],
    total() { return this.base + this.extras.reduce((a, b) => a + Number(b), 0); }
  }));
});

/* Marquee loop */
const track = document.getElementById("marqueeTrack");
if (track && !reduced) track.innerHTML += track.innerHTML;

/* Carousel (buttons, swipe, keyboard) */
const carTrack = document.getElementById("carTrack");
if (carTrack) {
  const slides = carTrack.children.length;
  const count = document.getElementById("carCount");
  let i = 0;
  const go = n => {
    i = (n + slides) % slides;
    carTrack.style.transform = `translateX(-${i * 100}%)`;
    count.textContent = (i + 1) + " / " + slides;
  };
  document.getElementById("carPrev").addEventListener("click", () => go(i - 1));
  document.getElementById("carNext").addEventListener("click", () => go(i + 1));
  let startX = null;
  carTrack.addEventListener("pointerdown", e => { startX = e.clientX; });
  carTrack.addEventListener("pointerup", e => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 45) go(i + (dx < 0 ? 1 : -1));
    startX = null;
  });
  document.getElementById("carousel").addEventListener("keydown", e => {
    if (e.key === "ArrowRight") go(i + 1);
    if (e.key === "ArrowLeft") go(i - 1);
  });
}

/* Hero tilt + magnetic buttons (fine pointers only) */
if (!reduced && window.matchMedia("(pointer:fine)").matches) {
  const tilt = document.querySelector(".tilt");
  if (tilt) {
    tilt.addEventListener("pointermove", e => {
      const r = tilt.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - .5) * -6;
      const ry = ((e.clientX - r.left) / r.width - .5) * 8;
      tilt.style.transform = `rotate(1.5deg) perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    tilt.addEventListener("pointerleave", () => { tilt.style.transform = ""; });
  }
  document.querySelectorAll(".magnetic").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .14}px, ${(e.clientY - r.top - r.height / 2) * .24}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

/* Reveal on scroll */
if ("IntersectionObserver" in window && !reduced) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.style.opacity = "1"; io.unobserve(en.target); }
  }), { threshold: .15 });
  document.querySelectorAll(".reveal").forEach(el => { el.style.opacity = "0"; io.observe(el); });
}

/* GSAP kinetic type: hero lines slam in, headings slide, marquee speeds with scroll */
window.addEventListener("load", () => {
  if (reduced || !window.gsap) return;
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  gsap.from(".hero h1 .line", { x: -90, opacity: 0, duration: .8, stagger: .13, ease: "power4.out" });
  gsap.from(".sticker", { scale: 0, rotation: -18, duration: .55, stagger: .12, delay: .45, ease: "back.out(2.2)" });
  if (window.ScrollTrigger) {
    gsap.utils.toArray(".kinetic").forEach(el => {
      gsap.from(el, { x: -70, opacity: 0, duration: .75, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%" } });
    });
    gsap.to(".hero-img", { y: 36, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  }
});

/* Booking form -> WhatsApp */
document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const date = f.get("date") ? new Date(f.get("date") + "T12:00:00").toLocaleDateString("en-GB",
    { weekday: "long", day: "numeric", month: "long" }) : "";
  const lines = [
    `Hello ${CONFIG.name}, I'm ${f.get("name")}.`,
    `Service: ${f.get("service")}`,
    `Preferred: ${f.get("person")}`,
    `When: ${date} at ${f.get("time")}`,
    f.get("notes") && `Notes: ${f.get("notes")}`
  ].filter(Boolean);
  window.open(waLink(lines.join("\n")), "_blank", "noopener");
});
