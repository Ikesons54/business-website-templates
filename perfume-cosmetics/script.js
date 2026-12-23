/* ============================================================
   CONFIG — edit these values to make the template yours.
   Everything on the page (name, phone, WhatsApp, email,
   address, hours) is filled in from this block.
   ============================================================ */
const CONFIG = {
  businessName: "Oud & Amber",
  phone: "+234 800 000 0000",
  whatsapp: "2348000000000",
  email: "hello@oudandamber.ng",
  address: "Shop 4, Maitama Sule Street, Maitama, Abuja",
  hoursShort: "Monday to Saturday, 10am–7pm",
  hours: [
    ["Monday – Saturday", "10:00am – 7:00pm"],
    ["Sunday", "Closed"]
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
var waGreeting = "Hello " + CONFIG.businessName + ", I have a question about a fragrance.";
document.querySelectorAll("[data-wa-link]").forEach(function (el) {
  el.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(waGreeting);
});
var hoursBox = document.querySelector("[data-config-hours]");
if (hoursBox) {
  hoursBox.innerHTML = CONFIG.hours.map(function (row) {
    return "<div><dt>" + row[0] + "</dt><dd>" + row[1] + "</dd></div>";
  }).join("");
}
document.title = CONFIG.businessName + " — Fragrance House, Maitama, Abuja";

/* Mobile menu: toggle, close on link click or Escape. */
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

/* Footer year. */
var year = document.querySelector("[data-year]");
if (year) year.textContent = new Date().getFullYear();

/* Order form: compose a WhatsApp message, no payment taken. */
var form = document.getElementById("order-form");
var errorBox = document.getElementById("form-error");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  var name = document.getElementById("f-name").value.trim();
  var item = document.getElementById("f-item").value;
  var qty = document.getElementById("f-qty").value || "1";
  var delivery = document.getElementById("f-delivery").value;
  var area = document.getElementById("f-area").value.trim();
  var notes = document.getElementById("f-notes").value.trim();
  var nameField = document.getElementById("f-name");
  var itemField = document.getElementById("f-item");
  if (!name) nameField.setAttribute("aria-invalid", "true"); else nameField.removeAttribute("aria-invalid");
  if (!item) itemField.setAttribute("aria-invalid", "true"); else itemField.removeAttribute("aria-invalid");
  if (!name || !item) {
    errorBox.textContent = "Please add your name and choose what you would like.";
    errorBox.hidden = false;
    (name ? itemField : nameField).focus();
    return;
  }
  errorBox.hidden = true;
  var lines = [
    "Hello " + CONFIG.businessName + ", I would like to order.",
    "",
    "Name: " + name,
    "Item: " + item,
    "Quantity: " + qty,
    "Delivery: " + delivery
  ];
  if (area) lines.push("Area / city: " + area);
  if (notes) lines.push("Notes: " + notes);
  lines.push("", "Please confirm stock and the total, including delivery.");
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
  }, { threshold: 0.05, rootMargin: "0px 0px 8% 0px" });
  revealEls.forEach(function (el) { observer.observe(el); });
} else {
  revealEls.forEach(function (el) { el.classList.add("is-visible"); });
}
