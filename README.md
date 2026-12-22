# AZAL — a group of four quiet houses

A fictional luxury resort group website: four houses, twelve rooms and suites with rates, a real booking flow, spa, restaurants, weddings, experiences, offers, gallery, journal and a concierge desk. English by default with a full Arabic RTL version, a persistent light/dark theme, and motion from the first second.

**Live:** https://azal-lyart.vercel.app

> AZAL is an invented brand, built as a design demonstration. Every house, rate, location and story on the site is fictional, and no real reservations are taken.

![Home page at 1440](docs/screenshots/01-home-1440.png)

## The four houses

| House | Setting | Keys | From |
| --- | --- | --- | --- |
| **Qamar** | A dune valley in the Western Desert | 20 tented suites | $680 / night |
| **Bahriya** | A private island on a reef, Red Sea | 18 rooms and villas | $520 / night |
| **Ward** | Olive terraces in the Kfardoun highlands | 14 rooms and suites | $420 / night |
| **Layl** | An old-town palace around orange courtyards | 16 rooms and suites | $390 / night |

Each house has its own page with an overview, the full room list and rates, its restaurant, the spa, its experiences and a gallery.

![The four houses](docs/screenshots/02-the-four-houses-1440.png)

## Booking

A five-step flow that keeps a running summary beside it:

1. **Dates** — house, check-in and check-out, adults and children
2. **Stay** — rooms for that house, with size, beds, occupancy and the stay total
3. **Extras** — transfer, spa journey, private dinner, half board (per night), late check-out
4. **Details** — guest name, email, phone, country, arrival window, notes, with validation
5. **Review** — every line item, then confirm

Confirmation produces a reference (`AZL-XXXXXX`), a summary, and an **.ics** file with the check-in/check-out dates, room, guest count and reference. Reservations are stored in the browser and listed under **My bookings**, where each can be added to a calendar again or cancelled. Rates are quoted per night; extras are priced per stay or per night, and 12% taxes and service are added to the total.

![Booking confirmation](docs/screenshots/03-booking-confirmed-1440.png)

## Pages

`/` home · `/houses` the collection · `/houses/:slug` each house · `/stays` all rooms with house filter and price sort · `/booking` reservation flow · `/bookings` my bookings · `/wellness` spa · `/dining` four restaurants · `/weddings` packages, process and enquiry · `/experiences` · `/offers` · `/gallery` with lightbox · `/journal` and `/journal/:slug` four essays · `/contact` concierge form and FAQ · a 404 page. Every internal link resolves; there are no placeholders.

![A house page](docs/screenshots/04-house-layl-1440.png)
![Gallery](docs/screenshots/05-gallery-1440.png)

## Language, theme, motion

- **Arabic RTL** is a full translation of every page, not a stub: the whole layout flips, and Arabic uses **El Messiri** while English uses Cormorant Garamond and Inter. Both fonts are self-hosted through `@fontsource`, so the site makes no third-party font requests.
- **Light / dark** theme toggle in the header, remembered in `localStorage` and applied before paint on repeat visits.
- **Motion**: a slow Ken Burns on every hero, staggered entrance animations on load, scroll reveals via `IntersectionObserver`, image zoom on hover, a marquee band, and an animated scroll cue. All of it respects `prefers-reduced-motion`.

![Wellness page in Arabic, dark theme](docs/screenshots/08-wellness-ar-dark-1440.png)

## Responsive

Checked in a browser at 1440, 768 and 390: the header collapses to a full-screen drawer, grids go from four to two to one column, the booking summary moves below the steps, and the house sub-navigation scrolls sideways.

| Mobile 390 | House page 390 |
| --- | --- |
| ![Home at 390](docs/screenshots/06-home-390.png) | ![House page at 390](docs/screenshots/07-house-ward-390.png) |

## Tech

- React 18 + TypeScript + Vite, `react-router-dom` for routing
- Plain CSS with design tokens for both themes (no UI framework)
- `@fontsource` for Cormorant Garamond, Inter and El Messiri
- Booking state in `localStorage`; no backend, no tracking
- All imagery generated for this project — no stock photography
- Deployed on Vercel with an SPA rewrite; images are WebP

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Structure

```
src/
  components/    Layout (header, drawer, footer), UI pieces (cards, hero, reveal)
  data/          properties.ts (houses + 12 rooms), site.ts (dining, spa, experiences, offers, journal, weddings, gallery, FAQ)
  lib/booking.ts pricing, references, .ics generation, storage
  pages/         one file per route
  i18n.tsx       language, theme, formatting, UI dictionary
  styles.css     design tokens and all layout
```
