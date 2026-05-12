export function compassDirection(degrees: number): string {
  const d = ((degrees % 360) + 360) % 360;
  const labels = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const idx = Math.round(d / 45) % 8;
  return labels[idx];
}

export function formatHourLabel(isoTime: string): string {
  const d = new Date(isoTime);
  return d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

export function formatWeekday(isoDate: string): string {
  const d = new Date(isoDate + "T12:00:00");
  return d.toLocaleDateString(undefined, { weekday: "short" });
}

export function formatFullDate(isoDate: string): string {
  const d = new Date(isoDate + "T12:00:00");
  return d.toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}

export function formatClock(isoTime: string): string {
  return new Date(isoTime).toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
}
