# Testing checklist: Wanderlust

A step-by-step way to check **every feature** of the site by hand. Tick each box as you go.
Each step says what to do and what you should see. If something doesn't match, note the step number.

---

## 0. Start the site

```bash
cd ~/Downloads/"Portfolio Projects"/"Portfolio Project 1"
npm install        # only the first time on a computer
npm start          # builds into dist/ and keeps watching; leave this terminal open
```

In a **second** terminal tab (Cmd + T):

```bash
cd ~/Downloads/"Portfolio Projects"/"Portfolio Project 1"
open dist/index.html
```

> **Two things need a local server instead of `open`** (steps 9.3 and 10). For those, run this in the second tab, then use the address it shows:
> ```bash
> cd dist && python3 -m http.server 8000
> ```
> and open <http://localhost:8000>. Press **Ctrl + C** to stop it when done.

**Tools you'll use:** Chrome. To test phone sizes, open DevTools (**Cmd + Option + I**), click the phone/tablet icon (**Cmd + Shift + M**), and type a width at the top (360, 768, 1024).

---

## 1. Shared header and footer (check on any 2–3 pages)

- [ ] **1.1** The header shows the **W** logo, Home · Destinations · Packages · About · Contact, and an orange **Book a trip** button.
- [ ] **1.2** The link for the page you're on is **underlined in teal**.
- [ ] **1.3** Scroll down: the header **stays stuck to the top**.
- [ ] **1.4** At **360px** width, the links are replaced by a **☰ button**. Click it: the menu slides open. Click again: it closes.
- [ ] **1.5** Footer: four columns on desktop (logo, Explore, Popular trips, Get in touch), stacking on phones. Every link works.
- [ ] **1.6** The browser tab shows the round **W** icon (favicon).

## 2. Home page (`index.html`)

- [ ] **2.1** Big beach photo with the headline "Travel slower. See more." on **two balanced lines**; the text is easy to read over the photo.
- [ ] **2.2** On page load the headline, text and buttons **fade up** one after another.
- [ ] **2.3** Teal stats strip: 4 numbers in **one row** on desktop, **2 × 2** on a phone.
- [ ] **2.4** Three destination cards. Hover one: it **lifts** and its photo **zooms slightly**.
- [ ] **2.5** "Details" on each card opens the Bali / Kerala / Ladakh page.
- [ ] **2.6** "Why Wanderlust": 4 boxes with small teal icons.
- [ ] **2.7** "How it works": photo beside 3 orange numbered steps (photo above the steps on a phone).
- [ ] **2.8** Reviews: click the **›** arrow and the next review slides in; the dots show which one you're on. **Wait 10 seconds: it must NOT move by itself.**

## 3. Destinations page

- [ ] **3.1** Breadcrumb "Home / Destinations" over the banner photo; "Home" is a working link.
- [ ] **3.2** Three pill buttons: India · Southeast Asia · Indian Ocean. Click each: the page **scrolls to that region** and the heading isn't hidden under the header.
- [ ] **3.3** Scroll: the pill bar **sticks** just under the header.
- [ ] **3.4** At **360px**: the pills scroll sideways if they don't fit, and the page itself never scrolls sideways.
- [ ] **3.5** 8 cards. Bali / Kerala / Ladakh say **"Full itinerary"** and **Details**; the others say **"Tailor-made"** and **Enquire**.
- [ ] **3.6** The single **Maldives** card is the **same size** as the others (not stretched across the page).
- [ ] **3.7** Click **Enquire** on Thailand: the booking form opens with **Thailand already selected**.

## 4. Destination pages (do all of these on Bali, then spot-check Kerala and Ladakh)

- [ ] **4.1** Banner with breadcrumb "Home / Destinations / Bali Essentials", title, and the quick facts (7 days · best time · group size).
- [ ] **4.2** Trip highlights: orange **tick marks**, 2 columns on desktop, 1 on a phone.
- [ ] **4.3** Itinerary: Day 1 is open. Click Day 2: it opens and its **+** becomes **−**. Click again: it closes.
- [ ] **4.4** Desktop (1024px+): the **"Trip at a glance"** box is on the right and **stays in view** as you scroll the itinerary. On a phone it sits below the itinerary.
- [ ] **4.5** Gallery: one big photo with two smaller ones beside it (desktop), or one on top with two below (phone). Each has a caption and photo credit.
- [ ] **4.6** Ladakh only: banner credit line under the facts, and gallery credits linking to Wikimedia Commons.
- [ ] **4.7** Price tiers: Budget / **Standard (teal border + "Most popular")** / Premium. Click **Book Premium**: the form opens with **Bali + Premium** already chosen.
- [ ] **4.8** **Book this trip** (in the glance box): form opens with **Bali** selected.

## 5. Packages page

- [ ] **5.1** Three tier cards; "Choose Standard" opens the form with **Standard** selected.
- [ ] **5.2** Comparison table: the **Standard column is tinted**, ✓ and – marks in the cells.
- [ ] **5.3** At **360px**: a "Swipe the table sideways…" hint appears; the table scrolls sideways while the **Feature column stays pinned**. The hint is gone at 768px and up.
- [ ] **5.4** Prices table: Bali / Kerala / Ladakh names are links; all 8 destinations listed.
- [ ] **5.5** FAQ: each question opens and closes.

## 6. About page

- [ ] **6.1** Story text beside the team photo (stacked on a phone).
- [ ] **6.2** Stats strip, 4 value boxes, 4 team cards with **initials** circles.
- [ ] **6.3** Timeline: vertical teal line with an orange dot for each year (2014 → 2026).

## 7. Booking form (Contact page)

Open `pages/contact.html` directly (no `?trip=` in the address).

- [ ] **7.1** Click **Send booking request** with everything empty. You should see:
  - red borders and a red message under each required field
  - the cursor (focus) jumps into **Full name**
  - "Please choose a package." under the package boxes
  - **no** pop-up
- [ ] **7.2** Email: type `abc` → error. Type `abc@example.com` → turns green.
- [ ] **7.3** Phone: `12345` → error. `98765 43210` → OK. `+91 9876543210` → OK. Empty → OK (it's optional).
- [ ] **7.4** Start date: the calendar **won't let you pick a past date**. (Typing a past date shows an error on submit.)
- [ ] **7.5** Travellers: `0` or `13` → error; `1` to `12` → OK.
- [ ] **7.6** Click a package box: it gets a **teal border and tint**.
- [ ] **7.7** Type in the message box: "500 characters left" **counts down**.
- [ ] **7.8** Fill everything correctly and submit. A **pop-up** says "Request received!" with your name, destination, package, date (written out, e.g. "14 March 2027"), number of travellers and email.
- [ ] **7.9** Press **Esc** (or click Done): the pop-up closes, the form is **cleared**, and the focus is back on the **Send** button.
- [ ] **7.10** Security check: type `<b>Test</b>` as the name and submit. The pop-up shows the text **`<b>Test</b>` literally**, not bold text.
- [ ] **7.11** Pre-fill: open `pages/contact.html?trip=ladakh&package=budget` → **Ladakh + Budget** pre-selected.
- [ ] **7.12** Tampered link: `pages/contact.html?trip=mars&package=gold` → nothing pre-selected, no errors.

## 8. Keyboard only (put the mouse away)

On the Home page, click the address bar, then press **Tab** repeatedly:

- [ ] **8.1** The first Tab shows a **"Skip to main content"** box at the top left. Press **Enter**: the next Tab goes to the first button in the hero, skipping the menu.
- [ ] **8.2** Every link and button shows a **thick orange outline** when focused (a **white** outline on dark sections: hero, stats, banner, footer).
- [ ] **8.3** At 360px, Tab to the ☰ button and press **Enter**: the menu opens.
- [ ] **8.4** Tab to a review arrow, press **Enter**: the review changes.
- [ ] **8.5** On a destination page, Tab to "Day 2" and press **Enter** or **Space**: it opens and closes.
- [ ] **8.6** On the Contact page, fill the form using only the keyboard (arrow keys switch packages, Space ticks the checkbox) and submit with **Enter**. In the pop-up, Tab **stays inside** the pop-up.

## 9. Responsiveness, motion and the 404 page

- [ ] **9.1** In DevTools, check **every page** at **360, 768, 1024 and 1440** widths: nothing is cut off, and the page never scrolls **sideways** (the comparison tables and region pills scrolling inside their own boxes is expected).
- [ ] **9.2** Reduced motion: DevTools → **⋮ → More tools → Rendering** → "Emulate CSS media feature prefers-reduced-motion" → **reduce**. Reload the Home page: the text appears **instantly** (no fade), and cards don't animate on hover.
- [ ] **9.3** 404 page (needs the local server from step 0): open <http://localhost:8000/404.html>. It's fully styled, and both buttons work. (Python's simple server shows its own plain error for wrong addresses; on Render, any wrong address shows this page automatically. That's checked in 11.3.)

## 10. Lighthouse (optional, about 1 minute per page)

With the local server from step 0 running, open a page in Chrome → DevTools → **Lighthouse** tab → Mode: Navigation, Device: **Mobile**, all categories → **Analyze page load**.

- [ ] **10.1** Accessibility, Best Practices and SEO show **100**.
- [ ] **10.2** Performance is **90+**. It reached 100 in my testing with compression; Python's simple server doesn't compress files, so expect a little lower locally. On Render it should be in the 90s–100.

## 11. After deploying to Render

- [ ] **11.1** The Render build log ends with `Finished 'build'` and lists the minified images.
- [ ] **11.2** The live URL loads over **https://**, and every page, image and the booking form work exactly as above.
- [ ] **11.3** A wrong address (e.g. `/pages/nope.html`) shows the styled **404** page.
- [ ] **11.4** Run Lighthouse on the live Home page and note the scores in the README.
