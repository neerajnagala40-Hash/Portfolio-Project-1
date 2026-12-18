# Wanderlust: Travel Agency Website

A multi-page, fully responsive and accessible travel agency website built with **pure HTML5, CSS3 and Bootstrap**, plus a **Gulp build pipeline** that optimises images and produces a deploy-ready `dist/` folder.

**Live site:** **[wanderlust-portfolio-project-1.onrender.com](https://wanderlust-portfolio-project-1.onrender.com)** · **Lighthouse (mobile):** 100 Performance · 100 Accessibility · 100 Best Practices · 100 SEO on every page

![Wanderlust home page on desktop](docs/screenshots/home-desktop.jpg)

---

## What it does

Wanderlust is a fictional travel agency. Visitors can:

- browse featured destinations and customer testimonials on the **Home** page
- explore destinations grouped by region on the **Destinations** page
- read a detailed page for **Bali, Kerala and Ladakh** (gallery, day-by-day itinerary, highlights, pricing)
- compare **Budget, Standard and Premium** packages
- learn about the team on the **About** page
- send a booking request through an accessible, validated **Contact / Booking** form, pre-filled from whichever trip and package they clicked, with a confirmation modal

## Highlights

- **Mobile-first and responsive**, tested at 360px, 768px, 1024px and 1440px
- **Design system with CSS custom properties**: colours, type scale, spacing, shadows and motion all defined once
- **CSS Grid** for page layouts, **Flexbox** for components
- **Accessible:** semantic landmarks, skip link, visible focus states, labelled form fields, WCAG AA colour contrast, and respects the `prefers-reduced-motion` setting
- **Fast:** responsive images (`srcset`/`sizes`), preloaded hero, no web fonts, zero layout shift (CLS 0), main image shown in ~1.5 s on simulated mobile
- **Accessible beyond the score:** tested keyboard-only (skip link, menu, carousel, itinerary, form, modal focus); one `<h1>` and no skipped heading levels on every page; the carousel never auto-plays
- **Almost no JavaScript:** native `<details>` for itineraries and FAQs, CSS `:has()` for form states; one small script (`booking.js`) on the booking page only
- **Gulp pipeline:** `src/` → `dist/`, 47 images compressed by ~40% with `gulp-imagemin`, Bootstrap served from the project itself (no CDN)

## Tech stack

| Area | Technology |
|---|---|
| Markup | HTML5 (semantic elements, HTML5 form validation) |
| Styling | CSS3 (custom properties, Grid, Flexbox, media queries, transitions, keyframe animations) |
| UI components | Bootstrap 5 (navbar, carousel, modal), installed with npm |
| Build | Gulp 5 + gulp-imagemin, npm scripts |
| Version control | Git + GitHub |
| Hosting | Render (static site) |

## Screenshots

| Destination detail page | Booking form confirmation |
|---|---|
| ![Bali detail page with highlights, itinerary and the sticky "Trip at a glance" box](docs/screenshots/detail-desktop.jpg) | ![Booking confirmation modal summarising the request](docs/screenshots/booking-modal.jpg) |

| Destinations by region | Phone: home · menu · gallery |
|---|---|
| ![Destinations page with region jump links and cards](docs/screenshots/destinations-desktop.jpg) | <img src="docs/screenshots/home-mobile.jpg" width="31%" alt="Home page on a phone"> <img src="docs/screenshots/menu-mobile.jpg" width="31%" alt="Open mobile menu"> <img src="docs/screenshots/gallery-mobile.jpg" width="31%" alt="Ladakh photo gallery on a phone"> |

## Pages

| Page | What to look at |
|---|---|
| Home | Hero with overlay, stats, featured cards, features, "How it works" steps, testimonials carousel |
| Destinations | 8 trips in 3 regions with sticky jump links |
| Bali / Kerala / Ladakh | Breadcrumb, highlights, `<details>` itinerary, sticky summary box, grid-area gallery, price tiers |
| Packages | Tier cards, comparison table (sticky first column on phones), price table, FAQ |
| About | Story, values, team, timeline |
| Contact | Booking form with HTML5 validation + Bootstrap modal |
| 404 | Custom "page not found" |

How I tested everything, step by step: **[TESTING.md](TESTING.md)**. Every design decision and trade-off: **[INTERVIEW_GUIDE.md](INTERVIEW_GUIDE.md)**.

## Run it locally

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/neerajnagala40-Hash/Portfolio-Project-1.git
cd Portfolio-Project-1
npm install        # installs Gulp, gulp-imagemin and Bootstrap
npm run build      # builds the site into dist/  (same as: npx gulp build)
npm start          # builds, then rebuilds automatically when files in src/ change
```

Then open `dist/index.html` in your browser.

## Deploying to Render (static site)

The site is deployed as a **Render Static Site**. Render runs the build itself, so `dist/` is never committed.

| Render setting | Value |
|---|---|
| Service type | Static Site |
| Repository / branch | this repo, `main` |
| Build command | `npm ci --include=dev && npm run build` |
| Publish directory | `dist` |
| Node version | from `.node-version` (22) |

`--include=dev` makes sure Gulp and gulp-imagemin (dev dependencies) are installed on the build server. Every push to `main` triggers a new deploy. A missing address shows the custom `404.html`.

## Project structure

```
Portfolio Project 1/
├── src/                  ← the files you edit
│   ├── index.html
│   ├── pages/            ← every other page (destinations, packages, ...)
│   ├── css/style.css     ← design system + all custom styles
│   ├── js/               ← (minimal) custom JavaScript
│   └── images/           ← original, uncompressed photos
├── src/404.html          ← "page not found" (served by Render for missing URLs)
├── dist/                 ← generated by Gulp, deployed to Render (not committed)
├── gulpfile.mjs          ← build pipeline
├── package.json
├── README.md
├── INTERVIEW_GUIDE.md    ← design decisions, trade-offs and interview Q&A
├── TESTING.md            ← manual test checklist for every feature
├── docs/screenshots/     ← README images
└── PROGRESS.md           ← phase checklist, decisions and session log
```

## Credits

**Unsplash photos** are free to use under the [Unsplash License](https://unsplash.com/license). Each was cropped and resized through Unsplash's image service, then compressed by the Gulp build. _Photographer names still to be added._

| File | Used for | Source |
|---|---|---|
| `hero-beach.jpg` | Home hero | [photo-1507525428034-b723cf961d3e](https://images.unsplash.com/photo-1507525428034-b723cf961d3e) |
| `bali-temple.jpg` | Bali card + gallery | [photo-1537996194471-e657df975ab4](https://images.unsplash.com/photo-1537996194471-e657df975ab4) |
| `bali-tanah-lot.jpg` | Bali banner | [photo-1518548419970-58e3b4079ab2](https://images.unsplash.com/photo-1518548419970-58e3b4079ab2) |
| `bali-rice-terraces.jpg` | Bali gallery | [photo-1555400038-63f5ba517a47](https://images.unsplash.com/photo-1555400038-63f5ba517a47) |
| `bali-nusa-penida.jpg` | Bali gallery | [photo-1573790387438-4da905039392](https://images.unsplash.com/photo-1573790387438-4da905039392) |
| `kerala-houseboat.jpg` | Kerala card + gallery | [photo-1602216056096-3b40cc0c9944](https://images.unsplash.com/photo-1602216056096-3b40cc0c9944) |
| `kerala-houseboat-wide.jpg` | Kerala banner | [photo-1593693411515-c20261bcad6e](https://images.unsplash.com/photo-1593693411515-c20261bcad6e) |
| `kerala-tea-hills.jpg` | Kerala gallery | [photo-1580818135730-ebd11086660b](https://images.unsplash.com/photo-1580818135730-ebd11086660b) |
| `kerala-canoe.jpg` | Kerala gallery | [photo-1590050752117-238cb0fb12b1](https://images.unsplash.com/photo-1590050752117-238cb0fb12b1) |
| `ladakh-road.jpg` | Ladakh card + gallery | [photo-1581793745862-99fde7fa73d2](https://images.unsplash.com/photo-1581793745862-99fde7fa73d2) |
| `rajasthan-jaipur.jpg` | Rajasthan card | [photo-1477587458883-47145ed94245](https://images.unsplash.com/photo-1477587458883-47145ed94245) |
| `amritsar-golden-temple.jpg` | Amritsar card | [photo-1514222134-b57cbb8ce073](https://images.unsplash.com/photo-1514222134-b57cbb8ce073) |
| `thailand-krabi.jpg` | Thailand card | [photo-1552465011-b4e21bf6e79a](https://images.unsplash.com/photo-1552465011-b4e21bf6e79a) |
| `vietnam-halong.jpg` | Vietnam card | [photo-1528127269322-539801943592](https://images.unsplash.com/photo-1528127269322-539801943592) |
| `maldives-villas.jpg` | Maldives card | [photo-1514282401047-d79a71a590e8](https://images.unsplash.com/photo-1514282401047-d79a71a590e8) |
| `travel-planning.jpg` | Home "How it works" | [photo-1488646953014-85cb44e25828](https://images.unsplash.com/photo-1488646953014-85cb44e25828) |
| `banner-lake-boat.jpg` | Destinations banner | [photo-1476514525535-07fb3b4ae5f1](https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1) |
| `banner-open-road.jpg` | Packages banner | [photo-1500530855697-b586d89ba3ee](https://images.unsplash.com/photo-1500530855697-b586d89ba3ee) |
| `about-balloons.jpg` | About banner | [photo-1530789253388-582c481c54b0](https://images.unsplash.com/photo-1530789253388-582c481c54b0) |
| `about-team.jpg` | About page | [photo-1522202176988-66273c2fd55f](https://images.unsplash.com/photo-1522202176988-66273c2fd55f) |

**Wikimedia Commons photos** (Ladakh) are used under Creative Commons licences. They were resized and compressed. Credits are also shown on the photos themselves.

| File | Used for | Author | Licence | Source |
|---|---|---|---|---|
| `ladakh-pangong.jpg` | Ladakh banner | Alosh Bennett | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [Clairvoyant (4109608716).jpg](https://commons.wikimedia.org/wiki/File:Clairvoyant_(4109608716).jpg) |
| `ladakh-thiksey.jpg` | Ladakh gallery | Jessie Hey | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [Jessie Hey Flowers in Thiksey Monastery.jpg](https://commons.wikimedia.org/wiki/File:Jessie_Hey_Flowers_in_Thiksey_Monastery.jpg) |
| `ladakh-cham-dance.jpg` | Ladakh gallery | Dr. Ondřej Havelka | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | [Buddhist monks dancing the Cham...](https://commons.wikimedia.org/wiki/File:Buddhist_monks_dancing_the_Cham_in_the_Himalayan_monastery_of_Lamayuru.jpg) |

---

Built by **Neeraj Nagala** as Portfolio Project 1.
