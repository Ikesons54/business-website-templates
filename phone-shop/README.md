# Al Ras Mobile Exchange — phone shop template (Deira, Dubai, UAE)

A single-page website for a phone shop in Deira, Dubai: stock table with condition, battery health and AED prices, repair price tiers, a trade-in estimator, delivery across Dubai, warranty terms, and a WhatsApp enquiry form.

**UI / stack:** dark tech bento grid with animated border beams, cursor-spotlight cards, shimmer buttons, a stock ticker, canvas sparkles and meteors. Tailwind CSS (CDN) for layout, vanilla JS for the stock filter/search and trade-in estimator, GSAP ScrollTrigger for below-fold reveals. Versions are pinned; if a CDN fails, all content stays visible and readable.

## Make it yours

Open `script.js`. The `CONFIG` block at the top holds the business name, phone (+971 placeholder), WhatsApp number (international format, digits only), email, address and opening hours. Edit those values and the page updates everywhere they appear; every WhatsApp link and the enquiry form are built from `CONFIG.whatsapp`.

Stock and repair prices are ordinary HTML in `index.html` — edit the table rows to match what you actually have and charge. Replace the stock photos (Pexels and Unsplash) with your own shop photos when you have them.

## Run locally

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

Then visit http://localhost:8000. To publish, upload the folder to any static host.
