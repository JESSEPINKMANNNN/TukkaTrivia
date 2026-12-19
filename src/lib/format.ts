export function formatPkr(amount: number): string {
  if (amount === 0) return "Free";
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}

export function formatEventDate(isoString: string): string {
  const date = new Date(isoString);
  return new Intl.DateTimeFormat("en-PK", {
    timeZone: "Asia/Karachi",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatEventDateLong(isoString: string): string {
  const date = new Date(isoString);
  return new Intl.DateTimeFormat("en-PK", {
    timeZone: "Asia/Karachi",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatEventTime(isoString: string): string {
  const date = new Date(isoString);
  return new Intl.DateTimeFormat("en-PK", {
    timeZone: "Asia/Karachi",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export function formatMonthLabel(monthKey: string): string {
  const [year, month] = monthKey.split("-").map(Number);
  if (!year || !month) return monthKey;
  const date = new Date(Date.UTC(year, month - 1, 15));
  return new Intl.DateTimeFormat("en-PK", {
    timeZone: "Asia/Karachi",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function toPktDateKey(isoString: string): string {
  const date = new Date(isoString);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Karachi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function getAvailability(
  spotsRemaining: number,
  capacity: number,
  status: string
): { label: string; tone: "open" | "low" | "full" | "cancelled" } {
  if (status === "cancelled") return { label: "Cancelled", tone: "cancelled" };
  if (spotsRemaining <= 0) return { label: "Sold out", tone: "full" };
  if (spotsRemaining <= Math.max(8, Math.round(capacity * 0.2))) {
    return { label: `Almost full · ${spotsRemaining} left`, tone: "low" };
  }
  return { label: `${spotsRemaining} spots left`, tone: "open" };
}
