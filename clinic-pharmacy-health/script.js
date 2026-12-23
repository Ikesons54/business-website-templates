/* ===== CONFIG — edit these for the real clinic ===== */
const CONFIG = {
  name: "Marina Gate Clinic & Pharmacy",
  phone: "+971 4 000 0000",
  whatsapp: "971500000000", // mobile with country code, digits only
  email: "care@marinagateclinic.example",
  address: "Cluster D, Jumeirah Lake Towers (JLT), Dubai, UAE",
  hours: "Mon–Thu 8am–10pm · Fri split hours · Sat 9am–9pm · Sun 9am–6pm · Pharmacy daily till midnight"
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-config]").forEach(el => { el.textContent = CONFIG[el.dataset.config] || ""; });
document.querySelectorAll("[data-config-href]").forEach(el => {
  el.href = el.dataset.configHref === "phoneHref" ? "tel:" + CONFIG.phone.replace(/\s/g, "") : "mailto:" + CONFIG.email;
});
const waFloat = document.querySelector("[data-wa-float]");
if (waFloat) waFloat.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent("Hello " + CONFIG.name + ", I would like to book an appointment.");

/* Mobile menu */
const menuBtn = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });

/* Scroll reveals */
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach((el, i) => { if (el.closest(".hero")) return; el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });

/* Spotlight on doctor cards */
if (matchMedia("(hover:hover)").matches && !reduced) {
  document.querySelectorAll(".spot").forEach(card => card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
    card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
  }));
}

/* Live open/closed status from the published hours (visitor's local time).
   Windows per weekday [open, close] in 24h; Friday has a midday break. */
const HOURS = {
  0: [[9, 18]],                 // Sunday
  1: [[8, 22]], 2: [[8, 22]], 3: [[8, 22]], 4: [[8, 22]], // Mon–Thu
  5: [[8, 13], [16, 22]],       // Friday split
  6: [[9, 21]]                  // Saturday
};
function fmt(h) { const ap = h >= 12 ? "pm" : "am"; const hh = h % 12 || 12; return hh + ":00" + ap; }
function updateStatus() {
  const el = document.getElementById("open-status");
  const now = new Date(), day = now.getDay(), t = now.getHours() + now.getMinutes() / 60;
  const windows = HOURS[day];
  const current = windows.find(([o, c]) => t >= o && t < c);
  if (current) {
    el.textContent = `Open now — clinic closes ${fmt(current[1])} today. Pharmacy till midnight.`;
    el.classList.remove("closed");
    return;
  }
  const later = windows.find(([o]) => t < o);
  el.classList.add("closed");
  el.textContent = later
    ? `Clinic reopens today at ${fmt(later[0])}. Pharmacy is open till midnight.`
    : "Clinic is closed for today — pharmacy open till midnight, or book for tomorrow below.";
}
updateStatus(); setInterval(updateStatus, 60000);

/* WhatsApp appointment form */
document.getElementById("wa-form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target), name = (f.get("name") || "").trim();
  const note = document.getElementById("form-note");
  if (!name) { note.textContent = "Please add the patient name so reception can book the slot."; return; }
  const lines = [
    `Hello ${CONFIG.name}, I would like to book an appointment.`,
    `Patient: ${name}`,
    `Department: ${f.get("dept")}`,
    `Preferred: ${f.get("when")}`,
    f.get("insurance") ? `Insurance: ${f.get("insurance")}` : "",
    f.get("message") ? `Concern: ${f.get("message")}` : ""
  ].filter(Boolean).join("\n");
  note.textContent = "Opening WhatsApp with your request ready…";
  window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines), "_blank", "noopener");
});
