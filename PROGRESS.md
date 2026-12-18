# Project Progress Log: Wanderlust (Portfolio Project 1)

> **Read this first when coming back to the project.** It records what's done, what's next, every decision made so far, and how to pick up where we left off.
> Updated at the end of every phase (and whenever a decision is made).

**Last updated:** 2026-12-18
**Current status:** Phase 1 ✅ complete. **Next up: Phase 2 (Home page + shared header/footer + first photos)**
**GitHub (public):** https://github.com/neerajnagala40-Hash/Portfolio-Project-1
**Live site:** not deployed yet (Phase 6)

---

## Phase checklist

| # | Phase | Status | Date |
|---|---|---|---|
| 1 | Design system in CSS + Gulp pipeline + README/guide started | ✅ Done | 2026-12-18 |
| 2 | Home page + shared header/footer (+ first stock photos) | ⬜ Next | |
| 3 | Destinations page + 3 detail pages (Bali, Kerala, Ladakh) | ⬜ | |
| 4 | Packages, About, Contact/Booking form (+ Bootstrap modal) | ⬜ | |
| 5 | Responsiveness + accessibility pass (360/768/1024/1440, Lighthouse ≥ 90) | ⬜ | |
| 6 | Deploy to Render as a static site from `dist/` | ⬜ | |
| 7 | README (screenshots, live link) + INTERVIEW_GUIDE completed (30–40 Qs) | ⬜ | |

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
| npm audit warnings (37) | Accepted and documented. All are in gulp-imagemin's dev-only build tools; the forced fix is a breaking downgrade | Claude, documented in guide §8 |

---

## What exists right now

| File | What it is |
|---|---|
| `src/css/style.css` | Design system: tokens, base, typography, layout (Grid/Flex), buttons, cards, a11y helpers, animations + reduced motion |
| `src/pages/style-guide.html` | Visual preview of the design system (the only page so far) |
| `src/images/`, `src/js/` | Empty for now (`.gitkeep` placeholders) |
| `gulpfile.mjs` | Build: `clean` → parallel(`html`, `css`, `js`, `images`, `vendor`); default task also watches |
| `README.md` | Recruiter-facing (screenshots + live link still to add) |
| `INTERVIEW_GUIDE.md` | 11 adapted sections, Phase 1 content, 15 Q&As, 4 challenges logged |
| `PROGRESS.md` | This file |
| `CLAUDE.md` | Standing rules for the AI assistant (auto-read each session) |

---

## How to resume

```bash
cd "Portfolio Project 1"
npm install      # only needed on a fresh computer/clone
npm start        # builds into dist/ and watches for changes (Ctrl + C to stop)
```

Open `dist/pages/style-guide.html` in the browser (becomes `dist/index.html` from Phase 2 on).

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

**Open items / reminders for next session**
- Phase 2: find and download stock photos (hero + Bali, Kerala, Ladakh + a few extras); add credits to README.
- When Home exists, `index.html` goes in `src/` (root), and all other pages in `src/pages/`.
