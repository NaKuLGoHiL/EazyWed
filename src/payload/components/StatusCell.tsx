"use client";

import type { DefaultCellComponentProps } from "payload";

export const STATUS_LABELS: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  meeting: "Meeting",
  signed: "Signed",
  closed: "Not proceeding",
  draft: "Draft",
  published: "Published",
  active: "Active",
  "on-hold": "On hold",
  matched: "Matched",
  inactive: "Inactive",
};

/** Coloured status pill in list views. */
export default function StatusCell({ cellData }: DefaultCellComponentProps) {
  const value = typeof cellData === "string" ? cellData : "new";
  return <span className={`ew-status ew-status--${value}`}>{STATUS_LABELS[value] ?? value}</span>;
}
