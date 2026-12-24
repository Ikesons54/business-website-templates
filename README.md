# Business Website Templates — Ghana & UAE

**Build 0.01 · samples only · property of Frameworks x+ (FWXplus).** All rights reserved: see [`LICENSE`](LICENSE). These sites show a business what is possible. None is ready for a client yet. The study and the decisions are in our private HQ, under `specs/client-templates/business-website-templates/`.

Fourteen standalone website templates for local businesses in **Ghana** and the **UAE**. Each template is a specific sample business with its own UI paradigm, live effects and front-end stack — no shared layout system across the set.

| # | Template | Sample business | Market | Stack / signature effects |
|---|---|---|---|---|
| 01 | `phone-shop/` | Al Ras Mobile Exchange, Deira | Dubai, UAE · AED | Tailwind + GSAP + vanilla widgets; bento grid, border beams, stock filter, trade-in estimator |
| 02 | `lash-beauty-studio/` | Noor Lash Studio, Dubai Marina | Dubai, UAE · AED | Swiper + Lottie; soft luxury, before/after slider, floating booking card |
| 03 | `hair-salon-barber/` | Osu Fade & Braid Co., Osu | Accra, Ghana · GH₵ | GSAP + vanilla estimator; kinetic poster type, marquee prices, visit estimator |
| 04 | `restaurant-food/` | Efua's Table, East Legon | Accra, Ghana · GH₵ | GSAP + Alpine; editorial menu tabs, parallax, dish marquee |
| 05 | `fashion-clothing/` | Nhyira Atelier, Osu | Accra, Ghana · GH₵ | Swiper + GSAP; horizontal kente/ankara lookbook |
| 06 | `perfume-cosmetics/` | Layl Oud House, Deira | Dubai, UAE · AED | Three.js + GSAP; dark aurora, orbiting notes, order calculator |
| 07 | `church-ministry/` | Anidaso Chapel, East Legon | Accra, Ghana | Vanilla + inline SVG; light-ray hero, live Sunday countdown |
| 08 | `school-training/` | Sankofa Ridge Academy, Madina | Accra, Ghana · GH₵ | Tailwind + Alpine + Chart.js; bento, admissions stepper |
| 09 | `clinic-pharmacy-health/` | Marina Gate Clinic & Pharmacy, JLT | Dubai, UAE · AED | Alpine tabs, SVG pulse line, live open/closed status |
| 10 | `real-estate-rentals/` | Safa Living Properties, Business Bay | Dubai, UAE · AED | Tailwind + Alpine + Swiper; filterable spotlight listings |
| 11 | `logistics-delivery/` | DuneLink Logistics, Al Quoz | Dubai, UAE · AED | Alpine + Chart.js + GSAP; animated route beams, rate calculator |
| 12 | `construction-engineering/` | Meridian Works Contracting | Dubai & Abu Dhabi, UAE · AED | Alpine + GSAP; blueprint index, cursor photo preview |
| 13 | `events-photography/` | Kwame Asante Photography | Accra, Ghana · GH₵ | Swiper; full-bleed gallery, expanding accordion, film-strip marquee |
| 14 | `car-company/` | Adenta Autohaus, Spintex Road | Accra, Ghana · GH₵ | Lenis + GSAP; dark showroom, inventory filters, compare drawer, finance calculator |

## Using a template

Each folder is standalone: `index.html`, `style.css`, `script.js`, `README.md`. Open `index.html` in a browser or deploy the folder to any static host (Vercel, Netlify, GitHub Pages). Some templates load pinned libraries (Tailwind, Alpine, GSAP, Swiper, Three.js, Chart.js, Lottie, Lenis) from CDNs, with fallbacks so content stays visible if a CDN fails.

To make it yours, edit the `CONFIG` block at the top of `script.js` — business name, phone, WhatsApp number, email, address and hours drive the contact details and the WhatsApp enquiry/booking form. Ghana templates use +233 / GH₵ / MoMo conventions; UAE templates use +971 / AED / WhatsApp-first booking.

**Sample content warning:** business names, prices, listings, fees, doctors and contact numbers are realistic samples, not real businesses. Replace them — and check any licence/registration details (e.g. DHA, RERA) — before publishing.

## Photography

Mixed professional free stock: Pexels, Unsplash and Wikimedia Commons, credited in each template's footer. Wikimedia licences confirmed 24 Dec 2026 via Commons API: Holy Trinity Cathedral, Accra by Williams Penuku — CC BY-SA 4.0; Ghanaian SHS classroom by BAGANIAH — CC BY-SA 4.0; JLT Park, Dubai by Guilhem Vellut — CC BY 2.0. Attribution + licence link in each caption/footer; photos resized only.

## Gallery

The root `index.html` is a filterable index (All / Ghana / UAE) linking to all 14 templates. `vercel.json` keeps trailing slashes so each template folder resolves its own assets.
