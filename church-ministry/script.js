/* ============================================================
   CONFIG — edit these values to make the template yours.
   Everything on the page (name, phone, WhatsApp, email,
   address, hours, service times) is filled in from here.
   ============================================================ */
const CONFIG = {
  businessName: "Grace Assembly",
  phone: "+234 800 000 0000",
  whatsapp: "2348000000000",
  email: "office@graceassembly.ng",
  address: "12 Awolowo Avenue, Bodija, Ibadan",
  hoursShort: "Sundays 8:00am & 10:30am",
  hours: "Church office: Tuesday to Friday, 9:00am – 3:00pm",
  times: [
    ["Sunday", "First service", "8:00am – 9:45am"],
    ["Sunday", "Second service, with children's church", "10:30am – 12:30pm"],
    ["Wednesday", "Bible study", "6:00pm – 7:30pm"],
    ["Friday", "Prayer meeting", "6:00pm – 7:00pm"],
    ["Saturday", "Choir rehearsal", "4:00pm – 6:00pm"]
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
var waGreeting = "Hello " + CONFIG.businessName + ", I have a question about visiting.";
document.querySelectorAll("[data-wa-link]").forEach(function (el) {
  el.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(waGreeting);
});
/* Weekly meetings table, built from CONFIG.times. */
var timesBody = document.querySelector("[data-config-times]");
if (timesBody) {
  timesBody.innerHTML = CONFIG.times.map(function (row) {
    return "<tr><td>" + row[0] + "</td><td>" + row[1] + "</td><td>" + row[2] + "</td></tr>";
  }).join("");
}
document.title = CONFIG.businessName + " — Bodija, Ibadan";

/* Contact form: plan a visit or ask for prayer, via WhatsApp. */
var form = document.getElementById("contact-form");
var errorBox = document.getElementById("form-error");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  var kind = document.getElementById("f-kind").value;
  var name = document.getElementById("f-name").value.trim();
  var when = document.getElementById("f-when").value.trim();
  var message = document.getElementById("f-message").value.trim();
  if (!kind || !name || !message) {
    errorBox.textContent = "Please choose what you are writing about, add your name, and write a short message.";
    errorBox.hidden = false;
    return;
  }
  errorBox.hidden = true;
  var lines = [
    "Hello " + CONFIG.businessName + ".",
    "",
    "I am writing to: " + kind,
    "Name: " + name
  ];
  if (when) lines.push("Service / date: " + when);
  lines.push("", message);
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
