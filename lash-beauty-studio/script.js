/* ============================================================
   CONFIG — edit these values to make the site yours.
   Everything marked data-config, every WhatsApp link and the
   booking form are driven from here.
   Stack: vanilla CSS/JS + Swiper (carousel) + Lottie (sparkle).
   If a CDN fails, photos and text remain fully usable.
   ============================================================ */
const CONFIG = {
  name: "Noor Lash Studio",
  phone: "+971 55 000 0000",          // placeholder — replace with the real number
  whatsapp: "971550000000",           // international format, digits only
  email: "book@noorlash.example",
  address: "Marina Walk, Dubai Marina, Dubai, UAE",
  hours: [
    ["Monday – Thursday", "10:00am – 9:00pm"],
    ["Friday", "2:00pm – 9:00pm"],
    ["Saturday", "10:00am – 9:00pm"],
    ["Sunday", "10:00am – 9:00pm"]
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

/* Treatment tabs */
const tabs = [...document.querySelectorAll("[data-tab]")];
function selectTab(tab) {
  tabs.forEach(t => { t.classList.toggle("active", t === tab); t.setAttribute("aria-selected", String(t === tab)); });
  document.querySelectorAll("[data-panel]").forEach(p => { p.hidden = p.dataset.panel !== tab.dataset.tab; });
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    next.focus(); selectTab(next);
  });
});

/* Before/after-style reveal slider (same photo, softened vs full colour).
   Clip-path based: the before layer always covers the full frame, so no
   pixel-width measuring (the old 100vw/JS-width approach could collapse
   or misalign). No pinning — the section scrolls normally. */
const ba = document.getElementById("baSlider"), baRange = document.getElementById("baRange");
if (ba && baRange) {
  const apply = () => ba.style.setProperty("--pos", baRange.value + "%");
  baRange.addEventListener("input", apply);
  apply();
}

/* Marquee loop */
const track = document.getElementById("marqueeTrack");
if (track && !reduced) track.innerHTML += track.innerHTML;

/* Magnetic buttons (fine pointers only) */
if (!reduced && window.matchMedia("(pointer:fine)").matches) {
  document.querySelectorAll(".magnetic").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .15}px, ${(e.clientY - r.top - r.height / 2) * .25}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

/* Gentle reveal on scroll */
if ("IntersectionObserver" in window && !reduced) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.style.opacity = "1"; en.target.style.transform = "none"; io.unobserve(en.target); }
  }), { threshold: .15 });
  document.querySelectorAll(".reveal").forEach(el => {
    el.style.opacity = "0"; el.style.transform = "translateY(22px)"; io.observe(el);
  });
}

/* Swiper carousel (progressive enhancement; slides stack if CDN fails) */
window.addEventListener("load", () => {
  if (window.Swiper) {
    new Swiper("#studioSwiper", {
      slidesPerView: 1, spaceBetween: 0, watchOverflow: true,
      observer: true, observeParents: true, resizeObserver: true,
      loop: true, speed: reduced ? 0 : 650, grabCursor: true,
      autoplay: reduced ? false : { delay: 4200, disableOnInteraction: true },
      pagination: { el: ".swiper-pagination", clickable: true },
      navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
      keyboard: { enabled: true }
    });
  }
  /* Lottie sparkle — small hand-authored animation, no external asset */
  if (window.lottie && !reduced) {
    const star = (x, y, s, delay) => ({
      ddd: 0, ind: delay + 1, ty: 4, nm: "sparkle", sr: 1,
      ks: {
        o: { a: 1, k: [{ t: delay, s: [0] }, { t: delay + 25, s: [90] }, { t: delay + 55, s: [0] }] },
        r: { a: 1, k: [{ t: delay, s: [0] }, { t: delay + 55, s: [90] }] },
        p: { a: 0, k: [x, y, 0] },
        s: { a: 1, k: [{ t: delay, s: [0, 0, 100] }, { t: delay + 25, s: [s, s, 100] }, { t: delay + 55, s: [0, 0, 100] }] }
      },
      ao: 0,
      shapes: [{ ty: "gr", nm: "star", it: [
        { ty: "sr", sy: 1, pt: { a: 0, k: 4 }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 0 },
          ir: { a: 0, k: 7 }, is: { a: 0, k: 0 }, or: { a: 0, k: 30 }, os: { a: 0, k: 0 } },
        { ty: "fl", c: { a: 0, k: [0.79, 0.60, 0.49, 1] }, o: { a: 0, k: 100 } },
        { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
      ] }],
      ip: 0, op: 90, st: 0
    });
    lottie.loadAnimation({
      container: document.getElementById("lottieSparkle"), renderer: "svg", loop: true, autoplay: true,
      animationData: { v: "5.7.4", fr: 30, ip: 0, op: 90, w: 200, h: 200, nm: "sparkles", ddd: 0, assets: [],
        layers: [star(60, 60, 100, 0), star(140, 45, 65, 18), star(115, 130, 80, 36), star(45, 150, 55, 52)] }
    });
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
    `I'd like to book: ${f.get("treatment")}`,
    `Preferred: ${date} at ${f.get("time")}`,
    f.get("first"),
    f.get("notes") && `Notes: ${f.get("notes")}`
  ].filter(Boolean);
  window.open(waLink(lines.join("\n")), "_blank", "noopener");
});
