import type { GeoResult } from "../types/weather";

const ACTIVE_KEY = "aura-weather-active-v1";
const SAVED_KEY = "aura-weather-saved-v1";

export const MAX_SAVED_PLACES = 12;

export function loadActivePlace(fallback: GeoResult): GeoResult {
  try {
    const raw = localStorage.getItem(ACTIVE_KEY);
    if (!raw) return fallback;
    const p = JSON.parse(raw) as GeoResult;
    if (
      typeof p.latitude === "number" &&
      typeof p.longitude === "number" &&
      typeof p.name === "string"
    ) {
      return {
        id: typeof p.id === "number" ? p.id : -1,
        name: p.name,
        latitude: p.latitude,
        longitude: p.longitude,
        country_code: p.country_code,
        admin1: p.admin1,
      };
    }
  } catch {
    /* ignore */
  }
  return fallback;
}

export function persistActivePlace(p: GeoResult): void {
  try {
    localStorage.setItem(ACTIVE_KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}

export function loadSavedPlaces(): GeoResult[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => {
        const p = item as GeoResult;
        if (
          typeof p.latitude !== "number" ||
          typeof p.longitude !== "number" ||
          typeof p.name !== "string"
        )
          return null;
        return {
          id: typeof p.id === "number" ? p.id : -1,
          name: p.name,
          latitude: p.latitude,
          longitude: p.longitude,
          country_code: p.country_code,
          admin1: p.admin1,
        } satisfies GeoResult;
      })
      .filter((x): x is GeoResult => x !== null);
  } catch {
    return [];
  }
}

export function persistSavedPlaces(list: GeoResult[]): void {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(list.slice(-MAX_SAVED_PLACES)));
  } catch {
    /* ignore */
  }
}
