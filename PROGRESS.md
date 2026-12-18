# Project Progress Log: Wanderlust (Portfolio Project 1)

> **Read this first when coming back to the project.** It records what's done, what's next, every decision made so far, and how to pick up where we left off.
> Updated at the end of every phase (and whenever a decision is made).

**Last updated:** 2026-12-18
**Current status:** All 7 phases ✅ complete, tested by the owner and pushed. Checkpoint branch `v1-live` created. Deployed on Render and verified live. **Project complete.**
**GitHub (public):** https://github.com/neerajnagala40-Hash/Portfolio-Project-1
**Live site:** https://wanderlust-portfolio-project-1.onrender.com

---

## Phase checklist

| # | Phase | Status | Date |
|---|---|---|---|
| 1 | Design system in CSS + Gulp pipeline + README/guide started | ✅ Done | 2026-12-18 |
| 2 | Home page + shared header/footer (+ first stock photos) | ✅ Done | 2026-12-18 |
| 3 | Destinations page + 3 detail pages (Bali, Kerala, Ladakh) | ✅ Done (local commit) | 2026-12-18 |
| 4 | Packages, About, Contact/Booking form (+ Bootstrap modal) | ✅ Done (local commit) | 2026-12-18 |
| 5 | Responsiveness + accessibility pass (360/768/1024/1440, Lighthouse ≥ 90) | ✅ Done (local commit): Lighthouse 100/100/100/100 on all pages | 2026-12-18 |
| 6 | Deploy to Render as a static site from `dist/` | ✅ Live: https://wanderlust-portfolio-project-1.onrender.com | 2026-12-18 |
| 7 | README (screenshots, live link) + INTERVIEW_GUIDE completed (all relevant Qs, each rated /5) | ✅ Done | 2026-12-18 |

---

## Decisions made (and who decided)

| Decision | Choice | Decided |
|---|---|---|
| Shared header/footer | **Copied by hand** into every page (no Gulp include plugin), staying within course tools | User, 2026-12-18 |
| Bootstrap | **Installed via npm**, copied into `dist/vendor/bootstrap/` by Gulp (no CDN) | User, 2026-12-18 |
| Photos | **Free stock photos** (Unsplash / Pexels), credited in README | User, 2026-12-18 |
| Interview guide | Keep 11 sections, but **adapted to front-end** (no DB/API/DSA padding; sections 3/4/7 cover layout system, HTML/forms, under-the-hood concepts) | User, 2026-12-18 |
| Git identity | Name "Neeraj Nagala", GitHub **noreply** email | User, 2026-12-18 |
| Repo | Named `Portfolio-Project-1`, **public** | User, 2026-12-18 |
| Gulpfile format | `gulpfile.mjs` (gulp-imagemin v9 is ESM-only) | Technical necessity |
| Fonts | System font stacks (no Google Fonts) | Claude, for speed and privacy |
| Photo source | 5 Unsplash photos, sized via Unsplash URL parameters (1920×1080 hero, 1200×900 others) | Claude, 2026-12-18 (Pexels/Unsplash pages block automated credit lookups) |
| Testimonial carousel | Manual only, **no auto-play** (WCAG 2.2.2) | Claude, 2026-12-18 |
| Icons | Inline SVG, no icon library | Claude, 2026-12-18 |
| Browser testing method | Headless Chrome screenshots; pages loaded in exact-width iframes for 360/768/1024 (headless has a ~500px minimum window) | Claude, 2026-12-18 (Chrome extension wasn't connected) |
| Interview questions | **No fixed count**: add every genuinely relevant question; rate each one's complexity 1–5 | User, 2026-12-18 |
| Push timing | Commit each phase locally; push only after the owner tests the finished site | User, 2026-12-18 |
| Autonomy | Claude completes Phases 3–7 without stopping, asking only when the owner is needed | User, 2026-12-18 |
| Ladakh photos | Wikimedia Commons, CC BY only (no Unsplash Ladakh photo could be checked) | Claude, 2026-12-18 (flagged to owner) |
| Destinations | 8 destinations in 3 regions; only Bali/Kerala/Ladakh have detail pages, the rest link to the booking form ("Enquire") | Claude, 2026-12-18 |
| Itinerary | Native `<details>`, not Bootstrap accordion | Claude, 2026-12-18 |
| Booking links | Pass `?trip=...&package=...` to `contact.html` for the form to pre-fill | Claude, 2026-12-18 |
| Custom JS | One file, `src/js/booking.js`, loaded only on contact.html | Claude, 2026-12-18 |
| Team photos | Initials avatars (team is fictional) | Claude, 2026-12-18 |
| Responsive images | Each photo has a smaller copy (960/600/500px) via `srcset`/`sizes` | Claude, 2026-12-18 (Lighthouse) |
| Focus ring | One rule + `--focus-ring` custom property, overriding Bootstrap's component focus glows | Claude, 2026-12-18 |
| Lighthouse | Run with `npx lighthouse` as a one-off testing tool, not added to the project | Claude, 2026-12-18 |
| Render settings | Static Site; build `npm ci --include=dev && npm run build`; publish `dist`; Node 22 via `.node-version` | Claude, 2026-12-18 |
| 404 page | `src/404.html` with root-absolute paths (Render serves it for any missing URL) | Claude, 2026-12-18 |
| Version checkpoint | Branch `v1-live` on GitHub = the final, live v1 (same commit as `main` at completion). Keep it untouched; new work goes on `main` | User, 2026-12-18 |
| Photo credits | Source links only; photographer names not needed | User, 2026-12-18 |
| npm audit warnings (37) | Accepted and documented. All are in gulp-imagemin's dev-only build tools; the forced fix is a breaking downgrade | Claude, documented in guide §8 |

---

## What exists right now

| File | What it is |
|---|---|
| `src/css/style.css` | Sections 1–8: design system. 9–14: Home components. 15–20: page banner, region nav, detail layout, itinerary, gallery, price tiers |
| `src/index.html` | **Home page**: sticky navbar, hero, stats strip, 3 featured destination cards, "Why Wanderlust" features, "How it works" steps, testimonials carousel, CTA banner, footer |
| `src/pages/style-guide.html` | Visual preview of the design system, now with the shared header/footer and real photos |
| `src/pages/destinations.html` | 8 destinations in 3 regions with sticky jump links |
| `src/pages/bali.html`, `kerala.html`, `ladakh.html` | Detail pages: banner + breadcrumb, overview, highlights, day-by-day itinerary, sticky "at a glance" box, gallery, 3 price tiers |
| `src/images/` | 23 photos (20 Unsplash, 3 Wikimedia Commons); full list in README Credits |
| `src/pages/packages.html` | 3 tiers, comparison table, prices-by-destination table, FAQ |
| `src/pages/about.html` | Story, stats, values, team (initials), timeline |
| `src/pages/contact.html` | Booking form (HTML5 validation) + contact details + confirmation modal |
| `src/js/booking.js` | Pre-fill from URL, min date, character counter, validation + modal (only custom JS) |
| `gulpfile.mjs` | Build: `clean` → parallel(`html`, `css`, `js`, `images`, `vendor`); default task also watches |
| `README.md` | Recruiter-facing: live link, screenshots, tech stack, how to run |
| `INTERVIEW_GUIDE.md` | 11 adapted sections, Phases 1–4 content, 60 Q&As (each rated for complexity out of 5), 21 challenges logged |
| `PROGRESS.md` | This file |
| `CLAUDE.md` | Standing rules for the AI assistant (auto-read each session) |
| `TESTING.md` | Manual checklist for every feature (owner's final check) |
| `docs/screenshots/` | 7 README screenshots (desktop + phone) |
| `src/404.html` | Custom page-not-found (root-absolute paths) |

---

## How to resume

```bash
cd "Portfolio Project 1"
npm install      # only needed on a fresh computer/clone
npm start        # builds into dist/ and watches for changes (Ctrl + C to stop)
```

Open `dist/index.html` in the browser (style guide: `dist/pages/style-guide.html`, also linked in the footer).

To continue with Claude Code: open it **inside the Portfolio Project 1 folder** and say *"Read PROGRESS.md and continue with the next phase."*

---

## Session log

### 2026-12-18: Session 1
- Read the course summary + interview checklist PDFs; cross-checked the brief against the course (~90% in-course; HTML/CSS details, Render *static* site and Lighthouse are the small stretch).
- Agreed decisions above.
- Built Phase 1: design system, style guide page, Gulp pipeline (tested: images compressed and still valid).
- Browser-tested at 1440px and 360px; fixed the tag-stretching bug.
- Renamed folder `Project 1` → `Portfolio Project 1`; created the public GitHub repo and pushed.
- Added this progress log and `CLAUDE.md`.

### 2026-12-18: Session 2 (Phase 2)
- Chose and downloaded 5 Unsplash photos (checked each one visually); imagemin saves ~40%.
- Built the Home page and the shared header/footer; copied header/footer into the style guide with `../` paths.
- Tested at 360/768/1024/1440. Fixed: heading orphan word (`text-wrap: balance`); hero invisible with reduced motion (delays not zeroed).
- Interview guide: Phase 2 sections, challenges #5–7, Q16–Q25.

### 2026-12-18: Session 2 (Phase 3)
- Owner asked for autonomous completion of Phases 3–7 with local commits only.
- Photos: 15 more from Unsplash (checked on contact sheets); Ladakh from Wikimedia Commons (CC BY) with exact credits.
- Built Destinations + Bali/Kerala/Ladakh pages. Fixed: Commons 330px thumbnails, stretched single card, removed an `!important`.

### 2026-12-18: Session 2 (Phase 4)
- Built Packages, About, Contact + booking.js. Automated browser test of the form: 22/22 checks pass (prefill, validation, XSS, modal focus, reset).
- Fixed: radio-group error not showing, validation colour contrast, focus return after modal, phone tables.

### 2026-12-18: Session 2 (Phase 5)
- 36 page × width checks; Lighthouse all pages 100/100/100/100 (mobile, gzip); keyboard-only test; heading order.
- Fixed: eyebrow contrast, carousel dot size, favicon 404, responsive images, Bootstrap focus override, faint form borders.

### 2026-12-18: Session 2 (Phase 6)
- Added 404 page and `.node-version`; rehearsed Render's build from a fresh clone (OK, ~15 s). Linux build of imagemin not verifiable locally (no Docker): check the first Render log.

### 2026-12-18: Session 2 (Phase 7)
- README finalised (screenshots, highlights, pages, Render settings); TESTING.md written; interview guide: 60 rated questions, 21 challenges.
- Final regression: fresh build, 0 broken links, 36 layout checks, 22 form checks, keyboard checks, Lighthouse 100s.

### 2026-12-18: Session 2 (release)
- Owner tested the site with TESTING.md: approved. Pushed 6 commits to `main`; created and pushed branch `v1-live` as the v1 checkpoint.

### 2026-12-18: Session 2 (live)
- Render Static Site created by the owner; first Linux build succeeded. Live at https://wanderlust-portfolio-project-1.onrender.com. Verified: pages 200, missing page 404, gzip on.

### 2026-12-18: Session 2 (close)
- Owner confirmed Project 1 complete. `v1-live` moved to the final `main` commit.

**Open items / reminders for next session**
- Header/footer source of truth = `src/index.html`. For a new page in `pages/`, copy the blocks between the `SHARED HEADER` / `SHARED FOOTER` comments, change `index.html` → `../index.html` and `pages/x.html` → `x.html`, and move `aria-current="page"` to that page's link.
- Tablet (768px): the 3 featured cards show as 2 + 1. Kept (common pattern); listed in guide §9.
