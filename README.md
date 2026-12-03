# Solace – Mood Tracking Widget

Solace is a lightweight, dark-mode daily mood check-in widget built with semantic HTML, vanilla JavaScript, and Tailwind CSS v4. It allows users to log their daily mood, select emotion tags, write brief reflection notes, and review their history on an interactive calendar.

---

## Features

- **Daily Mood Check-In:** Select from five core moods (*Great*, *Good*, *Neutral*, *Bad*, *Terrible*), add color-coded emotion tags, and save an optional reflection note.
- **Interactive Calendar:** Browse entries from **December 2026 to December 2027** with mood indicators, monthly/total check-in counters, and day-by-day summaries.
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
   ```