import type { Payload, PayloadRequest } from "payload";

/** "YYYY-MM" in India time. */
export const istMonth = (iso: string | Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit" }).format(new Date(iso)).slice(0, 7);

export const monthLabel = (ym: string, style: "long" | "short" = "long") =>
  new Intl.DateTimeFormat("en-IN", { month: style, year: "numeric", timeZone: "UTC" }).format(new Date(`${ym}-01T00:00:00Z`));

export function previousMonths(ym: string, count: number) {
  const [y, m] = ym.split("-").map(Number);
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(Date.UTC(y, m - 1 - i, 1));
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
  });
}

export type MonthRow = {
  month: string;
  registrations: number;
  enquiries: number;
  leads: number;
  signups: number;
  /** Sum of amounts recorded on sign-ups this month. */
  revenue: number;
  /** Sign-ups this month with no amount entered yet. */
  signupsWithoutAmount: number;
};

/**
 * Month-by-month figures, IST months. Only real recorded data:
 * leads by submission date; sign-ups by "Signed on"; revenue = amounts entered on those sign-ups.
 */
export async function monthlySummary(payload: Payload, req: PayloadRequest, months: string[]) {
  const select = { createdAt: true, status: true, signedAt: true, amountPaid: true } as const;
  const [regs, enqs] = await Promise.all([
    payload.find({ collection: "registrations", pagination: false, depth: 0, select, req, overrideAccess: false }),
    payload.find({ collection: "enquiries", pagination: false, depth: 0, select, req, overrideAccess: false }),
  ]);
  const rows = new Map<string, MonthRow>(
    months.map((m) => [m, { month: m, registrations: 0, enquiries: 0, leads: 0, signups: 0, revenue: 0, signupsWithoutAmount: 0 }]),
  );
  const tally = (docs: { createdAt: string; status: string; signedAt?: string | null; amountPaid?: number | null }[], kind: "registrations" | "enquiries") => {
    for (const d of docs) {
      const created = rows.get(istMonth(d.createdAt));
      if (created) {
        created[kind]++;
        created.leads++;
      }
      if (d.status === "signed" && d.signedAt) {
        const signed = rows.get(istMonth(d.signedAt));
        if (signed) {
          signed.signups++;
          if (typeof d.amountPaid === "number") signed.revenue += d.amountPaid;
          else signed.signupsWithoutAmount++;
        }
      }
    }
  };
  tally(regs.docs as never, "registrations");
  tally(enqs.docs as never, "enquiries");
  return months.map((m) => rows.get(m)!);
}
