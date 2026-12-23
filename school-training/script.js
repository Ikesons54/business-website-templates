/* ============================================================
   CONFIG — edit these values to make the template yours.
   Everything on the page (name, phone, WhatsApp, email,
   address, hours, term dates) is filled in from this block.
   ============================================================ */
const CONFIG = {
  businessName: "New Haven Academy",
  phone: "+234 800 000 0000",
  whatsapp: "2348000000000",
  email: "admissions@newhavenacademy.ng",
  address: "8 Chime Avenue, New Haven, Enugu",
  hoursShort: "Monday to Friday, 7:30am–4:00pm",
  hours: [
    ["School office", "Monday – Friday, 7:30am – 4:00pm"],
    ["Tours", "Tuesday & Thursday, 9:00am"]
  ],
  terms: [
    ["First term", "Mon 14 Sept – Fri 11 Dec 2026"],
    ["Second term", "Mon 11 Jan – Fri 26 Mar 2027"],
    ["Third term", "Mon 19 Apr – Fri 16 Jul 2027"]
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
var waGreeting = "Hello " + CONFIG.businessName + ", I would like to ask about admissions.";
document.querySelectorAll("[data-wa-link]").forEach(function (el) {
  el.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(waGreeting);
});
/* Office hours and term dates, built from CONFIG. */
var hoursBox = document.querySelector("[data-config-hours]");
if (hoursBox) {
  hoursBox.innerHTML = CONFIG.hours.map(function (row) {
    return "<div><dt>" + row[0] + "</dt><dd>" + row[1] + "</dd></div>";
  }).join("");
}
var termsBody = document.querySelector("[data-config-terms]");
if (termsBody) {
  termsBody.innerHTML = CONFIG.terms.map(function (row) {
    return '<tr><th scope="row">' + row[0] + '</th><td class="num">' + row[1] + "</td></tr>";
  }).join("");
}
document.querySelectorAll("[data-year]").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
document.title = CONFIG.businessName + " — Primary & Secondary School, Enugu";

/* Mobile menu: toggle, close on link, close on Escape. */
var navToggle = document.querySelector(".nav-toggle");
var siteNav = document.getElementById("site-nav");
if (navToggle && siteNav) {
  var setNav = function (open) {
    siteNav.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  navToggle.addEventListener("click", function () {
    setNav(!siteNav.classList.contains("open"));
  });
  siteNav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") setNav(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && siteNav.classList.contains("open")) {
      setNav(false);
      navToggle.focus();
    }
  });
}

/* Tour form: compose a WhatsApp message, no payment taken. */
var form = document.getElementById("tour-form");
var errorBox = document.getElementById("form-error");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  var parentEl = document.getElementById("f-parent");
  var childEl = document.getElementById("f-child");
  var classEl = document.getElementById("f-class");
  var parent = parentEl.value.trim();
  var childAge = childEl.value.trim();
  var classLevel = classEl.value;
  var when = document.getElementById("f-when").value;
  var notes = document.getElementById("f-notes").value.trim();

  [parentEl, childEl, classEl].forEach(function (el) {
    el.removeAttribute("aria-invalid");
  });
  var age = Number(childAge);
  var ageValid = childAge !== "" && age >= 2 && age <= 18;
  var firstInvalid = !parent ? parentEl : (!ageValid ? childEl : (!classLevel ? classEl : null));
  if (firstInvalid) {
    if (!parent) parentEl.setAttribute("aria-invalid", "true");
    if (!ageValid) childEl.setAttribute("aria-invalid", "true");
    if (!classLevel) classEl.setAttribute("aria-invalid", "true");
    errorBox.textContent = "Please add your name, your child's age (2 to 18), and the class you are considering.";
    errorBox.hidden = false;
    firstInvalid.focus();
    return;
  }
  errorBox.hidden = true;
  var lines = [
    "Hello " + CONFIG.businessName + ", I would like to book a school tour.",
    "",
    "Parent / guardian: " + parent,
    "Child's age: " + childAge,
    "Class considering: " + classLevel,
    "Preferred tour: " + when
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
