export type RelativeDayKey = "yesterday" | "today" | "tomorrow";

export function getDateForRelativeKey(key: RelativeDayKey): Date {
  const now = new Date();
  const d = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  if (key === "yesterday") {
    d.setDate(d.getDate() - 1);
  } else if (key === "tomorrow") {
    d.setDate(d.getDate() + 1);
  }

  return d;
}

export function formatEspnDateParam(date: Date): string {
  const year = date.getFullYear().toString();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  return `${year}${month}${day}`;
}

export function formatHumanDate(date: Date): string {
  const weekdays = ["Su", "Ma", "Ti", "Ke", "To", "Pe", "La"];
  const dayName = weekdays[date.getDay()];
  const day = date.getDate();
  const month = date.getMonth() + 1;
  return `${dayName} ${day}.${month}.`;
}
