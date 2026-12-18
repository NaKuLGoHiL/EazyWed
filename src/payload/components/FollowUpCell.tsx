"use client";

import type { DefaultCellComponentProps } from "payload";
import { istDay } from "@/lib/crm";
import { useToday } from "./useToday";

const fmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });

/** Follow-up date with an Overdue / Today badge (worked out in the browser). */
export default function FollowUpCell({ cellData, rowData }: DefaultCellComponentProps) {
  const today = useToday();
  if (typeof cellData !== "string" || !cellData) return <span className="ew-muted">—</span>;
  const day = istDay(new Date(cellData));
  const open = !["signed", "closed"].includes(String((rowData as { status?: string }).status));
  const badge = !open || !today ? null : day < today ? "overdue" : day === today ? "today" : null;
  return (
    <span className="ew-follow">
      {fmt.format(new Date(cellData))}
      {badge && <span className={`ew-due ew-due--${badge}`}>{badge === "overdue" ? "Overdue" : "Today"}</span>}
    </span>
  );
}
