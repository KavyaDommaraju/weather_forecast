import type { GeoResult } from "../types/weather";

/** Stable key for comparing saved locations (~11 m precision). */
export function placeKey(lat: number, lon: number): string {
  return `${lat.toFixed(4)}|${lon.toFixed(4)}`;
}

export function placeKeyFromResult(p: GeoResult): string {
  return placeKey(p.latitude, p.longitude);
}
