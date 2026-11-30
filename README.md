# Solace – Mood Tracking Widget

Solace is a lightweight, dark-mode daily mood check-in widget built with semantic HTML, vanilla JavaScript, and Tailwind CSS v4. It allows users to log their daily mood, select emotion tags, write brief reflection notes, and review their history on an interactive calendar.

---

## Features

- **Daily Mood Check-In:** Select from five core moods (*Great*, *Good*, *Neutral*, *Bad*, *Terrible*), add color-coded emotion tags, and save an optional reflection note.
- **Interactive Calendar:** Browse entries from **November 2026 to December 2027** with color-coded mood indicators, monthly/total check-in counters, and day-by-day summaries.
- **Entry Management:** View full details for any logged date and delete individual entries.
- **Client-Side Persistence:** All data is stored locally in the browser using `localStorage` with zero external backend dependencies.

---

## Dependencies & Prerequisites

- **Node.js** (v20 or higher recommended for `@tailwindcss/cli` v4) and **npm**
- **Dev Dependencies** (defined in `package.json`):
  - `tailwindcss` (`^4.0.0`)
  - `@tailwindcss/cli` (`^4.3.5`)
- **Runtime:** No runtime JavaScript frameworks or libraries are required; the widget runs on vanilla JS and static CSS (`output.css`).

---

## Running the Widget Locally

1. **Install dependencies:**
   ```bash
   npm install


2. **Start a local development server:**
   bash
   npm start
   
---

## Project Structure
solace-wid
├── index.html          # Main markup containing all 4 widget views (Picker, Tags, Saved, Calendar)
├── app.js              # View routing, form state, localStorage persistence, and calendar rendering
├── input.css           # Tailwind CSS v4 entry point (@import "tailwindcss";)
├── output.css          # Compiled, minified production stylesheet loaded by index.html
└── package.json        # Project metadata, scripts, and Tailwind dependencies

---

## Development & Maintenance Notes

### Building CSS
Whenever you add or change Tailwind utility classes in `index.html` or `app.js`, recompile `output.css`:

- **One-time minified build:**
  ```bash
  npx @tailwindcss/cli -i ./input.css -o ./output.css --minify
  ```
- **Watch mode during active styling:**
  ```bash
  npx @tailwindcss/cli -i ./input.css -o ./output.css --watch
  ```
*(Note: The `build:css` and `watch:css` scripts in `package.json` currently reference `./src/input.css`; update those paths to `./input.css` if you use `npm run build:css`.)*

### Data Storage & Schema
- **Storage Key:** `solace_mood_checkins_v1` in `window.localStorage` (configured via `STORAGE_KEY` in `app.js`).
- **Entry Format:** Entries are keyed by `YYYY-MM-DD`:
  ```json
  {
    "2026-11-30": {
      "mood": "Great",
      "tags": ["Grateful", "Focused"],
      "note": "Wrapped up the project documentation."
    }
  }
  ```

### Customizing Calendar Bounds & Moods
- **Date Range:** Controlled by `MIN_MONTH` (`"2026-11"`) and `MAX_MONTH` (`"2027-12"`) at the top of `app.js`.
- **Mood Colors:** Calendar dot colors are mapped in `MOOD_DOT_CLASSES` in `app.js`. If adding a new mood button in `index.html`, add its corresponding color class to `MOOD_DOT_CLASSES`.