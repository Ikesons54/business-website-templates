# Stonebridge Construction — website template

A one-page website for a building contractor in Abuja: a project index
table with featured projects, services (residential builds, renovations,
boreholes, electrical and plumbing installations), how the contract and
staged-payment process works, and a quote request form that opens
WhatsApp with the details filled in. No payment is taken on the page.

Plain HTML, CSS and JavaScript. No build step and no dependencies beyond
Google Fonts and the Pexels photographs.

## Make it yours

1. Open `script.js` and edit the `CONFIG` block at the top — business name,
   phone, WhatsApp number, email, address and hours. The page reads these
   values and fills them in everywhere they appear, including the WhatsApp
   button and the quote form.
2. Edit the project index, project write-ups and services in `index.html`.
3. Colours are the variables at the top of `style.css`.

The phone and WhatsApp numbers in `CONFIG` are placeholders; replace them
before publishing. The projects are sample copy — swap in real jobs, and
only claim CAC/COREN registration that the business actually holds.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000. To publish, upload the folder to any
static host (GitHub Pages, Vercel, Netlify).

Photography via Pexels.
