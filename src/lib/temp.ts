export function formatTemp(celsius: number, unit: "C" | "F"): string {
  const v = unit === "C" ? celsius : (celsius * 9) / 5 + 32;
  return `${Math.round(v)}°${unit}`;
}
