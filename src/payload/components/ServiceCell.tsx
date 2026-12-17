"use client";

import type { DefaultCellComponentProps } from "payload";

/** "signature-match-program" → "Signature match program" in the leads list. */
export default function ServiceCell({ cellData }: DefaultCellComponentProps) {
  if (typeof cellData !== "string" || !cellData) return <span className="ew-muted">—</span>;
  const text = cellData.includes("-") && !cellData.includes(" ") ? cellData.replace(/-/g, " ") : cellData;
  return <span>{text.charAt(0).toUpperCase() + text.slice(1)}</span>;
}
