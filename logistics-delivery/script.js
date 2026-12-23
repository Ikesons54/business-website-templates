// ===== EDIT YOUR BUSINESS DETAILS HERE =====
// Change these values and the page updates itself: every element with a
// data-config attribute shows the matching value, and all WhatsApp links
// and the quote form are built from the whatsapp number.
const CONFIG = {
  businessName: "TransRoute Logistics",
  phone: "+234 800 000 0000",
  whatsapp: "2348000000000",
  email: "dispatch@transroute.example.ng",
  address: "Warehouse 7, Burma Road, Apapa, Lagos",
  hours: "Depot: Mon–Sat 7am–7pm. Dispatch cut-off 3pm for same-day Lagos."
};
// ===========================================

(function () {
  "use strict";

  // Inject CONFIG values into the page.
  document.querySelectorAll("[data-config]").forEach(function (el) {
    var key = el.getAttribute("data-config");
    if (CONFIG[key]) el.textContent = CONFIG[key];
  });
  document.querySelectorAll("[data-config-href]").forEach(function (el) {
    var key = el.getAttribute("data-config-href");
    if (key === "phone") el.href = "tel:" + CONFIG.phone.replace(/[^+\d]/g, "");
    if (key === "email") el.href = "mailto:" + CONFIG.email;
  });

  // WhatsApp links (floating button and any other marked link).
  document.querySelectorAll("[data-wa-link]").forEach(function (el) {
    var msg = el.getAttribute("data-wa-message") ||
      ("Hello " + CONFIG.businessName + ", I would like a delivery quote.");
    el.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);
  });

  // Footer year.
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Mobile navigation.
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Gentle fade/rise as sections come into view.
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // Quote form -> WhatsApp message to the dispatch desk.
  var form = document.getElementById("quote-form");
  if (form) {
    var dateInput = form.querySelector("[name='date']");
    if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var error = document.getElementById("form-error");
      var data = new FormData(form);
      var name = (data.get("name") || "").trim();
      var from = (data.get("from") || "").trim();
      var to = (data.get("to") || "").trim();
      var item = (data.get("item") || "").trim();
      var weight = data.get("weight") || "";

      if (!name || !from || !to || !item || !weight) {
        if (error) {
          error.textContent = "Please add your name, pickup and delivery areas, the item and its approximate weight.";
          error.hidden = false;
        }
        return;
      }
      if (error) error.hidden = true;

      var lines = [
        "Hello " + CONFIG.businessName + ", I would like a quote.",
        "",
        "Name: " + name,
        "Pickup from: " + from,
        "Deliver to: " + to,
        "Item: " + item,
        "Approx. weight: " + weight,
        "Service: " + data.get("service")
      ];
      if (data.get("date")) lines.push("Preferred pickup date: " + data.get("date"));
      if ((data.get("notes") || "").trim()) {
        lines.push("", "Notes: " + data.get("notes").trim());
      }

      window.open(
        "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")),
        "_blank", "noopener"
      );
    });
  }
})();
