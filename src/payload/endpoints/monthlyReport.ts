import type { Endpoint } from "payload";
import writeXlsxFile, { type Row } from "write-excel-file/node";
import { istMonth, monthLabel, monthlySummary, previousMonths } from "../reports";

/** GET /api/reports/monthly.xlsx?month=YYYY-MM — 12-month summary ending that month (admins only). */
export const monthlyReportEndpoint: Endpoint = {
  path: "/reports/monthly.xlsx",
  method: "get",
  handler: async (req) => {
    if ((req.user as { role?: string } | null)?.role !== "admin") {
      return Response.json({ error: "Only admins can download reports." }, { status: 403 });
    }
    const thisMonth = istMonth(new Date());
    const asked = new URL(req.url ?? "http://x").searchParams.get("month") ?? "";
    const month = /^\d{4}-(0[1-9]|1[0-2])$/.test(asked) && asked <= thisMonth ? asked : thisMonth;
    const rows = await monthlySummary(req.payload, req, previousMonths(month, 12));

    const head = ["Month", "Leads", "Registrations", "Enquiries", "Sign-ups", "Revenue recorded (₹)", "Sign-ups without amount"];
    const data: Row[] = [
      head.map((h) => ({ value: h, fontWeight: "bold" as const })),
      ...[...rows].reverse().map<Row>((r) => [
        { value: monthLabel(r.month), type: String },
        { value: r.leads, type: Number },
        { value: r.registrations, type: Number },
        { value: r.enquiries, type: Number },
        { value: r.signups, type: Number },
        { value: r.revenue, type: Number, format: "#,##0" },
        { value: r.signupsWithoutAmount, type: Number },
      ]),
    ];
    const buffer = await writeXlsxFile(data, {
      sheet: "Monthly summary",
      columns: [{ width: 16 }, { width: 8 }, { width: 14 }, { width: 11 }, { width: 10 }, { width: 22 }, { width: 24 }],
      stickyRowsCount: 1,
    }).toBuffer();
    return new Response(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="eazywed-summary-${month}.xlsx"`,
        "Cache-Control": "no-store",
      },
    });
  },
};
