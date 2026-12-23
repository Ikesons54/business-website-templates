# Noor Lash Studio — lash, brow & nail studio template (Dubai Marina, UAE)

A single-page website for a beauty studio on Marina Walk, Dubai: treatment menu with durations and AED prices, patch-test / aftercare / deposit policy, and a WhatsApp booking form.

**UI / stack:** soft luxury light theme with shimmer accents, serif display typography, a floating booking card, orbiting badges, a before/after-style reveal slider (one photo shown softened vs full colour, labelled honestly), and a treatment carousel. Vanilla CSS/JS plus Swiper (carousel) and Lottie (sparkle animation). Versions are pinned; if a CDN fails, photos and text remain usable.

## Make it yours

Open `script.js`. The `CONFIG` block at the top holds the business name, phone (+971 placeholder), WhatsApp number (international format, digits only), email, address and opening hours. Edit those values and the page updates everywhere they appear; the booking form composes a WhatsApp message from `CONFIG.whatsapp`.

Treatment prices are ordinary HTML in `index.html`. Replace the stock photos (Pexels and Unsplash) with your own studio photos when you have them — and if you swap in a real before/after pair, update the slider caption to say so.

## Run locally

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

Then visit http://localhost:8000. To publish, upload the folder to any static host.
