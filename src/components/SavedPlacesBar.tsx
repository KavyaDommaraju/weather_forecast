import type { GeoResult } from "../types/weather";
import { placeKeyFromResult } from "../lib/placeKey";

type Props = {
  saved: GeoResult[];
  active: GeoResult;
  onSelect: (place: GeoResult) => void;
  onRemove: (place: GeoResult) => void;
};

export function SavedPlacesBar({ saved, active, onSelect, onRemove }: Props) {
  if (saved.length === 0) return null;

  const activeKey = placeKeyFromResult(active);

  return (
    <div className="w-full min-w-0">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
        Saved places
      </p>
      <div
        className="-mx-1 flex max-w-full gap-2 overflow-x-auto px-1 pb-1 pt-0.5 [scrollbar-width:thin] snap-x snap-mandatory sm:flex-wrap sm:overflow-visible"
        role="list"
      >
        {saved.map((p) => {
          const key = placeKeyFromResult(p);
          const selected = key === activeKey;
          return (
            <div
              key={key}
              role="listitem"
              className="snap-start shrink-0"
            >
              <div
                className={`flex max-w-[min(100vw-3rem,18rem)] items-stretch overflow-hidden rounded-full border text-sm shadow-sm transition ${
                  selected
                    ? "border-sky-400/50 bg-sky-500/15 text-white ring-1 ring-sky-400/30"
                    : "border-white/10 bg-white/[0.06] text-slate-200 hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelect(p)}
                  className="min-h-[44px] min-w-0 flex-1 touch-manipulation px-3 py-2 text-left font-medium outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
                >
                  <span className="block truncate">
                    {p.name}
                    {p.country_code ? (
                      <span className="font-normal text-slate-400"> · {p.country_code}</span>
                    ) : null}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onRemove(p);
                  }}
                  className="touch-manipulation border-l border-white/10 px-3 text-slate-400 transition hover:bg-white/10 hover:text-white"
                  aria-label={`Remove ${p.name} from saved`}
                >
                  <span aria-hidden className="text-lg leading-none">
                    ×
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
