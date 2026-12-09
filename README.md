# Solace – Mood Tracking Widget

Solace is a lightweight, dark-mode daily mood check-in widget built for the CPRG-309 Programming Languages course. It guides users through a quick, low-friction reflection flow—selecting a daily mood, choosing color-coded emotion tags, adding an optional note, viewing an immediate check-in summary, and browsing or deleting past entries on an interactive calendar.

---

## Purpose & User Need

Traditional journaling or heavy mood-tracking apps can feel overwhelming when you only have a minute to check in with yourself. Solace is designed around a simple, guided workflow with zero login friction so users can capture how they feel right away and revisit patterns over time without creating an account or relying on an external server.

---

## Features

- **Guided Mood Check-In:** Choose from five core moods (*Great*, *Good*, *Neutral*, *Bad*, *Terrible*).
- **Emotion Tags & Reflection Notes:** Select one or more color-coded emotion tags (grouped across mint green, sky blue, pastel yellow, and soft coral/peach) and write an optional note.
- **Instant Check-In Confirmation:** Review the saved mood, selected emotion tags, and reflection note immediately after submitting, or start a new check-in.
- **Interactive Multi-Month Calendar:** Browse entries from **December 2026 through December 2027**, view total logged days and monthly check-in counts, inspect any date's saved details, and delete individual entries.
- **Client-Side Persistence:** Entries are saved locally in the browser using `localStorage` with safe error handling and no cookies or backend database.

---

## Technology Stack & Architecture Decisions

To keep the widget fast, self-contained, and aligned with project goals, we finalized our stack around:

- **HTML5 & Semantic Markup:** Structures the four views (*mood picker*, *emotion tags & note*, *check-in saved*, and *mood calendar*) along with header and bottom navigation controls.
- **Tailwind CSS v4 (`tailwindcss` & `@tailwindcss/cli`):** Provides dark-mode styling, layout utilities, and custom component rules (`input.css` compiled to `output.css`).
- **Vanilla JavaScript (ES6+):** Handles view switching, form validation and reset state, `YYYY-MM-DD` date-key formatting, month clamping (`2026-12` to `2027-12`), calendar rendering, and entry deletion without a heavy framework.
- **Browser `localStorage`:** Chosen over heavier client databases or external APIs because Solace is a standalone widget with no user accounts or server backend, making `localStorage` a straightforward fit for JSON serialization of daily entries.

---

## Dependencies & Prerequisites

- **Node.js** (v20 or higher recommended for `@tailwindcss/cli` v4) and **npm**
- **Dev Dependencies** (`package.json`):
  - `tailwindcss` (`^4.0.0`)
  - `@tailwindcss/cli` (`^4.3.5`)
- **Runtime:** No runtime frontend framework or backend server is required; the app runs in the browser using static HTML, compiled CSS (`output.css`), vanilla JS (`app.js`), and `localStorage`.

---

## Running the Widget Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the stylesheet (`output.css`):**
   ```bash
   npm run build:css
   ```
   Or watch `input.css` and template changes during active styling work:
   ```bash
   npm run watch:css
   ```

3. **Start the local development server:**
   ```bash
   npm start
   ```
   This serves the project on `http://localhost:3000` (using `npx --yes serve -l 3000 .`).

4. **Open in your browser:**
   Navigate to `http://localhost:3000` to use the widget.

---

## Project Structure

```text
.
├── index.html        # Markup for the header, four widget views, and bottom navigation
├── app.js            # State management, view navigation, validation, calendar logic, and storage
├── input.css         # Tailwind CSS v4 entry point and custom calendar component classes
├── output.css        # Compiled Tailwind stylesheet generated from input.css
├── package.json      # npm scripts and devDependencies
└── package-lock.json # Locked dependency tree
```

---

## Data Storage & Calendar Bounds

- **Storage Key:** Check-in entries are stored in `localStorage` under `solace_mood_checkins_v1` as an object keyed by `YYYY-MM-DD` dates:
  ```json
  {
    "2026-12-08": {
      "mood": "Good",
      "tags": ["Focused", "Grateful"],
      "note": "Finished the project documentation."
    }
  }
  ```
- **Date Range Clamping:** In `app.js`, `MIN_MONTH` is set to `"2026-12"` and `MAX_MONTH` is set to `"2027-12"`. Dates outside this window are clamped to the boundary month, and check-ins submitted outside `2026-12` through `2027-12` are stored under the clamped month's first day (`-01`).

---

## Future Development & Maintenance Notes

- **CSS Changes:** Always edit `input.css` rather than `output.css`, then run `npm run build:css` before committing so utility and component classes stay in sync with `index.html` and `app.js`.
- **Expanding the Calendar Range:** To support dates beyond December 2027 or prior to December 2026, update `MIN_MONTH` and `MAX_MONTH` (and `clampMonthToBounds`) in `app.js`.
- **Same-Day Check-Ins:** Currently, saving a check-in writes to a single entry per `YYYY-MM-DD` key, overwriting an existing entry on that date. If multiple check-ins per day are desired in the future, consider storing an array of entries per date key while migrating existing records safely.
- **Cleanup Note:** If `input (1).css` is a leftover duplicate file in the workspace, remove it so `input.css` remains the single CSS source file.