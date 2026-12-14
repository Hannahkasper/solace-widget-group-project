import { css } from "../styled-system/css";
export const styles = {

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
    background: "#1f1d2c",
    color: "stone.300",
    fontSize: "0.85rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "all 150ms ease",

    _hover: {
      background: "#282538",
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
    background: "#2b273d",
    color: "stone.100",
    border: "1px solid #443e61",
    borderRadius: "0.55rem",
    fontSize: "0.75rem",
    fontWeight: "medium",
    paddingX: "1.6rem",
    paddingY: "0.55rem",
    cursor: "pointer",
    transition: "all 150ms ease",

    _hover: {
      background: "#37324f",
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
    background: "#1c1a27",
    color: "stone.300",
    border: "1px solid #322f45",
    borderRadius: "0.55rem",
    fontSize: "0.75rem",
    fontWeight: "medium",
    paddingX: "1.2rem",
    paddingY: "0.55rem",
    cursor: "pointer",
    transition: "all 150ms ease",

    _hover: {
      background: "#252233",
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
    background: "#1a1824",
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
    color: "violet.300",
    background: "transparent",
    border: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "color 150ms ease",

    _hover: {
      color: "stone.100",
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
    color: "stone.400",
    background: "transparent",
    border: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "color 150ms ease",

    _hover: {
      color: "stone.100",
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
    color: "violet.300",
    background: "transparent",
    border: "none",
    borderRight: "1px solid #2b283b",
    cursor: "pointer",
    transition: "all 150ms ease",

    _hover: {
      color: "stone.100",
      background: "#1b1926",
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
    background: "#1f1d2c",
    color: "stone.300",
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
      background: "#29263a",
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
    color: "stone.300",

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

};
