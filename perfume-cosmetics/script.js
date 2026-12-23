/* ============================================================
   CONFIG — edit these values to make the site yours.
   Everything marked data-config in index.html, every WhatsApp
   link, and the order form are driven from here.
   Stack: Three.js (gold particle sphere behind the bottle) +
   GSAP/ScrollTrigger reveals via pinned CDN, plus a 2D canvas
   sparkle layer. All are enhancements: if WebGL or a CDN fails,
   the bottle photo and full content remain.
   ============================================================ */
const CONFIG = {
  businessName: "Layl Oud House",
  phone: "+971 50 000 0000",          // placeholder — replace
  whatsapp: "971500000000",           // digits only, country code first
  email: "hello@layloud.example",
  address: "Shop 12, Baniyas Road, Deira, Dubai",
  hoursShort: "Daily 10:00am – 11:00pm"
};

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-config]").forEach(el => {
  if (CONFIG[el.dataset.config]) el.textContent = CONFIG[el.dataset.config];
});
document.querySelectorAll("[data-config-href]").forEach(el => {
  if (el.dataset.configHref === "phoneHref") el.href = "tel:+" + CONFIG.whatsapp;
  if (el.dataset.configHref === "emailHref") el.href = "mailto:" + CONFIG.email;
});
document.querySelectorAll("[data-wa]").forEach(el => {
  el.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" +
    encodeURIComponent("Hello " + CONFIG.businessName + ", I would like to order.");
});

/* --- mobile menu --- */
const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
}));

/* --- 2D canvas sparkles in the hero --- */
(function sparkles() {
  if (reduced) return;
  const canvas = document.getElementById("sparkles");
  const ctx = canvas.getContext("2d");
  let w, h, dots = [];
  function size() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
    dots = Array.from({ length: Math.min(90, w / 12) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.8 + .4, s: Math.random() * .35 + .08,
      p: Math.random() * Math.PI * 2
    }));
  }
  size(); window.addEventListener("resize", size);
  (function draw(t) {
    ctx.clearRect(0, 0, w, h);
    dots.forEach(d => {
      d.y -= d.s; if (d.y < -4) { d.y = h + 4; d.x = Math.random() * w; }
      const a = .35 + .55 * Math.abs(Math.sin(t / 900 + d.p));
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(240,208,138," + a + ")"; ctx.fill();
    });
    requestAnimationFrame(draw);
  })(0);
})();

/* --- Three.js gold particle sphere (poster = bottle photo) --- */
(function threeStage() {
  if (reduced || !window.THREE) return;
  const canvas = document.getElementById("threeStage");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch (e) { return; }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, .1, 100);
  camera.position.z = 7;
  const COUNT = 1400, pos = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    const r = 2.55 + Math.random() * .5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    pos[i * 3 + 2] = r * Math.cos(phi);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(geo, new THREE.PointsMaterial({
    color: 0xd4a94e, size: .035, transparent: true, opacity: .85, depthWrite: false
  }));
  scene.add(points);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(3.15, .012, 8, 160),
    new THREE.MeshBasicMaterial({ color: 0xf0d08a, transparent: true, opacity: .45 })
  );
  ring.rotation.x = Math.PI / 2.4;
  scene.add(ring);
  let mx = 0, my = 0;
  window.addEventListener("pointermove", e => {
    mx = (e.clientX / window.innerWidth - .5);
    my = (e.clientY / window.innerHeight - .5);
  }, { passive: true });
  function resize() {
    const w = canvas.offsetWidth, h = canvas.offsetHeight;
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  resize(); window.addEventListener("resize", resize);
  (function animate(t) {
    points.rotation.y = t * .00006 + mx * .6;
    points.rotation.x = my * .4;
    ring.rotation.z = t * .00004;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  })(0);
})();

/* --- GSAP reveals --- */
if (window.gsap && window.ScrollTrigger && !reduced) {
  gsap.registerPlugin(ScrollTrigger);
  document.querySelectorAll(".reveal, .reveal-img").forEach(el => {
    gsap.from(el, {
      opacity: 0, y: 36, filter: "blur(8px)", duration: .95, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%" }
    });
  });
}

/* --- spotlight tracking on glass cards (touch: centre glow) --- */
document.querySelectorAll(".glass-card").forEach(card => {
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
    card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
  });
});

/* --- scent family filter --- */
document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    const f = chip.dataset.filter;
    document.querySelectorAll(".glass-card").forEach(card => {
      card.style.display = (f === "all" || card.dataset.family === f) ? "" : "none";
    });
  });
});

/* --- magnetic primary button --- */
if (!reduced && window.matchMedia("(pointer:fine)").matches) {
  document.querySelectorAll(".magnetic").forEach(btn => {
    btn.addEventListener("mousemove", e => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * .18 + "px," +
        (e.clientY - r.top - r.height / 2) * .28 + "px)";
    });
    btn.addEventListener("mouseleave", () => btn.style.transform = "");
  });
}

/* --- order calculator with animated total --- */
const itemSel = document.getElementById("itemSelect");
const sizeSel = document.getElementById("sizeSelect");
const qtyInput = document.getElementById("qtyInput");
const delSel = document.getElementById("deliverySelect");
const totalOut = document.getElementById("totalOut");
let shownTotal = null, totalAnim = null; // null until first (instant) render

function calcTotal() {
  const opt = itemSel.selectedOptions[0];
  const unit = Number(sizeSel.value === "100" ? opt.dataset.p100 : opt.dataset.p50);
  const qty = Math.max(1, Number(qtyInput.value) || 1);
  let fee = Number(delSel.selectedOptions[0].dataset.fee);
  const subtotal = unit * qty;
  if (delSel.value.startsWith("Dubai") && subtotal >= 300) fee = 0; // free Dubai delivery
  return { unit, qty, fee, total: subtotal + fee };
}
function renderTotal() {
  const { total } = calcTotal();
  cancelAnimationFrame(totalAnim);
  // First render (and reduced motion): show the correct total at once,
  // never count up from 0. Later changes animate briefly between two
  // real totals, clamped so no interim value can overshoot, go
  // negative, or linger: progress is clamped to [0,1] (a rAF timestamp
  // can precede performance.now(), which previously produced a
  // negative progress and totals like "AED -169").
  if (reduced || shownTotal === null || shownTotal === total) {
    totalOut.textContent = "AED " + total; shownTotal = total; return;
  }
  const from = shownTotal, lo = Math.min(from, total), hi = Math.max(from, total);
  const start = performance.now();
  (function step(t) {
    const p = Math.max(0, Math.min(1, (t - start) / 280));
    shownTotal = Math.max(lo, Math.min(hi,
      Math.round(from + (total - from) * (1 - Math.pow(1 - p, 3)))));
    totalOut.textContent = "AED " + shownTotal;
    if (p < 1) totalAnim = requestAnimationFrame(step);
    else { shownTotal = total; totalOut.textContent = "AED " + total; }
  })(start);
}
[itemSel, sizeSel, qtyInput, delSel].forEach(el => el.addEventListener("input", renderTotal));
renderTotal();

/* --- order form -> WhatsApp --- */
document.getElementById("orderForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const err = document.getElementById("formError");
  if (!f.get("name")) {
    err.textContent = "Please add your name so we know whose order this is.";
    err.hidden = false; return;
  }
  err.hidden = true;
  const { unit, qty, fee, total } = calcTotal();
  const lines = [
    "Hello " + CONFIG.businessName + ", I would like to order:",
    itemSel.value + " (" + sizeSel.value + "ml) × " + qty + " — AED " + (unit * qty),
    "Delivery: " + delSel.value + (fee ? " (AED " + fee + ")" : " (free)"),
    "Estimated total: AED " + total,
    "Name: " + f.get("name")
  ];
  if (f.get("area")) lines.push("Area: " + f.get("area"));
  if (f.get("notes")) lines.push("Notes: " + f.get("notes"));
  window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
});
