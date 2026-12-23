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

(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  /* Sticky header: shadow once the page scrolls. */
  var header = document.querySelector("[data-header]");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Mobile menu: accessible toggle, closes on link click or Escape. */
  var toggle = document.querySelector("[data-menu-toggle]");
  var nav = document.querySelector("[data-nav]");
  if (toggle && nav) {
    var setMenu = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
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

  /* Scrollspy: mark the nav link for the section in view. */
  var navLinks = nav ? Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]')) : [];
  if ("IntersectionObserver" in window && navLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          if (link.getAttribute("href") === "#" + entry.target.id) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    navLinks.forEach(function (link) {
      var section = document.querySelector(link.getAttribute("href"));
      if (section) spy.observe(section);
    });
  }

  /* Booking form: compose a WhatsApp message, no payment taken. */
  var form = document.getElementById("booking-form");
  var errorBox = document.getElementById("form-error");
  if (form) {
    var requiredIds = ["f-name", "f-service", "f-day", "f-time"];
    var markField = function (field) {
      var valid = (field.value || "").trim() !== "";
      field.setAttribute("aria-invalid", String(!valid));
      var error = document.getElementById(field.id + "-error");
      if (error) error.hidden = valid;
      return valid;
    };
    requiredIds.forEach(function (id) {
      var field = document.getElementById(id);
      if (!field) return;
      field.addEventListener("input", function () {
        if ((field.value || "").trim() !== "") markField(field);
      });
      field.addEventListener("change", function () {
        if ((field.value || "").trim() !== "") markField(field);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var firstInvalid = null;
      requiredIds.forEach(function (id) {
        var field = document.getElementById(id);
        if (field && !markField(field) && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) {
        errorBox.textContent = "Please add your name, a service, and a preferred day and time.";
        errorBox.hidden = false;
        firstInvalid.focus();
        return;
      }
      errorBox.hidden = true;

      var name = document.getElementById("f-name").value.trim();
      var service = document.getElementById("f-service").value;
      var person = document.getElementById("f-person").value;
      var day = document.getElementById("f-day").value;
      var time = document.getElementById("f-time").value;
      var notes = document.getElementById("f-notes").value.trim();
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
      window.open(
        "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")),
        "_blank", "noopener"
      );
    });
  }

  /* Footer year. */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  /* Quiet fade/rise as sections come into view. */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -2% 0px" });
    revealEls.forEach(function (el) { observer.observe(el); });
  }
})();
