# Marina Gate Clinic & Pharmacy — Clinic Template (JLT, Dubai, UAE)

Clean clinical UI with an animated SVG pulse/heartbeat line, Alpine.js department tabs (days, doctors, AED sample fees), sticky booking card with live open/closed status computed from published hours, mobile sticky booking bar, emergency/after-hours bar (998/999), insurance list (sample), DHA-aware copy, and separate pharmacy hours (daily till midnight). Chart.js deliberately skipped — no honest chart needed; keeps the page fast and trustworthy.

## Customise
- Edit `CONFIG` at the top of `script.js` (name, +971 phone, WhatsApp mobile, email, address).
- Replace doctors, AED sample fees, insurance networks and the DHA licence placeholder before publishing.
- Photos: Pexels samples (captioned, no readable pharmacy branding) plus JLT Park by Guilhem Vellut, CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/), via Wikimedia Commons, resized.

## Stack
Vanilla HTML/CSS/JS + Alpine.js (tabs, CDN pinned/deferred; panels remain readable if it fails). Google Fonts: Sora + Inter. Respects `prefers-reduced-motion` (pulse line becomes static).
