/* FWXplus sample layer: on a sample page, WhatsApp, call and email buttons
   show a message instead of contacting anyone. Real emergency numbers still work.
   A client's site must not load this file: see AGENTS.md. */
(function () {
  "use strict";
  var EMERGENCY = /^tel:(112|191|192|193|997|998|999)$/;
  var WHATSAPP = /^(https?:)?\/\/(wa\.me|(api|web)\.whatsapp\.com)\//i;
  var timer;

  function isContact(url) {
    url = String(url || "");
    if (EMERGENCY.test(url)) return false;
    return WHATSAPP.test(url) || /^(tel|sms|mailto|whatsapp):/i.test(url);
  }

  function say(kind) {
    var box = document.querySelector(".fwx-toast");
    if (!box) return;
    box.textContent = "This is a sample site, so nobody was contacted. On a real site, this " + kind + ".";
    box.classList.add("is-on");
    clearTimeout(timer);
    timer = setTimeout(function () { box.classList.remove("is-on"); box.textContent = ""; }, 6000);
  }

  function kindOf(url) {
    if (/^tel:/i.test(url)) return "calls the business";
    if (/^mailto:/i.test(url)) return "starts an email to the business";
    return "opens the business's own WhatsApp";
  }

  function guard(event) {
    var link = event.target.closest && event.target.closest("a[href]");
    if (!link) return;
    var url = link.getAttribute("href");
    if (!isContact(url)) return;
    event.preventDefault();
    say(kindOf(url));
  }

  document.addEventListener("click", guard, true);
  document.addEventListener("auxclick", guard, true);

  var realOpen = window.open;
  window.open = function (url) {
    if (isContact(url)) { say(kindOf(String(url))); return null; }
    return realOpen.apply(window, arguments);
  };
})();
