import "./app.css";
import { styles } from "./styles.js";
//overrides the existing tailwind css with panda css syntax

//HELPER FUNCTION
function applyPandaStyle(selector, pandaStyle) {
  document.querySelectorAll(selector).forEach((element) => {
    element.classList.add(
      ...pandaStyle.split(/\s+/).filter(Boolean)
    );
  });
}

//Applies page layout styles
function applyLayoutPandaStyles() {
  applyPandaStyle("body", styles.appBackground);
  applyPandaStyle("#mood-calendar-view", styles.moodCalendarView);
  applyPandaStyle(".widget-view", styles.widgetView);
  applyPandaStyle("body", styles.bodyLayout);
  applyPandaStyle(".centered-layout", styles.centeredLayout);
  applyPandaStyle(".horizontal-layout", styles.horizontalLayout);
  applyPandaStyle(".vertical-layout", styles.verticalLayout);
  applyPandaStyle(".wrapped-layout", styles.wrappedLayout);
  applyPandaStyle("#main-container", styles.mainContainer);
  applyPandaStyle("#mood-selector-group", styles.moodSelectorGroup);
  applyPandaStyle("header", styles.header);
  applyPandaStyle("nav", styles.navigation);
  applyPandaStyle("#calendar-days-grid", styles.calendarDaysGrid);
  applyPandaStyle('[data-view="mood-calendar"]', styles.calendarNavButton);


  //Mood calendar styles:
  applyPandaStyle("#mood-calendar-view", styles.moodCalendarView);

  applyPandaStyle("#mood-calendar-view > div:nth-child(1)", styles.calendarSummary);
  applyPandaStyle("#mood-calendar-view > div:nth-child(1) > p", styles.calendarSummaryTitle);
  applyPandaStyle("#mood-calendar-view > div:nth-child(1) > div", styles.calendarSummaryGrid);
  applyPandaStyle("#mood-calendar-view > div:nth-child(1) > div > div", styles.calendarSummaryItem);

  applyPandaStyle("#total-checkin-count, #month-checkin-count", styles.calendarSummaryNumber);
  applyPandaStyle("#month-checkin-label", styles.calendarSummaryLabel);

  // Month navigation
  applyPandaStyle("#mood-calendar-view > div:nth-child(2)", styles.calendarMonthNavigation);
  applyPandaStyle("#prev-month-btn, #next-month-btn", styles.calendarMonthButton);
  applyPandaStyle("#active-month-label", styles.calendarMonthLabel);

  // Weekdays and calendar grid
  applyPandaStyle("#mood-calendar-view > div:nth-child(3)", styles.calendarWeekdays);
  applyPandaStyle("#calendar-days-grid", styles.calendarDaysGrid);

  // Selected day information
  applyPandaStyle("#mood-calendar-view > div:nth-child(5)", styles.calendarSelectedInfo);
  applyPandaStyle("#mood-calendar-view > div:nth-child(5) > div", styles.calendarSelectedHeader);
  applyPandaStyle("#selected-day-date", styles.calendarSelectedDate);
  applyPandaStyle("#delete-day-checkin-btn", styles.calendarDeleteButton);
  applyPandaStyle("#emotion-tags-group", styles.emotionTagsGroup);
  
}
applyLayoutPandaStyles();

// ==========================================
// 1. MOOD OPTION BUTTONS
// ==========================================
applyPandaStyle(".mood-option", styles.moodOption);

// ==========================================
// 2. EMOTION TAG BUTTONS
// ==========================================

// Mint
applyPandaStyle(
  '.emotion-tag[data-tag="Confident"], .emotion-tag[data-tag="Determined"], .emotion-tag[data-tag="Energetic"], .emotion-tag[data-tag="Playful"], .emotion-tag[data-tag="Accomplished"], .emotion-tag[data-tag="Grateful"], .emotion-tag[data-tag="Hopeful"]',
  styles.emotionTagMint
);

// Blue
applyPandaStyle(
  '.emotion-tag[data-tag="Calm"], .emotion-tag[data-tag="Focused"], .emotion-tag[data-tag="Rested"], .emotion-tag[data-tag="Tired"], .emotion-tag[data-tag="Disappointed"], .emotion-tag[data-tag="Bored"], .emotion-tag[data-tag="Sad"], .emotion-tag[data-tag="Nostalgic"]',
  styles.emotionTagBlue
);

// Yellow
applyPandaStyle(
  '.emotion-tag[data-tag="Overwhelmed"], .emotion-tag[data-tag="Apathetic"], .emotion-tag[data-tag="Nervous"], .emotion-tag[data-tag="Anxious"], .emotion-tag[data-tag="Confused"], .emotion-tag[data-tag="Worried"], .emotion-tag[data-tag="Exhausted"]',
  styles.emotionTagYellow
);

// Coral
applyPandaStyle(
  '.emotion-tag[data-tag="Irritated"], .emotion-tag[data-tag="Lost"], .emotion-tag[data-tag="Angry"], .emotion-tag[data-tag="Distant"], .emotion-tag[data-tag="Stressed"]',
  styles.emotionTagCoral
);

// ==========================================
// 3. PRIMARY ACTION BUTTONS
// ==========================================
applyPandaStyle("#go-to-tags-btn", styles.primaryButton);
applyPandaStyle("#submit-checkin-btn", styles.primaryButton);
applyPandaStyle("#start-new-checkin-btn", styles.primaryButton);

// ==========================================
// 4. SECONDARY ACTION BUTTONS
// ==========================================
applyPandaStyle("#back-to-mood-btn", styles.secondaryButton);

// ==========================================
// 5. CARD CONTAINERS
// ==========================================
applyPandaStyle(
  "#mood-calendar-view > div:first-child, #checkin-saved-view > div:nth-child(2), #mood-calendar-view > div:last-child",
  styles.card
);

// ==========================================
// 6. INNER CARD / STAT CONTAINERS
// ==========================================
applyPandaStyle(
  "#mood-calendar-view > div:first-child .grid > div",
  styles.innerCard
);

// ==========================================
// 7. HEADER MENU BUTTON
// ==========================================
applyPandaStyle(
  'header button[data-nav-target="mood-picker"]',
  styles.headerMenuButton
);

// ==========================================
// 8. HEADER SECONDARY BUTTON
// ==========================================
applyPandaStyle(
  'header button[data-nav-target="mood-calendar"]',
  styles.headerSecondaryButton
);

// ==========================================
// 9. BOTTOM NAVIGATION BUTTON
// ==========================================
applyPandaStyle(
  'nav button[data-nav-target="mood-picker"]',
  styles.bottomNavButton
);

applyPandaStyle(
  'nav button[data-nav-target="mood-calendar"]',
  styles.bottomNavButton
);

// ==========================================
// 10. CALENDAR DAY BUTTONS
// ==========================================
// Apply this again after generating calendar days.
function applyCalendarPandaStyles() {
  applyPandaStyle(".calendar-day-btn", styles.calendarDayButton);

  applyPandaStyle(
    ".calendar-mood-indicator",
    styles.calendarMoodIndicator
  );

  const moodStyles = {
    Great: styles.calendarMoodGreat,
    Good: styles.calendarMoodGood,
    Neutral: styles.calendarMoodNeutral,
    Bad: styles.calendarMoodBad,
    Terrible: styles.calendarMoodTerrible,
  };

  Object.entries(moodStyles).forEach(([mood, pandaStyle]) => {
    applyPandaStyle(
      `.calendar-day-btn[data-mood="${mood}"] .calendar-mood-indicator`,
      pandaStyle
    );
  });
}

applyPandaStyle("#mood-picker-view", styles.moodScreen);

applyPandaStyle(
  "#mood-picker-view .mood-options",
  styles.moodOptionsContainer
);

applyPandaStyle(
  "#emotion-tags-view .emotion-tags",
  styles.emotionTagsContainer
);

// Apply to calendar elements already present.
applyCalendarPandaStyles();


//logic ------------------------------------------------------------------
const STORAGE_KEY = "solace_mood_checkins_v1";
const MIN_MONTH = "2026-12";
const MAX_MONTH = "2027-12";

const MONTH_NAMES = [
  "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
  "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
];

const MOOD_SHORT_LABELS = {
  Great: "Gt",
  Good: "Gd",
  Neutral: "Nt",
  Bad: "Bd",
  Terrible: "Tr"
};

function loadCheckinEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCheckinEntries(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch (err) {
    console.error("Failed to save check-ins to localStorage:", err);
  }
}

function buildDateKey(year, monthIndex, day) {
  const month = String(monthIndex + 1).padStart(2, "0");
  const dayOfMonth = String(day).padStart(2, "0");
  return `${year}-${month}-${dayOfMonth}`;
}

function formatMonthCode(year, monthIndex) {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
}

function clampMonthToBounds(year, monthIndex) {
  const monthCode = formatMonthCode(year, monthIndex);
  if (monthCode < MIN_MONTH) {
    const [minYear, minMonth] = MIN_MONTH.split("-").map(Number);
    return { year: minYear, monthIndex: minMonth - 1 };
  }
  if (monthCode > MAX_MONTH) {
    const [maxYear, maxMonth] = MAX_MONTH.split("-").map(Number);
    return { year: maxYear, monthIndex: maxMonth - 1 };
  }
  return { year, monthIndex };
}

function clearMoodValidationMessage() {
  const messageEl = document.getElementById("mood-validation-message");
  if (messageEl) {
    messageEl.textContent = "";
  }
}

function resetCheckinForm() {
  chosenMood = "";
  chosenEmotionTags = [];
  document.getElementById("reflection-note-input").value = "";
  clearMoodValidationMessage();

  document.querySelectorAll(".mood-option").forEach((option) => {
    option.classList.remove("border-violet-300", "bg-[#2e2945]", "text-white", "font-semibold");
    option.setAttribute("aria-pressed", "false");
  });

  document.querySelectorAll(".emotion-tag").forEach((tagButton) => {
    tagButton.classList.remove("!bg-white/15", "text-white", "font-semibold");
    tagButton.setAttribute("aria-pressed", "false");
  });
}

const checkinEntries = loadCheckinEntries();

const today = new Date();
const todayDateKey = buildDateKey(today.getFullYear(), today.getMonth(), today.getDate());
const initialMonth = clampMonthToBounds(today.getFullYear(), today.getMonth());
const initialMonthCode = formatMonthCode(initialMonth.year, initialMonth.monthIndex);

let chosenMood = "";
let chosenEmotionTags = [];
let viewedYear = initialMonth.year;
let viewedMonthIndex = initialMonth.monthIndex;
let selectedCalendarDateKey = todayDateKey.startsWith(initialMonthCode)
  ? todayDateKey
  : `${initialMonthCode}-01`;

function updateNavActiveStates(viewName) {
  const navGroup = viewName === "mood-calendar" ? "mood-calendar" : "mood-picker";

  document.querySelectorAll("[data-nav-target]").forEach((navButton) => {
    const isActive = navButton.dataset.navTarget === navGroup;
    navButton.classList.toggle("text-violet-300", isActive);
    navButton.classList.toggle("text-stone-400", !isActive);
    if (isActive) {
      navButton.setAttribute("aria-current", "page");
    } else {
      navButton.removeAttribute("aria-current");
    }
  });
}

function switchActiveView(viewName) {
  const views = document.querySelectorAll(".widget-view");
  const targetView = document.getElementById(`${viewName}-view`);

  // Check whether the requested view exists.
  if (!targetView) {
    console.error(`View not found: ${viewName}-view`);
    return;
  }

  views.forEach((view) => {
    view.hidden = view !== targetView;
  });

  // Render calendar whenever its view is opened.
  if (viewName === "mood-calendar") {
    renderMoodCalendar();
    console.log(document.getElementById("calendar-days-grid").children.length
);
  }

  console.log("Active view:", targetView.id);
  console.log("Hidden status:", targetView.hidden);

  updateNavActiveStates(viewName);
}

document.querySelectorAll("[data-view]").forEach((navButton) => {
  navButton.addEventListener("click", () => {
    switchActiveView(navButton.dataset.view);
  });
});

document.querySelectorAll(".mood-option").forEach((moodButton) => {
  moodButton.setAttribute("aria-pressed", "false");
  moodButton.addEventListener("click", () => {
    chosenMood = moodButton.dataset.mood;

    document.querySelectorAll(".mood-option").forEach((option) => {
      option.classList.remove("border-violet-300", "bg-[#2e2945]", "text-white", "font-semibold");
      option.setAttribute("aria-pressed", "false");
    });

    moodButton.classList.add("border-violet-300", "bg-[#2e2945]", "text-white", "font-semibold");
    moodButton.setAttribute("aria-pressed", "true");
    clearMoodValidationMessage();
  });
});

document.getElementById("go-to-tags-btn").addEventListener("click", () => {
  console.log("Continue button clicked");
  console.log("Chosen mood:", chosenMood);

  if (!chosenMood) {
    document.getElementById("mood-validation-message").textContent =
      "Please choose a mood first.";
    return;
  }

  switchActiveView("emotion-tags");
});

document.querySelectorAll(".emotion-tag").forEach((tagButton) => {
  tagButton.setAttribute("aria-pressed", "false");
  tagButton.addEventListener("click", () => {
    const tag = tagButton.dataset.tag;

    if (chosenEmotionTags.includes(tag)) {
      chosenEmotionTags = chosenEmotionTags.filter((selected) => selected !== tag);
      tagButton.classList.remove("!bg-white/15", "text-white", "font-semibold");
      tagButton.setAttribute("aria-pressed", "false");
    } else {
      chosenEmotionTags.push(tag);
      tagButton.classList.add("!bg-white/15", "text-white", "font-semibold");
      tagButton.setAttribute("aria-pressed", "true");
    }
  });
});

document.getElementById("submit-checkin-btn").addEventListener("click", () => {
  if (!chosenMood) {
    switchActiveView("mood-picker");
    document.getElementById("mood-validation-message").textContent = "Please choose a mood first.";
    return;
  }

  const reflectionNote = document.getElementById("reflection-note-input").value.trim();
  const clampedToday = clampMonthToBounds(today.getFullYear(), today.getMonth());
  const targetDateKey =
    formatMonthCode(today.getFullYear(), today.getMonth()) ===
    formatMonthCode(clampedToday.year, clampedToday.monthIndex)
      ? todayDateKey
      : `${formatMonthCode(clampedToday.year, clampedToday.monthIndex)}-01`;

  checkinEntries[targetDateKey] = {
    mood: chosenMood,
    tags: chosenEmotionTags.slice(),
    note: reflectionNote
  };
  saveCheckinEntries(checkinEntries);

  viewedYear = clampedToday.year;
  viewedMonthIndex = clampedToday.monthIndex;
  selectedCalendarDateKey = targetDateKey;

  document.getElementById("saved-mood-text").textContent = `Mood: ${chosenMood}`;
  document.getElementById("saved-tags-text").textContent =
    `You felt: ${chosenEmotionTags.length > 0 ? chosenEmotionTags.join(", ") : "None selected"}`;
  document.getElementById("saved-note-text").textContent = `Note added: ${reflectionNote || "—"}`;

  switchActiveView("checkin-saved");
});

document.getElementById("start-new-checkin-btn").addEventListener("click", () => {
  resetCheckinForm();
  switchActiveView("mood-picker");
});

document.getElementById("prev-month-btn").addEventListener("click", () => {
  if (formatMonthCode(viewedYear, viewedMonthIndex) === MIN_MONTH) return;

  viewedMonthIndex--;
  if (viewedMonthIndex < 0) {
    viewedMonthIndex = 11;
    viewedYear--;
  }
  const clamped = clampMonthToBounds(viewedYear, viewedMonthIndex);
  viewedYear = clamped.year;
  viewedMonthIndex = clamped.monthIndex;
  selectedCalendarDateKey = buildDateKey(viewedYear, viewedMonthIndex, 1);
  renderMoodCalendar();
});

document.getElementById("next-month-btn").addEventListener("click", () => {
  if (formatMonthCode(viewedYear, viewedMonthIndex) === MAX_MONTH) return;

  viewedMonthIndex++;
  if (viewedMonthIndex > 11) {
    viewedMonthIndex = 0;
    viewedYear++;
  }
  const clamped = clampMonthToBounds(viewedYear, viewedMonthIndex);
  viewedYear = clamped.year;
  viewedMonthIndex = clamped.monthIndex;
  selectedCalendarDateKey = buildDateKey(viewedYear, viewedMonthIndex, 1);
  renderMoodCalendar();
});

document.getElementById("delete-day-checkin-btn").addEventListener("click", () => {
  delete checkinEntries[selectedCalendarDateKey];
  saveCheckinEntries(checkinEntries);
  renderMoodCalendar();
});

function renderMoodCalendar() {
  const clamped = clampMonthToBounds(viewedYear, viewedMonthIndex);
  viewedYear = clamped.year;
  viewedMonthIndex = clamped.monthIndex;

  const monthCode = formatMonthCode(viewedYear, viewedMonthIndex);
  const monthName = MONTH_NAMES[viewedMonthIndex];

  document.getElementById("active-month-label").textContent = `${monthName} ${viewedYear}`;
  document.getElementById("month-checkin-label").textContent =
    `Days in ${monthName.charAt(0) + monthName.slice(1).toLowerCase()}`;

  const prevBtn = document.getElementById("prev-month-btn");
  const nextBtn = document.getElementById("next-month-btn");
  prevBtn.disabled = monthCode === MIN_MONTH;
  nextBtn.disabled = monthCode === MAX_MONTH;

  let monthCheckinCount = 0;
  for (const dateKey in checkinEntries) {
    if (dateKey.startsWith(monthCode)) {
      monthCheckinCount++;
    }
  }
  document.getElementById("month-checkin-count").textContent = monthCheckinCount;
  document.getElementById("total-checkin-count").textContent = Object.keys(checkinEntries).length;

  const daysGrid = document.getElementById("calendar-days-grid");
  daysGrid.innerHTML = "";

  const firstWeekdayIndex = new Date(viewedYear, viewedMonthIndex, 1).getDay();
  const totalDaysInMonth = new Date(viewedYear, viewedMonthIndex + 1, 0).getDate();

  for (let i = 0; i < firstWeekdayIndex; i++) {
    const emptySlot = document.createElement("div");
    emptySlot.classList.add(styles.calendarEmptySlot);
    daysGrid.appendChild(emptySlot);
  }

  for (let day = 1; day <= totalDaysInMonth; day++) {
    const dateKey = buildDateKey(viewedYear, viewedMonthIndex, day);
    const dayEntry = checkinEntries[dateKey];

    const dayButton = document.createElement("button");
    dayButton.type = "button";
    dayButton.textContent = day;
    dayButton.ariaLabel = dayEntry ? `Day ${day}, Mood: ${dayEntry.mood}` : `Day ${day}`;
    dayButton.className = "calendar-day-btn";
    dayButton.classList.add(...styles.calendarDayButton.split(/\s+/));

    if (dateKey === todayDateKey) {
      dayButton.dataset.today = "true";
    }

    if (dateKey === selectedCalendarDateKey) {
      dayButton.dataset.selected = "true";
    }

    if (dayEntry) {
      dayButton.dataset.mood = dayEntry.mood;

      const indicator = document.createElement("span");
      indicator.className = "calendar-mood-indicator";
      indicator.classList.add(...styles.calendarMoodIndicator.split(/\s+/));
      indicator.textContent = MOOD_SHORT_LABELS[dayEntry.mood] || "";
      dayButton.appendChild(indicator);
    }

    dayButton.addEventListener("click", () => {
      selectedCalendarDateKey = dateKey;
      renderMoodCalendar();
    });

    daysGrid.appendChild(dayButton);
  }

  const [yearPart, monthPart, dayPart] = selectedCalendarDateKey.split("-");
  document.getElementById("selected-day-date").textContent =
    `${Number(monthPart)}/${Number(dayPart)}/${yearPart}`;

  const selectedEntry = checkinEntries[selectedCalendarDateKey];
  const deleteBtn = document.getElementById("delete-day-checkin-btn");

  if (selectedEntry) {
    deleteBtn.hidden = !selectedEntry;
    document.getElementById("selected-day-mood").textContent = `Mood: ${selectedEntry.mood}`;
    document.getElementById("selected-day-tags").textContent =
      `You felt: ${selectedEntry.tags && selectedEntry.tags.length > 0 ? selectedEntry.tags.join(", ") : "None selected"}`;
    document.getElementById("selected-day-note").textContent = `Note added: ${selectedEntry.note || "No note added"}`;
  } else {
    deleteBtn.hidden = !selectedEntry;
    document.getElementById("selected-day-mood").textContent = "No check-in recorded for this date.";
    document.getElementById("selected-day-tags").textContent = "";
    document.getElementById("selected-day-note").textContent = "";
  }
}

updateNavActiveStates("mood-picker");