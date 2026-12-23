# Business Website Templates

Thirteen standalone website templates for Nigerian local businesses. Each one
is plain HTML, CSS and JavaScript in a single folder — no build step, no
framework, no dependencies beyond Google Fonts and sample photographs.

Rather than generic layouts with placeholder text, each template is modelled
on one specific business, with copy and naira prices written the way that
business would write them: what a repair costs, how booking works, what a
retainer covers. The idea is that you start from something that already reads
like a real business, then change the details to yours.

## The templates

| # | Business | Trade | City | Folder |
|---|----------|-------|------|--------|
| 01 | Northbridge Mobile | Phone shop & repairs | Ikeja, Lagos | [`phone-shop/`](phone-shop/) |
| 02 | Studio Eleven | Lash & beauty studio | Lekki, Lagos | [`lash-beauty-studio/`](lash-beauty-studio/) |
| 03 | Sharp Line | Barbers & braiding | Surulere, Lagos | [`hair-salon-barber/`](hair-salon-barber/) |
| 04 | Kaya Kitchen | Restaurant | Yaba, Lagos | [`restaurant-food/`](restaurant-food/) |
| 05 | Adaeze Studio | Fashion & tailoring | Victoria Island, Lagos | [`fashion-clothing/`](fashion-clothing/) |
| 06 | Oud & Amber | Perfume & cosmetics | Maitama, Abuja | [`perfume-cosmetics/`](perfume-cosmetics/) |
| 07 | Grace Assembly | Church | Bodija, Ibadan | [`church-ministry/`](church-ministry/) |
| 08 | New Haven Academy | School | Enugu | [`school-training/`](school-training/) |
| 09 | Riverside Clinic & Pharmacy | Clinic & pharmacy | Port Harcourt | [`clinic-pharmacy-health/`](clinic-pharmacy-health/) |
| 10 | Cornerstone Realty | Real estate | Lekki, Lagos | [`real-estate-rentals/`](real-estate-rentals/) |
| 11 | TransRoute Logistics | Delivery & haulage | Apapa, Lagos | [`logistics-delivery/`](logistics-delivery/) |
| 12 | Stonebridge Construction | Construction | Abuja | [`construction-engineering/`](construction-engineering/) |
| 13 | Tunde Adeyemi Photography | Events photography | Lagos | [`events-photography/`](events-photography/) |

The root `index.html` is a gallery linking to all thirteen.

## Customising a template

Each folder contains `index.html`, `style.css`, `script.js` and a short
`README.md` for that template.

1. Open `script.js` in the template's folder. The `CONFIG` block at the top
   holds the business name, phone number, WhatsApp number, email, address and
   opening hours. Edit those values and the page updates everywhere they
   appear — header, footer, call links, the floating WhatsApp button and the
   enquiry forms, which open in WhatsApp with the visitor's details already
   written into the message.
2. Edit `index.html` to replace the sample services, prices and copy with
   your own, and swap the photographs for your own. Keep the alt text accurate
   to each new image.
3. Adjust colours and type in `style.css` if you want a different look. Each
   template uses two or three colours and a serif/sans pairing from Google
   Fonts, set as variables at the top of the file.

The phone and WhatsApp numbers in every template are placeholders
(`+234 800 000 0000`). Replace them before publishing. Prices, names and copy
are realistic samples written for the model business — treat them as a
starting point, not as your own figures.

## Running and deploying

To view a template locally, open its `index.html` in a browser, or serve the
repository root:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000` for the gallery.

To publish, deploy the folder (or the whole repository) to any static host:

- **GitHub Pages** — push the repository, then enable Pages for the branch in
  the repository settings.
- **Vercel** — import the repository; no build settings are needed, as there
  is nothing to build.

## Photographs

Sample photography is from [Pexels](https://www.pexels.com) and is credited in
each template's footer. Replace it with photographs of your own business,
premises and work before using a template for a real business.

## Licence

MIT — see [`LICENSE`](LICENSE). Use these templates for your own business or
for clients, and change them as you need.
