# Nhyira Atelier — fashion & tailoring template (Osu, Accra, Ghana)

A single-page website for a clothing atelier in Osu, Accra: a horizontal drag lookbook of named kente/ankara pieces with sizes and GH₵ prices, cloth and made-to-measure terms (including smock/fugu-inspired pieces), alterations price list, and a fitting-booking form that sends the request over WhatsApp.

**Stack:** plain HTML/CSS/JS plus Swiper 11 (free-mode lookbook with progress scrollbar and category filter) and GSAP + ScrollTrigger (clip-path image reveals), loaded from pinned jsDelivr CDN versions with `defer`. If Swiper fails to load, the lookbook falls back to a native scroll-snap rail. Oversized Syne display type, image-reveal hover, shimmer/magnetic buttons, blur text reveal. All motion respects `prefers-reduced-motion`.

**Photography:** mixed free stock — Pexels (kente dress, ankara dress, kente weaving in Accra, draped kente) and Unsplash (kente headwrap portrait, folded kente cloth, kente with gold jewellery). Ghanaian subjects throughout. Replace with your own lookbook photography before launch.

## Make it yours

Open `script.js`. The `CONFIG` block at the top holds the studio name, phone, WhatsApp number (international format, digits only, e.g. `233...`), email, address and hours. Edit those and the page updates everywhere; the fitting form and WhatsApp links are built from `CONFIG.whatsapp`.

Pieces, sizes and GH₵ prices are ordinary HTML in `index.html`.

## Run locally

Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000`, then visit http://localhost:8000. To publish, upload the folder to any static host.
