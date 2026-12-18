# Instructions for Claude Code (Portfolio Project 1: Wanderlust)

**At the start of every session, read `PROGRESS.md`.** It has the current phase, all decisions, and what's next. Update it at the end of every phase and whenever a decision is made.

## Project rules (set by the owner, apply to every phase)
1. **Course tech only:** HTML5, CSS3, Bootstrap 5, minimal vanilla JS, Gulp + gulp-imagemin, npm, Git/GitHub, Render. ~5–10% flexibility. If anything outside this seems needed, **stop and ask first**. Not allowed: React, Tailwind, Sass, TypeScript, Webpack, Babel, GitHub Pages, extra Gulp plugins (e.g. file-include).
2. **Function declarations**, not arrow functions, wherever practical (including `gulpfile.mjs`).
3. **Explain after each phase** in plain, non-technical words: what was built, why, and one thing the owner can change to understand it.
4. **Comment decisions in code**: a short "why" wherever a design choice is made.
5. **INTERVIEW_GUIDE.md is written alongside the code**: 11 sections adapted to front-end. Log real problems in §10 as they happen; add every genuinely relevant question to §11 (no fixed count) and rate each one's complexity out of 5 using the scale at the top of §11.
6. **README.md is for recruiters**: what it does, tech stack, screenshots, live link, how to run.
7. **Commit after every working phase** with a clear message. **Push to `origin main` only after the owner has tested the site** (owner's instruction, 2026-12-18: Phases 3–7 are committed locally, then pushed once the owner's final checks pass).

## Fixed decisions (don't revisit without asking)
- Header/footer copied by hand into each page.
- Bootstrap from npm, copied to `dist/vendor/bootstrap/` by Gulp; pages link `vendor/bootstrap/...` (relative paths).
- Stock photos (Unsplash/Pexels) with credits in README.
- Test in a browser at 360 / 768 / 1024 / 1440px before calling a phase done.

## Commands
- `npm start`: build + watch. `npm run build` (= `npx gulp build`): build once into `dist/`.
- `dist/` and `node_modules/` are git-ignored; Render builds from source.
