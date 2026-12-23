/* ===== CONFIG — edit these for the real school ===== */
const CONFIG = {
  name: "Sankofa Ridge Academy",
  phone: "+233 30 200 0000",
  whatsapp: "233302000000",
  email: "admissions@sankofaridge.example",
  address: "8 Ridge Close, Madina, Accra, Ghana",
  hours: "School day 7:30am–3:30pm · Office Mon–Fri 7:00am–5:00pm"
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-config]").forEach(el => { el.textContent = CONFIG[el.dataset.config] || ""; });
document.querySelectorAll("[data-config-href]").forEach(el => {
  el.href = el.dataset.configHref === "phoneHref" ? "tel:" + CONFIG.phone.replace(/\s/g, "") : "mailto:" + CONFIG.email;
});
const waFloat = document.querySelector("[data-wa-float]");
if (waFloat) waFloat.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent("Hello " + CONFIG.name + ", I would like to book a school tour.");

/* Mobile menu */
const menuBtn = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });

/* Scroll reveals: pre-trigger just before entering, settle fast.
   Hero bento carries no .reveal, so it is visible immediately. */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduced) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0, rootMargin: "0px 0px 12% 0px" });
  revealEls.forEach((el, i) => { el.style.transitionDelay = (i % 3) * 40 + "ms"; io.observe(el); });
} else revealEls.forEach(el => el.classList.add("in"));

/* Number tickers — real sample facts from the page (class cap, lesson length,
   terms, clubs). The final value is the HTML text, so it shows correctly with
   no JS, reduced motion, or before triggering; the count-up only runs once,
   pre-triggered just before the tile enters, and settles in 550ms. */
function runTicker(el) {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target) || el.dataset.done) return;
  el.dataset.done = "1";
  if (reduced) { el.textContent = target; return; }
  const start = performance.now(), dur = 550;
  (function frame(now) {
    const p = Math.min(1, (now - start) / dur);
    el.textContent = p === 1 ? target : Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(frame);
  })(start);
}
if ("IntersectionObserver" in window && !reduced) {
  const tio = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { runTicker(e.target); tio.unobserve(e.target); }
  }), { threshold: 0, rootMargin: "0px 0px 15% 0px" });
  document.querySelectorAll(".ticker").forEach(el => tio.observe(el));
}

/* Chart.js — published class-size caps (sample facts, also printed as text
   under the canvas so the data survives a CDN failure). */
if (window.Chart) {
  new Chart(document.getElementById("capsChart"), {
    type: "bar",
    data: {
      labels: ["KG", "Primary", "JHS", "SHS"],
      datasets: [{ label: "Pupils per class (cap)", data: [18, 24, 28, 32],
        backgroundColor: ["#facc15", "#1d4ed8", "#f06449", "#10b981"], borderRadius: 10 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      animation: reduced ? false : { duration: 1100, easing: "easeOutQuart" },
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, max: 36, ticks: { stepSize: 6 } }, x: { grid: { display: false } } }
    }
  });
}

/* WhatsApp tour form */
document.getElementById("wa-form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target), name = (f.get("name") || "").trim();
  const note = document.getElementById("form-note");
  if (!name) { note.textContent = "Please add your name so admissions can greet you properly."; return; }
  const lines = [
    `Hello ${CONFIG.name}, I am ${name}.`,
    `I would like to book a tour for: ${f.get("stage")}`,
    `Preferred: ${f.get("when")}`,
    f.get("message") ? `Questions: ${f.get("message")}` : ""
  ].filter(Boolean).join("\n");
  note.textContent = "Opening WhatsApp with your message ready…";
  window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines), "_blank", "noopener");
});
