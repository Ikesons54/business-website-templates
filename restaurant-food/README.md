# Kaya Kitchen — restaurant template

A single-page website for a Nigerian and continental restaurant in Yaba, Lagos: a full priced menu, weekday lunch, private dining and catering notes, and a reservation form that sends the request over WhatsApp. Plain HTML, CSS and JavaScript — no build step, no dependencies beyond Google Fonts.

## Make it yours

Open `script.js`. The `CONFIG` block at the top holds the restaurant name, phone number, WhatsApp number (international format, digits only), email, address and opening hours. Edit those values and the page updates everywhere they appear; the reservation form and every WhatsApp link are built from `CONFIG.whatsapp`.

Dishes and prices are ordinary HTML in `index.html` — edit the menu lists to match your kitchen. Replace the Pexels photos with photographs of your own food when you have them; they will do more for bookings than any stock image.

## Run locally

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

Then visit http://localhost:8000. To publish, upload the folder to any static host.
