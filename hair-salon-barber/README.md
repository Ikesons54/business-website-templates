# Sharp Line — barbershop & braiding studio template

A one-page website for a barbershop with a braiding studio, set in Surulere, Lagos. It has a ruled price list in naira, the barbers and stylists by name, walk-in and appointment information, opening hours, and a booking form that opens WhatsApp with the booking already written out. No payment is taken on the site.

Plain HTML, CSS and JavaScript. No build step, no dependencies beyond Google Fonts.

## Make it yours

Open `script.js` and edit the `CONFIG` block at the top:

- `businessName`, `phone`, `whatsapp` (country code + number, digits only, e.g. `2348012345678`), `email`, `address`
- `hoursShort` / `hoursSunday` — the one-line summary in the hero
- `hours` — the opening-hours table

The page fills in the name, contact details and hours from `CONFIG`, and every WhatsApp link and the booking form use `CONFIG.whatsapp`. Prices, services and staff names are written directly in `index.html` — edit the text there (the booking form's service list is in `index.html` too, so keep the two in step).

Photos are from Pexels; swap the image URLs in `index.html` for your own shop photos when you have them.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
