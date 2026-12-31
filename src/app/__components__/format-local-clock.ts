export interface ILocalClockSnapshot {
  hours: string;
  minutes: string;
  date: string;
  dateTime: string;
}

export function formatLocalClock(timeZone: string, now = Date.now()): ILocalClockSnapshot {
  const timeParts = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone,
  }).formatToParts(now);
  const hours = timeParts.find((p) => p.type === "hour")?.value ?? "--";
  const minutes = timeParts.find((p) => p.type === "minute")?.value ?? "--";

  const date = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone,
  }).format(now);

  return { hours, minutes, date, dateTime: new Date(now).toISOString() };
}
