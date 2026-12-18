import Link from "next/link";
import type { ServerProps, Where } from "payload";
import { STAGE_LABEL } from "@/lib/crm";
import FollowUps, { type FollowUp } from "./FollowUps";

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const when = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});


type Lead = { id: number | string; kind: "Registration" | "Enquiry"; name: string; detail: string; status: string; createdAt: string; href: string };

/**
 * Admin home: what needs attention (new leads), current prices and shortcuts.
 * Lead figures are only shown to admins; editors see content shortcuts.
 */
export default async function Dashboard({ payload, user }: ServerProps) {
  const isAdmin = (user as { role?: string } | undefined)?.role === "admin";
  const firstName = ((user as { name?: string } | undefined)?.name ?? "").split(" ")[0];

  const [services, testimonials, faqs] = await Promise.all([
    payload.find({ collection: "services", sort: "order", depth: 0, limit: 10 }),
    payload.count({ collection: "testimonials", where: { published: { equals: true } } }),
    payload.count({ collection: "faqs" }),
  ]);

  let newRegistrations = 0;
  let newEnquiries = 0;
  let recent: Lead[] = [];
  let followUps: FollowUp[] = [];
  if (isAdmin) {
    const open: Where = { and: [{ followUpAt: { exists: true } }, { status: { not_in: ["signed", "closed"] } }] };
    const [fr, fe] = await Promise.all([
      payload.find({ collection: "registrations", where: open, sort: "followUpAt", limit: 30, depth: 0 }),
      payload.find({ collection: "enquiries", where: open, sort: "followUpAt", limit: 30, depth: 0 }),
    ]);
    followUps = [
      ...fr.docs.map<FollowUp>((r) => ({
        key: `r${r.id}`,
        name: r.fullName || `${r.firstName} ${r.lastName}`,
        phone: r.phone,
        at: r.followUpAt!,
        stage: r.status,
        href: `/admin/collections/registrations/${r.id}`,
      })),
      ...fe.docs.map<FollowUp>((e) => ({
        key: `e${e.id}`,
        name: e.name,
        phone: e.phone,
        at: e.followUpAt!,
        stage: e.status,
        href: `/admin/collections/enquiries/${e.id}`,
      })),
    ].sort((a, b) => a.at.localeCompare(b.at));
    const [nr, ne, regs, enqs] = await Promise.all([
      payload.count({ collection: "registrations", where: { status: { equals: "new" } } }),
      payload.count({ collection: "enquiries", where: { status: { equals: "new" } } }),
      payload.find({ collection: "registrations", sort: "-createdAt", limit: 6, depth: 0 }),
      payload.find({ collection: "enquiries", sort: "-createdAt", limit: 6, depth: 0 }),
    ]);
    newRegistrations = nr.totalDocs;
    newEnquiries = ne.totalDocs;
    recent = [
      ...regs.docs.map<Lead>((r) => ({
        id: r.id,
        kind: "Registration",
        name: r.fullName || `${r.firstName} ${r.lastName}`,
        detail: `Looking for a ${r.lookingFor.toLowerCase()}`,
        status: r.status,
        createdAt: r.createdAt,
        href: `/admin/collections/registrations/${r.id}`,
      })),
      ...enqs.docs.map<Lead>((e) => ({
        id: e.id,
        kind: "Enquiry",
        name: e.name,
        detail: e.service,
        status: e.status,
        createdAt: e.createdAt,
        href: `/admin/collections/enquiries/${e.id}`,
      })),
    ]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 6);
  }

  return (
    <div className="ew-dash">
      <header className="ew-dash__hero">
        <p className="ew-eyebrow">EazyWed admin</p>
        <h1 className="ew-dash__title">
          {firstName ? (
            <>
              Welcome back, <em>{firstName}</em>
            </>
          ) : (
            <>
              Welcome <em>back</em>
            </>
          )}
        </h1>
        <p className="ew-dash__lede">
          {isAdmin
            ? newRegistrations + newEnquiries > 0
              ? `You have ${newRegistrations + newEnquiries} new ${newRegistrations + newEnquiries === 1 ? "lead" : "leads"} waiting for a call back.`
              : "You’re all caught up. New leads from the website will appear here."
            : "Update prices, questions and home page copy. Changes go live on the next page visit."}
        </p>
      </header>

      <section className="ew-dash__stats" aria-label="At a glance">
        {isAdmin && (
          <>
            <Link className="ew-stat ew-stat--accent" href="/admin/collections/registrations?where[status][equals]=new">
              <span className="ew-stat__label">New registrations</span>
              <span className="ew-stat__value">{newRegistrations}</span>
              <span className="ew-stat__hint">Open inbox →</span>
            </Link>
            <Link className="ew-stat" href="/admin/collections/enquiries?where[status][equals]=new">
              <span className="ew-stat__label">New enquiries</span>
              <span className="ew-stat__value">{newEnquiries}</span>
              <span className="ew-stat__hint">Open inbox →</span>
            </Link>
          </>
        )}
        <Link className="ew-stat" href="/admin/collections/testimonials">
          <span className="ew-stat__label">Published testimonials</span>
          <span className="ew-stat__value">{testimonials.totalDocs}</span>
          <span className="ew-stat__hint">Manage →</span>
        </Link>
        <Link className="ew-stat" href="/admin/collections/faqs">
          <span className="ew-stat__label">FAQs on the site</span>
          <span className="ew-stat__value">{faqs.totalDocs}</span>
          <span className="ew-stat__hint">Manage →</span>
        </Link>
      </section>

      <div className={`ew-dash__grid${isAdmin ? "" : " ew-dash__grid--single"}`}>
        {isAdmin && (
          <section className="ew-panel">
            <div className="ew-panel__head">
              <h2>Recent leads</h2>
              <Link href="/admin/pipeline">Open pipeline</Link>
            </div>
            {recent.length === 0 ? (
              <p className="ew-empty">No leads yet. Registrations and contact-form messages will show up here.</p>
            ) : (
              <ul className="ew-leads">
                {recent.map((l) => (
                  <li key={`${l.kind}-${l.id}`}>
                    <Link href={l.href} className="ew-lead">
                      <span className="ew-lead__avatar" aria-hidden>
                        {l.name.charAt(0).toUpperCase()}
                      </span>
                      <span className="ew-lead__main">
                        <span className="ew-lead__name">{l.name}</span>
                        <span className="ew-lead__meta">
                          {l.kind} · {l.detail}
                        </span>
                      </span>
                      <span className="ew-lead__side">
                        <span className={`ew-status ew-status--${l.status}`}>{STAGE_LABEL[l.status] ?? l.status}</span>
                        <span className="ew-lead__time">{when.format(new Date(l.createdAt))}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        <div className="ew-dash__side">
          {isAdmin && <FollowUps items={followUps} />}
          <section className="ew-panel">
            <div className="ew-panel__head">
              <h2>Current prices</h2>
              <Link href="/admin/collections/services">Edit</Link>
            </div>
            <ul className="ew-prices">
              {services.docs.map((s) => (
                <li key={s.id}>
                  <Link href={`/admin/collections/services/${s.id}`}>
                    <span>
                      <span className="ew-prices__name">{s.shortTitle}</span>
                      <span className="ew-prices__unit">{s.priceUnit}</span>
                    </span>
                    <span className="ew-prices__value">{inr.format(s.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="ew-panel ew-panel--dark">
            <h2>Quick actions</h2>
            <ul className="ew-actions">
              {isAdmin && (
                <>
                  <li>
                    <Link href="/admin/pipeline">Open the pipeline board</Link>
                  </li>
                  <li>
                    <Link href="/admin/match-finder">Find matches for a candidate</Link>
                  </li>
                  <li>
                    <Link href="/admin/reports">See this month’s summary</Link>
                  </li>
                </>
              )}
              <li>
                <Link href="/admin/collections/posts/create">Write a blog post</Link>
              </li>
              <li>
                <Link href="/admin/globals/homepage">Edit home page text</Link>
              </li>
              <li>
                <Link href="/admin/globals/site-settings">Update phone, email &amp; hours</Link>
              </li>
              <li>
                <Link href="/admin/collections/testimonials/create">Add a testimonial</Link>
              </li>
              <li>
                <a href="/" target="_blank" rel="noopener noreferrer">
                  View the website ↗
                </a>
              </li>
            </ul>
          </section>
        </div>
      </div>

      <h2 className="ew-dash__all">All sections</h2>
    </div>
  );
}
