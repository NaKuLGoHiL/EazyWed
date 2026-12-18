"use client";

import { useListQuery } from "@payloadcms/ui";
import { stringify } from "qs-esm";

/** "Export to Excel" above a list; exports the rows matching the current filters. */
export default function ExportButton({ collectionSlug }: { collectionSlug?: string }) {
  const { query } = useListQuery();
  if (!collectionSlug) return null;
  const qs = stringify({ where: query?.where, sort: query?.sort }, { addQueryPrefix: true, encode: true });
  return (
    <div className="ew-export">
      <a className="ew-export__btn" href={`/api/${collectionSlug}/export/xlsx${qs}`} download>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
          <path d="M8 2v8m0 0L5 7m3 3 3-3M3 12.5h10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        Export to Excel
      </a>
    </div>
  );
}
