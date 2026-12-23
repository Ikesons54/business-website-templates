# Cornerstone Realty — website template

A one-page website for a small estate agency in Lekki Phase 1, Lagos:
current listings (rent, sale, short-let and land, priced in naira with
service charges shown), areas covered, how inspections work, agency fees
stated plainly, and an inspection booking form that opens WhatsApp with
the details filled in. No payment is taken on the page.

Plain HTML, CSS and JavaScript. No build step and no dependencies beyond
Google Fonts and the Pexels photographs.

## Make it yours

1. Open `script.js` and edit the `CONFIG` block at the top — business name,
   phone, WhatsApp number, email, address and hours. The page reads these
   values and fills them in everywhere they appear, including the WhatsApp
   button and the inspection form.
2. Edit the listings in `index.html`. If you change a listing title, update
   the matching option in the booking form and the `data-listing` attribute
   on its "Book an inspection" link so the form pre-selects correctly.
3. Colours are the variables at the top of `style.css`.

The phone and WhatsApp numbers in `CONFIG` are placeholders; replace them
before publishing. The listings are sample copy — swap in real properties
and prices.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000. To publish, upload the folder to any
static host (GitHub Pages, Vercel, Netlify).

Photography via Pexels.
