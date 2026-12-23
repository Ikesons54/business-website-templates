/* ============================================================
   CONFIG — edit these values to make the site yours.
   Everything marked data-config in index.html, every WhatsApp
   link, and the reservation form are driven from here.
   Stack: GSAP + ScrollTrigger (parallax/reveals) and Alpine.js
   (menu tabs) via pinned CDN, both with graceful fallbacks —
   if a CDN fails the page stays readable and the form works.
   ============================================================ */
const CONFIG = {
  businessName: "Efua's Table",
  phone: "+233 30 200 0000",          // placeholder — replace
  whatsapp: "233302000000",           // digits only, country code first
  email: "hello@efuastable.example",
  address: "14 Boundary Road, East Legon, Accra",
  hoursShort: "Daily 11:00am – 10:30pm",
  openHour: 11, closeHour: 22.5       // for the live kitchen status
};

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* --- CONFIG drives the page --- */
document.querySelectorAll("[data-config]").forEach(el => {
  const key = el.dataset.config;
  if (CONFIG[key]) el.textContent = CONFIG[key];
});
document.querySelectorAll("[data-config-href]").forEach(el => {
  if (el.dataset.configHref === "phoneHref") el.href = "tel:+" + CONFIG.whatsapp;
  if (el.dataset.configHref === "emailHref") el.href = "mailto:" + CONFIG.email;
});
document.querySelectorAll("[data-wa]").forEach(el => {
  el.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" +
    encodeURIComponent("Hello " + CONFIG.businessName + ", I would like to book a table.");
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

/* --- Alpine fallback: if Alpine CDN failed, wire tabs in vanilla --- */
window.addEventListener("load", () => {
  if (window.Alpine) return;
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = [...document.querySelectorAll('[role="tabpanel"]')];
  const select = i => tabs.forEach((t, j) => {
    t.setAttribute("aria-selected", i === j);
    panels[j].hidden = i !== j;
  });
  tabs.forEach((t, i) => t.addEventListener("click", () => select(i)));
  select(0);
});

/* --- live kitchen status + lunch countdown --- */
function tickStatus() {
  const now = new Date();
  const h = now.getHours() + now.getMinutes() / 60;
  const open = h >= CONFIG.openHour && h < CONFIG.closeHour;
  const el = document.getElementById("kitchenStatus");
  el.innerHTML = '<span class="dot' + (open ? "" : " closed") + '" aria-hidden="true"></span>' +
    (open ? "Kitchen open now · " : "Kitchen closed · ") + CONFIG.hoursShort;
  const cd = document.getElementById("lunchCountdown");
  const day = now.getDay();
  if (day >= 1 && day <= 5 && h >= 12 && h < 15) {
    const mins = Math.round((15 - h) * 60);
    cd.textContent = "Lunch set is on now — " + Math.floor(mins / 60) + "h " + (mins % 60) + "m left today.";
  } else if (day >= 1 && day <= 5 && h < 12) {
    cd.textContent = "Lunch set starts at 12:00 today.";
  } else {
    cd.textContent = "Lunch set runs Monday to Friday, 12:00–3:00pm.";
  }
}
tickStatus(); setInterval(tickStatus, 60000);

/* --- GSAP parallax + reveals (enhancement only) --- */
if (window.gsap && window.ScrollTrigger && !reduced) {
  gsap.registerPlugin(ScrollTrigger);
  document.querySelectorAll(".parallax-wrap img").forEach(img => {
    gsap.fromTo(img, { yPercent: -3 }, {
      yPercent: 3, ease: "none",
      scrollTrigger: { trigger: img.closest("figure"), start: "top bottom", end: "bottom top", scrub: true }
    });
  });
  document.querySelectorAll(".reveal").forEach(el => {
    gsap.from(el, {
      opacity: 0, y: 36, filter: "blur(8px)", duration: .9, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%" }
    });
  });
}

/* --- magnetic primary button (fine pointers only) --- */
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

/* --- reservation form -> WhatsApp --- */
document.getElementById("reserveForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const err = document.getElementById("formError");
  if (!f.get("name") || !f.get("phone") || !f.get("date") || !f.get("time")) {
    err.textContent = "Please add your name, phone, date and time so we can hold the table.";
    err.hidden = false; return;
  }
  err.hidden = true;
  const lines = [
    "Hello " + CONFIG.businessName + ", I would like to reserve a table.",
    "Name: " + f.get("name"),
    "Phone: " + f.get("phone"),
    "Date: " + f.get("date") + " at " + f.get("time"),
    "Guests: " + f.get("guests"),
    "Occasion: " + f.get("occasion")
  ];
  if (f.get("notes")) lines.push("Notes: " + f.get("notes"));
  window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
});
