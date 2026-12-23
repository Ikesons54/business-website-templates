/* ============================================================
   CONFIG — edit these values to make the template yours.
   Everything on the page (name, phone, WhatsApp, email,
   address, hours) is filled in from this block.
   ============================================================ */
const CONFIG = {
  businessName: "Sharp Line",
  phone: "+234 800 000 0000",
  whatsapp: "2348000000000",
  email: "hello@sharpline.ng",
  address: "14 Adeniran Ogunsanya Street, Surulere, Lagos",
  hoursShort: "Monday to Saturday, 8am–9pm",
  hoursSunday: "12 noon–8pm",
  hours: [
    ["Monday – Friday", "8:00am – 9:00pm"],
    ["Saturday", "8:00am – 9:00pm"],
    ["Sunday", "12 noon – 8:00pm"]
  ]
};

/* Fill in every element marked data-config="..." from CONFIG. */
document.querySelectorAll("[data-config]").forEach(function (el) {
  var key = el.getAttribute("data-config");
  if (CONFIG[key]) el.textContent = CONFIG[key];
});
document.querySelectorAll("[data-config-href]").forEach(function (el) {
  var kind = el.getAttribute("data-config-href");
  if (kind === "phone") el.href = "tel:" + CONFIG.phone.replace(/[^+\d]/g, "");
  if (kind === "email") el.href = "mailto:" + CONFIG.email;
});
var waGreeting = "Hello " + CONFIG.businessName + ", I would like to book a chair.";
document.querySelectorAll("[data-wa-link]").forEach(function (el) {
  el.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(waGreeting);
});
var hoursBox = document.querySelector("[data-config-hours]");
if (hoursBox) {
  hoursBox.innerHTML = CONFIG.hours.map(function (row) {
    return "<div><dt>" + row[0] + "</dt><dd>" + row[1] + "</dd></div>";
  }).join("");
}
document.title = CONFIG.businessName + " — Barbershop & Braiding Studio, Surulere, Lagos";

/* Booking form: compose a WhatsApp message, no payment taken. */
var form = document.getElementById("booking-form");
var errorBox = document.getElementById("form-error");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  var name = document.getElementById("f-name").value.trim();
  var service = document.getElementById("f-service").value;
  var person = document.getElementById("f-person").value;
  var day = document.getElementById("f-day").value;
  var time = document.getElementById("f-time").value;
  var notes = document.getElementById("f-notes").value.trim();
  if (!name || !service || !day || !time) {
    errorBox.textContent = "Please add your name, a service, and a preferred day and time.";
    errorBox.hidden = false;
    return;
  }
  errorBox.hidden = true;
  var niceDay = new Date(day + "T00:00:00").toLocaleDateString("en-NG", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
  var lines = [
    "Hello " + CONFIG.businessName + ", I would like to book.",
    "",
    "Name: " + name,
    "Service: " + service,
    "Barber / stylist: " + person,
    "Preferred time: " + niceDay + " at " + time
  ];
  if (notes) lines.push("Notes: " + notes);
  window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
});

/* Quiet fade/rise as sections come into view. */
var revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { observer.observe(el); });
} else {
  revealEls.forEach(function (el) { el.classList.add("is-visible"); });
}
