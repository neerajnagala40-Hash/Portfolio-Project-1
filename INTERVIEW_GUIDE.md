# Interview Guide: Wanderlust (Portfolio Project 1)

> The code shows **what** exists. This guide records **why**, what was left out, and the trade-offs, so every decision can be explained in an interview.
> Written **alongside** the code. Each section grows phase by phase.

**Progress:** Phase 1 ✅ · Phase 2 ⬜ · Phase 3 ⬜ · Phase 4 ⬜ · Phase 5 ⬜ · Phase 6 ⬜ · Phase 7 ⬜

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
| `src/pages/` | All other pages; one HTML file per page |
| `src/css/style.css` | The whole design system + custom styles, in 8 labelled sections |
| `src/js/` | Minimal custom JS (only where Bootstrap components need it) |
| `src/images/` | Original photos (Gulp compresses them into `dist/images`) |
| `gulpfile.mjs` | Build pipeline: `clean` → (`html`, `css`, `js`, `images`, `vendor` in parallel) |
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

Naming follows a light **BEM-style** convention (`block__element`, `block--modifier`). You can tell from the class name which component a piece belongs to.

---

## 4. HTML structure and forms

*(Replaces "API reference". The page structure and the form are this site's "interface".)*

- **Every page** starts with `<!DOCTYPE html>`, `lang="en"` (screen readers pick the right pronunciation), and the `viewport` meta tag (without it phones zoom out to ~980px and media queries never fire).
- **Landmarks:** `header`, `nav`, `main`, `footer`, `section` with `aria-labelledby` pointing at its heading.
- **Skip link:** the first focusable element; it jumps keyboard users past the navigation.
- _Booking form details (`pattern`, `required`, `type="email"`, `type="date"`, labels) are added in Phase 4._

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

**Coming:** Lighthouse audit (target ≥ 90 accessibility), keyboard-only walkthrough, tests at 360/768/1024/1440px (Phase 5); Render static-site deploy (Phase 6).

**Security notes**
- `npm audit` reports 37 warnings. All of them are inside **gulp-imagemin's image-tool installers** (the build-time helpers that download the image compressors). They are `devDependencies`: they run only on the developer's machine or the build server, and **none of that code ships to visitors' browsers**. `npm audit fix --force` would downgrade gulp-imagemin to v7 (a breaking change), so we accepted the warnings and documented them.

---

## 9. Known limitations and scaling

| Limitation | Impact | How I'd fix it at scale |
|---|---|---|
| Header/footer duplicated in every HTML file | Changing a nav link means editing ~9 files | Use a template system: a Gulp include step, EJS server-rendering, or a static site generator |
| Booking form has no backend | Requests aren't actually delivered | Express endpoint + express-validator + Nodemailer, or store in MongoDB |
| Every destination page is hand-written HTML | 100 destinations = 100 files | Store destinations as data (JSON/MongoDB) and render one template per destination |

---

## 10. Challenges and fixes

| # | Problem | Cause | Fix |
|---|---|---|---|
| 1 | `require('gulp-imagemin')` can't work | gulp-imagemin v9 is published **only as an ES module** | Renamed the build file to `gulpfile.mjs` and used `import` |
| 2 | `npm install` reported 37 vulnerabilities | Old dependencies inside imagemin's binary-download helpers | Investigated: dev-only build tooling, not shipped to users. The forced fix is a breaking downgrade, so we documented the warnings and accepted them (see §8) |
| 3 | Gulp 5 can corrupt images | Gulp 5 reads files as UTF-8 text by default, which mangles binary JPG/PNG bytes | Prevented by passing `{ encoding: false }` to `src()` for images; verified the output files are valid images |
| 4 | Region tags ("Asia", "India") stretched across the whole card | The card body is a flex column, and flex children default to `align-items: stretch` | Added `align-self: flex-start` to `.tag` so it's only as wide as its text. Found while testing in the browser at 360px and 1440px |

---

## 11. Likely interview questions

*(Grows every phase; target 30–40.)*

**Q1. Why did you build this without React?**
A static brochure site has no changing state for React to manage. Plain HTML/CSS loads faster (no JS bundle), works without JavaScript, and shows I understand the platform React sits on.

**Q2. What are CSS custom properties and why use them over Sass variables?**
They're variables native to CSS (`--color-primary: #0f5c63;`, read with `var(--color-primary)`). Unlike Sass variables, they exist in the browser at runtime: they cascade, can be changed in a media query, and can be read by Bootstrap's own variables. Sass variables vanish after compilation.

**Q3. When do you use Grid vs Flexbox?**
Grid for two-dimensional layouts where rows and columns both matter (card grids, page sections). Flexbox for one-dimensional alignment inside components (a row of buttons, stacking a card's image, text and footer).

**Q4. Explain `repeat(auto-fit, minmax(280px, 1fr))`.**
Create as many columns as fit. Each is at least 280px and they share leftover space equally (`1fr`). On a phone that's one column, on a laptop three or four, with no media queries. I wrap 280px in `min(280px, 100%)` so it can't overflow on very narrow screens.

**Q5. What does mobile-first mean in practice?**
Base CSS is written for the smallest screen, and `min-width` media queries add styles as space grows. Phones parse the fewest overrides, and it forces you to prioritise content.

**Q6. How did you customise Bootstrap without fighting it?**
Load our stylesheet after Bootstrap, and set Bootstrap's own CSS variables (`--bs-body-bg`, `--bs-btn-bg`, ...) to our tokens. No `!important` needed, and components like the modal inherit the brand automatically.

**Q7. Why install Bootstrap with npm rather than a CDN?**
The version is pinned in `package.json`, the site doesn't depend on a third-party server, and the build copies only the two files we use.

**Q8. What does your Gulp pipeline do?**
`build = series(cleanDist, parallel(copyHtml, copyCss, copyJs, optimiseImages, copyVendor))`. It deletes the old `dist/`, then at the same time copies HTML/CSS/JS, compresses images with imagemin and copies Bootstrap from `node_modules`. `npm start` also watches `src/` and rebuilds only what changed.

**Q9. What's the difference between `series` and `parallel` in Gulp?**
`series` runs tasks one after another (needed when one depends on another, like cleaning before copying). `parallel` runs independent tasks at the same time, which is faster.

**Q10. Why is your gulpfile `.mjs`?**
gulp-imagemin v9 only ships as an ES module, so it must be `import`ed. The `.mjs` extension tells Node this one file is an ES module without converting the whole project.

**Q11. How does your site respect users who are sensitive to motion?**
A `@media (prefers-reduced-motion: reduce)` block sets animation and transition durations to near-zero and turns off smooth scrolling. It reads the user's operating-system setting.

**Q12. Why `:focus-visible` instead of `:focus`?**
`:focus-visible` shows the outline when the browser decides focus should be visible (keyboard navigation) but not after a mouse click. Keyboard users always see where they are without distracting mouse users.

**Q13. Why do your cards use `aspect-ratio` on the image box?**
It reserves the image's space before the photo downloads, so content below doesn't jump. That reduces layout shift (CLS, a Core Web Vital).

**Q14. How did you make sure your colours are accessible?**
I picked text/background pairs that meet WCAG AA's 4.5:1 contrast ratio for normal text and noted the ratio next to each token. Phase 5 confirms them with Lighthouse.

**Q15. Why is `dist/` not in Git?**
It's generated output. Committing it causes noisy diffs and risks `dist` going out of sync with `src`. Render runs the build itself from source.
