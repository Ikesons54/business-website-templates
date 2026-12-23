# TransRoute Logistics — website template

A one-page website for a logistics company in Apapa, Lagos: services
(same-day dispatch, interstate haulage, warehousing, clearing support),
a published rate table in naira, coverage areas and route days, how
booking and waybill tracking work, and a quote form that opens WhatsApp
with the details filled in. No payment is taken on the page.

Plain HTML, CSS and JavaScript. No build step and no dependencies beyond
Google Fonts and the Pexels photographs.

## Make it yours

1. Open `script.js` and edit the `CONFIG` block at the top — business name,
   phone, WhatsApp number, email, address and hours. The page reads these
   values and fills them in everywhere they appear, including the WhatsApp
   button and the quote form.
2. Edit services, rates and routes in `index.html`.
3. Colours are the variables at the top of `style.css`.

The phone and WhatsApp numbers in `CONFIG` are placeholders; replace them
before publishing. The rates and routes are sample copy — swap in the real
ones before taking bookings from the page.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000. To publish, upload the folder to any
static host (GitHub Pages, Vercel, Netlify).

Photography via Pexels.
