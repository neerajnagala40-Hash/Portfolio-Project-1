# Interview Guide: Wanderlust (Portfolio Project 1)

> The code shows **what** exists. This guide records **why**, what was left out, and the trade-offs, so every decision can be explained in an interview.
> Written **alongside** the code. Each section grows phase by phase.

**Progress:** Phase 1 ✅ · Phase 2 ✅ · Phase 3 ✅ · Phase 4 ✅ · Phase 5 ✅ · Phase 6 ✅ · Phase 7 ✅

> **Adapted for a front-end project.** This site has no server, database or API, so sections 3, 4 and 7 cover what this project actually has: the layout/styling system, the HTML structure and forms, and the computer-science ideas underneath HTML/CSS/Gulp.

---

## 1. Overview

**What it is:** Wanderlust is a fictional travel agency website. It's a multi-page static site (Home, Destinations, three Destination detail pages, Packages, About, Contact/Booking).

**Who it's for:**
- *Visitors:* people planning a trip who want to browse destinations, compare packages and send a booking request.
- *Recruiters/interviewers:* proof of strong HTML/CSS fundamentals, accessibility awareness and a professional build/deploy workflow, with **no JavaScript framework** doing the heavy lifting.

**Main user flows:**
1. Home → featured destination → destination detail page → "Book this trip" → Booking form → confirmation modal
2. Home → Packages → compare tiers → Booking form (package pre-chosen in a dropdown)
3. Any page → Destinations → jump to a region section → detail page
4. Destinations → a "Tailor-made" trip → **Enquire** → booking form with that destination pre-selected
5. Any broken or old address → custom 404 page → back to Home or Destinations

**At a glance:** 9 pages + 404 · 47 optimised images · 1 stylesheet (~1,400 lines, 23 sections) · 1 small script (booking page only) · Lighthouse 100/100/100/100 on every page (mobile)

---

## 2. Architecture

**Shape of the project:** plain files, no server. The browser downloads HTML, CSS, images and the Bootstrap bundle and renders them.

```
 You edit           Gulp builds              Render serves         Visitor
┌────────┐   npx gulp build   ┌────────┐   static hosting   ┌──────────┐
│  src/  │ ─────────────────▶ │ dist/  │ ─────────────────▶ │ browser  │
└────────┘  copy HTML/CSS/JS  └────────┘   (CDN, HTTPS)     └──────────┘
            compress images
            copy Bootstrap from node_modules
```

**Folder structure**

| Path | Purpose |
|---|---|
| `src/index.html` | Home page (site entry point) |
| `src/404.html` | "Page not found", served by Render for any missing URL |
| `src/pages/` | All other pages; one HTML file per page |
| `src/css/style.css` | The whole design system + custom styles, in 8 labelled sections |
| `src/js/booking.js` | The only custom JavaScript: booking-form pre-fill, validation feedback, confirmation modal (loaded on contact.html only) |
| `src/images/` | Original photos (Gulp compresses them into `dist/images`) |
| `gulpfile.mjs` | Build pipeline: `clean` → (`html`, `css`, `js`, `images`, `vendor` in parallel) |
| `TESTING.md` | Manual checklist covering every feature |
| `docs/screenshots/` | Images used in the README |
| `dist/` | Generated output. **Not committed to Git**; Render builds it fresh on every deploy |

**CSS load order (cascade architecture):** `bootstrap.min.css` loads first, then `style.css`. With equal specificity the later rule wins, so our styles override Bootstrap without `!important`.

**How Bootstrap is integrated:** installed with npm (`node_modules/bootstrap`) and the two files we use (`bootstrap.min.css`, `bootstrap.bundle.min.js`) are copied by Gulp into `dist/vendor/bootstrap/`.

---

## 3. Layout and styling system (the "design system")

*(Replaces "Database design". The CSS custom properties are this project's equivalent of a schema: the single source of truth every page reads from.)*

### Design tokens (`:root` in `style.css`)
| Token group | Examples | Why |
|---|---|---|
| Colours | `--color-primary` (teal), `--color-accent` (sunset orange), `--color-sand` | Change the brand in one place. Each text colour was chosen to pass **WCAG AA contrast (≥ 4.5:1)**: white on primary ≈ 7.7:1, white on accent ≈ 5.0:1 |
| Type scale | `--text-sm` … `--text-4xl` | Consistent sizes; large headings use `clamp()` so they scale smoothly with screen width |
| Spacing scale | `--space-1` (4px) … `--space-24` (96px) | Every gap is a multiple of 4px, so the layout has a visible rhythm and no "magic numbers" |
| Radius / shadow / motion | `--radius-md`, `--shadow-md`, `--speed-normal` | Cards, buttons and animations feel like one family |

### Bootstrap bridged to our tokens
Our tokens are assigned to Bootstrap's own variables (`--bs-body-bg`, `--bs-body-color`, `--bs-link-color-rgb`). Bootstrap components (navbar, modal, carousel) automatically pick up our brand.

Our buttons (`.btn-brand`, `.btn-accent`, `.btn-outline-brand`) reuse Bootstrap's `.btn` and only set its `--bs-btn-*` variables. We keep Bootstrap's focus, disabled and size behaviour for free.

### Grid vs Flexbox: the rule we follow
- **CSS Grid** = two-dimensional page layouts (rows *and* columns): the card grid, page sections, gallery.
- **Flexbox** = one-dimensional component internals: button rows, card body (image → text → footer), nav links.

**Key Grid technique:** `grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr))`. The browser fits as many ≥280px columns as possible, giving 1 column on phones and 3–4 on desktop with **zero media queries**. The `min(280px, 100%)` stops overflow on screens narrower than 280px.

### Responsive strategy: mobile-first
Base styles target phones (360px). `@media (min-width: 768px / 1024px / 1440px)` *adds* to them. Phones load the fewest rules, and the layout grows rather than being squeezed.

### Components built in Phase 1
`.container-wl`, `.section`, `.card-grid`, `.flex-row`, `.btn-*`, `.wl-card` (+ `__media`, `__body`, `__footer`), `.tag`, `.price`, `.eyebrow`, `.skip-link`, `.animate-fade-up`.

### Components added in Phase 2 (Home page)
| Component | Technique worth mentioning |
|---|---|
| `.site-header` (Bootstrap navbar) | `position: sticky` keeps the menu on screen; restyled only through `--bs-navbar-*` variables; current page styled with the `[aria-current="page"]` selector |
| `.hero` | Real `<img>` with `object-fit: cover` plus a `::after` gradient overlay for text contrast; `min-height: min(85vh, 720px)` so it fills phones but never gets absurdly tall on big monitors |
| `.stats` | A `<dl>` laid out with Grid: 2×2 on phones, 1×4 from 768px |
| `.feature-grid` | Same `auto-fit/minmax` trick as the cards; inline SVG icons coloured with `currentColor` |
| `.split` | One column on phones, `grid-template-columns: 1fr 1fr` from 768px |
| `.steps` | A plain `<ol>` with numbered circles drawn by a **CSS counter** (`counter-reset` / `counter-increment` / `content: counter(step)`) |
| `.testimonials` | Bootstrap carousel, restyled: arrows and dots moved into one row under the quote, 44px round buttons |
| `.cta-banner`, `.site-footer` | Flexbox with `flex-wrap` (banner), `auto-fit` Grid (footer columns) |

### Components added in Phase 3 (Destinations + detail pages)
| Component | Technique worth mentioning |
|---|---|
| `.page-banner` | Shorter version of the hero (same photo + overlay idea); `clamp(260px, 42vh, 420px)` height |
| Breadcrumb | Bootstrap's breadcrumb inside `<nav aria-label="Breadcrumb">`, recoloured through `--bs-breadcrumb-*` variables; last item has `aria-current="page"` |
| `.region-nav` | Sticky row of in-page anchor links (`#india`); `overflow-x: auto` so chips scroll sideways on phones; target sections use `scroll-margin-top` to clear **two** sticky bars |
| `.detail-layout` + `.glance` | Grid `2fr 1fr` from 1024px; the "Trip at a glance" `<aside>` is `position: sticky` beside the itinerary |
| `.check-list` | Tick marks drawn with CSS borders on a rotated `::before` (no icon files) |
| `.itinerary` / `.day` | Native `<details>`/`<summary>`; default marker hidden, custom +/− drawn with `::after` and `[open]` |
| `.gallery` | `grid-template-areas` ("big a" / "big b"), rearranged per breakpoint; captions with credits overlaid on a gradient |
| `.tier-grid` / `.tier` | Featured tier with a badge positioned with `translate(-50%, -50%)`; buttons aligned with `margin-top: auto` |

### Components added in Phase 4 (Packages, About, Contact)
| Component | Technique worth mentioning |
|---|---|
| `.compare-table` | Real `<table>` with `<caption>`, `<th scope>`; Standard column tinted with `td:nth-child(3)`; inside `.table-responsive` so it scrolls sideways on phones, with a **sticky first column** and a swipe hint shown only below 768px |
| `.team-card` | Initials avatars instead of stock portraits (the team is fictional) |
| `.timeline` | `<ol>` with the line drawn by `border-left` and dots by `::before`, centred with `calc()` |
| `.booking-form` | Two-column `.form-grid` from 768px; package radios as selectable boxes styled with `:has(:checked)`; darker validation colours via `--bs-form-invalid-color` |
| Confirmation modal | Bootstrap modal (focus trap, Esc to close), filled by `booking.js` |

Global addition: `text-wrap: balance` on headings, which evens out line lengths (no single orphan word on the last line).

Naming follows a light **BEM-style** convention (`block__element`, `block--modifier`). You can tell from the class name which component a piece belongs to.

---

## 4. HTML structure and forms

*(Replaces "API reference". The page structure and the form are this site's "interface".)*

- **Every page** starts with `<!DOCTYPE html>`, `lang="en"` (screen readers pick the right pronunciation), and the `viewport` meta tag (without it phones zoom out to ~980px and media queries never fire).
- **Landmarks:** `header`, `nav`, `main`, `footer`, `section` with `aria-labelledby` pointing at its heading.
- **Skip link:** the first focusable element; it jumps keyboard users past the navigation.
- **Header and footer are copied by hand** into every page between `SHARED HEADER` / `SHARED FOOTER` comments. Pages inside `pages/` use `../` paths; only `aria-current="page"` moves between pages.
- **Navigation:** the main menu is a `<nav aria-label="Main navigation">`; the footer has two more `<nav>`s with their own labels so screen-reader users can tell them apart.
- **Meaningful link text:** card buttons read "Details" visually but include `<span class="visually-hidden"> about Bali</span>`, because a screen reader's links list would otherwise show three identical "Details".
- **Images:** every `<img>` has descriptive `alt`, explicit `width`/`height` (prevents layout shift), and `loading="lazy"` when below the fold. The hero image is instead preloaded with `<link rel="preload">` and `fetchpriority="high"`, since it is the Largest Contentful Paint element.
- **Semantic choices on the Home page:** stats in a `<dl>` (term + description pairs), steps in an `<ol>` (order matters), reviews as `<figure>` + `<blockquote>` + `<figcaption>`, contact details in `<address>` with `tel:` / `mailto:` links.
- **Breadcrumbs** use an ordered list (`<ol>`): the order of the trail is meaningful.
- **Detail pages** use `<aside>` for the "Trip at a glance" box and a `<dl>` for its label/value pairs.
- **Itinerary days** are `<details>` elements: the browser makes them keyboard- and screen-reader-accessible (announced as "collapsed/expanded"), and in Chrome, find-in-page can even open a closed day to reveal a match.
- **Gallery** photos are `<figure>` + `<figcaption>`, and the caption carries the photo credit.
- **Booking links** carry data in the URL query string (`contact.html?trip=bali&package=standard`); the booking form reads it in Phase 4.
### The booking form (contact.html)
| Field | HTML5 rules | Why |
|---|---|---|
| Full name | `required minlength="2" maxlength="80" autocomplete="name"` | Autocomplete lets browsers fill it in |
| Email | `type="email" required` | Browser checks the format and shows an email keyboard on phones |
| Phone (optional) | `type="tel" pattern="(\+91[\s\-]?)?[6-9][0-9]{4}[\s\-]?[0-9]{5}"` | Indian mobile numbers, with or without +91 and one space |
| Destination | `<select required>` with an empty first option | The empty option makes "not chosen yet" invalid |
| Start date | `type="date" required`, `min` set to today by JS | Calendar picker on every device; no past dates |
| Travellers | `type="number" min="1" max="12" inputmode="numeric"` | Matches the 12-person group limit |
| Package | 3 radios in a `<fieldset>` + `<legend>`, `required` | The legend gives every option its context for screen readers |
| Message | `<textarea maxlength="500">` + live counter (`aria-live="polite"`) | Counter is announced without interrupting typing |
| Consent | `type="checkbox" required` | Explicit permission to reply |

- Every field has a visible `<label for>`; every error message is linked with `aria-describedby`; invalid fields get `aria-invalid="true"`.
- `novalidate` on the form turns off the browser's inconsistent pop-up bubbles; the rules still run through `checkValidity()`, and Bootstrap's styled messages appear instead.
- **How data flows:** detail page link `contact.html?trip=bali&package=standard` → `URLSearchParams` reads it → values are accepted only if they match a real option → summary shown in the modal with `textContent`.

---

## 5. Technical decisions

| Decision | Alternatives considered | Why this one |
|---|---|---|
| Pure HTML/CSS + Bootstrap | React, a JS framework | The project's purpose is to prove HTML/CSS fundamentals; a static brochure site has no state that needs a framework |
| Bootstrap installed via **npm** and copied by Gulp | Bootstrap from a CDN link | Version locked in `package.json`; site doesn't depend on a third-party CDN being up; shows the build pipeline doing real work |
| Header/footer **copied by hand** on every page | A Gulp include plugin (e.g. gulp-file-include) | Stays within course-learned tools; with ~9 pages the duplication is manageable. Trade-off recorded in §9 |
| **One** `style.css` with 8 labelled sections | Multiple files joined with `@import` | Each `@import` is an extra render-blocking request; no bundler to merge them |
| Custom `.wl-card` instead of Bootstrap `.card` | Override Bootstrap's card | Hover lift, image zoom and equal-height layout would need more overrides than writing it from scratch |
| **System font stacks** | Google Fonts | Zero extra downloads or third-party requests; text renders instantly |
| `clamp()` for heading sizes | Separate font sizes per breakpoint | Smooth scaling, fewer media queries |
| `gulpfile.mjs` (ES module) | `gulpfile.js` with `require` | gulp-imagemin v9 is ESM-only; `.mjs` makes just this file an ES module |
| Delete `dist/` with Node's built-in `fs.rm` | The `del` npm package | Node core already does it; one less dependency |
| Hero photo as an `<img>` + overlay | CSS `background-image` | Can have alt text, width/height and `fetchpriority`; the browser discovers it earlier |
| `<details>`/`<summary>` for the itinerary | Bootstrap accordion | Works with zero JS, accessible by default, less markup; Bootstrap's accordion needs its JS plugin and extra ARIA wiring |
| In-page anchor links for regions | A JavaScript filter that hides cards | No JS, works with JS disabled, every region has a shareable URL (`destinations.html#india`) |
| Ladakh photos from **Wikimedia Commons** (CC BY) | Unsplash only | No Unsplash Ladakh photo could be found and checked (Unsplash blocks automated lookups). Commons' API returns the exact author and licence, so the credit is guaranteed correct. Only CC BY licences (credit required, no share-alike) were used |
| One small script (`booking.js`), only on contact.html | A site-wide `main.js` | The other pages need no JS beyond Bootstrap's bundle, so they don't download or run any |
| `novalidate` + `checkValidity()` + Bootstrap styles | The browser's default validation bubbles | Bubbles look different in every browser, vanish quickly and can't be styled; ours stay visible under each field |
| Confirmation in a Bootstrap modal | Redirect to a "thank you" page | No server to redirect from; the modal gives instant feedback and keeps the visitor's place |
| `textContent` for the summary | `innerHTML` | Prevents XSS: typed text is never parsed as HTML |
| Initials avatars for the team | Stock photos of people | The team is fictional; presenting real people's photos as staff would mislead |
| Testimonial carousel **does not auto-play** | Bootstrap's default `data-bs-ride="carousel"` | Moving content is hard to read and fails WCAG 2.2.2 (Pause, Stop, Hide) without a pause control |
| Inline SVG icons | Font Awesome / an icon font | No extra download; icons inherit text colour via `currentColor` |
| Stock photos from Unsplash, cropped by URL parameters | Download originals and resize locally | Gets the right size (1920×1080 hero, 1200×900 cards) without an extra image tool; Gulp then compresses them a further ~40% |
| `dist/` in `.gitignore` | Commit the built files | Generated files in Git cause noisy diffs and drift; Render rebuilds from source |

---

## 6. What we didn't use and why

| Not used | Why |
|---|---|
| React / any JS framework | No dynamic state to manage; would add a JS bundle that the content doesn't need, and hide the HTML/CSS skills this project exists to show |
| Sass / Tailwind | Not in the course. CSS custom properties now cover Sass's main benefit (variables), and they can even change at runtime |
| TypeScript, Webpack, Babel | There's almost no JavaScript to type or bundle |
| A backend (Express) / database | Brochure site; the booking form shows a confirmation only. A real backend (Express + Nodemailer) is a natural later project |
| GitHub Pages | Not practised in the course; Render was |
| Web fonts (Google Fonts) | Performance and privacy; system fonts look good and load instantly |
| jQuery | Bootstrap 5 no longer needs it |
| Icon library (Font Awesome, Bootstrap Icons) | Four icons don't justify a whole icon font; inline SVG is lighter |

---

## 7. Under-the-hood concepts (CS in a front-end project)

*(Replaces "DSA". Only genuine concepts, no invented algorithms.)*

| Concept | Where it shows up | Explanation |
|---|---|---|
| **Tree (DOM)** | Every HTML page | The browser parses HTML into a tree of nodes. Nesting `main > section > article` is building that tree; screen readers walk it to announce landmarks |
| **Right-to-left selector matching** | `style.css`, e.g. `.wl-card:hover .wl-card__media img` | Browsers match the rightmost part (`img`) first, then walk *up* the tree checking ancestors. That's why short, class-based selectors are faster and easier to maintain than deep descendant chains |
| **Cascade = ordered comparison** | Bootstrap → `style.css` | Conflicts are resolved by origin/importance → specificity → source order, like sorting rules by a multi-part key |
| **Task graph (dependency ordering)** | `gulpfile.mjs` | `series(clean, parallel(...))`: `clean` must finish before the copy tasks, which are independent and run concurrently. It's a small dependency graph executed in topological order |
| **Glob pattern matching** | `src/**/*.{jpg,png,...}` | `**` matches any depth of folders; `{a,b}` is alternation, similar to regular expressions |

---

## 8. Accessibility, testing and deployment

**Done in Phase 1**
- Colour tokens chosen to meet WCAG AA contrast.
- `:focus-visible` outline (3px accent) on every focusable element; never removed without replacement.
- Skip link component.
- `prefers-reduced-motion: reduce` switches off animations, transitions and smooth scrolling.
- Cards lift on `:focus-within` too, so keyboard users get the same feedback as mouse users.
- Build verified: `npx gulp build` produced a valid `dist/`; a test PNG compressed by 99.7% and a JPG by 54%, both still valid images afterwards.

**Done in Phase 2**
- Home page screenshotted with headless Chrome at **360, 768, 1024 and 1440px**. No horizontal scrolling; menu collapses to a hamburger below 992px; stats go 2×2 → 1×4; split section stacks on phones.
- Tested with `--force-prefers-reduced-motion`: found and fixed a bug where the hero text stayed invisible (Challenge #5).
- White focus ring on dark sections (hero, stats, banner, footer), because the orange ring is below WCAG's 3:1 for focus indicators on dark teal.
- Build verified: 5 photos compressed by 39.8% in total (540 kB saved); every CSS/JS/image URL returns 200 from a local server.

**Done in Phase 5 (quality pass)**
- **Layout:** all 9 pages checked automatically at 360, 768, 1024 and 1440px (36 combinations) for sideways scrolling and broken images: 0 problems. Key pages screenshotted at each width and reviewed by eye.
- **Lighthouse (mobile, served with gzip like Render):** every page scores **100 performance / 100 accessibility / 100 best practices / 100 SEO**. LCP about 1.5 s, CLS 0.
  - First run (no compression, full-size photos): performance 74–88, accessibility 93–100, best practices 96. Fixes are listed in Challenges #15–#20.
- **Keyboard-only test:** first Tab reaches the skip link, which becomes visible and jumps into `<main>`; the mobile menu opens with Enter (`aria-expanded` flips to true); carousel moves with Enter and never auto-advances; itinerary days open with Space and close with Enter; a visible 3px focus ring appears on every control.
- **Structure:** each page has exactly one `<h1>` and no skipped heading levels.
- **Form:** 22 automated checks (pre-fill, every validation rule, XSS-safe summary, modal focus trap and focus return, reset, tampered URLs).
- **Responsive images:** every photo has a smaller copy (960px banners, 600px cards) offered through `srcset`/`sizes`; the preload hints use `imagesrcset`, so phones download roughly a quarter of the bytes.

**Deployment (Phase 6)**
- **Render Static Site.** Build command `npm ci --include=dev && npm run build`, publish directory `dist`, Node 22 pinned in `.node-version`. Render rebuilds and redeploys on every push to `main`, serves over HTTPS from a CDN, and compresses text files.
- **Why `npm ci`:** it installs exactly what `package-lock.json` records, so the server builds with the same versions I tested. `--include=dev` because Gulp and gulp-imagemin are devDependencies, which production installs can skip.
- **Rehearsed before deploying:** fresh `git clone` → `npm ci --include=dev` → `npm run build` → 9 pages + 404 + 47 images in `dist/` (6.3 MB), in about 15 s.
- **Custom 404:** Render serves `/404.html` for any missing URL. It uses root-absolute paths (`/css/style.css`) so it stays styled at any depth (tested at `/pages/old-trip.html`).
- **Live:** https://wanderlust-portfolio-project-1.onrender.com. The first Linux build on Render succeeded, including gulp-imagemin's OS-specific compressors (verified only on macOS beforehand).

**Security notes**
- `npm audit` reports 37 warnings. All of them are inside **gulp-imagemin's image-tool installers** (the build-time helpers that download the image compressors). They are `devDependencies`: they run only on the developer's machine or the build server, and **none of that code ships to visitors' browsers**. `npm audit fix --force` would downgrade gulp-imagemin to v7 (a breaking change), so we accepted the warnings and documented them.

---

## 9. Known limitations and scaling

| Limitation | Impact | How I'd fix it at scale |
|---|---|---|
| Header/footer duplicated in every HTML file | Changing a nav link means editing ~9 files | Use a template system: a Gulp include step, EJS server-rendering, or a static site generator |
| Booking form has no backend | Requests aren't actually delivered (the page says so) | Express endpoint that **re-validates on the server** (client checks can be bypassed), then Nodemailer or MongoDB; add rate limiting and a honeypot field against spam |
| Nav links to Destinations/Packages/About/Contact/detail pages 404 for now | Only until Phases 3–4 build those pages | n/a |
| Non-featured destinations (Rajasthan, Amritsar, Thailand, Vietnam, Maldives) have no detail page | Their "Enquire" button goes straight to the booking form | Data-driven template (one detail page fed by JSON) |
| JPG only (with 2 sizes each) | Modern formats would be ~30% smaller still | Add WebP/AVIF versions with `<picture>`; needs an image-conversion step in the build |
| Tablet (768–1023px): 3 featured cards show as 2 + 1 | Slightly unbalanced row | A dedicated tablet layout (e.g. the third card spanning both columns horizontally) |
| Every destination page is hand-written HTML | 100 destinations = 100 files | Store destinations as data (JSON/MongoDB) and render one template per destination |

---

## 10. Challenges and fixes

| # | Problem | Cause | Fix |
|---|---|---|---|
| 1 | `require('gulp-imagemin')` can't work | gulp-imagemin v9 is published **only as an ES module** | Renamed the build file to `gulpfile.mjs` and used `import` |
| 2 | `npm install` reported 37 vulnerabilities | Old dependencies inside imagemin's binary-download helpers | Investigated: dev-only build tooling, not shipped to users. The forced fix is a breaking downgrade, so we documented the warnings and accepted them (see §8) |
| 3 | Gulp 5 can corrupt images | Gulp 5 reads files as UTF-8 text by default, which mangles binary JPG/PNG bytes | Prevented by passing `{ encoding: false }` to `src()` for images; verified the output files are valid images |
| 4 | Region tags ("Asia", "India") stretched across the whole card | The card body is a flex column, and flex children default to `align-items: stretch` | Added `align-self: flex-start` to `.tag` so it's only as wide as its text. Found while testing in the browser at 360px and 1440px |
| 5 | With "Reduce motion" turned on, the hero heading, text and buttons were **invisible** | The reduced-motion rule shortened animations to 0.01ms but kept their `animation-delay` (0.1–0.3s). With `animation-fill-mode: both`, an element holds its *starting* keyframe (`opacity: 0`) during the delay | Added `animation-delay: 0s !important` to the reduced-motion block. Found by screenshotting with Chrome's `--force-prefers-reduced-motion` flag |
| 6 | Headless Chrome screenshots at 360px came out cropped and wider than 360px | New headless Chrome enforces a minimum window width of about 500px, so the "360px" page was really laid out wider | Loaded the page inside an `<iframe>` exactly 360px (and 768/1024px) wide, which gives a true viewport width |
| 7 | Couldn't look up photographer names automatically | Unsplash and Pexels block automated requests with a bot check | Kept the source link for each photo in the README and listed the names as a manual to-do. The Unsplash License doesn't require credit, but crediting is good practice |
| 8 | Ladakh gallery photos came out **330px wide** instead of 1200–1920px | Wikimedia's thumbnail service rounds requested widths to standard steps, so my "replace 320px in the URL" rule never matched the real `330px` URL | Replaced the number with a pattern match (`/\d+px-/`) and checked the real pixel size of every downloaded image with `sips` |
| 9 | On the Destinations page, the **single Maldives card stretched across the whole row** | `repeat(auto-fit, minmax(280px, 1fr))` collapses empty columns and hands their space to the cards that exist; with one card, that card gets all of it | Capped cards inside region sections at `max-width: 26rem`. (Alternative: `auto-fill` keeps empty columns, but leaves a gap on rows of 3) |
| 10 | I first reached for `!important` to colour a card's meta line | A general rule (`.wl-card__body p`) was more specific than the new class | Removed `!important` and wrote `.wl-card__body .card-meta`, which wins by specificity. `!important` would make future overrides harder |
| 11 | The "Please choose a package" error never appeared | Bootstrap shows `.invalid-feedback` only when it is a **sibling after** the invalid input (`:invalid ~ .invalid-feedback`). For the radio group, the message sits after the whole group, not after an input | `.was-validated .package-choice:has(:invalid) .invalid-feedback { display: block; }`. Found by testing an empty submit |
| 12 | Bootstrap's default error red was borderline for contrast on our sand background | `#dc3545` is about 4.5:1 there, and its green is lower | Set `--bs-form-invalid-color: #b02a37` and `--bs-form-valid-color: #146c43` on the form |
| 13 | After closing the modal, keyboard focus was lost (it went back to the top of the page) | Bootstrap returns focus automatically only when the modal is opened by a `data-bs-toggle` button. Ours is opened from JavaScript | In the `hidden.bs.modal` handler, focus the submit button explicitly. Verified with an automated keyboard test (Esc → focus on submit) |
| 14 | On phones, the comparison tables showed only two columns and gave no clue there was more | `.table-responsive` scrolls sideways, but nothing tells the user | A "Swipe sideways" hint (phones only) plus a sticky first column, so row labels stay visible while scrolling |
| 15 | Lighthouse: orange "eyebrow" labels failed contrast on the pale-teal sections | `#b4531a` is 4.6:1 on sand but about 4.3:1 on `#e3f0f1` | `.section--tinted .eyebrow` uses the darker orange. The colour token was only checked against one background originally: check every background a token sits on |
| 16 | Lighthouse: carousel dots too small to tap | 10 × 10px buttons; WCAG 2.5.8 asks for at least 24 × 24px | Transparent 7px borders make the button 24px; `background-clip: padding-box` keeps the visible dot at 10px |
| 17 | Lighthouse "Best practices": a 404 error in the console on every page | No favicon, so the browser's automatic `/favicon.ico` request failed | Added a 235-byte SVG favicon and a `<link rel="icon">` on every page |
| 18 | Performance only 74–88 on mobile, LCP up to 5 s | (a) Phones downloaded the 1920px banners; (b) my local test server didn't compress files, unlike Render | Added 960px/600px copies with `srcset`/`sizes` and `imagesrcset` preloads; re-tested through a gzip server → 100 on every page, LCP ~1.5 s |
| 19 | Keyboard focus on nav links and buttons was a faint blue glow, not our ring | Bootstrap's `.nav-link:focus-visible` / `.btn:focus-visible` (class + pseudo-class) are more specific than our bare `:focus-visible`, and set `outline: 0` | Listed those components in our focus rule, and moved the ring colour into a `--focus-ring` custom property that dark sections set to white. Found by tabbing through the site and reading the computed styles |
| 20 | Form fields' borders were almost invisible | They used the decorative `--color-border` (~1.3:1); WCAG 1.4.11 asks for 3:1 for control outlines | Form controls get `#77838b` (~4:1) |
| 21 | Responsive copies of the Ladakh photos came back as error pages | Wikimedia now only serves certain thumbnail widths (e.g. 500, 960); 640 isn't one | Used 500px and 960px, and checked every file's real dimensions before using it |

---

## 11. Likely interview questions

*(Grows every phase. No fixed number: any question that is genuinely relevant to this project gets added.)*

**Question count by complexity:** 1/5: 0 · 2/5: 21 · 3/5: 30 · 4/5: 8 · 5/5: 1 · **Total: 60**

**Complexity rating** (how hard the question is to answer well in an interview):

| Rating | Meaning |
|---|---|
| 1/5 | Recall: a definition or a single fact |
| 2/5 | Explain a choice: what I did and why |
| 3/5 | Explain how it works, including a trade-off or an alternative |
| 4/5 | Deeper mechanics, browser internals, or a debugging story with cause → fix |
| 5/5 | Design under constraints: scaling, architecture, or weighing several competing trade-offs |

**Q1. Why did you build this without React?** · *Complexity: 2/5*
A static brochure site has no changing state for React to manage. Plain HTML/CSS loads faster (no JS bundle), works without JavaScript, and shows I understand the platform React sits on.

**Q2. What are CSS custom properties and why use them over Sass variables?** · *Complexity: 3/5*
They're variables native to CSS (`--color-primary: #0f5c63;`, read with `var(--color-primary)`). Unlike Sass variables, they exist in the browser at runtime: they cascade, can be changed in a media query, and can be read by Bootstrap's own variables. Sass variables vanish after compilation.

**Q3. When do you use Grid vs Flexbox?** · *Complexity: 2/5*
Grid for two-dimensional layouts where rows and columns both matter (card grids, page sections). Flexbox for one-dimensional alignment inside components (a row of buttons, stacking a card's image, text and footer).

**Q4. Explain `repeat(auto-fit, minmax(280px, 1fr))`.** · *Complexity: 3/5*
Create as many columns as fit. Each is at least 280px and they share leftover space equally (`1fr`). On a phone that's one column, on a laptop three or four, with no media queries. I wrap 280px in `min(280px, 100%)` so it can't overflow on very narrow screens.

**Q5. What does mobile-first mean in practice?** · *Complexity: 2/5*
Base CSS is written for the smallest screen, and `min-width` media queries add styles as space grows. Phones parse the fewest overrides, and it forces you to prioritise content.

**Q6. How did you customise Bootstrap without fighting it?** · *Complexity: 3/5*
Load our stylesheet after Bootstrap, and set Bootstrap's own CSS variables (`--bs-body-bg`, `--bs-btn-bg`, ...) to our tokens. No `!important` needed, and components like the modal inherit the brand automatically.

**Q7. Why install Bootstrap with npm rather than a CDN?** · *Complexity: 2/5*
The version is pinned in `package.json`, the site doesn't depend on a third-party server, and the build copies only the two files we use.

**Q8. What does your Gulp pipeline do?** · *Complexity: 3/5*
`build = series(cleanDist, parallel(copyHtml, copyCss, copyJs, optimiseImages, copyVendor))`. It deletes the old `dist/`, then at the same time copies HTML/CSS/JS, compresses images with imagemin and copies Bootstrap from `node_modules`. `npm start` also watches `src/` and rebuilds only what changed.

**Q9. What's the difference between `series` and `parallel` in Gulp?** · *Complexity: 2/5*
`series` runs tasks one after another (needed when one depends on another, like cleaning before copying). `parallel` runs independent tasks at the same time, which is faster.

**Q10. Why is your gulpfile `.mjs`?** · *Complexity: 3/5*
gulp-imagemin v9 only ships as an ES module, so it must be `import`ed. The `.mjs` extension tells Node this one file is an ES module without converting the whole project.

**Q11. How does your site respect users who are sensitive to motion?** · *Complexity: 2/5*
A `@media (prefers-reduced-motion: reduce)` block sets animation and transition durations to near-zero and turns off smooth scrolling. It reads the user's operating-system setting.

**Q12. Why `:focus-visible` instead of `:focus`?** · *Complexity: 2/5*
`:focus-visible` shows the outline when the browser decides focus should be visible (keyboard navigation) but not after a mouse click. Keyboard users always see where they are without distracting mouse users.

**Q13. Why do your cards use `aspect-ratio` on the image box?** · *Complexity: 3/5*
It reserves the image's space before the photo downloads, so content below doesn't jump. That reduces layout shift (CLS, a Core Web Vital).

**Q14. How did you make sure your colours are accessible?** · *Complexity: 2/5*
I picked text/background pairs that meet WCAG AA's 4.5:1 contrast ratio for normal text and noted the ratio next to each token. Phase 5 confirms them with Lighthouse.

**Q15. Why is `dist/` not in Git?** · *Complexity: 2/5*
It's generated output. Committing it causes noisy diffs and risks `dist` going out of sync with `src`. Render runs the build itself from source.

**Q16. How did you share the header and footer across pages without a framework?** · *Complexity: 3/5*
I copied them by hand, between clearly marked comments, into every page. Only `aria-current` and the `../` prefix change. It's simple and needs no extra tools. The cost is that a nav change means editing every page. At a larger scale I'd use a template include step or server-side rendering (see §9).

**Q17. What does `aria-current="page"` do, and why style with it?** · *Complexity: 2/5*
It tells screen readers "this link is the page you're on". I select on it in CSS (`.nav-link[aria-current="page"]`) instead of adding an `active` class. The visual state and the accessible state then come from one attribute and can't disagree.

**Q18. How do you keep white text readable on a photo?** · *Complexity: 2/5*
A gradient overlay (`::after` with semi-transparent dark teal) sits between the image and the text, darkest behind the text. Contrast then holds whatever the photo is.

**Q19. Why did you turn off carousel auto-play?** · *Complexity: 2/5*
Auto-advancing slides move text away before slow readers finish. Without a pause button, that fails WCAG 2.2.2. Visitors move between slides with the arrows and dots instead.

**Q20. What is `loading="lazy"`, and why not on the hero image?** · *Complexity: 4/5*
It delays downloading an image until the user scrolls near it, which saves data. The hero is visible immediately and is the Largest Contentful Paint element, so lazy-loading it would slow the page. Instead I preload it and give it `fetchpriority="high"`.

**Q21. Why put `width` and `height` on images when CSS resizes them anyway?** · *Complexity: 3/5*
The browser uses them to work out the aspect ratio and reserve space before the image downloads. Without them, text jumps down when each image arrives (Cumulative Layout Shift).

**Q22. How are your numbered steps drawn?** · *Complexity: 3/5*
With a CSS counter. `counter-reset: step` on the `<ol>`, `counter-increment: step` on each `<li>`, and `content: counter(step)` in a `::before` circle. The HTML stays a plain ordered list, so screen readers still announce "list, 3 items".

**Q23. Tell me about a bug you found while testing.** · *Complexity: 4/5*
The reduced-motion bug (Challenge #5). My rule shortened animations but left their delays. Because the animations used `fill-mode: both`, the hero stayed at `opacity: 0` during the delay. That was invisible for exactly the users the rule was meant to help. I found it by forcing the setting in headless Chrome, and fixed it by zeroing the delays as well.

**Q24. Why do "Details" buttons contain hidden text?** · *Complexity: 2/5*
Screen-reader users often pull up a list of all links on a page. Three links all called "Details" would be useless there. Bootstrap's `.visually-hidden` class adds "about Bali" for screen readers only, without changing the design.

**Q25. What is `text-wrap: balance`?** · *Complexity: 2/5*
A newer CSS property that spreads a heading's words evenly over its lines, so you don't get one orphan word on the last line. Browsers that don't support it simply wrap normally. That's progressive enhancement.

**Q26. Why did you use `<details>`/`<summary>` for the itinerary instead of Bootstrap's accordion?** · *Complexity: 3/5*
`<details>` is built into HTML. It opens and closes with no JavaScript, it's keyboard-accessible, and screen readers announce "expanded/collapsed" automatically. The accordion needs Bootstrap's JS plugin plus `aria-expanded`/`aria-controls` wiring. Trade-off: `<details>` can't animate its height as easily, which matters less than robustness.

**Q27. How do the region links on the Destinations page work, and what problem did the sticky bars cause?** · *Complexity: 3/5*
Each link points at a section `id` (`href="#india"`), and the browser scrolls there with no JS. With two sticky bars (header and region nav) covering the top of the screen, the section heading would land underneath them. `scroll-margin-top: 9rem` on the sections tells the browser to stop scrolling that much earlier.

**Q28. What's the difference between `auto-fit` and `auto-fill`?** · *Complexity: 3/5*
Both create as many columns as fit. `auto-fill` keeps empty columns even when there aren't enough items, so a single card stays narrow. `auto-fit` collapses the empty columns to zero, so existing cards stretch to fill the row. I use `auto-fit` (rows look full) plus a `max-width` on cards in short rows. That came from a real bug (Challenge #9).

**Q29. How does the gallery layout work?** · *Complexity: 3/5*
`grid-template-areas` names the cells: on phones `"big big" / "a b"` (one large photo with two below), and from 768px `"big a" / "big b"` (large on the left, two stacked on the right). Each figure is assigned an area with `grid-area`. Rearranging the layout only means rewriting the area strings in a media query. The HTML never changes.

**Q30. How did you handle image licensing?** · *Complexity: 2/5*
Most photos are under the Unsplash License, which allows free use without credit (I still list sources). The Ladakh photos are from Wikimedia Commons under CC BY 2.0/4.0, which *requires* naming the author, linking the licence and saying if it was changed. I show the credit on the photo and in the README. I deliberately avoided share-alike (CC BY-SA) and non-commercial licences.

**Q31. How did you draw the tick marks without an icon?** · *Complexity: 2/5*
A `::before` box with only its right and bottom borders, rotated 45°, looks like a ✓. It takes the accent colour from a CSS variable and needs no extra file.

**Q32. What is a breadcrumb, and how did you make it accessible?** · *Complexity: 2/5*
It's the "Home / Destinations / Bali" trail that shows where a page sits in the site. It's a `<nav aria-label="Breadcrumb">` containing an `<ol>`, because the order matters, with `aria-current="page"` on the last item. The "/" separators are drawn by CSS, so screen readers don't read out slashes.

**Q33. Walk me through how your booking form validates input.** · *Complexity: 3/5*
The rules are plain HTML5: `required`, `type="email"`, `pattern`, `min`/`max`. The form has `novalidate`, so the browser doesn't show its own pop-ups. On submit, my script calls `form.checkValidity()`, adds Bootstrap's `was-validated` class (which reveals the styled error message under each invalid field), sets `aria-invalid`, and moves focus to the first invalid field. Only if everything passes does it fill and open the confirmation modal.

**Q34. Why did you use `textContent` instead of `innerHTML` for the summary?** · *Complexity: 3/5*
Anything the visitor types is untrusted. With `innerHTML`, typing `<img src=x onerror=alert(1)>` as a name would create a real element and run code. That's cross-site scripting (XSS). `textContent` always inserts plain text. I tested exactly that input: the modal shows the characters, and no element is created.

**Q35. How does the "Book Standard" button on the Bali page pre-select the form?** · *Complexity: 3/5*
The link is `contact.html?trip=bali&package=standard`. On load, `URLSearchParams` reads both values. I only apply a value if an `<option>` or radio with that exact value exists (using `CSS.escape` when building the selector), so a tampered URL can't break the page. The form then works like it was filled by hand.

**Q36. Why did you build today's date by hand instead of using `toISOString()`?** · *Complexity: 4/5*
`<input type="date">` expects `YYYY-MM-DD` in the user's **local** time. `toISOString()` returns UTC. India is UTC+5:30, so between midnight and 5:30 a.m. IST the UTC date is still yesterday, and the form would allow a past date. Building the string from `getFullYear()`, `getMonth() + 1` and `getDate()` (padded with `padStart`) uses local time.

**Q37. How accessible is your modal?** · *Complexity: 4/5*
Bootstrap's modal moves focus into the dialog, traps Tab inside it, closes on Esc, and hides the page behind it from screen readers. It's named by `aria-labelledby` pointing at its heading. One gap I found in testing: Bootstrap only returns focus to the trigger when the modal is opened by a `data-bs-toggle` button, and mine is opened from code. So I return focus to the submit button in the `hidden.bs.modal` event.

**Q38. Why are the package radios inside a `<fieldset>`?** · *Complexity: 2/5*
A `<fieldset>` with a `<legend>` groups related controls. Screen readers announce the legend ("Package") together with each option, so "Standard, radio button" isn't heard out of context. It also lets one `required` cover the whole group.

**Q39. What is `:has()` and where did you use it?** · *Complexity: 3/5*
`:has()` selects an element based on what it contains: a "parent selector". `.package-option:has(:checked)` highlights the box whose radio is selected, and `.package-choice:has(:invalid)` shows the group's error message. Both work with no JavaScript. It's supported in all current major browsers. In older ones, the highlight simply doesn't appear and the form still works.

**Q40. Why a `<table>` for the package comparison, and how did you make it work on phones?** · *Complexity: 3/5*
It's genuinely tabular data (features × packages), so a table gives screen readers row and column headers (`<th scope>`) for every cell. Faking it with divs would lose that. On phones, Bootstrap's `.table-responsive` wrapper scrolls the table sideways instead of breaking the page, the first column is `position: sticky; left: 0` so row labels stay visible, and a hint tells people to swipe.

**Q41. The form doesn't send anything. How would you make it real?** · *Complexity: 5/5*
I'd add an Express endpoint that receives the POST and **validates again on the server**, because client-side checks can be bypassed with DevTools or curl. Then it would either email the team (Nodemailer) or store the request in MongoDB and email a confirmation. For production: rate limiting and a honeypot field against spam bots, CSRF protection if there were sessions, HTTPS only, and the request details logged without sensitive data. The static site would move from a Render static site to a Render web service.

**Q42. Why does the team section use initials instead of photos?** · *Complexity: 2/5*
The team is fictional. Using stock photos of real people as if they were staff would be misleading. Initials avatars are honest, lightweight (no image download), and still give each card a visual anchor.

**Q43. Why does only the Contact page load your JavaScript file?** · *Complexity: 2/5*
It's the only page that needs it. Every other page uses just Bootstrap's bundle (for the menu and carousel). Loading `booking.js` site-wide would mean downloading and running code that does nothing on those pages.

**Q44. What are `srcset` and `sizes`?** · *Complexity: 3/5*
`srcset` lists copies of the same image with their real widths (`hero-960.jpg 960w, hero.jpg 1920w`). `sizes` tells the browser how wide the image will be displayed (`100vw` for a banner; `(min-width: 768px) 50vw, 100vw` for the split image). The browser combines that with the screen's pixel density and downloads the smallest copy that will look sharp. I wrote `sizes` per layout (banner, card, gallery big/small, split), because a wrong `sizes` makes the browser pick the wrong file.

**Q45. What Lighthouse scores did you get, and what did you fix to get them?** · *Complexity: 3/5*
100 in all four categories on every page (mobile). The first run was 74–88 performance and 93–100 accessibility. I fixed contrast on one label colour, carousel dot tap size, a missing favicon causing a console 404, and oversized images on phones (responsive `srcset`).

**Q46. Your local Lighthouse score was 77 and then 100. Was that just the image fix?** · *Complexity: 4/5*
No. Part of it was the test setup. Python's simple server doesn't compress files, so Bootstrap's CSS went over the wire at 230 KB instead of about 31 KB gzipped. Render compresses automatically. Once I tested through a server that gzips, like production does, the numbers matched reality. Lesson: measure in conditions that match production, or you'll optimise the wrong thing.

**Q47. What are LCP and CLS, and how does your site do?** · *Complexity: 3/5*
Largest Contentful Paint is when the biggest thing on screen (here, the banner photo) finishes rendering. Mine is about 1.5 s on simulated mobile, thanks to preloading the right-sized image and `fetchpriority="high"`. Cumulative Layout Shift measures content jumping around while loading. Mine is 0, because every image has `width`/`height` (or `aspect-ratio`), so space is reserved before it arrives.

**Q48. Bootstrap broke your focus styles. How did you find and fix that?** · *Complexity: 4/5*
Tabbing through the site, nav links showed a faint blue glow instead of my 3px ring. Reading the computed styles showed Bootstrap's `.nav-link:focus-visible { outline: 0; box-shadow: ... }`. A class plus a pseudo-class is more specific than my bare `:focus-visible`, so it won. I listed the affected components in my focus rule and put the colour in a custom property (`--focus-ring`), which dark sections set to white. One rule now covers every control on every background.

**Q49. What's the minimum touch-target size, and where did it matter?** · *Complexity: 3/5*
WCAG 2.2 (criterion 2.5.8) asks for at least 24 × 24 CSS pixels. Platform guidelines recommend around 44–48px. My carousel dots were 10px. I kept the small visible dot but enlarged the clickable area with transparent borders and `background-clip: padding-box`.

**Q50. Lighthouse gives 100 for accessibility. Does that mean the site is accessible?** · *Complexity: 3/5*
No. Automated tools catch maybe a third of issues: missing alt text, contrast, missing labels. They can't tell whether focus order makes sense or whether a modal returns focus. So I also tested keyboard-only (skip link, menu, carousel, itinerary, form, modal), checked heading order on every page, and found two real bugs Lighthouse missed: Bootstrap overriding my focus ring, and focus not returning after the modal.

**Q51. How did you test responsiveness?** · *Complexity: 2/5*
Mobile-first CSS, then a script that loaded every page at 360, 768, 1024 and 1440px and reported any element wider than the screen (36 combinations, 0 problems), plus screenshots that I reviewed by eye. Tip: headless Chrome can't make windows narrower than about 500px, so I loaded pages inside iframes of the exact width.

**Q52. What does WCAG say about the borders of form fields?** · *Complexity: 3/5*
Criterion 1.4.11 (non-text contrast) asks for 3:1 between a control's boundary and its background, so people can see where the input is. My decorative border colour was about 1.3:1, so form fields got their own darker border (about 4:1) while cards kept the soft one.

**Q53. How is the site deployed?** · *Complexity: 3/5*
As a Render Static Site connected to the GitHub repo. On every push to `main`, Render clones the repo, runs `npm ci --include=dev && npm run build`, and publishes the `dist/` folder to its CDN with HTTPS. There's no server process to keep alive: just files. That's why a static site is fast and cheap to host.

**Q54. Why does your 404 page use `/css/style.css` when every other page uses relative paths?** · *Complexity: 3/5*
Render serves `404.html` for *any* missing URL, at that URL. If someone visits `/pages/old-trip.html`, a relative `css/style.css` would resolve to `/pages/css/style.css` and the page would be unstyled. A leading slash always starts from the site root. The other pages use relative paths so they also work when opened straight from the hard drive.

**Q55. What's the difference between `npm install` and `npm ci`, and why `--include=dev`?** · *Complexity: 3/5*
`npm ci` deletes `node_modules` and installs exactly the versions in `package-lock.json`, failing if the lock file and `package.json` disagree. It's reproducible, which is what you want on a build server. `npm install` may update the lock file. Gulp and gulp-imagemin are devDependencies (build tools, not shipped to visitors), and some hosts skip those when `NODE_ENV=production`, so `--include=dev` guarantees they're installed.

**Q56. How did you make sure the deploy would work before deploying?** · *Complexity: 3/5*
I rehearsed Render's steps locally: cloned the repo into an empty folder (so only committed files exist), ran the same build command, and checked the output. That catches "works on my machine" problems, like a file that exists locally but was never committed. One risk remains: gulp-imagemin downloads platform-specific binaries, so the Linux build is confirmed on the first deploy.

**Q57. How would you improve the deployment for a real business?** · *Complexity: 4/5*
Add a custom domain, long-lived cache headers for images, CSS and JS (with versioned file names so updates still reach users), pull-request preview deploys so changes are reviewed on a real URL before merging, and an automated check in CI (HTML validation, link checking, Lighthouse budgets) that blocks merges when quality drops.

**Q58. What was the hardest problem in this project?** · *Complexity: 3/5*
The Bootstrap focus-ring override (Challenge #19). Lighthouse gave 100 for accessibility, yet keyboard users on nav links and buttons barely saw where they were. It taught me to test with the keyboard myself rather than trust a score, and to read *computed* styles to find out which rule actually wins in the cascade.

**Q59. If you started again, what would you do differently?** · *Complexity: 4/5*
Three things. (1) Check every colour token against **every** background it sits on from day one; two contrast fixes came late because I'd only checked one background. (2) Plan responsive image sizes from the start, instead of adding `srcset` after a Lighthouse audit. (3) With more than about 10 pages, I'd use a templating step for the shared header and footer, because hand-copying stops scaling. I'd present that as a deliberate trade-off for this size, not an oversight.

**Q60. How did you test this project without a testing framework?** · *Complexity: 3/5*
In layers. HTML5 validation rules do much of the checking in the browser itself. During development I scripted headless Chrome to check every page at 4 widths for overflow and broken images, every link and anchor, the form's 22 behaviours, and keyboard navigation. Then Lighthouse for performance, accessibility, best practices and SEO, and a manual checklist (`TESTING.md`) that anyone can follow. For a larger project I'd move those scripts into a proper end-to-end tool running in CI.
