/* ============================================================
   CONFIG — edit these values to make the site yours.
   Everything marked data-config in index.html, every WhatsApp
   link, and the enquiry form read from this block.
   ============================================================ */
const CONFIG = {
  businessName: "Northbridge Mobile",
  phone: "+234 800 000 0000",
  whatsapp: "2348000000000",
  email: "hello@northbridgemobile.ng",
  address: "14 Adepele Street, Computer Village, Ikeja, Lagos",
  hours: "Mon–Sat, 9am–7pm"
};

(function () {
  "use strict";

  function waLink(message) {
    return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(message);
  }

  // Inject CONFIG values into the page.
  document.querySelectorAll("[data-config]").forEach(function (el) {
    var key = el.getAttribute("data-config");
    if (CONFIG[key]) el.textContent = CONFIG[key];
  });
  document.title = CONFIG.businessName + " — " + document.title.split("—").pop().trim();

  // Phone and email links.
  document.querySelectorAll("[data-config-href]").forEach(function (el) {
    var kind = el.getAttribute("data-config-href");
    if (kind === "phone") el.href = "tel:" + CONFIG.phone.replace(/[^+0-9]/g, "");
    if (kind === "email") el.href = "mailto:" + CONFIG.email;
  });

  // WhatsApp links: data-wa holds the opening message.
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    el.href = waLink(el.getAttribute("data-wa"));
    el.target = "_blank";
    el.rel = "noopener";
  });

  // Enquiry / booking form -> composed WhatsApp message. No payment is taken.
  var form = document.querySelector("[data-wa-form]");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var lines = ["Hello Northbridge Mobile, I would like to ask about the following:"];
      form.querySelectorAll("[data-label]").forEach(function (field) {
        var value = (field.value || "").trim();
        if (value) lines.push(field.getAttribute("data-label") + ": " + value);
      });
      window.open(waLink(lines.join("\n")), "_blank", "noopener");
    });
  }

  // Footer year.
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  // Quiet fade/rise on scroll, respecting reduced-motion.
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  }
})();
