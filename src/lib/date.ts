const long = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

/** "17 December 2026" (fixed time zone, so server and browser agree). */
export function formatDate(iso: string) {
  return long.format(new Date(iso));
}
