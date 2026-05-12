import type { ForecastResponse, GeoResponse } from "../types/weather";

const GEO = "https://geocoding-api.open-meteo.com/v1/search";
const API = "https://api.open-meteo.com/v1/forecast";

export async function searchPlaces(query: string): Promise<GeoResponse> {
  const q = query.trim();
  if (!q) return {};
  const url = `${GEO}?name=${encodeURIComponent(q)}&count=8&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Could not search locations.");
  return res.json() as Promise<GeoResponse>;
}

export async function fetchForecast(lat: number, lon: number): Promise<ForecastResponse> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "precipitation",
      "weather_code",
      "is_day",
      "wind_speed_10m",
      "wind_direction_10m",
    ].join(","),
    hourly: ["temperature_2m", "weather_code", "precipitation_probability"].join(","),
    daily: [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min",
      "precipitation_sum",
      "sunrise",
      "sunset",
    ].join(","),
    timezone: "auto",
    forecast_days: "8",
  });
  const res = await fetch(`${API}?${params}`);
  if (!res.ok) throw new Error("Could not load forecast.");
  return res.json() as Promise<ForecastResponse>;
}
