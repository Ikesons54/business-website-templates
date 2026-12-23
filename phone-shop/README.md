# Northbridge Mobile — phone shop template

A single-page website for a phone shop in Computer Village, Ikeja: current stock with naira prices, a repair price table, how trade-ins are valued, warranty terms, and a WhatsApp enquiry form. Plain HTML, CSS and JavaScript — no build step, no dependencies beyond Google Fonts.

## Make it yours

Open `script.js`. The `CONFIG` block at the top holds the business name, phone number, WhatsApp number (international format, digits only), email, address and opening hours. Edit those values and the page updates everywhere they appear; every WhatsApp link and the enquiry form are built from `CONFIG.whatsapp`.

Stock and repair prices are ordinary HTML in `index.html` — edit the table rows to match what you actually have and charge. Replace the Pexels photos with your own shop photos when you have them.

## Run locally

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

Then visit http://localhost:8000. To publish, upload the folder to any static host.
