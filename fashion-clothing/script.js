/* ============================================================
   CONFIG — edit these values to make the site yours.
   Everything marked data-config in index.html, every WhatsApp
   link, and the enquiry form read from this block.
   ============================================================ */
const CONFIG = {
  businessName: "Adaeze Studio",
  phone: "+234 800 000 0000",
  whatsapp: "2348000000000",
  email: "studio@adaezestudio.ng",
  address: "9 Adeola Odeku Street, Victoria Island, Lagos",
  hours: "Mon–Sat, 10am–6pm"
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

  // Mobile menu: toggle, close on link click or Escape.
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    function setMenu(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  // Reservation form -> composed WhatsApp message. No payment is taken.
  var form = document.querySelector("[data-wa-form]");
  if (form) {
    var dateField = form.querySelector('input[type="date"]');
    if (dateField) dateField.min = new Date().toISOString().split("T")[0];
    var errorBox = form.querySelector(".form-error");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var missing = [];
      form.querySelectorAll("[required]").forEach(function (field) {
        var empty = !(field.value || "").trim();
        if (empty) field.setAttribute("aria-invalid", "true"); else field.removeAttribute("aria-invalid");
        if (empty) missing.push(field);
      });
      if (missing.length) {
        if (errorBox) {
          errorBox.textContent = "Please add your name and a preferred date so we can hold the fitting room.";
          errorBox.hidden = false;
        }
        missing[0].focus();
        return;
      }
      if (errorBox) errorBox.hidden = true;
      var lines = ["Hello " + CONFIG.businessName + ", I would like to book a fitting.", ""];
      form.querySelectorAll("[data-label]").forEach(function (field) {
        var value = (field.value || "").trim();
        if (value) lines.push(field.getAttribute("data-label") + ": " + value);
      });
      lines.push("", "Please confirm if that time works.");
      window.open(waLink(lines.join("\n")), "_blank", "noopener");
    });

    form.querySelectorAll("[required]").forEach(function (field) {
      field.addEventListener("input", function () { field.removeAttribute("aria-invalid"); });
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
    }, { threshold: 0.05, rootMargin: "0px 0px 8% 0px" });
    items.forEach(function (el) { observer.observe(el); });
  }
})();
