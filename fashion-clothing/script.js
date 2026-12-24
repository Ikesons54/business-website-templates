/* ============================================================
   CONFIG — edit these values to make the site yours.
   Everything marked data-config in index.html, every WhatsApp
   link, and the fitting form are driven from here.
   Stack: Swiper 11 (free-mode lookbook) + GSAP/ScrollTrigger
   (image reveals) via pinned CDN. Without Swiper the lookbook
   falls back to a native scroll-snap rail; content stays usable.
   ============================================================ */
const CONFIG = {
  businessName: "Nhyira Atelier",
  phone: "+233 24 000 0000",          // placeholder — replace
  whatsapp: "233240000000",           // digits only, country code first
  email: "studio@nhyira.example",
  address: "9 Oxford Street, Osu, Accra",
  hoursShort: "Mon–Sat 9:00am – 6:00pm"
};

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-config]").forEach(el => {
  if (CONFIG[el.dataset.config]) el.textContent = CONFIG[el.dataset.config];
});
document.querySelectorAll("[data-config-href]").forEach(el => {
  if (el.dataset.configHref === "phoneHref") el.href = "tel:+" + CONFIG.whatsapp;
  if (el.dataset.configHref === "emailHref") el.href = "mailto:" + CONFIG.email;
});
document.querySelectorAll("[data-wa]").forEach(el => {
  el.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" +
    encodeURIComponent("Hello " + CONFIG.businessName + ", I would like to book a fitting.");
});

/* --- mobile menu --- */
const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
}));

/* --- Swiper lookbook (free-mode + progress scrollbar) --- */
let swiper = null;
if (window.Swiper) {
  swiper = new Swiper(".look-swiper", {
    slidesPerView: "auto",
    spaceBetween: 24,
    freeMode: { enabled: true, momentum: !reduced },
    grabCursor: true,
    keyboard: { enabled: true },
    scrollbar: { el: ".swiper-scrollbar", draggable: true },
    a11y: { enabled: true }
  });
}

/* --- category filter: works with or without Swiper --- */
document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    const f = chip.dataset.filter;
    let visible = 0;
    document.querySelectorAll(".piece").forEach(p => {
      p.hidden = !(f === "all" || p.dataset.cat === f);
      if (!p.hidden) visible++;
    });
    // With only a couple of pieces left, centre + enlarge them (CSS
    // .is-few) so the band fills instead of trailing into black void.
    const few = visible <= 2;
    document.querySelector(".look-swiper").classList.toggle("is-few", few);
    document.querySelector(".drag-hint").hidden = few;
    if (swiper) {
      swiper.allowTouchMove = !few || window.innerWidth < 900;
      // Reset the free-mode translate as well as the slide index:
      // slideTo(0) alone left the track translated past the now-hidden
      // slides, showing a large empty black void.
      swiper.updateSlides(); swiper.updateSize(); swiper.update();
      swiper.slideTo(0, 0, false); swiper.setTranslate(0); swiper.updateProgress();
    }
  });
});

/* --- GSAP image reveals (clip-path wipe) --- */
if (window.gsap && window.ScrollTrigger && !reduced) {
  gsap.registerPlugin(ScrollTrigger);
  document.querySelectorAll(".reveal-img:not(.hero-media):not(.hero-detail)").forEach(fig => {
    gsap.fromTo(fig, { clipPath: "inset(0 0 100% 0)" }, {
      clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power3.out",
      scrollTrigger: { trigger: fig, start: "top 88%" }
    });
    const img = fig.querySelector("img");
    if (img) gsap.from(img, {
      scale: 1.18, duration: 1.4, ease: "power3.out",
      scrollTrigger: { trigger: fig, start: "top 88%" }
    });
  });
  document.querySelectorAll(".reveal").forEach(el => {
    gsap.from(el, {
      opacity: 0, y: 32, duration: .9, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%" }
    });
  });
}

/* --- magnetic primary button --- */
if (!reduced && window.matchMedia("(pointer:fine)").matches) {
  document.querySelectorAll(".magnetic").forEach(btn => {
    btn.addEventListener("mousemove", e => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * .18 + "px," +
        (e.clientY - r.top - r.height / 2) * .28 + "px)";
    });
    btn.addEventListener("mouseleave", () => btn.style.transform = "");
  });
}

/* --- fitting form -> WhatsApp --- */
document.getElementById("fittingForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const err = document.getElementById("formError");
  if (!f.get("name") || !f.get("phone") || !f.get("date") || !f.get("time")) {
    err.textContent = "Please add your name, phone, and a preferred date and time.";
    err.hidden = false; return;
  }
  err.hidden = true;
  const lines = [
    "Hello " + CONFIG.businessName + ", I would like to book a fitting.",
    "Name: " + f.get("name"),
    "Phone: " + f.get("phone"),
    "Service: " + f.get("service"),
    "Preferred: " + f.get("date") + " at " + f.get("time")
  ];
  if (f.get("notes")) lines.push("Details: " + f.get("notes"));
  window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
});
