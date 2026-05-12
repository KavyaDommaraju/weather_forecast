type Props = {
  onLocate: () => void;
  locating: boolean;
  onToggleSave: () => void;
  isSaved: boolean;
};

export function LocationActions({
  onLocate,
  locating,
  onToggleSave,
  isSaved,
}: Props) {
  return (
    <div className="flex w-full flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
      <button
        type="button"
        onClick={onLocate}
        disabled={locating}
        className="inline-flex min-h-[44px] flex-1 touch-manipulation items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-slate-100 shadow-sm backdrop-blur-md transition hover:border-sky-400/35 hover:bg-white/[0.09] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
      >
        {locating ? (
          <span
            className="h-4 w-4 animate-spin rounded-full border-2 border-sky-400/30 border-t-sky-400"
            aria-hidden
          />
        ) : (
          <svg
            className="h-5 w-5 shrink-0 text-sky-300"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            aria-hidden
          >
            <path
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 21c3 0 6-3 6-7 0-5-6-11-6-11S6 9 6 14c0 4 3 7 6 7z"
            />
            <circle cx="12" cy="14" r="2" fill="currentColor" stroke="none" />
          </svg>
        )}
        <span>{locating ? "Locating…" : "My location"}</span>
      </button>

      <button
        type="button"
        onClick={onToggleSave}
        disabled={locating}
        className={`inline-flex min-h-[44px] flex-1 touch-manipulation items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-medium shadow-sm backdrop-blur-md transition sm:flex-none ${
          isSaved
            ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-100 hover:bg-emerald-500/20"
            : "border-white/15 bg-white/[0.06] text-slate-100 hover:border-sky-400/35 hover:bg-white/[0.09]"
        } disabled:cursor-not-allowed disabled:opacity-50`}
      >
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden>
          {isSaved ? (
            <path
              fill="currentColor"
              d="M12 17.5 5.83 21l1.64-7.03L2 9.24l7.19-.61L12 2l2.81 6.63 7.19.61-5.47 4.73L12 17.5z"
            />
          ) : (
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              d="M12 17.5 5.83 21l1.64-7.03L2 9.24l7.19-.61L12 2l2.81 6.63 7.19.61-5.47 4.73L12 17.5z"
            />
          )}
        </svg>
        <span>{isSaved ? "Saved" : "Save place"}</span>
      </button>
    </div>
  );
}
