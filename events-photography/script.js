// ===== EDIT YOUR BUSINESS DETAILS HERE =====
// Everything on the page that names the business reads from this block.
// Change a value here and the header, footer, phone links and WhatsApp
// buttons all follow. Nothing else in this file needs editing.
const CONFIG = {
  businessName: "Tunde Adeyemi Photography",
  phone: "+234 800 000 0000",
  whatsapp: "+234 800 000 0000",
  email: "hello@example.com",
  address: "14 Allen Avenue, Ikeja, Lagos",
  hours: "Monday to Saturday, 9am-6pm, by appointment"
};
// ===========================================

(function () {
  "use strict";

  function digitsOnly(value) {
    return value.replace(/[^0-9]/g, "");
  }

  // Fill in every element marked data-config with the matching CONFIG value.
  document.querySelectorAll("[data-config]").forEach(function (el) {
    var key = el.getAttribute("data-config");
    if (CONFIG[key]) {
      el.textContent = CONFIG[key];
    }
  });

  // Point phone and email links at the CONFIG values.
  document.querySelectorAll("[data-config-href]").forEach(function (el) {
    var key = el.getAttribute("data-config-href");
    if (key === "phone") {
      el.setAttribute("href", "tel:+" + digitsOnly(CONFIG.phone));
    } else if (key === "email") {
      el.setAttribute("href", "mailto:" + CONFIG.email);
    }
  });

  document.title = CONFIG.businessName + " — Weddings & Events, Lagos";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Header gains a firm rule once the page starts moving.
  var header = document.getElementById("site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu: button toggles the nav; Escape and link taps close it.
  var toggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Floating WhatsApp button, built from CONFIG.whatsapp.
  var button = document.createElement("a");
  button.className = "whatsapp-button";
  button.href = "https://wa.me/" + digitsOnly(CONFIG.whatsapp) +
    "?text=" + encodeURIComponent("Hello " + CONFIG.businessName +
      ", I would like to check a date.");
  button.target = "_blank";
  button.rel = "noopener";
  button.setAttribute("aria-label", "Message " + CONFIG.businessName + " on WhatsApp");
  button.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.47-1.76-1.64-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.79h-.01a9.77 9.77 0 0 1-4.98-1.36l-.36-.21-3.7.97.99-3.6-.23-.37a9.75 9.75 0 1 1 8.29 4.57zm0-21.55C5.5.24.16 5.58.16 12.12c0 2.09.55 4.13 1.59 5.93L.06 24l6.1-1.6a11.85 11.85 0 0 0 5.87 1.5h.01c6.54 0 11.87-5.34 11.87-11.88C23.91 5.58 18.58.24 12.04.24z"/>' +
    "</svg>";
  document.body.appendChild(button);

  // Date enquiry form: validate field by field, then open WhatsApp
  // with the details already written out.
  var form = document.getElementById("enquiry-form");
  var error = document.getElementById("form-error");
  if (form) {
    var required = [
      { id: "f-name", errorId: "err-name" },
      { id: "f-type", errorId: "err-type" },
      { id: "f-date", errorId: "err-date" },
      { id: "f-venue", errorId: "err-venue" },
      { id: "f-hours", errorId: "err-hours" }
    ];

    // Dates in the past cannot be booked.
    var dateInput = document.getElementById("f-date");
    if (dateInput) {
      var today = new Date();
      var iso = today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");
      dateInput.min = iso;
    }

    function checkField(spec) {
      var input = document.getElementById(spec.id);
      var message = document.getElementById(spec.errorId);
      var valid = input.value.trim() !== "";
      if (valid) {
        input.removeAttribute("aria-invalid");
        if (message) message.hidden = true;
      } else {
        input.setAttribute("aria-invalid", "true");
        if (message) message.hidden = false;
      }
      return valid;
    }

    // Clear a field's error as soon as it is fixed.
    required.forEach(function (spec) {
      var input = document.getElementById(spec.id);
      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") checkField(spec);
      });
      input.addEventListener("change", function () {
        if (input.getAttribute("aria-invalid") === "true") checkField(spec);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var firstInvalid = null;
      required.forEach(function (spec) {
        if (!checkField(spec) && !firstInvalid) {
          firstInvalid = document.getElementById(spec.id);
        }
      });
      if (firstInvalid) {
        error.textContent = "A few details are missing — they are marked under each field. Add them and I can check the date properly.";
        error.hidden = false;
        firstInvalid.focus();
        return;
      }
      error.hidden = true;

      var name = document.getElementById("f-name").value.trim();
      var type = document.getElementById("f-type").value;
      var date = document.getElementById("f-date").value;
      var venue = document.getElementById("f-venue").value.trim();
      var hours = document.getElementById("f-hours").value;
      var notes = document.getElementById("f-notes").value.trim();

      var readableDate = new Date(date + "T00:00:00").toLocaleDateString("en-NG", {
        weekday: "long", day: "numeric", month: "long", year: "numeric"
      });

      var lines = [
        "Hello " + CONFIG.businessName + ", my name is " + name + ".",
        "I would like to check a date.",
        "Event: " + type,
        "Date: " + readableDate,
        "Venue: " + venue,
        "Coverage: " + hours
      ];
      if (notes) {
        lines.push("Notes: " + notes);
      }

      var url = "https://wa.me/" + digitsOnly(CONFIG.whatsapp) +
        "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }

  // Quiet fade and rise as sections come into view.
  var revealEls = document.querySelectorAll(".reveal");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { observer.observe(el); });
  }
})();
