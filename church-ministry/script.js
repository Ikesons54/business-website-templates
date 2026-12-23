/* ===== CONFIG — edit these for the real church ===== */
const CONFIG = {
  name: "Anidaso Chapel",
  phone: "+233 30 200 0000",
  whatsapp: "233302000000", // digits only, country code first
  email: "welcome@anidasochapel.example",
  address: "14 Boundary Road, East Legon, Accra, Ghana",
  hours: "Sundays 8:00am & 10:30am · Office Tue–Fri 9:00am–4:00pm"
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Contact details from CONFIG */
document.querySelectorAll("[data-config]").forEach(el => { el.textContent = CONFIG[el.dataset.config] || ""; });
document.querySelectorAll("[data-config-href]").forEach(el => {
  el.href = el.dataset.configHref === "phoneHref" ? "tel:" + CONFIG.phone.replace(/\s/g, "") : "mailto:" + CONFIG.email;
});
const waFloat = document.querySelector("[data-wa-float]");
if (waFloat) waFloat.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent("Hello " + CONFIG.name + ", I would like to plan a visit.");

/* Mobile menu */
const menuBtn = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });

/* Blur/fade word reveal on the headline */
const h1 = document.querySelector(".blur-words");
if (h1 && !reduced) {
  h1.innerHTML = h1.textContent.trim().split(/\s+/).map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(" ");
}

/* Staggered scroll reveals */
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });

/* Spotlight cards follow the pointer (hover-capable devices only) */
if (matchMedia("(hover:hover)").matches && !reduced) {
  document.querySelectorAll(".spot").forEach(card => card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
    card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
  }));
  /* Magnetic ghost button */
  document.querySelectorAll(".magnetic").forEach(btn => {
    btn.addEventListener("pointermove", e => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
    });
    btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
  });
}

/* Live countdown to the next Sunday service (8:00 or 10:30, visitor's local time).
   Logic: build this week's Sunday at each service time; if both have passed
   (or today is past Sunday), roll forward 7 days. */
function nextService(now) {
  const services = [[8, 0], [10, 30]];
  const sunday = new Date(now); sunday.setHours(0, 0, 0, 0);
  sunday.setDate(sunday.getDate() - sunday.getDay()); // back to Sunday of this week
  for (let week = 0; week < 2; week++) {
    for (const [h, m] of services) {
      const t = new Date(sunday); t.setDate(t.getDate() + week * 7); t.setHours(h, m, 0, 0);
      if (t > now) return t;
    }
  }
}
const cd = { d: document.getElementById("cd-d"), h: document.getElementById("cd-h"), m: document.getElementById("cd-m"), s: document.getElementById("cd-s"), note: document.getElementById("cd-note") };
function tickCountdown() {
  const now = new Date(), target = nextService(now);
  let diff = Math.max(0, Math.floor((target - now) / 1000));
  const d = Math.floor(diff / 86400); diff %= 86400;
  const h = Math.floor(diff / 3600); diff %= 3600;
  const m = Math.floor(diff / 60), s = diff % 60;
  cd.d.textContent = d; cd.h.textContent = String(h).padStart(2, "0");
  cd.m.textContent = String(m).padStart(2, "0"); cd.s.textContent = String(s).padStart(2, "0");
  const label = target.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const time = target.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" });
  cd.note.textContent = `Counting to ${label} at ${time}. Doors open 30 minutes before.`;
}
tickCountdown(); setInterval(tickCountdown, 1000);

/* Lottie sun (CDN, graceful fallback to the inline SVG if it fails to load) */
if (window.lottie && !reduced) {
  try {
    const sun = {
      v: "5.7.4", fr: 30, ip: 0, op: 90, w: 64, h: 64, nm: "sun", ddd: 0, assets: [],
      layers: [{
        ddd: 0, ind: 1, ty: 4, nm: "disc", sr: 1,
        ks: {
          o: { a: 0, k: 100 },
          r: { a: 1, k: [{ t: 0, s: [0] }, { t: 90, s: [45] }] },
          p: { a: 0, k: [32, 32, 0] }, a: { a: 0, k: [0, 0, 0] },
          s: { a: 1, k: [{ t: 0, s: [92, 92, 100] }, { t: 45, s: [108, 108, 100] }, { t: 90, s: [92, 92, 100] }] }
        },
        ao: 0,
        shapes: [
          { ty: "el", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [24, 24] } },
          { ty: "fl", c: { a: 0, k: [0.85, 0.54, 0.12, 1] }, o: { a: 0, k: 100 } },
          { ty: "gr", it: [
            { ty: "rc", d: 1, s: { a: 0, k: [4, 12] }, p: { a: 0, k: [0, -24] }, r: { a: 0, k: 2 } },
            { ty: "rp", c: { a: 0, k: 8 }, o: { a: 0, k: 0 }, m: 1, tr: { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 45 }, so: { a: 0, k: 100 }, eo: { a: 0, k: 100 } } },
            { ty: "fl", c: { a: 0, k: [0.85, 0.54, 0.12, 1] }, o: { a: 0, k: 100 } },
            { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
          ] }
        ],
        ip: 0, op: 90, st: 0, bm: 0
      }]
    };
    window.lottie.loadAnimation({ container: document.getElementById("lottie-sun"), renderer: "svg", loop: true, autoplay: true, animationData: sun });
    document.querySelector(".lottie-wrap").classList.add("lottie-on");
  } catch (e) { /* SVG fallback stays visible */ }
}

/* WhatsApp form */
document.getElementById("wa-form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target), name = (f.get("name") || "").trim();
  const note = document.getElementById("form-note");
  if (!name) { note.textContent = "Please add your name so we know who to expect."; return; }
  const lines = [
    `Hello ${CONFIG.name}, I am ${name}.`,
    `I would like to: ${f.get("intent")}`,
    `Preferred: ${f.get("when")}`,
    f.get("message") ? `Message: ${f.get("message")}` : ""
  ].filter(Boolean).join("\n");
  note.textContent = "Opening WhatsApp with your message ready…";
  window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines), "_blank", "noopener");
});
