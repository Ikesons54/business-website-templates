# Osu Fade & Braid Co. — barbershop, braids & wigs template (Osu, Accra, Ghana)

A single-page website for a barbershop with a braiding and wig studio on Oxford Street, Osu, Accra: GH₵ price list, named barbers and stylists, walk-in vs appointment guidance, MoMo payment, and a WhatsApp booking form.

**UI / stack:** bold kinetic poster typography, yellow/black colour blocking, a marquee price strip and rotated sticker badges. GSAP ScrollTrigger drives the kinetic type and parallax; Alpine.js powers the price-list tabs (barbering / braiding / wigs) and the "build your visit" estimator. Versions are pinned; content stays visible if a CDN fails.

## Make it yours

Open `script.js`. The `CONFIG` block at the top holds the business name, phone (+233 placeholder), WhatsApp number (international format, digits only), email, address and opening hours. Edit those values and the page updates everywhere they appear; the booking form composes a WhatsApp message from `CONFIG.whatsapp`.

Prices are ordinary HTML in `index.html` (and mirrored in the estimator options). Replace the stock photos (Pexels and Unsplash) with your own chair photos when you have them.

## Run locally

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

Then visit http://localhost:8000. To publish, upload the folder to any static host.
