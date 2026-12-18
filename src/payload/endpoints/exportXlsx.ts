import type { CollectionSlug, Endpoint, PayloadRequest, Where } from "payload";
import { parse } from "qs-esm";
import writeXlsxFile, { type Row } from "write-excel-file/node";

type Column = { header: string; width?: number; value: (doc: Record<string, unknown>) => unknown };

const fmtDate = new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
const fmtDateTime = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

export const asDate = (v: unknown) => (typeof v === "string" && v ? fmtDate.format(new Date(v)) : "");
export const asDateTime = (v: unknown) => (typeof v === "string" && v ? fmtDateTime.format(new Date(v)) : "");

/**
 * GET /api/<collection>/export/xlsx — admin-only Excel export that honours the
 * list's current filters (?where=…&sort=…).
 * Every cell is written as text or a number — never a formula — so submitted
 * text such as "=SUM(…)" can't execute in Excel.
 */
export function exportXlsxEndpoint(slug: CollectionSlug, sheet: string, columns: Column[]): Endpoint {
  return {
    path: "/export/xlsx",
    method: "get",
    handler: async (req: PayloadRequest) => {
      if ((req.user as { role?: string } | null)?.role !== "admin") {
        return Response.json({ error: "Only admins can export." }, { status: 403 });
      }
      const query = parse(req.url?.split("?")[1] ?? "", { depth: 10 }) as { where?: Where; sort?: string };
      const { docs } = await req.payload.find({
        collection: slug,
        where: query.where,
        sort: typeof query.sort === "string" ? query.sort : "-createdAt",
        pagination: false,
        depth: 0,
        req,
        overrideAccess: false,
      });

      const header: Row = columns.map((c) => ({ value: c.header, fontWeight: "bold" as const }));
      const rows: Row[] = docs.map((doc) =>
        columns.map((c) => {
          const v = c.value(doc as unknown as Record<string, unknown>);
          if (typeof v === "number" && Number.isFinite(v)) return { value: v, type: Number };
          return { value: v == null ? "" : String(v), type: String };
        }),
      );

      const buffer = await writeXlsxFile([header, ...rows], {
        sheet,
        columns: columns.map((c) => ({ width: c.width ?? 18 })),
        stickyRowsCount: 1,
      }).toBuffer();

      const stamp = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
      return new Response(new Uint8Array(buffer), {
        headers: {
          "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "Content-Disposition": `attachment; filename="eazywed-${slug}-${stamp}.xlsx"`,
          "Cache-Control": "no-store",
        },
      });
    },
  };
}
