export const modalStyles = {
  overlay:
    "fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm",

  modal:
    "w-full max-w-md rounded-2xl border border-[#EAE5DF] bg-white p-6 shadow-xl",

  header: "mb-5 flex items-center justify-between",

  headingGroup: "flex min-w-0 items-center gap-3",

  icon: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF1ED] text-[#B64B40]",

  title: "text-lg font-semibold tracking-tight text-[#252525]",

  actions: "flex items-center justify-end gap-3",

  cancelButton:
    "inline-flex h-11 w-[120px] items-center justify-center rounded-lg border border-[#EAE5DF] bg-white px-4 text-sm font-semibold text-[#514A44] transition-colors hover:bg-[#FAF9F7] disabled:opacity-50",

  confirmButton:
    "inline-flex h-11 w-[120px] items-center justify-center gap-2 rounded-lg border border-[#D96F32] bg-[#E2793D] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#CF6834] disabled:cursor-not-allowed disabled:opacity-60",

  dismissButton:
    "rounded-lg p-2 text-[#8A8178] transition-colors hover:bg-[#FAF9F7] disabled:opacity-50",

  description: "text-sm leading-6 text-[#8A8178]",

  error: "mt-4 rounded-lg bg-[#FFF1ED] p-3 text-sm text-[#B64B40]",

  divider: "my-6 border-t border-[#F0ECE7]",

  loader: "animate-spin",
};
