
export const styles = {
  page: "min-h-full bg-[#FAF9F7] p-6 lg:p-8",

  // Page Header
  header:
    "mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between",

  eyebrow:
    "mb-2 text-xs font-semibold tracking-[0.12em] text-[#E2793D]",

  title: "text-2xl font-semibold tracking-tight text-[#252525]",

  description: "mt-2 text-sm text-[#8A8178]",

  addButton:
    "inline-flex items-center justify-center gap-2 self-start rounded-lg bg-[#E2793D] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#CF6834] focus:outline-none focus:ring-2 focus:ring-[#E2793D] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",

  // Summary Cards
  statsGrid:
    "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3",

  statsCard:
    "rounded-xl border border-[#EAE5DF] bg-white p-5 shadow-sm",

  statsCardHeader:
    "mb-4 flex items-center justify-between",

  statsLabel: "text-sm font-medium text-[#8A8178]",

  statsIcon: "text-[#B66D43]",

  statsValue: "text-3xl font-semibold tracking-tight text-[#252525]",

  statsDescription: "mt-1 text-xs text-[#8A8178]",

  // Team Members
  teamSection:
    "mt-8 rounded-xl border border-[#EAE5DF] bg-white p-5 shadow-sm",

  teamHeader:
    "mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",

  sectionTitle:
    "text-lg font-semibold tracking-tight text-[#252525]",

  sectionDescription:
    "mt-1 text-sm text-[#8A8178]",

  staffCount:
    "text-sm font-medium text-[#8A8178]",

  // Search and Filter
  toolbar: "mb-5 flex flex-col gap-3 sm:flex-row",

  searchWrapper: "relative min-w-0 flex-1",

  searchIcon:
    "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#A69D94]",

  searchInput:
    "h-11 w-full rounded-lg border border-[#EAE5DF] bg-white pl-10 pr-4 text-sm text-[#252525] outline-none transition-colors placeholder:text-[#A69D94] focus:border-[#E2793D] focus:ring-2 focus:ring-[#E2793D]/10",

  filterSelect:
    "h-11 rounded-lg border border-[#EAE5DF] bg-white px-4 text-sm text-[#514A44] outline-none focus:border-[#E2793D] sm:min-w-[150px]",

  // Staff List
  staffList: "divide-y divide-[#F0ECE7]",

  staffRow:
    "flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between",

  staffName: "text-sm font-semibold text-[#252525]",

  staffId: "mt-1 text-xs text-[#8A8178]",

  staffActions:
    "flex flex-col gap-3 sm:flex-row sm:items-center",

  statusBadge:
    "w-fit rounded-full px-3 py-1 text-xs font-medium",

  activeBadge: "bg-green-50 text-green-700",

  disabledBadge: "bg-red-50 text-red-700",

  accessButton:
    "inline-flex items-center justify-center gap-2 rounded-lg border border-[#EAE5DF] bg-white px-3 py-2 text-xs font-semibold text-[#514A44] transition-colors hover:border-[#E2793D] hover:bg-[#FBF0E9] hover:text-[#B66D43] focus:outline-none focus:ring-2 focus:ring-[#E2793D]/20",

  // Loading State
  loadingState:
    "flex flex-col items-center justify-center gap-3 py-14 text-center",

  loader:
    "h-8 w-8 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#E2793D]",

  loadingText: "text-sm font-medium text-[#8A8178]",

  // Error State
  errorState:
    "flex flex-col items-center justify-center rounded-xl border border-[#F2D5CC] bg-[#FFF7F4] px-5 py-10 text-center",

  errorIcon:
    "mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#FCE8E2] text-[#C45D48]",

  errorTitle: "text-sm font-semibold text-[#A84435]",

  errorDescription:
    "mt-2 max-w-sm text-sm leading-6 text-[#8A8178]",

  retryButton:
    "mt-5 inline-flex items-center justify-center rounded-lg bg-[#E2793D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#CF6834] focus:outline-none focus:ring-2 focus:ring-[#E2793D] focus:ring-offset-2",

  // Empty State
  emptyState:
    "flex flex-col items-center justify-center py-14 text-center",

  emptyIcon: "mb-3 text-[#C5BDB4]",

  emptyTitle: "text-sm font-semibold text-[#252525]",

  emptyDescription: "mt-1 text-sm text-[#8A8178]",


  // Staff Actions
  staffActions:
    "flex flex-col gap-3 sm:flex-row sm:items-center",

  accessButton:
    "inline-flex items-center justify-center gap-2 rounded-lg border border-[#EAE5DF] bg-white px-3 py-2 text-xs font-semibold text-[#514A44] transition-colors hover:border-[#E2793D] hover:bg-[#FBF0E9] hover:text-[#B66D43] focus:outline-none focus:ring-2 focus:ring-[#E2793D]/20",

  // Confirmation Dialog
  modalOverlay:
    "fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm",

  confirmationModal:
    "w-full max-w-md rounded-2xl border border-[#EAE5DF] bg-white p-6 shadow-xl",

  modalHeader:
    "mb-5 flex items-center justify-between",

  confirmationIcon:
    "flex h-11 w-11 items-center justify-center rounded-xl bg-[#FBF0E9] text-[#B66D43]",

  closeButton:
    "rounded-lg p-2 text-[#8A8178] transition-colors hover:bg-[#FAF9F7] disabled:opacity-50",

  modalTitle:
    "text-lg font-semibold tracking-tight text-[#252525]",

  modalDescription:
    "mt-2 text-sm leading-6 text-[#8A8178]",

  staffDetails:
    "mt-5 flex items-center justify-between rounded-lg border border-[#EAE5DF] bg-[#FAF9F7] px-4 py-3 text-sm text-[#8A8178]",

  staffDetailsValue:
    "font-semibold text-[#252525]",

  mutationError:
    "mt-4 rounded-lg border border-[#F2D5CC] bg-[#FFF7F4] p-3 text-sm text-[#A84435]",

  modalActions:
    "mt-7 flex justify-end gap-3",

  cancelButton:
    "inline-flex h-10 items-center justify-center rounded-lg border border-[#EAE5DF] bg-white px-4 text-sm font-semibold text-[#514A44] transition-colors hover:bg-[#FAF9F7] disabled:opacity-50",

  confirmButton:
    "inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#C45D48] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#A84435] disabled:cursor-not-allowed disabled:opacity-60",

};
