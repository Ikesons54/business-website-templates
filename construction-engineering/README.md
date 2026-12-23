# Meridian Works Contracting — website template (Dubai & Abu Dhabi, UAE)

A one-page website for a fit-out / villa / MEP contractor in the UAE,
styled as a blueprint drawing sheet: fine grid, mono annotations,
dimension marks. Project index with trade filter and hover/tap photo
previews, services with indicative AED rates, a staged contract and
payments process that fills in as you scroll, and a quote form that opens
WhatsApp with the details filled in. No payment is taken on the page.

Stack: plain HTML/CSS/JS plus CDN enhancements — Alpine.js (project
filter), GSAP + ScrollTrigger (hero reveal, stage motion). Everything
degrades gracefully if a CDN fails: content stays visible, the filter
falls back to vanilla JS. Canvas dust particles, spotlight cards,
animated border beam, shimmer + magnetic buttons, number tickers and a
services-area marquee are hand-rolled. All motion respects
`prefers-reduced-motion`.

## Make it yours

1. Open `script.js` and edit the `CONFIG` block at the top — business
   name, phone, WhatsApp number, email, address and hours. The page reads
   these values and fills them in everywhere they appear.
2. Edit the project index, services and rates in `index.html`. Keep the
   `x-show` trade tags on project rows in step with the filter buttons.
3. Colours are the variables at the top of `style.css`.

The phone and WhatsApp numbers are placeholders; replace them before
publishing. Projects and AED rates are realistic samples — swap in real
jobs and measured rates, and only claim licences, classifications or
authority approvals the business actually holds.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000. To publish, upload the folder to any
static host (GitHub Pages, Vercel, Netlify).

Photography via Pexels and Unsplash (sample images — replace with your
own project photography).
