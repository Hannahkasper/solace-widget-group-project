# Solace – Mood Tracking Widget

Solace is a lightweight, bright-colored daily mood check-in widget built for the CPRG-309 Programming Languages course. It guides users through a quick, low-friction reflection flow—selecting a daily mood, choosing emotion tags, adding an optional note, viewing an immediate check-in summary, and browsing or deleting past entries on an interactive calendar.

---

## Purpose & User Need

Traditional journaling or heavy mood-tracking apps can feel overwhelming when you only have a minute to check in with yourself. Solace is designed around a simple, guided workflow with zero login friction so users can capture how they feel right away and revisit patterns over time without creating an account or relying on an external server.

---

## Features

- **Guided Mood Check-In:** Choose from five core moods (*Great*, *Good*, *Neutral*, *Bad*, *Terrible*).
- **Emotion Tags & Reflection Notes:** Select one or more emotion tags and write an optional note.
- **Instant Check-In Confirmation:** Review the saved mood, selected emotion tags, and reflection note immediately after submitting, or start a new check-in.
- **Interactive Multi-Month Calendar:** Browse entries from **December 2026 through December 2027**, view total logged days and monthly check-in counts, inspect any date's saved details, and delete individual entries.
- **Client-Side Persistence:** Entries are saved locally in the browser using `localStorage` with safe error handling and no backend database.

---

## Refactoring & Styling Updates (Vite + Panda CSS)

The project has undergone architectural and visual updates to improve its development workflow, styling architecture, and overall user interface.

### Changes Made

1. **Vite Integration:** Created a new `solace-refactor` directory to migrate the original vanilla HTML, CSS, and JavaScript project into a Vite development environment.
2. **Panda CSS Integration:** Refactored `app.js` to utilize Panda CSS for styling, replacing the previous Tailwind CSS utility classes without modifying the existing HTML codebase.
3. **Styling Redesign (Dark Mode to Bright Color):** Changed the styling of the widget from its original dark-mode interface to a bright color theme featuring a warm cream-to-peach gradient background, dark borders and typography, and bright terracotta-orange buttons and navigation accents.

### Important Note

The original vanilla HTML, CSS, and JavaScript implementation is now deprecated. All future development and modifications should be done inside the `solace-refactor` directory.

---

## Technology Stack & Architecture Decisions

The refactored version uses the following technologies:

- **HTML5 & Semantic Markup:** Maintains the original HTML structure and the four widget views (*mood picker*, *emotion tags and note*, *check-in saved*, and *mood calendar*).
- **Vite:** Provides the development server, module handling, and build process.
- **Panda CSS:** Handles styling through JavaScript-based CSS authoring, replacing the previous Tailwind CSS utility classes and powering the new bright color styling.
- **Vanilla JavaScript (ES6+):** Handles view switching, form validation and reset state, date formatting, calendar rendering, and entry deletion without requiring a heavy frontend framework.
- **Browser `localStorage`:** Provides client-side persistence for daily mood check-ins through JSON serialization without requiring a backend database.

The refactoring focuses on modernizing the development environment and changing the styling from dark mode to bright color while preserving the existing application functionality and HTML structure.

---

## Dependencies & Prerequisites

- **Node.js:** Required to run the Vite development environment.
- **npm:** Used to install and manage project dependencies.
- **Project Dependencies:** Managed through `package.json` inside the `solace-refactor` directory.

The refactored project uses Vite and Panda CSS instead of the original Tailwind CSS CLI setup.

---

## Running the Widget Locally

**Important:** Make sure you are inside the `solace-refactor` directory before executing the following commands. The original vanilla implementation is deprecated, and the refactored Vite project is the current version.

### 1. Navigate to the refactored project directory

```bash
cd solace-refactor
```

### 2. Install dependencies

```bash
npm install
```

This installs the required project dependencies specified in `package.json`, including Vite and Panda CSS.

### 3. Start the Vite development server

```bash
npm run dev
```

### 4. Open the project in your browser

After starting the development server, Vite will provide a local URL in your terminal. By default, it is:

```text
http://localhost:5173/
```

Open the provided URL in your browser to access the refactored Solace widget.

---

## Project Structure

The project now separates the original deprecated implementation from the new Vite-based development environment.

```text
Solace/
│
├── Original Vanilla Implementation/  # Deprecated
│
└── solace-refactor/                  # Current implementation
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    ├── panda.config.js
    ├── src/
    │   ├── app.js
    │   └── styles.js
    │
    └── styled-system/                # Generated Panda CSS files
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

- **Date Range Clamping:** The application uses `MIN_MONTH` set to `"2026-12"` and `MAX_MONTH` set to `"2027-12"`. Dates outside this window are clamped to the boundary month, and check-ins submitted outside the supported range are stored under the clamped month's first day (`-01`).

---

## Reflections & Lessons Learned

### Value of the New Tooling
- **Vite:** Introducing Vite streamlined the development workflow with fast hot-module reloading and modern ES module support, making testing and visual iteration much faster than editing static files.
- **Panda CSS:** Replacing inline Tailwind CSS utility classes with Panda CSS allowed us to keep our HTML markup clean and semantic while managing styles programmatically in JavaScript with zero runtime overhead.

### Challenges Faced
- **Retrofitting Vite Late in Development:** Migrating an already completed vanilla project into a Vite environment during Phase 3 created extra restructuring work. Looking back, setting up Vite from the start in Phase 2 would have made the workflow much smoother and avoided the friction of reorganizing file paths and configurations mid-project.
- **Styling Migration & Redesign:** Translating existing Tailwind utility classes into Panda CSS syntax while changing the styling from dark mode to bright color required careful attention to contrast, border treatments, and component states across all widget views.
- **Build & Environment Setup:** Transitioning from a zero-build vanilla setup to a Node/Vite pipeline introduced new steps—such as generating the `styled-system` directory (`panda codegen`) and managing dependencies through `package.json`.

### Impact on Our Understanding
- Refactoring Solace highlighted how important it is to choose the right build tooling early in a project's lifecycle rather than retrofitting it later.
- Working with Vite and Panda CSS reinforced how modern frontend tools separate concerns between markup, styling, and logic, making it much easier to change the styling from dark mode to bright color in JavaScript without touching the underlying HTML structure.

---

## Future Development & Maintenance Notes

- **Styling:** Make future styling changes through Panda CSS rather than the deprecated Tailwind CSS implementation.
- **Application Logic:** Modify `app.js` for application behavior, state management, calendar functionality, and local storage.
- **HTML Structure:** The existing HTML markup has been preserved during the refactoring. Changes to the interface should maintain compatibility with the existing application logic.
- **Development Environment:** Use `npm run dev` to launch the Vite development server.
- **Expanding the Calendar Range:** To support dates beyond December 2027 or prior to December 2026, update `MIN_MONTH` and `MAX_MONTH` and the corresponding date-clamping logic.
- **Same-Day Check-Ins:** Currently, saving a check-in writes to a single entry per `YYYY-MM-DD` key, overwriting an existing entry on that date. If multiple check-ins per day are desired in the future, consider storing an array of entries per date key while migrating existing records safely.
