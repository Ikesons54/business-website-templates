# Riverside Clinic & Pharmacy — website template

A one-page website for a clinic and pharmacy in GRA Phase 2, Port Harcourt:
departments and clinic days, doctors, opening hours (clinic and pharmacy),
HMO note, what to bring for a first visit, and an appointment form that
opens WhatsApp with the details filled in. No payment is taken on the page.

Plain HTML, CSS and JavaScript. No build step and no dependencies beyond
Google Fonts and the Pexels photographs.

## Make it yours

1. Open `script.js` and edit the `CONFIG` block at the top — business name,
   phone, WhatsApp number, email, address and hours. The page reads these
   values and fills them in everywhere they appear, including the WhatsApp
   button and the appointment form.
2. Edit the page copy (departments, doctors, clinic days, hours table) in
   `index.html`.
3. Colours and type are the variables at the top of `style.css` (Public Sans throughout).

The phone and WhatsApp numbers in `CONFIG` are placeholders; replace them
before publishing. The doctors' names and clinic details are sample copy —
swap in the real ones.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000. To publish, upload the folder to any
static host (GitHub Pages, Vercel, Netlify).

Photography via Pexels.
