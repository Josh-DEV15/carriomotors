# Carrio Motors — Luxury Dealership SPA

## Rebuilt against the actual project brief (Carrio_Motors.doc)

Changes made in this pass, mapped to the brief's functional requirements:

- **Hero background** — your uploaded `hero.png` (a still image, not a video — no video file was attached) is now the hero background with a slow Ken Burns zoom/pan for a cinematic feel and a dark gradient overlay for text legibility.
- **Visitor counter beside the logo** — moved from the hero into the navbar, top-right beside the brand mark, per "Display a visitor count at the top right corner of the page beside a logo image."
- **Live ticker** — the bottom ticker now shows live date, time, and geolocation in a fixed strip alongside the scrolling news marquee, per "Display a continuous scrolling ticker at the bottom of the page with current date, time, and location."
- **Car detail popup** — clicking any vehicle card now opens an animated modal with full specs, price, dealer, location, features, warranty, and finance info, per "Clicking on a car picture should open popup window with car details and specifications."
- **Brand + Performance filtering** — the Vehicles page now has two independent filter rows (by brand, and separately by performance category: Sports/SUV/Luxury/Sedan/etc.), per requirements 2 and 3.
- **Site Map page** — added at `/sitemap` and linked from the footer, per "Site map, Gallery, about us, Contact us link must be added."

---

## What's included (working, build-tested)

- Vite + React 19 + React Router setup, builds cleanly (`npm run build` passes)
- Full data layer: `brands.json`, `cars.json`, `finance.json`, `warranty.json`, `services.json`, `gallery.json` — filled with realistic content, your real phone/email/address/hours
- Your uploaded logo wired into the navbar and footer
- `PillNav` — floating glass navbar with active-link highlighting and a mobile menu
- Cinematic `Hero` with an animated gold light-ray glow background, live date/time, HTML5 geolocation, and a localStorage visitor counter
- `Brands`, `FeaturedCars`, `GlassIcons` (services), `Contact` (with embedded Google Map, working form UI) — all with Framer Motion scroll reveals and gold BorderGlow-style hover states
- Bottom news ticker (infinite marquee)
- Footer with all real business info and socials
- Routed pages for Brands, Vehicles, Finance, Warranty, Services, Gallery, About, Contact
- Global CSS system built on your exact palette (#0B0B0B / #111827 / #D4AF37 / #E5E7EB) and Poppins/Inter typography
- Lenis smooth scroll wired app-wide

## What's stubbed / still to build

This is a genuinely large spec (React Bits' true `LightRays`/`ScrollStack`/`BorderGlow` components via `ogl` + GSAP, the full car detail modal with gallery/spec/finance tabs, search/filter/sort/compare/favorites, masonry gallery with lightbox, performance-category filtering, and real vehicle photography) — implemented here as solid CSS/Framer-Motion approximations so the app runs and looks premium today, but not yet the full depth of every spec item.

**For continuing this build, Claude Code Desktop is the right tool** — it can run the dev server live, iterate on the remaining React Bits integrations, and let you see changes in real time rather than working blind through chat.

## Run it

```bash
npm install
npm run dev
```

Replace placeholder image paths in `src/data/*.json` (they reference `/src/assets/cars/...` and `/src/assets/gallery/...`) with real vehicle photography before deploying.
