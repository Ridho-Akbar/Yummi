export interface MonthRange {
  year: number;
  month: number;
  firstDay: Date;
  lastDay: Date;
}

export function getMonthRange(year: number, month: number): MonthRange {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  return { year, month, firstDay, lastDay };
}

export function toDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseDateString(value: string): Date {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function getCalendarGrid(year: number, month: number): Date[] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startOffset = firstDay.getDay();

  const grid: Date[] = [];

  for (let i = startOffset - 1; i >= 0; i--) {
    grid.push(new Date(year, month, -i));
  }

  for (let d = 1; d <= lastDay.getDate(); d++) {
    grid.push(new Date(year, month, d));
  }

  const remaining = 42 - grid.length;
  for (let i = 1; i <= remaining; i++) {
    grid.push(new Date(year, month + 1, i));
  }

  return grid;
}

export function isSameMonth(date: Date, year: number, month: number): boolean {
  return date.getFullYear() === year && date.getMonth() === month;
}

export function getTodayString(): string {
  return toDateString(new Date());
}

export function getWibTodayString(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function addMonthsToDateString(dateStr: string, months: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const target = new Date(y, m - 1 + months, d);
  // Clamp month overflow (e.g. Jan 31 + 1 month -> Feb 28/29 instead of Mar 3)
  if (target.getMonth() !== ((m - 1 + months) % 12 + 12) % 12) {
    return toDateString(new Date(y, m + months, 0));
  }
  return toDateString(target);
}

export function isPast(date: Date, todayStr?: string): boolean {
  const ref = todayStr ?? getTodayString();
  return toDateString(date) < ref;
}

const MONTH_NAMES_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const MONTH_NAMES_ID = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

const DAY_NAMES_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_NAMES_ID = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

export function getMonthName(month: number, locale: "en" | "id" = "en"): string {
  return locale === "id" ? MONTH_NAMES_ID[month] : MONTH_NAMES_EN[month];
}

export function getDayNames(locale: "en" | "id" = "en"): string[] {
  return locale === "id" ? DAY_NAMES_ID : DAY_NAMES_EN;
}

export function formatLongDate(dateStr: string, locale: "en" | "id" = "en"): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}