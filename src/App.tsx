import { useEffect, useMemo, useState } from "react";
import { fetchForecast } from "./api/openMeteo";
import { reverseGeocodeLabel } from "./api/reverseGeocode";
import { SceneBackdrop } from "./components/SceneBackdrop";
import { SearchBar } from "./components/SearchBar";
import { LocationActions } from "./components/LocationActions";
import { SavedPlacesBar } from "./components/SavedPlacesBar";
import { WeatherGlyph } from "./components/WeatherGlyph";
import { usePlaceSelection } from "./hooks/usePlaceSelection";
import { describeGeolocationFailure, requestBrowserPosition } from "./lib/geolocation";
import {
  compassDirection,
  formatClock,
  formatFullDate,
  formatHourLabel,
  formatWeekday,
} from "./lib/format";
import { getWeatherMeta } from "./lib/weatherCodes";
import { formatTemp } from "./lib/temp";
import type { ForecastResponse } from "./types/weather";
import type { GeoResult } from "./types/weather";

const DEFAULT_PLACE: GeoResult = {
  id: -1,
  name: "Paris",
  latitude: 48.8566,
  longitude: 2.3522,
  country_code: "FR",
};

function isDayHour(hourIso: string, data: ForecastResponse): boolean {
  const day = hourIso.slice(0, 10);
  const idx = data.daily.time.indexOf(day);
  if (idx === -1) return Boolean(data.current.is_day);
  const t = new Date(hourIso).getTime();
  const rise = new Date(data.daily.sunrise[idx]).getTime();
  const set = new Date(data.daily.sunset[idx]).getTime();
  return t >= rise && t <= set;
}

function sliceHourly(data: ForecastResponse) {
  const cur = data.current.time;
  const times = data.hourly.time;
  let idx = times.findIndex((t) => new Date(t) >= new Date(cur));
  if (idx === -1) idx = 0;
  const end = Math.min(idx + 24, times.length);
  const rows: {
    time: string;
    temp: number;
    code: number;
    pop: number;
  }[] = [];
  for (let i = idx; i < end; i++) {
    rows.push({
      time: times[i],
      temp: data.hourly.temperature_2m[i],
      code: data.hourly.weather_code[i],
      pop: data.hourly.precipitation_probability[i],
    });
  }
  return rows;
}

export default function App() {
  const { place, setPlace, saved, isSaved, toggleSaveCurrent, removeSaved } =
    usePlaceSelection(DEFAULT_PLACE);
  const [data, setData] = useState<ForecastResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [unit, setUnit] = useState<"C" | "F">("C");
  const [geoBusy, setGeoBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchForecast(place.latitude, place.longitude);
        if (!cancelled) setData(res);
      } catch (e) {
        if (!cancelled)
          setError(e instanceof Error ? e.message : "Something went wrong.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [place.latitude, place.longitude]);

  const hourly = useMemo(() => (data ? sliceHourly(data) : []), [data]);

  const meta = data
    ? getWeatherMeta(data.current.weather_code, Boolean(data.current.is_day))
    : getWeatherMeta(0, true);

  const backdropCode = data?.current.weather_code ?? 1;
  const backdropDay = data ? Boolean(data.current.is_day) : true;

  async function handleLocate() {
    setGeoBusy(true);
    setError(null);
    try {
      const pos = await requestBrowserPosition();
      const { latitude, longitude } = pos.coords;
      const label = await reverseGeocodeLabel(latitude, longitude);
      setPlace({
        id: -2,
        name: label.name,
        latitude,
        longitude,
        country_code: label.country_code,
      });
    } catch (e) {
      setError(describeGeolocationFailure(e));
    } finally {
      setGeoBusy(false);
    }
  }

  return (
    <>
      <SceneBackdrop weatherCode={backdropCode} isDay={backdropDay} />

      <div className="relative mx-auto flex min-h-[100dvh] max-w-6xl flex-col gap-8 px-4 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-[calc(1.5rem+env(safe-area-inset-top))] sm:gap-10 sm:px-8 sm:pb-16 sm:pt-10">
        <header className="flex animate-fade-in flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="min-w-0 space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-sky-300/90 sm:text-xs">
              Open-Meteo · live
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Aura Weather
            </h1>
            <p className="max-w-md text-pretty text-sm leading-relaxed text-slate-400 sm:text-base">
              Saved cities, your location, and a layout tuned for phones — search anywhere on Earth.
            </p>
          </div>

          <div className="flex w-full min-w-0 flex-col gap-5 lg:max-w-xl lg:items-end">
            <SavedPlacesBar
              saved={saved}
              active={place}
              onSelect={setPlace}
              onRemove={removeSaved}
            />

            <LocationActions
              onLocate={handleLocate}
              locating={geoBusy}
              onToggleSave={toggleSaveCurrent}
              isSaved={isSaved}
            />

            <div className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center md:justify-end">
              <div className="flex rounded-full border border-white/10 bg-white/5 p-1 font-mono text-xs backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setUnit("C")}
                  className={`min-h-[44px] min-w-[44px] touch-manipulation rounded-full px-4 py-2 transition ${
                    unit === "C"
                      ? "bg-white/15 text-white shadow-inner"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  °C
                </button>
                <button
                  type="button"
                  onClick={() => setUnit("F")}
                  className={`min-h-[44px] min-w-[44px] touch-manipulation rounded-full px-4 py-2 transition ${
                    unit === "F"
                      ? "bg-white/15 text-white shadow-inner"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  °F
                </button>
              </div>
              <SearchBar onSelect={setPlace} busy={loading} />
            </div>
          </div>
        </header>

        {error && (
          <div
            role="alert"
            className="rounded-2xl border border-rose-500/30 bg-rose-950/40 px-4 py-3 text-sm text-rose-100 backdrop-blur-md"
          >
            {error}
          </div>
        )}

        <main className="flex flex-col gap-8">
          {loading && !data ? (
            <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
              <div className="h-64 animate-pulse rounded-3xl bg-white/5 ring-1 ring-white/10 sm:h-72" />
              <div className="grid gap-4">
                <div className="h-24 animate-pulse rounded-2xl bg-white/5 ring-1 ring-white/10" />
                <div className="h-24 animate-pulse rounded-2xl bg-white/5 ring-1 ring-white/10" />
                <div className="h-24 animate-pulse rounded-2xl bg-white/5 ring-1 ring-white/10" />
              </div>
            </div>
          ) : data ? (
            <>
              <section className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-stretch">
                <article className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl animate-fade-in sm:p-8">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl" />
                  <div className="relative flex flex-col gap-8">
                    <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 space-y-3">
                        <p className="text-xs font-medium text-sky-200/90 sm:text-sm">
                          {formatFullDate(data.current.time.slice(0, 10))}
                        </p>
                        <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                          {place.name}
                          {place.country_code ? (
                            <span className="text-slate-400">, {place.country_code}</span>
                          ) : null}
                        </h2>
                        <p className="text-xs text-slate-400 sm:text-sm">
                          {data.timezone.replaceAll("_", " ")}
                        </p>
                        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-slate-200 backdrop-blur-md sm:text-sm">
                          <span className="font-medium">{meta.label}</span>
                        </p>
                      </div>
                      <div className="flex w-full shrink-0 flex-row items-center justify-between gap-4 sm:w-auto sm:justify-end">
                        <WeatherGlyph
                          kind={meta.icon}
                          className="h-24 w-24 sm:h-36 sm:w-36"
                        />
                        <div className="text-right">
                          <p className="font-mono text-5xl font-medium tabular-nums tracking-tight text-white sm:text-7xl">
                            <span>
                              {Math.round(
                                unit === "C"
                                  ? data.current.temperature_2m
                                  : (data.current.temperature_2m * 9) / 5 + 32,
                              )}
                            </span>
                            <span className="text-3xl text-slate-300 sm:text-4xl">°{unit}</span>
                          </p>
                          <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                            Feels {formatTemp(data.current.apparent_temperature, unit)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <dl className="relative grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                      <div className="rounded-2xl border border-white/5 bg-black/20 px-3 py-3 backdrop-blur-md sm:px-4">
                        <dt className="text-[10px] font-medium uppercase tracking-wide text-slate-500 sm:text-xs">
                          Humidity
                        </dt>
                        <dd className="mt-1 font-mono text-base text-slate-100 sm:text-lg">
                          {Math.round(data.current.relative_humidity_2m)}%
                        </dd>
                      </div>
                      <div className="rounded-2xl border border-white/5 bg-black/20 px-3 py-3 backdrop-blur-md sm:px-4">
                        <dt className="text-[10px] font-medium uppercase tracking-wide text-slate-500 sm:text-xs">
                          Wind
                        </dt>
                        <dd className="mt-1 font-mono text-base leading-snug text-slate-100 sm:text-lg">
                          {Math.round(data.current.wind_speed_10m)}{" "}
                          <span className="text-slate-400">km/h</span>{" "}
                          <span className="text-slate-400">
                            {compassDirection(data.current.wind_direction_10m)}
                          </span>
                        </dd>
                      </div>
                      <div className="rounded-2xl border border-white/5 bg-black/20 px-3 py-3 backdrop-blur-md sm:px-4">
                        <dt className="text-[10px] font-medium uppercase tracking-wide text-slate-500 sm:text-xs">
                          Precipitation
                        </dt>
                        <dd className="mt-1 font-mono text-base text-slate-100 sm:text-lg">
                          {data.current.precipitation.toFixed(1)}{" "}
                          <span className="text-slate-400">mm</span>
                        </dd>
                      </div>
                      <div className="rounded-2xl border border-white/5 bg-black/20 px-3 py-3 backdrop-blur-md sm:px-4">
                        <dt className="text-[10px] font-medium uppercase tracking-wide text-slate-500 sm:text-xs">
                          Sun
                        </dt>
                        <dd className="mt-1 font-mono text-xs leading-relaxed text-slate-100 sm:text-sm">
                          ↑ {formatClock(data.daily.sunrise[0])}{" "}
                          <span className="text-slate-500">·</span> ↓{" "}
                          {formatClock(data.daily.sunset[0])}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </article>

                <aside className="flex flex-col gap-4 animate-fade-in [animation-delay:80ms]">
                  <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.09] to-transparent p-5 backdrop-blur-xl sm:p-6">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 sm:text-sm">
                      Snapshot
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:mt-4">
                      Conditions refresh from global weather models — no API keys, no accounts.
                      Use saved places and geolocation for faster jumps.
                    </p>
                  </div>
                  <div className="flex flex-1 flex-col justify-center rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl sm:p-6">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500 sm:text-xs">
                      Coordinates
                    </p>
                    <p className="mt-2 font-mono text-base text-sky-100 sm:mt-3 sm:text-lg">
                      {place.latitude.toFixed(2)}°, {place.longitude.toFixed(2)}°
                    </p>
                  </div>
                </aside>
              </section>

              <section className="animate-fade-in [animation-delay:120ms]">
                <div className="mb-3 flex items-end justify-between gap-4 sm:mb-4">
                  <h3 className="text-base font-semibold text-white sm:text-lg">Next 24 hours</h3>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500 md:hidden sm:text-xs">
                    Swipe →
                  </p>
                </div>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-1 left-0 z-10 w-6 bg-gradient-to-r from-slate-950 to-transparent sm:w-8" />
                  <div className="pointer-events-none absolute inset-y-1 right-0 z-10 w-6 bg-gradient-to-l from-slate-950 to-transparent sm:w-8" />
                  <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto pb-3 pt-1 [-webkit-overflow-scrolling:touch] [scrollbar-width:thin] sm:gap-3">
                    {hourly.map((h) => {
                      const hm = getWeatherMeta(h.code, isDayHour(h.time, data));
                      return (
                        <div
                          key={h.time}
                          className="flex min-h-[132px] min-w-[5.25rem] snap-start flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.05] px-2.5 py-3 backdrop-blur-md touch-manipulation transition active:scale-[0.98] sm:min-w-[5.5rem] sm:px-3 sm:py-4"
                        >
                          <span className="font-mono text-[10px] text-slate-400 sm:text-xs">
                            {formatHourLabel(h.time)}
                          </span>
                          <WeatherGlyph kind={hm.icon} className="h-9 w-9 sm:h-11 sm:w-11" />
                          <span className="font-mono text-xs font-medium text-white sm:text-sm">
                            {formatTemp(h.temp, unit)}
                          </span>
                          {h.pop > 5 && (
                            <span className="font-mono text-[9px] text-sky-300/90 sm:text-[10px]">
                              {h.pop}%
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              <section className="animate-fade-in [animation-delay:160ms]">
                <h3 className="mb-3 text-base font-semibold text-white sm:mb-4 sm:text-lg">
                  8-day outlook
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {data.daily.time.slice(0, 8).map((day, i) => {
                    const code = data.daily.weather_code[i];
                    const hi = data.daily.temperature_2m_max[i];
                    const lo = data.daily.temperature_2m_min[i];
                    const precip = data.daily.precipitation_sum[i];
                    const dm = getWeatherMeta(code, true);
                    return (
                      <div
                        key={day}
                        className="flex min-h-[88px] items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-3 backdrop-blur-md transition touch-manipulation active:bg-white/[0.07] sm:gap-4 sm:px-4 sm:py-4"
                      >
                        <WeatherGlyph kind={dm.icon} className="h-12 w-12 shrink-0 sm:h-14 sm:w-14" />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-slate-100 sm:text-base">
                            {formatWeekday(day)}
                          </p>
                          <p className="truncate text-[11px] text-slate-500 sm:text-xs">{dm.label}</p>
                          <div className="mt-1.5 flex items-baseline gap-2 font-mono text-xs sm:mt-2 sm:text-sm">
                            <span className="text-white">{formatTemp(hi, unit)}</span>
                            <span className="text-slate-500">{formatTemp(lo, unit)}</span>
                          </div>
                          {precip > 0 && (
                            <p className="mt-1 font-mono text-[10px] text-sky-300/90 sm:text-[11px]">
                              {precip.toFixed(1)} mm
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </>
          ) : null}
        </main>

        <footer className="mt-auto border-t border-white/5 pt-6 text-center text-[11px] text-slate-600 sm:pt-8 sm:text-xs">
          Data © Open-Meteo · Built with React & Vite
        </footer>
      </div>
    </>
  );
}
