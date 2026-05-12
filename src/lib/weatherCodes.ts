/** WMO Weather interpretation codes (WW) */
export function getWeatherMeta(
  code: number,
  isDay = true,
): {
  label: string;
  icon: "sun" | "moon" | "cloud" | "rain" | "snow" | "storm" | "fog" | "partly";
} {
  if (code === 0) return { label: "Clear", icon: isDay ? "sun" : "moon" };
  if (code === 1 || code === 2)
    return { label: code === 1 ? "Mainly clear" : "Partly cloudy", icon: "partly" };
  if (code === 3) return { label: "Overcast", icon: "cloud" };
  if (code >= 45 && code <= 48) return { label: "Fog", icon: "fog" };
  if (code >= 51 && code <= 57) return { label: "Drizzle", icon: "rain" };
  if (code >= 61 && code <= 67) return { label: "Rain", icon: "rain" };
  if (code >= 71 && code <= 77) return { label: "Snow", icon: "snow" };
  if (code >= 80 && code <= 82) return { label: "Rain showers", icon: "rain" };
  if (code >= 85 && code <= 86) return { label: "Snow showers", icon: "snow" };
  if (code >= 95 && code <= 99) return { label: "Thunderstorm", icon: "storm" };
  return { label: "Unknown", icon: "cloud" };
}

export function sceneFromCode(code: number, isDay: boolean): "clear" | "cloud" | "rain" | "snow" | "storm" | "fog" {
  const meta = getWeatherMeta(code, isDay).icon;
  if (meta === "sun" || meta === "moon" || meta === "partly")
    return isDay ? "clear" : "cloud";
  if (meta === "rain") return "rain";
  if (meta === "snow") return "snow";
  if (meta === "storm") return "storm";
  if (meta === "fog") return "fog";
  return "cloud";
}
