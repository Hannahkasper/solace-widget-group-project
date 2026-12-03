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

// Load saved check-ins from the browser's localStorage API (no cookies)
function loadCheckinEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

// Persist check-ins to localStorage across visits, safely handling storage errors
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
  });

  document.querySelectorAll(".emotion-tag").forEach((tagButton) => {
    tagButton.classList.remove("!bg-white/15", "text-white", "font-semibold");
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

function switchActiveView(viewName) {
  const views = document.querySelectorAll(".widget-view");
  views.forEach((view) => {
    view.classList.add("hidden");
    view.classList.remove("flex");
  });

  const targetView = document.getElementById(`${viewName}-view`);
  if (!targetView) return;

  targetView.classList.remove("hidden");
  targetView.classList.add("flex");
  clearMoodValidationMessage();

  if (viewName === "mood-calendar") {
    renderMoodCalendar();
  }
}

// Header and bottom nav view switching
document.querySelectorAll("[data-view]").forEach((navButton) => {
  navButton.addEventListener("click", () => {
    switchActiveView(navButton.dataset.view);
  });
});

// Select primary mood on mood-picker view
document.querySelectorAll(".mood-option").forEach((moodButton) => {
  moodButton.addEventListener("click", () => {
    chosenMood = moodButton.dataset.mood;

    document.querySelectorAll(".mood-option").forEach((option) => {
      option.classList.remove("border-violet-300", "bg-[#2e2945]", "text-white", "font-semibold");
    });

    moodButton.classList.add("border-violet-300", "bg-[#2e2945]", "text-white", "font-semibold");
    clearMoodValidationMessage();
  });
});

// Proceed from mood selection to emotion tags & note view
document.getElementById("go-to-tags-btn").addEventListener("click", () => {
  if (!chosenMood) {
    document.getElementById("mood-validation-message").textContent = "Please choose a mood first.";
    return;
  }
  switchActiveView("emotion-tags");
});

// Toggle emotion tags on emotion-tags view
document.querySelectorAll(".emotion-tag").forEach((tagButton) => {
  tagButton.addEventListener("click", () => {
    const tag = tagButton.dataset.tag;

    if (chosenEmotionTags.includes(tag)) {
      chosenEmotionTags = chosenEmotionTags.filter((selected) => selected !== tag);
      tagButton.classList.remove("!bg-white/15", "text-white", "font-semibold");
    } else {
      chosenEmotionTags.push(tag);
      tagButton.classList.add("!bg-white/15", "text-white", "font-semibold");
    }
  });
});

// Save check-in entry to localStorage and open confirmation summary
document.getElementById("submit-checkin-btn").addEventListener("click", () => {
  if (!chosenMood) {
    switchActiveView("mood-picker");
    document.getElementById("mood-validation-message").textContent = "Please choose a mood first.";
    return;
  }

  const reflectionNote = document.getElementById("reflection-note-input").value.trim();

  checkinEntries[todayDateKey] = {
    mood: chosenMood,
    tags: chosenEmotionTags.slice(),
    note: reflectionNote
  };
  saveCheckinEntries(checkinEntries);

  selectedCalendarDateKey = todayDateKey;

  document.getElementById("saved-mood-text").textContent = `Mood: ${chosenMood}`;
  document.getElementById("saved-tags-text").textContent =
    `You felt: ${chosenEmotionTags.length > 0 ? chosenEmotionTags.join(", ") : "None selected"}`;
  document.getElementById("saved-note-text").textContent = `Note added: ${reflectionNote || "—"}`;

  switchActiveView("checkin-saved");
});

// Reset form state and return to mood picker
document.getElementById("start-new-checkin-btn").addEventListener("click", () => {
  resetCheckinForm();
  switchActiveView("mood-picker");
});

// Month pagination controls
document.getElementById("prev-month-btn").addEventListener("click", () => {
  if (formatMonthCode(viewedYear, viewedMonthIndex) === MIN_MONTH) return;

  viewedMonthIndex--;
  if (viewedMonthIndex < 0) {
    viewedMonthIndex = 11;
    viewedYear--;
  }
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
  selectedCalendarDateKey = buildDateKey(viewedYear, viewedMonthIndex, 1);
  renderMoodCalendar();
});

// Delete selected day's check-in from localStorage
document.getElementById("delete-day-checkin-btn").addEventListener("click", () => {
  delete checkinEntries[selectedCalendarDateKey];
  saveCheckinEntries(checkinEntries);
  renderMoodCalendar();
});

function renderMoodCalendar() {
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
    emptySlot.className = "aspect-square";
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
      indicator.textContent = MOOD_SHORT_LABELS[dayEntry.mood] || "";
      dayButton.appendChild(indicator);
    }

    dayButton.addEventListener("click", () => {
      selectedCalendarDateKey = dateKey;
      renderMoodCalendar();
    });

    daysGrid.appendChild(dayButton);
  }

  // Update selected day summary card
  const [yearPart, monthPart, dayPart] = selectedCalendarDateKey.split("-");
  document.getElementById("selected-day-date").textContent =
    `${Number(monthPart)}/${Number(dayPart)}/${yearPart}`;

  const selectedEntry = checkinEntries[selectedCalendarDateKey];
  const deleteBtn = document.getElementById("delete-day-checkin-btn");

  if (selectedEntry) {
    deleteBtn.classList.remove("hidden");
    document.getElementById("selected-day-mood").textContent = `Mood: ${selectedEntry.mood}`;
    document.getElementById("selected-day-tags").textContent =
      `You felt: ${selectedEntry.tags && selectedEntry.tags.length > 0 ? selectedEntry.tags.join(", ") : "None selected"}`;
    document.getElementById("selected-day-note").textContent = `Note added: ${selectedEntry.note || "No note added"}`;
  } else {
    deleteBtn.classList.add("hidden");
    document.getElementById("selected-day-mood").textContent = "No check-in recorded for this date.";
    document.getElementById("selected-day-tags").textContent = "";
    document.getElementById("selected-day-note").textContent = "";
  }
}