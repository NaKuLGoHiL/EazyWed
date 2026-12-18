"use client";

import Link from "next/link";
import { STAGE_LABEL, istDay, whatsappHref } from "@/lib/crm";
import { useToday } from "./useToday";

export type FollowUp = { key: string; name: string; phone: string; at: string; stage: string; href: string };

const fmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });

/** Dashboard panel: follow-ups due today or overdue, then the next few. "Today" is the browser's. */
export default function FollowUps({ items }: { items: FollowUp[] }) {
  const today = useToday();
  if (!today) return <section className="ew-panel ew-panel--follow" aria-busy="true" />;

  const due = items.filter((i) => istDay(new Date(i.at)) <= today);
  const upcoming = items.filter((i) => istDay(new Date(i.at)) > today).slice(0, 3);

  return (
    <section className="ew-panel ew-panel--follow">
      <div className="ew-panel__head">
        <h2>Follow-ups</h2>
        <Link href="/admin/pipeline">Pipeline</Link>
      </div>
      {due.length === 0 && upcoming.length === 0 ? (
        <p className="ew-empty">No follow-ups set. Add a date on a lead and it will be listed here.</p>
      ) : (
        <ul className="ew-follow-list">
          {[...due, ...upcoming].map((i) => {
            const d = istDay(new Date(i.at));
            const state = d < today ? "overdue" : d === today ? "today" : "upcoming";
            const wa = whatsappHref(i.phone);
            return (
              <li key={i.key} className={`ew-follow-item is-${state}`}>
                <Link href={i.href} className="ew-follow-item__main">
                  <span className="ew-follow-item__name">{i.name}</span>
                  <span className="ew-follow-item__meta">
                    {state === "overdue" ? "Overdue · " : state === "today" ? "Today · " : ""}
                    {fmt.format(new Date(i.at))} · {STAGE_LABEL[i.stage] ?? i.stage}
                  </span>
                </Link>
                {wa && (
                  <a className="ew-icon-btn ew-icon-btn--wa" href={wa} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${i.name}`}>
                    WA
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
