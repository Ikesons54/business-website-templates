# Oud & Amber — fragrance house template

A one-page website for a small perfume shop, set in Maitama, Abuja. It lists a fragrance collection with top, heart and base notes and naira prices for 50ml and 100ml, oil-based attars, a plain explanation of designer decants, sample sets, a short skincare shelf, Abuja and nationwide delivery notes, and an order form that opens WhatsApp with the order written out. No payment is taken on the site.

Plain HTML, CSS and JavaScript. No build step, no dependencies beyond Google Fonts.

## Make it yours

Open `script.js` and edit the `CONFIG` block at the top:

- `businessName`, `phone`, `whatsapp` (country code + number, digits only, e.g. `2348012345678`), `email`, `address`
- `hoursShort` — the one-line summary in the hero
- `hours` — the opening-hours list in the order section

The page fills in the name, contact details and hours from `CONFIG`, and every WhatsApp link and the order form use `CONFIG.whatsapp`. Scents, notes, prices and delivery fees are written directly in `index.html` — edit the text there (the order form's item list is in `index.html` too, so keep the two in step).

Photos are from Pexels; swap the image URLs in `index.html` for your own product photos when you have them.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
