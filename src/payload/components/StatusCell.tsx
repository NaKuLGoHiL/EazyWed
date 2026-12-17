"use client";

import type { DefaultCellComponentProps } from "payload";

const LABELS: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  "in-progress": "In progress",
  closed: "Closed",
  draft: "Draft",
  published: "Published",
};

/** Coloured status pill in the lead lists. */
export default function StatusCell({ cellData }: DefaultCellComponentProps) {
  const value = typeof cellData === "string" ? cellData : "new";
  return <span className={`ew-status ew-status--${value}`}>{LABELS[value] ?? value}</span>;
}
