# Adaeze Studio — fashion & tailoring template

A single-page website for a clothing atelier in Victoria Island, Lagos: a lookbook of named pieces with sizes and naira prices, tailoring and alterations with lead times, fabric notes, and a fitting-booking form that sends the request over WhatsApp. Plain HTML, CSS and JavaScript — no build step, no dependencies beyond Google Fonts.

## Make it yours

Open `script.js`. The `CONFIG` block at the top holds the studio name, phone number, WhatsApp number (international format, digits only), email, address and opening hours. Edit those values and the page updates everywhere they appear; the fitting form and every WhatsApp link are built from `CONFIG.whatsapp`.

Pieces, sizes and prices are ordinary HTML in `index.html` — edit the lookbook and price list to match your rail. Replace the Pexels photos with photographs of your own pieces when you have them.

## Run locally

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

Then visit http://localhost:8000. To publish, upload the folder to any static host.
