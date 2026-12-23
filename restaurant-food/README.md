# Efua's Table — restaurant template (East Legon, Accra, Ghana)

A single-page website for a Ghanaian and continental restaurant in East Legon, Accra: tabbed priced menu in GH₵ (jollof, waakye, banku & tilapia, fufu & light soup, kelewele, sobolo), weekday lunch set with a live countdown, private dining, delivery notes, and a reservation form that sends the request over WhatsApp. MoMo accepted.

**Stack:** plain HTML/CSS/JS plus GSAP + ScrollTrigger (parallax imagery, blur reveals) and Alpine.js (menu tabs), loaded from pinned jsDelivr CDN versions with `defer`. Both are enhancements — if a CDN fails, the menu tabs fall back to vanilla JS and all content stays visible. Live effects: dish marquee, animated border-beam cards, shimmer buttons, magnetic CTA, live kitchen open/closed status. All motion respects `prefers-reduced-motion`.

**Photography:** mixed free stock — Unsplash (jollof & grilled fish spread, Ghanaian dishes) and Pexels (chef at the pass, shared lunch, party jollof). Replace with your own food photography before launch.

## Make it yours

Open `script.js`. The `CONFIG` block at the top holds the restaurant name, phone, WhatsApp number (international format, digits only, e.g. `233...`), email, address, hours and kitchen open/close times. Edit those and the page updates everywhere; the reservation form and WhatsApp links are built from `CONFIG.whatsapp`.

Dishes and GH₵ prices are ordinary HTML in `index.html`.

## Run locally

Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000`, then visit http://localhost:8000. To publish, upload the folder to any static host.
