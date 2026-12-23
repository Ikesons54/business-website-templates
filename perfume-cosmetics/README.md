# Layl Oud House — fragrance house template (Deira, Dubai, UAE)

A one-page website for a perfume shop in Deira, Dubai: six house fragrances with top/heart/base notes and 50ml/100ml prices in AED, attar oils, bakhoor, a sample set, a short skincare shelf, delivery notes for Dubai and the other emirates, an FAQ accordion, and an order form with a live total calculator that opens WhatsApp with the order written out. No payment is taken on the site.

**Stack:** plain HTML/CSS/JS plus Three.js (rotating gold-particle sphere and ring behind the bottle, pointer-reactive) and GSAP + ScrollTrigger reveals, loaded from pinned jsDelivr CDN versions with `defer`, plus a 2D canvas sparkle layer, animated aurora gradient, orbiting note chips, spotlight glass scent cards, family filter and an animated order total. The bottle photograph is the poster/fallback — if WebGL or a CDN fails, the page is complete without it. All motion respects `prefers-reduced-motion` (Three.js and sparkles do not start).

**Photography:** Pexels (unlabelled amber bottle, attar shelf, attar oil among roses, skincare jars — no readable third-party brand labels). Replace with your own product photography before launch.

## Make it yours

Open `script.js` and edit the `CONFIG` block at the top: `businessName`, `phone`, `whatsapp` (country code + number, digits only, e.g. `971...`), `email`, `address`, `hoursShort`. The page fills in contact details from `CONFIG`; every WhatsApp link and the order form use `CONFIG.whatsapp`. Scents, notes, AED prices and delivery fees are in `index.html` — keep the order form's `data-p50`/`data-p100` prices in step with the collection cards.

## Run it locally

Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000`, then visit `http://localhost:8000`.
