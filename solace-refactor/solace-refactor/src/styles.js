import { css } from "../styled-system/css";
export const styles = {
  //Mood calendar style
  moodCalendarView: css({
  display: "flex",
  flexDirection: "column",
  flex: "1",
  gap: "4",

  "&[hidden]": {
    display: "none !important",
  },
  }),

  deleteButton: css({
  "&[hidden]": {
    display: "none !important",
  },
}),


calendarDaysGrid: css({
  display: "grid",
  gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
  gap: "1",
}),
  //Header:
  header: css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",

  paddingX: "1.15rem",
  paddingY: "4",

  borderBottom: "1px solid #232130",
  }),
  navigation: css({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",

  backgroundColor: "#14121c",
  borderTop: "1px solid #232130",
  }),
  //Body:
  bodyLayout: css({
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "1rem",
  color: "#000000", // Default text color

  }),
  //Main div style:
  mainContainer: css({
  // Dimensions
  width: "100%",
  maxWidth: "390px",
  minHeight: "680px",

  // Layout
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",

  // Appearance
  borderRadius: "2xl",
  border: "1px solid #2b293b",

  // Gradient background
  backgroundImage: "linear-gradient(to bottom, #fdeccf, #f0ae67)",

  // Shadow
  boxShadow:
    "0 24px 60px rgba(0,0,0,0.65), 0 0 40px rgba(109,93,158,0.08)",

  // Prevent content from overflowing
  overflow: "hidden",
}),

  // --------------------------------
  // PAGE AND LAYOUT
  // --------------------------------

  appBackground: css({
    minHeight: "100vh",
    fontFamily: "sans-serif",
    color: "#000000",
    backgroundImage:
      "radial-gradient(circle at 20% 20%, #efbb7b 0%, #0d0c14 60%, #e28847 100%)",
  }),

  widgetView: css({
  display: "flex",
  flexDirection: "column",
  flex: "1",

  "&[hidden]": {
    display: "none !important",
  },
}),

  centeredLayout: css({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  }),

  horizontalLayout: css({
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  }),

  verticalLayout: css({
    display: "flex",
    flexDirection: "column",
  }),

  wrappedLayout: css({
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
  }),

  gridTwoColumns: css({
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  }),

  gridThreeColumns: css({
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  }),

  gridSevenColumns: css({
    display: "grid",
    gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
  }),

  // --------------------------------
  // CALENDAR COMPONENTS
  // --------------------------------

  calendarDayButton: css({
    aspectRatio: "1",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "0.1rem",

    fontSize: "0.68rem",
    lineHeight: "1",
    fontWeight: "500",
    color: "#d6d3d1",

    backgroundColor: "#1f1d2c",
    border: "1.5px solid #2b283b",
    borderRadius: "0.3rem",

    transition: "background-color 0.15s, border-color 0.15s",

    _hover: {
      backgroundColor: "#29263a",
    },

    _focusVisible: {
      outline: "2px solid #a78bfa",
      outlineOffset: "2px",
    },

    "&[data-today=true]": {
      borderColor: "#a78bfa",
      color: "#ddd6fe",
    },

    "&[data-selected=true]": {
      borderColor: "#c4b5fd",
      fontWeight: "700",
      color: "#ffffff",
      backgroundColor: "#302b47",
    },
  }),

  calendarMoodIndicator: css({
    display: "inline-flex",
    alignItems: "center",
    gap: "0.15rem",

    fontSize: "0.46rem",
    fontWeight: "600",
    letterSpacing: "-0.025em",
    color: "#d6d3d1",

    _before: {
      content: '""',
      width: "0.35rem",
      height: "0.35rem",
      borderRadius: "full",
      backgroundColor: "currentColor",
    },
  }),

  calendarMoodGreat: css({
    "&::before": { color: "#7cc9a4" },
  }),

  calendarMoodGood: css({
    "&::before": { color: "#8ec5e8" },
  }),

  calendarMoodNeutral: css({
    "&::before": { color: "#e5d283" },
  }),

  calendarMoodBad: css({
    "&::before": { color: "#e8a598" },
  }),

  calendarMoodTerrible: css({
    "&::before": { color: "#e58585" },
  }),

  // ==========================================
  // 1. MOOD OPTION BUTTONS
  // Tailwind:
  // w-[5.3rem] h-[4.5rem] rounded-[0.6rem]
  // border border-[#322f45] bg-[#1f1d2c]
  // text-stone-300 text-[0.85rem]
  // flex items-center justify-center cursor-pointer
  // hover:bg-[#282538] hover:border-[#524d6e] transition
  // ==========================================
  moodOption: css({
    width: "5.3rem",
    height: "4.5rem",
    borderRadius: "0.6rem",
    border: "1px solid #322f45",
    background: "#e28847",
    color: "#000000",
    fontSize: "0.85rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "all 150ms ease",

    _hover: {
      background: "#f8d2a5",
      borderColor: "#524d6e",
    },
  }),


  // ==========================================
  // 2. EMOTION TAG BUTTONS
  // Tailwind:
  // rounded-full border-2 bg-[#181b20]
  // text-[0.7rem] font-medium py-1.5 px-2
  // text-center cursor-pointer transition
  // ==========================================

  emotionTagMint: css({
    borderRadius: "full",
    border: "2px solid rgba(124,201,164,0.8)",
    background: "#181b20",
    color: "#c7eedb",
    fontSize: "0.7rem",
    fontWeight: "medium",
    paddingY: "1.5",
    paddingX: "2",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 150ms ease",

    _hover: {
      background: "rgba(124,201,164,0.15)",
    },
  }),

  emotionTagBlue: css({
    borderRadius: "full",
    border: "2px solid rgba(142,197,232,0.8)",
    background: "#181b20",
    color: "#cde7f7",
    fontSize: "0.7rem",
    fontWeight: "medium",
    paddingY: "1.5",
    paddingX: "2",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 150ms ease",

    _hover: {
      background: "rgba(142,197,232,0.15)",
    },
  }),

  emotionTagYellow: css({
    borderRadius: "full",
    border: "2px solid rgba(229,210,131,0.8)",
    background: "#181b20",
    color: "#f7eec4",
    fontSize: "0.7rem",
    fontWeight: "medium",
    paddingY: "1.5",
    paddingX: "2",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 150ms ease",

    _hover: {
      background: "rgba(229,210,131,0.15)",
    },
  }),

  emotionTagCoral: css({
    borderRadius: "full",
    border: "2px solid rgba(232,165,152,0.8)",
    background: "#181b20",
    color: "#f9d5ce",
    fontSize: "0.7rem",
    fontWeight: "medium",
    paddingY: "1.5",
    paddingX: "2",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 150ms ease",

    _hover: {
      background: "rgba(232,165,152,0.15)",
    },
  }),


  // ==========================================
  // 3. PRIMARY ACTION BUTTON
  // Tailwind:
  // bg-[#2b273d] hover:bg-[#37324f]
  // border border-[#443e61] hover:border-[#6d6496]
  // rounded-[0.55rem] text-stone-100 text-xs
  // font-medium px-[1.6rem] py-[0.55rem]
  // cursor-pointer transition
  // ==========================================
  primaryButton: css({
    background: "#e28847",
    color: "#000000",
    border: "1px solid #443e61",
    borderRadius: "0.55rem",
    fontSize: "0.75rem",
    fontWeight: "medium",
    paddingX: "1.6rem",
    paddingY: "0.55rem",
    cursor: "pointer",
    transition: "all 150ms ease",

    _hover: {
      background: "#f8d2a5",
      borderColor: "#6d6496",
    },
  }),


  // ==========================================
  // 4. SECONDARY ACTION BUTTON
  // Tailwind:
  // bg-[#1c1a27] hover:bg-[#252233]
  // border border-[#322f45]
  // rounded-[0.55rem] text-stone-300 text-xs
  // font-medium px-[1.2rem] py-[0.55rem]
  // cursor-pointer transition
  // ==========================================
  secondaryButton: css({
    background: "#e28847",
    color: "#000000",
    border: "1px solid #322f45",
    borderRadius: "0.55rem",
    fontSize: "0.75rem",
    fontWeight: "medium",
    paddingX: "1.2rem",
    paddingY: "0.55rem",
    cursor: "pointer",
    transition: "all 150ms ease",

    _hover: {
      background: "#f8d2a5",
    },
  }),


  // ==========================================
  // 5. CARD CONTAINER
  // Tailwind:
  // rounded-xl border border-[#2e2b3f]
  // bg-[#1a1824]
  // ==========================================
  card: css({
    borderRadius: "0.75rem",
    border: "1px solid #2e2b3f",
    background: "#a1824",
  }),


  // ==========================================
  // 6. INNER CARD / STAT CONTAINER
  // Tailwind:
  // rounded-[0.65rem] border border-[#2b283b]
  // bg-[#14121c]
  // ==========================================
  innerCard: css({
    borderRadius: "0.65rem",
    border: "1px solid #2b283b",
    background: "#14121c",
  }),


  // ==========================================
  // 7. HEADER MENU BUTTON
  // Tailwind:
  // p-1 text-violet-300 hover:text-stone-100
  // transition-colors cursor-pointer
  // bg-transparent border-0 inline-flex
  // items-center justify-center
  // ==========================================
  headerMenuButton: css({
    padding: "1",
    color: "#010101",
    background: "transparent",
    border: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "color 150ms ease",

    _hover: {
      color: "#c0c0c0",
    },
  }),


  // ==========================================
  // 8. HEADER SECONDARY BUTTON
  // Tailwind:
  // p-1 text-stone-400 hover:text-stone-100
  // transition-colors cursor-pointer
  // bg-transparent border-0 inline-flex
  // items-center justify-center
  // ==========================================
  headerSecondaryButton: css({
    padding: "1",
    color: "#000000",
    background: "transparent",
    border: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "color 150ms ease",

    _hover: {
      color: "#000000",
    },
  }),


  // ==========================================
  // 9. BOTTOM NAVIGATION BUTTON
  // Tailwind:
  // py-[0.8rem] flex items-center justify-center
  // text-violet-300 hover:text-stone-100
  // hover:bg-[#1b1926] border-0 border-r
  // border-[#2b283b] bg-transparent
  // cursor-pointer transition
  // ==========================================
  bottomNavButton: css({
    paddingY: "0.8rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#814f2d",
    background: "transparent",
    border: "none",
    borderRight: "1px solid #2b283b",
    cursor: "pointer",
    transition: "all 150ms ease",

    _hover: {
      color: "#000000",
      background: "#814f2d",
    },
  }),


  // ==========================================
  // 10. CALENDAR DAY BUTTON
  // Tailwind input.css:
  // aspect-square rounded-[0.3rem]
  // border-[1.5px] border-[#2b283b]
  // bg-[#1f1d2c] hover:bg-[#29263a]
  // text-stone-300 text-[0.68rem]
  // font-medium leading-none flex flex-col
  // items-center justify-center gap-[0.1rem]
  // cursor-pointer transition
  // ==========================================
  calendarDayButton: css({
    aspectRatio: "1",
    borderRadius: "0.3rem",
    border: "1.5px solid #2b283b",
    background: "#e28847",
    color: "#000000",
    fontSize: "0.68rem",
    fontWeight: "medium",
    lineHeight: "1",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.1rem",
    cursor: "pointer",
    transition: "all 150ms ease",

    _hover: {
      background: "#814f2d",
    },

    _focusVisible: {
      outline: "none",
      boxShadow: "0 0 0 2px #c4b5fd",
    },

    // Tailwind:
    // .calendar-day-btn[data-today="true"]
    // ring-1 ring-violet-400 border-violet-400 text-violet-200
    '&[data-today="true"]': {
      boxShadow: "0 0 0 1px #a78bfa",
      borderColor: "#a78bfa",
      color: "#ddd6fe",
    },

    // Tailwind:
    // .calendar-day-btn[data-selected="true"]
    // border-violet-300 bg-[#302b47]
    // text-white font-bold
    '&[data-selected="true"]': {
      borderColor: "#c4b5fd",
      background: "#302b47",
      color: "white",
      fontWeight: "bold",
    },
  }),


  // ==========================================
  // 11. CALENDAR MOOD INDICATOR
  // Tailwind input.css:
  // inline-flex items-center gap-[0.15rem]
  // text-[0.46rem] font-semibold
  // tracking-tight text-stone-300
  // ==========================================
  calendarMoodIndicator: css({
    display: "inline-flex",
    alignItems: "center",
    gap: "0.15rem",
    fontSize: "0.46rem",
    fontWeight: "semibold",
    letterSpacing: "tight",
    color: "#000000",

    _before: {
      content: '""',
      width: "0.35rem",
      height: "0.35rem",
      borderRadius: "full",
      background: "currentColor",
    },
  }),


  // ==========================================
  // 12. CALENDAR MOOD INDICATOR COLORS
  // Tailwind input.css:
  // .calendar-day-btn[data-mood="Great"]
  // .calendar-mood-indicator::before
  // text-[#7cc9a4]
  // ==========================================
  calendarMoodGreat: css({
    color: "#7cc9a4",
  }),

  // Tailwind:
  // .calendar-day-btn[data-mood="Good"]
  // .calendar-mood-indicator::before
  // text-[#8ec5e8]
  calendarMoodGood: css({
    color: "#8ec5e8",
  }),

  // Tailwind:
  // .calendar-day-btn[data-mood="Neutral"]
  // .calendar-mood-indicator::before
  // text-[#e5d283]
  calendarMoodNeutral: css({
    color: "#e5d283",
  }),

  // Tailwind:
  // .calendar-day-btn[data-mood="Bad"]
  // .calendar-mood-indicator::before
  // text-[#e8a598]
  calendarMoodBad: css({
    color: "#e8a598",
  }),

  // Tailwind:
  // .calendar-day-btn[data-mood="Terrible"]
  // .calendar-mood-indicator::before
  // text-[#e58585]
  calendarMoodTerrible: css({
    color: "#e58585",
  }),

  //div flexbox styles
  moodScreen: css({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "4",
  }),

  moodOptionsContainer: css({
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "3",
  }),

  emotionTagsContainer: css({
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "2",
  }),
  moodSelectorGroup: css({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "0.6rem",
  maxWidth: "18.5rem",
  }),


  //Mood calendar style:

// Main calendar section
moodCalendarView: css({
  display: "flex",
  flexDirection: "column",
  flex: "1",
  gap: "4",

  "&[hidden]": {
    display: "none !important",
  },
}),

// Check-in summary card
calendarSummary: css({
  borderRadius: "xl",
  border: "1px solid #2e2b3f",
  backgroundColor: "#e28847",
  paddingX: "3",
  paddingY: "0.65rem",
}),

calendarSummaryTitle: css({
  fontSize: "xs",
  fontWeight: "semibold",
  marginBottom: "0.45rem",
}),

calendarSummaryGrid: css({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "0.6rem",
}),

calendarSummaryItem: css({
  borderRadius: "0.65rem",
  backgroundColor: "#e28847",
  paddingY: "0.45rem",
  paddingX: "2",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
}),

calendarSummaryNumber: css({
  fontSize: "1.15rem",
  fontWeight: "semibold",
  color: "#f5f5f4",
}),

calendarSummaryLabel: css({
  fontSize: "0.88rem",
  color: "#000000",
}),

// Month navigation
calendarMonthNavigation: css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
  paddingX: "1",
}),

calendarMonthButton: css({
  borderRadius: "full",
  border: "1px solid #3f3b54",
  backgroundColor: "#1f1d2c",
  paddingX: "2.5",
  paddingY: "1",
  fontSize: "xs",
  fontWeight: "semibold",
  color: "#e7e5e4",
  cursor: "pointer",
  transition: "all 150ms ease",

  "&:hover:not(:disabled)": {
    backgroundColor: "#29263a",
  },

  "&:disabled": {
    opacity: "0.4",
    cursor: "not-allowed",
  },
}),

calendarMonthLabel: css({
  borderRadius: "full",
  border: "1px solid #3f3b54",
  backgroundColor: "#1f1d2c",
  paddingX: "1.15rem",
  paddingY: "0.2rem",
  fontSize: "0.68rem",
  fontWeight: "semibold",
  letterSpacing: "0.08em",
  color: "#e7e5e4",
}),

// Weekday headings
calendarWeekdays: css({
  display: "grid",
  gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
  gap: "1",
  textAlign: "center",
  fontSize: "0.56rem",
  fontWeight: "semibold",
  color: "#78716c",
}),

// Calendar day grid
calendarDaysGrid: css({
  display: "grid",
  gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
  gap: "1",
}),

// Selected day information
calendarSelectedInfo: css({
  borderRadius: "xl",
  border: "1px solid #2e2b3f",
  backgroundColor: "#e28847",
  paddingX: "0.85rem",
  paddingY: "0.65rem",
  fontSize: "xs",
  lineHeight: "1.45",
  color: "#d6d3d1",
}),

calendarSelectedHeader: css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
  marginBottom: "0.125rem",
}),

calendarSelectedDate: css({
  fontWeight: "bold",
  color: "#f5f5f4",
}),

// Delete check-in button
calendarDeleteButton: css({
  borderRadius: "0.35rem",
  border: "1px solid #5c2838",
  backgroundColor: "#2a1820",
  color: "#fda4af",
  fontSize: "0.68rem",
  fontWeight: "semibold",
  paddingX: "0.55rem",
  paddingY: "0.2rem",
  cursor: "pointer",

  "&:hover": {
    borderColor: "#fb7185",
    backgroundColor: "#3f1d2b",
  },

  "&[hidden]": {
    display: "none !important",
  },
}),

calendarEmptySlot: css({
  aspectRatio: "1 / 1",
}),
calendarNavButton: css({
  backgroundColor: "#e28847",
  border: "1px solid #7c69b5",
  borderRadius: "0.55rem",
  color: "white",
  fontSize: "xs",
  fontWeight: "medium",
  paddingX: "1.6rem",
  paddingY: "0.55rem",
  cursor: "pointer",
  transition: "all 150ms ease",

  "&:hover": {
    backgroundColor: "#e28847",
  },
  }),

  emotionTagsGroup: css({
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "1.5",
    marginBottom: "4",
    maxHeight: "245px",
    overflowY: "auto",
    paddingRight: "0.5",
  }),
};
