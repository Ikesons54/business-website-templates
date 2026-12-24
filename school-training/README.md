# Sankofa Ridge Academy — School Template (Madina, Accra, Ghana)

Playful bento-grid design with colour-blocked tiles, animated number tickers (real sample facts only: class cap, lesson length, terms, clubs), an Alpine.js admissions stepper with progress bar, and a Chart.js bar chart of published class-size caps (data also printed as text for CDN-failure fallback).

## Customise
- Edit `CONFIG` at the top of `script.js` (name, +233 phone, WhatsApp, email, address).
- Replace GH₵ sample fees, term dates and photos. Fees mention MoMo/bank instalments; copy is GES/NaCCA, BECE and WASSCE aware.
- Photos: Pexels samples (captioned) plus a Ghanaian SHS classroom photo by BAGANIAH, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), via Wikimedia Commons, resized.

## Stack
Tailwind CSS (CDN) + Alpine.js (stepper) + Chart.js (caps chart), all pinned and deferred, plus a custom CSS effects layer (border beam, shimmer, reveals). If CDNs fail, content stays readable and stepper panels all show. Google Fonts: Bricolage Grotesque + Inter. Respects `prefers-reduced-motion`.
