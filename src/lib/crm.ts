/**
 * Shared, client-safe helpers for the admin CRM (pipeline, candidates, reports).
 */

export const STAGES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "meeting", label: "Meeting" },
  { value: "signed", label: "Signed" },
  { value: "closed", label: "Not proceeding" },
] as const;

export type Stage = (typeof STAGES)[number]["value"];

export const STAGE_LABEL: Record<string, string> = Object.fromEntries(STAGES.map((s) => [s.value, s.label]));

/**
 * Phone number → digits for wa.me / tel: links.
 * A 10-digit number is treated as Indian (+91). Returns null if unusable.
 */
export function phoneDigits(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let d = raw.replace(/[^\d]/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  if (d.length === 10) d = `91${d}`;
  return d.length >= 11 && d.length <= 15 ? d : null;
}

export function whatsappHref(raw: string | null | undefined, text?: string) {
  const d = phoneDigits(raw);
  if (!d) return null;
  return `https://wa.me/${d}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
export const formatINR = (n: number) => inr.format(n);

/** "YYYY-MM-DD" for a date in India time. */
export function istDay(d: Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

/** Age in whole years on a given day. */
export function ageOn(dob: string, on: Date) {
  const b = new Date(dob);
  let age = on.getUTCFullYear() - b.getUTCFullYear();
  const m = on.getUTCMonth() - b.getUTCMonth();
  if (m < 0 || (m === 0 && on.getUTCDate() < b.getUTCDate())) age--;
  return age;
}
