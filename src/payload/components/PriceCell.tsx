"use client";

import type { DefaultCellComponentProps } from "payload";

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

/** Shows prices as ₹14,999 in the services list. */
export default function PriceCell({ cellData }: DefaultCellComponentProps) {
  return <span className="ew-price">{typeof cellData === "number" ? inr.format(cellData) : "—"}</span>;
}
