# AGENTS.md — Launch handoff for developers and AI agents

**These templates belong to Frameworks x+ (FWXplus). All rights reserved: see `LICENSE`.**
If you work for FWXplus, read our private HQ first: `RULES.md`, `AGENTS.md` and
`specs/client-templates/business-website-templates/PRODUCT-INTELLIGENCE.md`.
**No client gets one of these until Isaac approves the plan for it.** A client
version is rebuilt on our own kit, with the sample as the design guide.

This repo contains 14 standalone business website templates for **Ghana** and the
**UAE**, plus a gallery index. It is designed so any developer or coding agent can
take one template folder and develop it into a launched client site.

Live preview: https://business-website-templates-gray.vercel.app/
Repo: https://github.com/Ikesons54/business-website-templates
Deploy: Vercel project `business-website-templates` is connected to this repo —
every push to `main` auto-deploys to production.

## Structure

- Root `index.html` — gallery index (All / Ghana / UAE filter) linking to all 14.
- Each template folder is fully standalone:
  - `index.html` — markup, meta/OG tags, JSON-LD LocalBusiness schema, favicon
  - `style.css` — all styling for that template
  - `script.js` — a `CONFIG` block at the top, then template behaviour
  - `README.md` — what the template is, its stack, and what to replace
- `vercel.json` — **must keep `"trailingSlash": true`**. With trailing slashes
  stripped, `/phone-shop` makes relative `style.css` resolve to the site root
  and every template renders unstyled. This bug shipped once; do not regress it.
- No build step. Libraries load from pinned CDNs with fallbacks so content stays
  visible if a CDN fails.

## Templates, markets and stacks

| Folder | Sample business | Market | Stack / signature effects |
|---|---|---|---|
| `phone-shop/` | Al Ras Mobile Exchange, Deira | Dubai, UAE · AED | Tailwind + GSAP + vanilla widgets; dark bento, border beams, stock filter/search, trade-in estimator |
| `lash-beauty-studio/` | Noor Lash Studio, Dubai Marina | Dubai, UAE · AED | Swiper + Lottie; soft luxury, before/after slider, floating booking card |
| `hair-salon-barber/` | Osu Fade & Braid Co., Osu | Accra, Ghana · GH₵ | GSAP + vanilla estimator; kinetic poster type, marquee prices |
| `restaurant-food/` | Efua's Table, East Legon | Accra, Ghana · GH₵ | GSAP parallax + menu tabs, dish marquee, lunch countdown |
| `fashion-clothing/` | Nhyira Atelier, Osu | Accra, Ghana · GH₵ | Swiper + GSAP; horizontal kente/ankara lookbook |
| `perfume-cosmetics/` | Layl Oud House, Deira | Dubai, UAE · AED | Three.js + GSAP; dark aurora, orbiting notes, order calculator |
| `church-ministry/` | Anidaso Chapel, East Legon | Accra, Ghana | Vanilla + inline SVG; light-ray hero, live Sunday countdown |
| `school-training/` | Sankofa Ridge Academy, Madina | Accra, Ghana · GH₵ | Tailwind + Alpine + Chart.js; bento, admissions stepper |
| `clinic-pharmacy-health/` | Marina Gate Clinic & Pharmacy, JLT | Dubai, UAE · AED | Alpine tabs, SVG pulse line, live open/closed status |
| `real-estate-rentals/` | Safa Living Properties, Business Bay | Dubai, UAE · AED | Tailwind + Alpine + Swiper; filterable spotlight listings |
| `logistics-delivery/` | DuneLink Logistics, Al Quoz | Dubai, UAE · AED | Alpine + Chart.js + GSAP; animated route beams, rate calculator |
| `construction-engineering/` | Meridian Works Contracting | Dubai & Abu Dhabi, UAE · AED | Alpine + GSAP; blueprint index, cursor photo preview |
| `events-photography/` | Kwame Asante Photography | Accra, Ghana · GH₵ | Swiper; full-bleed gallery, expanding accordion, film-strip marquee |
| `car-company/` | Adenta Autohaus, Spintex Road | Accra, Ghana · GH₵ | Lenis + GSAP; dark showroom, inventory filters, compare drawer, finance calculator |

Each template deliberately uses a **different UI paradigm and stack combination**.
Do not homogenise them into one design system.

## The sample layer

`fwx-sample/` marks every page as a sample. Each page loads it in two blocks,
between `FWXPLUS SAMPLE START` and `FWXPLUS SAMPLE END`. It does four things:

- asks search engines to stay out (so does the header in `vercel.json`),
- shows the "Sample site" label and the line that the details are made up,
- stops WhatsApp, call and email buttons from contacting anyone,
- carries "Powered by FWXplus" with our logo and link.

Keep both blocks on every sample. Use only made-up numbers that end in zeros,
and email addresses that end in `.example`.

**On a client's site, remove both blocks and keep only the "Powered by FWXplus"
link**, with its own copy of the logo file. If you forget, Google will never
list the site and its buttons will reach nobody.

## Taking one template to launch

1. Copy the template folder into its own repo/project (or deploy the folder as-is
   to Vercel / Netlify / GitHub Pages / any static host).
2. Edit the `CONFIG` block at the top of `script.js`: business name, phone,
   WhatsApp number, email, address, hours. These drive contact details and the
   WhatsApp enquiry/booking form. Ghana: +233 / GH₵ / MoMo. UAE: +971 / AED.
3. Replace ALL sample content: business name, prices, menus, listings, fees,
   doctors, team, service areas. Sample data is realistic but fictional.
4. Replace or license-check photography (see below). Swap in the client's own
   photos where possible — captions and alt text must honestly describe images.
5. Update `<title>`, meta description, Open Graph tags and the JSON-LD block in
   `index.html` with the real business details and domain.
6. Check sector licences/registrations before publishing (e.g. DHA for Dubai
   clinics, RERA for Dubai real estate, GES for Ghana schools).
7. Add a custom domain in Vercel, enable HTTPS (automatic), and submit the
   sitemap to Google Search Console if SEO matters.
8. Remove the sample layer (above), then test the WhatsApp form end-to-end with
   the real number, on a real phone.
9. On a clinic site, never ask for symptoms, insurance or other health details
   in the form. Ask for a name, a phone number and a preferred time.

## Photography and licences

Mixed professional free stock: Pexels, Unsplash and Wikimedia Commons, credited
in each template footer. Pexels/Unsplash are free to use. Wikimedia licences confirmed 24 Dec 2026 via Commons API: Holy Trinity Cathedral, Accra by Williams Penuku — CC BY-SA 4.0; Ghanaian SHS classroom by BAGANIAH — CC BY-SA 4.0; JLT Park, Dubai by Guilhem Vellut — CC BY 2.0. Attribution + licence link in each caption/footer; photos resized only.
Keep required attributions; check per-item licences for any new
Wikimedia/Openverse images before commercial launch. Never use watermarked stock. People in photos should
plausibly match the claimed place (Ghanaian subjects for Ghana, UAE-plausible
for UAE) and no readable third-party branding should appear.

## Quality rules (owner's standards)

- No "AI slop": no fake stats, ratings or testimonials; no emoji UI; no generic
  filler copy ("seamless", "elevate", "world-class"). Copy must sound like the
  specific business wrote it, with concrete local detail.
- Live effects (Magic-UI style: border beams, spotlight cards, tickers,
  marquees, sparkles, animated beams) are wanted — but purposeful, performant
  and `prefers-reduced-motion` safe. Hero content must be visible immediately,
  never hidden behind a long reveal.
- Counters/tickers must show correct final values in HTML (correct with no JS)
  and never display wrong or negative interim numbers.
- Widgets must work without hover (touch + keyboard), with visible focus states
  and WCAG AA contrast.
- Beware the Alpine.js init race: Alpine's CDN auto-starts and can fire
  `alpine:init` before a deferred `script.js` registers its listener, silently
  breaking components. Register components before Alpine loads, or use vanilla
  JS for critical widgets (phone-shop and hair-salon-barber already do).

## QA checklist before any launch/deploy

- [ ] Page styled (CSS loaded), no horizontal scroll at 360px and desktop
- [ ] Every widget tested by clicking: filters, tabs, calculators, sliders,
      carousels, accordions, estimators
- [ ] WhatsApp form opens with a correctly formatted message
- [ ] All images load, match captions, faces not cropped, no foreign branding
- [ ] Prices/currency correct for market (GH₵ Ghana, AED UAE), no sample data left
- [ ] Contact details real and consistent (CONFIG, footer, JSON-LD, OG tags)
- [ ] `node --check script.js` passes; HTML valid; one `<h1>`
