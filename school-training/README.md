# New Haven Academy — school template

A one-page website for a primary and secondary school, set in New Haven, Enugu. It covers the four stages (early years, primary, junior and senior secondary) with class sizes, numbered admissions steps, term dates, per-term fees in naira, an outline school-day timetable, and a tour-booking form that opens WhatsApp with the request written out. No payment is taken on the site.

Plain HTML, CSS and JavaScript. No build step, no dependencies beyond Google Fonts (Fraunces + Libre Franklin). Colours and type are the variables at the top of `style.css`.

## Make it yours

Open `script.js` and edit the `CONFIG` block at the top:

- `businessName`, `phone`, `whatsapp` (country code + number, digits only, e.g. `2348012345678`), `email`, `address`
- `hoursShort` — the one-line summary in the hero
- `hours` — the office hours and tour times list
- `terms` — the term dates table

The page fills in the name, contact details, hours and term dates from `CONFIG`, and every WhatsApp link and the tour form use `CONFIG.whatsapp`. Programmes, fees, admissions steps and the timetable are written directly in `index.html` — edit the text there, and update the fees and dates each session.

Photos are from Pexels; swap the image URLs in `index.html` for photos of your own school when you have them (with parents' permission for identifiable pupils).

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
