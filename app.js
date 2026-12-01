const STORAGE_KEY = "solace_mood_checkins_v1";
const MIN_MONTH = "2026-12";
const MAX_MONTH = "2027-12";

const MONTH_NAMES = [
  "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
  "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
];

const MOOD_DOT_CLASSES = {
  Great: "bg-[#7cc9a4]",
  Good: "bg-[#8ec5e8]",
  Neutral: "bg-[#e5d283]",
  Bad: "bg-[#e8a598]",
  Terrible: "bg-[#e58585]"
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

// Persist check-ins to localStorage across visits
function saveCheckinEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

const checkinEntries = loadCheckinEntries();

const today = new Date();
const todayDateKey = buildDateKey(today.getFullYear(), today.getMonth(), today.getDate());

let chosenMood = "";
let chosenEmotionTags = [];
let viewedYear = 2026;
let viewedMonthIndex = 10; // November (0 = January, 10 = November)
let selectedCalendarDateKey = todayDateKey.startsWith("2026-11") ? todayDateKey : "2026-11-01";

function buildDateKey(year, monthIndex, day) {
  const month = String(monthIndex + 1).padStart(2, "0");
  const dayOfMonth = String(day).padStart(2, "0");
  return `${year}-${month}-${dayOfMonth}`;
}

function formatMonthCode(year, monthIndex) {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
}

function switchActiveView(viewName) {
  const views = document.querySelectorAll(".widget-view");
  views.forEach((view) => {
    view.classList.add("hidden");
    view.classList.remove("flex");
  });

  const targetView = document.getElementById(`${viewName}-view`);
  targetView.classList.remove("hidden");
  targetView.classList.add("flex");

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
    document.getElementById("mood-validation-message").textContent = "";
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
  chosenMood = "";
  chosenEmotionTags = [];
  document.getElementById("reflection-note-input").value = "";

  document.querySelectorAll(".mood-option").forEach((option) => {
    option.classList.remove("border-violet-300", "bg-[#2e2945]", "text-white", "font-semibold");
  });

  document.querySelectorAll(".emotion-tag").forEach((tagButton) => {
    tagButton.classList.remove("!bg-white/15", "text-white", "font-semibold");
  });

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
    dayButton.className =
      "aspect-square rounded-[0.3rem] border-[1.5px] border-[#2b283b] bg-[#1f1d2c] hover:bg-[#29263a] text-stone-300 text-[0.68rem] font-medium flex flex-col items-center justify-center gap-[0.15rem] cursor-pointer transition";

    if (dateKey === todayDateKey) {
      dayButton.classList.add("ring-1", "ring-violet-400", "border-violet-400", "text-violet-200");
    }

    if (dateKey === selectedCalendarDateKey) {
      dayButton.classList.add("border-violet-300", "bg-[#302b47]", "text-white", "font-bold");
    }

    if (dayEntry && MOOD_DOT_CLASSES[dayEntry.mood]) {
      const moodDot = document.createElement("span");
      moodDot.className = `w-[0.38rem] h-[0.38rem] rounded-full ${MOOD_DOT_CLASSES[dayEntry.mood]}`;
      dayButton.appendChild(moodDot);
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


