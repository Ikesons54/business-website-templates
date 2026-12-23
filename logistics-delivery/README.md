# DuneLink Logistics — website template (v5)

A one-page website for a Dubai logistics company based in Al Quoz with a
Jebel Ali cross-dock: same-day Dubai courier, next-day UAE delivery with
cash on delivery, GCC road freight (Saudi, Qatar, Oman, Kuwait, Bahrain)
and warehousing/fulfilment. Published AED rate table, a live estimate
calculator, and a quote form that opens WhatsApp.

## Stack (multiple UI patterns, pinned CDN versions)

- **Animated SVG beam route map** — schematic Dubai/GCC routes with
  dash-flow paths and moving pulse dots (paused for
  `prefers-reduced-motion`), plus canvas dust particles in the hero.
- **Alpine.js 3.14.8** rate calculator (destination + weight + parcels +
  service → AED estimate incl. 5% VAT, labelled as an estimate). If
  Alpine fails to load, the static rate table below it still answers the
  question.
- **Chart.js 4.4.9** bar chart of the 5 kg cost per zone, drawn from the
  same `window.RATES` data as the calculator and table — change the
  rates in one place in `index.html` and all three stay in sync
  (update the static table rows to match).
- **GSAP 3.12.7 + ScrollTrigger** blur/fade scroll reveals; content is
  visible by default, so nothing is hidden if the CDN fails.
- Spotlight cards, animated border beam, shimmer buttons, marquee,
  magnetic button, number ticker — all reduced-motion aware.
- Photography mixed from **Pexels and Unsplash** (credited in the footer).

## Make it yours

1. Edit the `CONFIG` block at the top of `script.js` — business name,
   phone, WhatsApp number, email, address, hours. Placeholders use the
   +971 format; replace before publishing.
2. Edit `window.RATES` in `index.html` for your tariff, and mirror the
   numbers in the static rate table.
3. Colours are the variables at the top of `style.css`.

Rates and copy are samples. Add your trade licence details before
publishing.

## Run it locally

```
python3 -m http.server 8000
```

Then visit http://localhost:8000. Deploy the folder to any static host.
