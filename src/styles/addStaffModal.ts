
export const modalStyles = {
  overlay:
    "fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm",

  modal:
    "w-full max-w-md rounded-2xl border border-[#EAE5DF] bg-white p-6 shadow-xl",

  header:
    "mb-7 flex items-start justify-between gap-4",

  headingGroup:
    "flex min-w-0 items-center gap-3",

  icon:
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FBF0E9] text-[#B66D43]",

  title:
    "text-lg font-semibold tracking-tight text-[#252525]",

  subtitle:
    "mt-1 text-sm text-[#8A8178]",

  closeButton:
    "rounded-lg p-2 text-[#8A8178] transition-colors hover:bg-[#FAF9F7] disabled:opacity-50",

  formGroup:
    "flex flex-col gap-2",

  label:
    "text-sm font-medium text-[#514A44]",

  input:
    "h-11 w-full rounded-lg border border-[#EAE5DF] bg-white px-3 text-sm text-[#252525] outline-none transition-colors placeholder:text-[#A69D94] focus:border-[#E2793D] focus:ring-2 focus:ring-[#E2793D]/10 disabled:opacity-60",

  actions:
    "mt-8 flex justify-end gap-3",

  cancelButton:
    "inline-flex h-11 items-center justify-center rounded-lg border border-[#EAE5DF] bg-white px-5 text-sm font-semibold text-[#514A44] transition-colors hover:bg-[#FAF9F7] disabled:opacity-50",

  submitButton:
    "inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#E2793D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#CF6834] disabled:cursor-not-allowed disabled:opacity-60",

  successContent:
    "flex flex-col gap-5",

  generatedField:
    "rounded-xl border border-[#EAE5DF] bg-[#FAF9F7] p-4",

  generatedValue:
    "mt-2 text-2xl font-semibold tracking-tight text-[#252525]",

  pinRow:
    "mt-2 flex items-center justify-between gap-3",

  pinValue:
    "text-2xl font-bold tracking-[0.15em] text-[#E2793D]",

  copyButton:
    "inline-flex items-center gap-2 rounded-lg border border-[#EAE5DF] bg-white px-3 py-2 text-sm font-medium text-[#514A44] transition-colors hover:bg-[#F5F0EB]",

  successDescription:
    "text-xs leading-5 text-[#8A8178]",

  error:
    "mt-4 rounded-lg bg-[#FFF1ED] p-3 text-sm text-[#B64B40]",

  loader:
    "animate-spin",
};
