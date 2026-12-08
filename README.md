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