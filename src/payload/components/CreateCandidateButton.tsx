"use client";

import { useDocumentInfo } from "@payloadcms/ui";
import { useRouter } from "next/navigation";
import { useState } from "react";

/** On a registration: turn it into a candidate profile (or open the existing one). */
export default function CreateCandidateButton() {
  const { id } = useDocumentInfo();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (!id) return null;

  async function go() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/registrations/${id}/to-candidate`, { method: "POST", credentials: "include" });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error ?? "Could not create the profile.");
      router.push(`/admin/collections/candidates/${body.id}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not create the profile.");
      setBusy(false);
    }
  }

  return (
    <div className="ew-side-action">
      <button type="button" className="ew-side-action__btn" onClick={go} disabled={busy}>
        {busy ? "Opening…" : "Create candidate profile"}
      </button>
      <p className="ew-side-action__hint">Copies these answers into Matchmaking → Candidates.</p>
      {error && <p className="ew-side-action__error">{error}</p>}
    </div>
  );
}
