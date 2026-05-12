import { useEffect, useRef, useState } from "react";
import { searchPlaces } from "../api/openMeteo";
import type { GeoResult } from "../types/weather";

type Props = {
  onSelect: (place: GeoResult) => void;
  busy?: boolean;
};

export function SearchBar({ onSelect, busy }: Props) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [results, setResults] = useState<GeoResult[]>([]);
  const [loading, setLoading] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  useEffect(() => {
    const t = window.setTimeout(async () => {
      const query = q.trim();
      if (query.length < 2) {
        setResults([]);
        return;
      }
      setLoading(true);
      try {
        const data = await searchPlaces(query);
        setResults(data.results ?? []);
        setOpen(true);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 280);
    return () => window.clearTimeout(t);
  }, [q]);

  return (
    <div ref={wrapRef} className="relative w-full max-w-xl">
      <label className="sr-only" htmlFor="city-search">
        Search city
      </label>
      <div className="group relative flex min-h-[44px] items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-[0_8px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl transition focus-within:border-sky-400/40 focus-within:bg-white/[0.07] focus-within:shadow-[0_12px_48px_rgba(14,165,233,0.12)]">
        <svg
          className="h-5 w-5 shrink-0 text-slate-400 transition group-focus-within:text-sky-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
          />
        </svg>
        <input
          id="city-search"
          type="search"
          autoComplete="off"
          placeholder="Search any city…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => results.length && setOpen(true)}
          className="min-w-0 flex-1 bg-transparent text-base text-slate-100 placeholder:text-slate-500 outline-none"
        />
        {(loading || busy) && (
          <span
            className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-sky-400/30 border-t-sky-400"
            aria-hidden
          />
        )}
      </div>

      {open && results.length > 0 && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+10px)] z-50 max-h-72 overflow-auto rounded-2xl border border-white/10 bg-slate-950/95 py-2 shadow-2xl backdrop-blur-xl animate-fade-in"
        >
          {results.map((r) => (
            <li key={`${r.id}-${r.latitude}-${r.longitude}`}>
              <button
                type="button"
                role="option"
                className="flex min-h-[44px] w-full touch-manipulation flex-col gap-0.5 px-4 py-3 text-left text-sm transition hover:bg-white/10"
                onClick={() => {
                  onSelect(r);
                  setQ("");
                  setOpen(false);
                  setResults([]);
                }}
              >
                <span className="font-medium text-slate-100">{r.name}</span>
                <span className="text-xs text-slate-400">
                  {[r.admin1, r.country_code].filter(Boolean).join(" · ")}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
