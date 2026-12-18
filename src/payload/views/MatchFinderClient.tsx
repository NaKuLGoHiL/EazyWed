"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

type Option = { id: string; name: string; gender: string; status: string };

/** Choosing a candidate reloads the finder with their preferences. */
export function CandidatePicker({ current, options }: { current: string; options: Option[] }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <label className="ew-mf__picker">
      <span>Finding matches for</span>
      <select
        className="ew-input"
        value={current}
        disabled={pending}
        onChange={(e) => start(() => router.push(e.target.value ? `/admin/match-finder?for=${e.target.value}` : "/admin/match-finder"))}
      >
        <option value="">Nobody — just browse</option>
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.name} ({o.gender === "male" ? "M" : "F"}){o.status !== "active" ? ` · ${o.status}` : ""}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Add / remove a profile from the subject's shortlist (saved straight away). */
export function ShortlistButton({
  subjectId,
  candidateId,
  initial,
}: {
  subjectId: number;
  candidateId: number;
  initial: boolean;
}) {
  const router = useRouter();
  const [on, setOn] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  async function toggle() {
    setBusy(true);
    setError(false);
    try {
      // Read the latest list first so two quick clicks don't overwrite each other
      const cur = await fetch(`/api/candidates/${subjectId}?depth=0`, { credentials: "include" }).then((r) => r.json());
      const latest: number[] = (cur.shortlist ?? []).map((s: number | { id: number }) => (typeof s === "object" ? s.id : s));
      const merged = on ? latest.filter((id) => id !== candidateId) : [...new Set([...latest, candidateId])];
      const res = await fetch(`/api/candidates/${subjectId}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shortlist: merged }),
      });
      if (!res.ok) throw new Error();
      setOn(!on);
      router.refresh();
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ew-match__actions">
      <button type="button" className={`ew-btn ${on ? "ew-btn--ghost" : ""} ew-btn--sm`} onClick={toggle} disabled={busy} aria-pressed={on}>
        {busy ? "Saving…" : on ? "✓ Shortlisted" : "Add to shortlist"}
      </button>
      {error && <span className="ew-side-action__error">Couldn’t save. Try again.</span>}
    </div>
  );
}
