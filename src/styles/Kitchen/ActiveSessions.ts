
export const styles = {
  page: "min-h-screen bg-[#FAF9F7]",

  container:
    "flex min-h-[calc(100vh-72px)] bg-[#FAF9F7]",

  content:
    "min-w-0 flex-1 bg-[#FAF9F7] px-6 py-8 text-[#252525] lg:px-8",

  heading: "mb-8",

  eyebrow:
    "mb-2 text-xs font-semibold tracking-[0.12em] text-[#E2793D]",

  title:
    "text-2xl font-semibold tracking-tight text-[#252525]",

  subtitle:
    "mt-2 text-sm text-[#8A8178]",

  // Session summary cards
  statsGrid:
    "mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",

  statsCard:
    "rounded-xl border border-[#EAE5DF] bg-white p-5 shadow-sm",

  statsLabel:
    "text-sm font-medium text-[#8A8178]",

  statsValue:
    "mt-2 text-3xl font-semibold text-[#252525]",

  // Active sessions section
  sessionsSection:
    "rounded-xl border border-[#EAE5DF] bg-white p-5 shadow-sm",

  sessionsHeading:
    "mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",

  sessionsTitle:
    "text-lg font-semibold text-[#252525]",

  sessionsDescription:
    "text-sm text-[#8A8178]",

  // Loading, error and empty states
  sessionsState:
    "flex min-h-[250px] items-center justify-center",

  loadingState:
    "flex flex-col items-center justify-center gap-3",

  loader:
    "h-8 w-8 animate-spin rounded-full border-4 border-[#F5E2D5] border-t-[#E2793D]",

  loadingText:
    "text-sm font-medium text-[#252525]",

  loadingDescription:
    "text-xs text-[#8A8178]",

  errorState:
    "flex flex-col items-center justify-center gap-3 text-center",

  errorTitle:
    "text-base font-semibold text-[#252525]",

  errorDescription:
    "max-w-md text-sm text-[#8A8178]",

  emptyState:
    "flex flex-col items-center justify-center gap-3 py-12 text-center",

  emptyTitle:
    "text-base font-semibold text-[#252525]",

  emptyDescription:
    "max-w-md text-sm text-[#8A8178]",
};
