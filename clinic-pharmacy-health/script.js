// ===== EDIT YOUR BUSINESS DETAILS HERE =====
// Change these values and the page updates itself: every element with a
// data-config attribute shows the matching value, and all WhatsApp links
// and the appointment form are built from the whatsapp number.
const CONFIG = {
  businessName: "Riverside Clinic & Pharmacy",
  phone: "+234 800 000 0000",
  whatsapp: "2348000000000",
  email: "reception@riversideclinic.example.ng",
  address: "14 Tombia Street, GRA Phase 2, Port Harcourt, Rivers State",
  hours: "Clinic: Mon–Sat 8am–8pm, Sun 10am–4pm. Pharmacy: Mon–Sat 8am–10pm, Sun 10am–8pm."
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
      ("Hello " + CONFIG.businessName + ", I would like to make an enquiry.");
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
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // Appointment form -> WhatsApp message to reception.
  var form = document.getElementById("appointment-form");
  if (form) {
    var dateInput = form.querySelector("[name='date']");
    if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var error = document.getElementById("form-error");
      var data = new FormData(form);
      var name = (data.get("name") || "").trim();
      var department = data.get("department") || "";
      var date = data.get("date") || "";
      var time = data.get("time") || "";

      if (!name || !department || !date || !time) {
        if (error) {
          error.textContent = "Please add the patient name, department, preferred date and time.";
          error.hidden = false;
        }
        return;
      }
      if (error) error.hidden = true;

      var lines = [
        "Hello " + CONFIG.businessName + ", I would like to book an appointment.",
        "",
        "Patient name: " + name,
        "Department: " + department
      ];
      if (data.get("doctor")) lines.push("Preferred doctor: " + data.get("doctor"));
      lines.push("Preferred date: " + date);
      lines.push("Preferred time: " + time);
      if ((data.get("reason") || "").trim()) {
        lines.push("Reason for visit: " + data.get("reason").trim());
      }
      lines.push("HMO cover: " + data.get("hmo"));

      window.open(
        "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")),
        "_blank", "noopener"
      );
    });
  }
})();
