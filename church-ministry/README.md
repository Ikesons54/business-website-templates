# Grace Assembly — church template

A one-page website for a church, set in Bodija, Ibadan. Sunday service times are the main information on the page, followed by a weekly meetings table, a first-visit section (what to expect, parking, children), ministries, upcoming dates, a short note on giving, and a form for planning a visit or sending a prayer request, which opens WhatsApp with the message written out. There are no prices and nothing to buy.

Plain HTML, CSS and JavaScript. No build step, no dependencies beyond Google Fonts (Newsreader + Source Sans 3). Colours and type are the variables at the top of `style.css`.

## Make it yours

Open `script.js` and edit the `CONFIG` block at the top:

- `businessName`, `phone`, `whatsapp` (country code + number, digits only, e.g. `2348012345678`), `email`, `address`
- `hoursShort` — the one-line summary under the service times
- `hours` — the church office hours line
- `times` — the weekly meetings table (day, meeting, time)

The page fills in the name, contact details, office hours and meetings table from `CONFIG`, and every WhatsApp link and the form use `CONFIG.whatsapp`. The two Sunday times in the hero, ministries and upcoming dates are written directly in `index.html` — edit the text there, and keep the dates current.

Photos are from Pexels; swap the image URLs in `index.html` for photos of your own congregation when you have them (with permission).

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
