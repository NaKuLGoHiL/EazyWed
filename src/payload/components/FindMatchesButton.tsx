"use client";

import { useDocumentInfo } from "@payloadcms/ui";
import Link from "next/link";

/** On a candidate: jump to the match finder for them. */
export default function FindMatchesButton() {
  const { id } = useDocumentInfo();
  if (!id) return null;
  return (
    <div className="ew-side-action">
      <Link className="ew-side-action__btn" href={`/admin/match-finder?for=${id}`}>
        Find matches
      </Link>
    </div>
  );
}
