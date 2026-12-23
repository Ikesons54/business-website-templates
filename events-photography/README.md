# Kwame Asante Photography — events photography template (Accra, Ghana)

A portfolio-led one-page website for a wedding and events photographer in
Accra: dark editorial design, full-bleed hero, film-strip marquee,
expanding image accordion (traditional / white wedding / engagement /
naming / corporate), a Swiper gallery carousel, coverage packages in GH₵,
how booking works (date check, 40% retainer by MoMo, three-week gallery
delivery), and a date-enquiry form that opens WhatsApp with the details
written out, including a days-to-go countdown as you pick the date.

Stack: plain HTML/CSS/JS plus Swiper via CDN for the gallery (falls back
to a stacked gallery if the CDN fails). Sparkle canvas, spotlight cards,
animated border beam, shimmer + magnetic buttons and blur/fade reveals
are hand-rolled. All motion respects `prefers-reduced-motion`; the
accordion works by tap, click, focus and arrow keys, not hover only.

## Make it yours

1. Open `script.js`. The `CONFIG` block at the top holds the business
   name, phone, WhatsApp number, email, address and hours. Edit those
   values and the header, footer, call links and WhatsApp button update
   to match. The numbers are placeholders — replace them before publishing.
2. Replace the sample photographs and captions in `index.html` with your
   own work, keeping alt text accurate to each image, and adjust the GH₵
   package prices to your own rates. Prices and copy are realistic
   samples, written to be replaced.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy

Copy this folder to GitHub Pages, Vercel, Netlify or any static host.
There is nothing to build.

## Credits

Sample photography is from [Pexels](https://www.pexels.com). Replace it
with your own portfolio before using the site for a real business.
