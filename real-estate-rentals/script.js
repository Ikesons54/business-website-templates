// ===== EDIT YOUR BUSINESS DETAILS HERE =====
// Change these values and the page updates itself: every element with a
// data-config attribute shows the matching value, and all WhatsApp links
// and the inspection form are built from the whatsapp number.
const CONFIG = {
  businessName: "Cornerstone Realty",
  phone: "+234 800 000 0000",
  whatsapp: "2348000000000",
  email: "hello@cornerstonerealty.example.ng",
  address: "Suite 4, 22 Admiralty Way, Lekki Phase 1, Lagos",
  hours: "Office: Mon–Sat 9am–6pm. Inspections by appointment, including Sundays."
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
      ("Hello " + CONFIG.businessName + ", I would like to ask about a listing.");
    el.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);
  });

  // Footer year.
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Sticky header gains a shadow once the page scrolls.
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Mobile navigation.
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        toggle.setAttribute("aria-label", "Open menu");
        toggle.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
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
    }, { threshold: 0.05, rootMargin: "0px 0px 8% 0px" });
    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 30 + "ms";
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // "Book an inspection" links pre-select that listing in the form.
  var propertySelect = document.getElementById("f-property");
  document.querySelectorAll("[data-listing]").forEach(function (link) {
    link.addEventListener("click", function () {
      if (propertySelect) propertySelect.value = link.getAttribute("data-listing");
    });
  });

  // Inspection form -> WhatsApp message to the agency.
  var form = document.getElementById("inspection-form");
  if (form) {
    form.addEventListener("input", function (e) {
      if (e.target.removeAttribute) e.target.removeAttribute("aria-invalid");
    });
    var dateInput = form.querySelector("[name='date']");
    if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var error = document.getElementById("form-error");
      var data = new FormData(form);
      var name = (data.get("name") || "").trim();
      var property = data.get("property") || "";
      var date = data.get("date") || "";
      var time = data.get("time") || "";

      if (!name || !property || !date || !time) {
        if (error) {
          error.textContent = "Please add your name, the property, and a preferred date and time.";
          error.hidden = false;
        }
        var firstInvalid = null;
        form.querySelectorAll("[required]").forEach(function (field) {
          var empty = !(field.value || "").trim();
          if (empty) {
            field.setAttribute("aria-invalid", "true");
            if (!firstInvalid) firstInvalid = field;
          } else {
            field.removeAttribute("aria-invalid");
          }
        });
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      if (error) error.hidden = true;

      var lines = [
        "Hello " + CONFIG.businessName + ", I would like to book an inspection.",
        "",
        "Name: " + name,
        "Property: " + property,
        "Preferred date: " + date,
        "Preferred time: " + time
      ];
      if ((data.get("budget") || "").trim()) {
        lines.push("Budget: " + data.get("budget").trim());
      }
      if ((data.get("message") || "").trim()) {
        lines.push("", data.get("message").trim());
      }

      window.open(
        "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")),
        "_blank", "noopener"
      );
    });
  }
})();
