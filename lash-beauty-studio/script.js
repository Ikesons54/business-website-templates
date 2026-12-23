/* ============================================================
   CONFIG — edit these values to make the site yours.
   Everything marked data-config in index.html, every WhatsApp
   link, and the enquiry form read from this block.
   ============================================================ */
const CONFIG = {
  businessName: "Studio Eleven",
  phone: "+234 800 000 0000",
  whatsapp: "2348000000000",
  email: "book@studioeleven.ng",
  address: "11B Admiralty Way, Lekki Phase 1, Lagos",
  hours: "Tue–Sat, 9am–6pm"
};

(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  // Sticky header: hairline + shadow once the page scrolls.
  var header = document.querySelector("[data-header]");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu: accessible toggle, closes on link click or Escape.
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

  // Scrollspy: mark the nav link for the section in view.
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

  // Booking form -> composed WhatsApp message. No payment is taken.
  var form = document.querySelector("[data-wa-form]");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var firstInvalid = null;
      form.querySelectorAll("[required]").forEach(function (field) {
        var valid = (field.value || "").trim() !== "";
        field.setAttribute("aria-invalid", String(!valid));
        var error = document.getElementById(field.id + "-error");
        if (error) error.hidden = valid;
        if (!valid && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) { firstInvalid.focus(); return; }

      var lines = ["Hello " + CONFIG.businessName + ", I would like to book an appointment.", ""];
      form.querySelectorAll("[data-label]").forEach(function (field) {
        var value = (field.value || "").trim();
        if (!value) return;
        // Dates read better in the chat as "Saturday, 14 February 2027".
        if (field.getAttribute("data-format") === "date") {
          value = new Date(value + "T00:00:00").toLocaleDateString("en-NG", {
            weekday: "long", day: "numeric", month: "long", year: "numeric"
          });
        }
        lines.push(field.getAttribute("data-label") + ": " + value);
      });
      window.open(waLink(lines.join("\n")), "_blank", "noopener");
    });
    // Clear the error state as soon as the field is fixed.
    form.querySelectorAll("[required]").forEach(function (field) {
      field.addEventListener("input", function () {
        if ((field.value || "").trim() !== "") {
          field.removeAttribute("aria-invalid");
          var error = document.getElementById(field.id + "-error");
          if (error) error.hidden = true;
        }
      });
    });
  }

  // Footer year.
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  // Quiet fade/rise on scroll, respecting reduced-motion.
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
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { observer.observe(el); });
  }
})();
