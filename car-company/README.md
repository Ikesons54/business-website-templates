# Adenta Autohaus — Car Company Template (Accra, Ghana)

Premium dark-showroom template for a car dealership on Spintex Road, Accra.
Foreign-used and home-used cars priced in **GH₵**, WhatsApp-first enquiries,
MoMo/bank finance copy, trade-ins, test drives, servicing and nationwide delivery.

## Stack and signature effects

- **Lenis** smooth scroll + **GSAP ScrollTrigger** parallax/card entrances
  (pinned CDNs, deferred, guarded — page works fully without them)
- Vanilla JS widgets (no Alpine init-race risk): live inventory filters
  (body / fuel / gearbox / price band) + search, compare drawer (up to 3 cars,
  side-by-side spec table), finance calculator with animated monthly total,
  trade-in estimator
- Magic-UI-style live effects: border-beam featured card and panels, spotlight
  hover cards, brand marquee, shimmer buttons, number tickers (correct final
  values in HTML), scroll reveals — all `prefers-reduced-motion` safe

## Make it yours

1. Edit the `CONFIG` block at the top of `script.js` — business name, phone,
   WhatsApp number (+233), email, address, hours. These drive contact details,
   per-car WhatsApp enquiries and the test-drive form.
2. Replace the 10 sample cars in `index.html` (name, price, specs, photo,
   `data-*` attributes used by filters/compare) with real stock. Keep
   `data-price` numeric and `data-search` lowercase keywords.
3. Update `<title>`, meta/OG tags and the JSON-LD `AutoDealer` block.
4. Confirm finance terms with your lender and adjust calculator defaults
   (deposit %, term, rate) in `index.html`/`script.js`.
5. Check DVLA/dealer registration requirements before publishing.

## Photography

Pexels (free licence, credited in footer). Every photo was viewed and matched
to the named model/body type; replace with the dealer's own stock photos at
launch and keep captions/alt text honest. No readable foreign dealership
branding in the sample set.

## Sample content warning

Business name, cars, prices, mileages and contact numbers are realistic
samples, not a real dealership. Replace before publishing.
