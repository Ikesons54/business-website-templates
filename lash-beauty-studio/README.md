# Studio Eleven — lash & brow studio template

A single-page website for a lash and brow studio in Lekki Phase 1, Lagos: a numbered treatment menu with durations and naira prices, patch-test policy, specific aftercare instructions, cancellation terms, and a booking form that sends the request over WhatsApp. Plain HTML, CSS and JavaScript — no build step, no dependencies beyond Google Fonts.

## Make it yours

Open `script.js`. The `CONFIG` block at the top holds the studio name, phone number, WhatsApp number (international format, digits only), email, address and opening hours. Edit those values and the page updates everywhere they appear; the booking form and every WhatsApp link are built from `CONFIG.whatsapp`.

Treatments and prices are ordinary HTML in `index.html` — edit the list to match your menu, and keep the booking form's treatment options in step. Replace the Pexels photos with photographs of your own work and studio when you have them.

## Run locally

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

Then visit http://localhost:8000. To publish, upload the folder to any static host.
