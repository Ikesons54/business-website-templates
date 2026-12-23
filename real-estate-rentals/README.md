# Safa Living Properties — website template (v5)

A one-page website for a Dubai estate agency: homes to rent, buy and
short-let in Business Bay, JVC, Dubai Marina and Al Barsha, priced in AED
with cheques, service charges, Ejari and agency fees stated plainly.
Filterable listings, a featured-home carousel, and an inspection booking
form that opens WhatsApp with the details filled in.

## Stack (multiple UI patterns, pinned CDN versions)

- **Tailwind CSS 3.4.17** (CDN) for utility layout, plus `style.css` for
  the component/motion layer: spotlight listing cards (cursor-tracking
  radial), animated border beam, shimmer buttons, marquee, blur/fade
  reveal, number tickers, magnetic button, hero parallax.
- **Alpine.js 3.14.8** powers the listing filters (area chips, rent / sale
  / short-let, price band, bedrooms) with a live result count and empty
  state. If Alpine fails to load, all listings simply stay visible.
- **Swiper 11.2.10** for the featured-homes carousel (autoplay pauses for
  `prefers-reduced-motion`).
- Photography mixed from **Pexels and Unsplash** (credited in the footer).
  Hero video was considered but no verifiable free Dubai clip could be
  confirmed at build time, so the hero uses a parallax photo instead.

All motion respects `prefers-reduced-motion`; hover effects are disabled
on touch devices and no content is hover-only.

## Make it yours

1. Edit the `CONFIG` block at the top of `script.js` — business name,
   phone, WhatsApp number, email, address, hours. Placeholders use the
   +971 format; replace before publishing.
2. Edit listings in `index.html`. Keep each card's `data-area`,
   `data-type`, `data-band`, `data-beds` attributes accurate — the Alpine
   filters read them — and keep the matching `<option>` in the booking
   form and `data-listing` link in sync.
3. Colours are the variables at the top of `style.css`; Tailwind theme
   tweaks are inline in `index.html`.

Listings are sample copy. Add your RERA broker card number and replace
with live instructions before publishing.

## Run it locally

```
python3 -m http.server 8000
```

Then visit http://localhost:8000. Deploy the folder to any static host.
