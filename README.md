# A Journey for Two 💛

A tiny birthday website: a memory-match game gate, two itinerary
"boarding pass" pages (3rd & 4th July), and a split-flap countdown
that unlocks a final surprise page at midnight on 5th July 2026.

## Pages
- `index.html` — welcome note + memory match game. She must match all
  pairs to unlock the rest.
- `day1.html` — 3rd July itinerary (locked until game is won).
- `day2.html` — 4th July itinerary (locked until game is won).
- `countdown.html` — live countdown to 5th July 2026, 12:00 AM. The
  "Open Your Final Surprise" button stays disabled until the clock
  hits zero.
- `final.html` — 5th July itinerary + birthday message (locked until
  the countdown finishes, even if someone guesses the URL).

## Customize before you publish

1. **Your itinerary images** — put your A4-sized itinerary photos/scans
   in the `images/` folder named exactly:
   - `images/day1-itinerary.jpg`
   - `images/day2-itinerary.jpg`
   - `images/day3-itinerary.jpg`

   Then in `day1.html`, `day2.html`, and `final.html`, find the
   commented-out `<img>` line inside the `.a4-frame` div and:
   - delete the placeholder `<div class="a4-placeholder">...</div>` block
   - uncomment the `<img src="images/dayX-itinerary.jpg" ...>` line

2. **Her name / your wording** — open `index.html` and `final.html`
   and edit the `<h1>` and `<p>` text to whatever you'd like.

3. **The unlock date** — set in one place, `js/main.js`, line:
   ```js
   const UNLOCK_DATE = new Date("2026-07-05T00:00:00");
   ```
   Uses whatever timezone the phone viewing the page is set to.

4. **Game icons** — in `index.html`, near the bottom, the `icons`
   array controls the 6 emoji pairs. Swap them for anything you like.

## Publish to GitHub Pages

1. Create a new GitHub repository (e.g. `our-journey`) and push all
   these files (keep the folder structure: `css/`, `js/`, `images/`,
   and the `.html` files at the root).
2. In the repo, go to **Settings → Pages**.
3. Under "Build and deployment", set **Source** to `Deploy from a
   branch`, choose the `main` branch and `/ (root)` folder, then Save.
4. GitHub will give you a URL like
   `https://<your-username>.github.io/our-journey/` — that's the link
   to send her. Open `index.html` by default (it's the homepage).

## Notes
- Fully responsive — tested down to small phone widths and up to
  desktop.
- Progress (whether she's won the game) is saved in the browser's
  local storage, so she can close the tab and come back without
  replaying the game — as long as she uses the same browser/device.
- If she opens `day1.html`, `day2.html`, `countdown.html`, or
  `final.html` directly without playing the game first, she'll be
  redirected back to the welcome page automatically.
