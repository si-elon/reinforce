let configuredTimeZone = "";

export function setConfiguredTimeZone(timeZone: string): void {
  configuredTimeZone = timeZone;
}

export function dateInConfiguredTimeZone(date: Date = new Date()): string {
  const runtimeTimeZone = configuredTimeZone ||
    (globalThis as typeof globalThis & { process?: { env?: { TZ?: string } } }).process?.env?.TZ ||
    "";
  const parts = new Intl.DateTimeFormat("en-US", {
    ...(runtimeTimeZone ? { timeZone: runtimeTimeZone } : {}),
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)!.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function calendarDaysBetween(start: string, end: string): number {
  return (Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) / 86400000;
}
