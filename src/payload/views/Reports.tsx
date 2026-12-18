import Link from "next/link";
import { connection } from "next/server";
import type { AdminViewServerProps } from "payload";
import { formatINR } from "@/lib/crm";
import { istMonth, monthLabel, monthlySummary, previousMonths } from "../reports";
import { AdminPage, isAdminUser } from "./AdminPage";

const delta = (now: number, before: number) => {
  if (before === 0) return now === 0 ? "Same as last month" : "None last month";
  const pct = Math.round(((now - before) / before) * 100);
  return pct === 0 ? "Same as last month" : `${pct > 0 ? "▲" : "▼"} ${Math.abs(pct)}% vs last month`;
};

/** /admin/reports — monthly summary of leads, sign-ups and recorded revenue. */
export default async function Reports(props: AdminViewServerProps) {
  const title = (
    <>
      Monthly <em>summary</em>
    </>
  );
  if (!isAdminUser(props)) return <AdminPage props={props} eyebrow="Reports" title={title}>{null}</AdminPage>;

  await connection();
  const thisMonth = istMonth(new Date());
  const asked = String((props.searchParams ?? {}).month ?? "");
  const month = /^\d{4}-(0[1-9]|1[0-2])$/.test(asked) && asked <= thisMonth ? asked : thisMonth;
  const months = previousMonths(month, 12);
  const { req } = props.initPageResult;
  const rows = await monthlySummary(req.payload, req, months);
  const [cur, prev] = rows;
  const maxLeads = Math.max(1, ...rows.map((r) => r.leads));
  const [y, m] = month.split("-").map(Number);
  const next = new Date(Date.UTC(y, m, 1)).toISOString().slice(0, 7);

  return (
    <AdminPage
      props={props}
      eyebrow="Reports"
      title={title}
      lede="Leads are counted by the month they came in; sign-ups and revenue by the month a lead was marked Signed. Revenue is only the amounts entered on signed leads."
      actions={
        <a className="ew-btn" href={`/api/reports/monthly.xlsx?month=${month}`} download>
          Download Excel
        </a>
      }
    >
      <nav className="ew-month-nav" aria-label="Month">
        <Link href={`/admin/reports?month=${months[1]}`} aria-label="Previous month">
          ←
        </Link>
        <h2>{monthLabel(month)}</h2>
        {month < thisMonth ? (
          <Link href={`/admin/reports?month=${next}`} aria-label="Next month">
            →
          </Link>
        ) : (
          <span aria-hidden className="is-disabled">
            →
          </span>
        )}
      </nav>

      <section className="ew-dash__stats ew-dash__stats--3" aria-label={`${monthLabel(month)} at a glance`}>
        <div className="ew-stat">
          <span className="ew-stat__label">New leads</span>
          <span className="ew-stat__value">{cur.leads}</span>
          <span className="ew-stat__hint">
            {cur.registrations} {cur.registrations === 1 ? "registration" : "registrations"} · {cur.enquiries}{" "}
            {cur.enquiries === 1 ? "enquiry" : "enquiries"}
          </span>
          <span className="ew-stat__delta">{delta(cur.leads, prev.leads)}</span>
        </div>
        <div className="ew-stat ew-stat--accent">
          <span className="ew-stat__label">Sign-ups</span>
          <span className="ew-stat__value">{cur.signups}</span>
          <span className="ew-stat__hint">
            {cur.leads > 0 ? `${Math.round((cur.signups / cur.leads) * 100)}% of this month’s leads` : "Leads moved to Signed"}
          </span>
          <span className="ew-stat__delta">{delta(cur.signups, prev.signups)}</span>
        </div>
        <div className="ew-stat">
          <span className="ew-stat__label">Revenue recorded</span>
          <span className="ew-stat__value">{cur.signups === 0 && cur.revenue === 0 ? "—" : formatINR(cur.revenue)}</span>
          <span className="ew-stat__hint">
            {cur.signupsWithoutAmount > 0
              ? `${cur.signupsWithoutAmount} sign-up${cur.signupsWithoutAmount === 1 ? "" : "s"} without an amount yet`
              : cur.signups === 0
                ? "No sign-ups this month"
                : "All sign-ups have an amount"}
          </span>
          <span className="ew-stat__delta">{delta(cur.revenue, prev.revenue)}</span>
        </div>
      </section>

      <section className="ew-panel">
        <div className="ew-panel__head">
          <h2>Last 12 months</h2>
        </div>
        <div className="ew-table-scroll">
          <table className="ew-report">
            <thead>
              <tr>
                <th scope="col">Month</th>
                <th scope="col" className="ew-report__bar-col">
                  Leads
                </th>
                <th scope="col">Registrations</th>
                <th scope="col">Enquiries</th>
                <th scope="col">Sign-ups</th>
                <th scope="col">Revenue recorded</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.month} className={r.month === month ? "is-current" : undefined}>
                  <th scope="row">
                    <Link href={`/admin/reports?month=${r.month}`}>{monthLabel(r.month, "short")}</Link>
                  </th>
                  <td className="ew-report__bar-col">
                    <span className="ew-bar" title={`${r.leads} leads in ${monthLabel(r.month)}`}>
                      {r.leads > 0 && <span className="ew-bar__fill" style={{ width: `${(r.leads / maxLeads) * 100}%` }} />}
                      <span className="ew-bar__value">{r.leads}</span>
                    </span>
                  </td>
                  <td>{r.registrations}</td>
                  <td>{r.enquiries}</td>
                  <td>{r.signups}</td>
                  <td>
                    {r.signups === 0 && r.revenue === 0 ? <span className="ew-muted">—</span> : formatINR(r.revenue)}
                    {r.signupsWithoutAmount > 0 && <span className="ew-report__note"> +{r.signupsWithoutAmount} not entered</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AdminPage>
  );
}
