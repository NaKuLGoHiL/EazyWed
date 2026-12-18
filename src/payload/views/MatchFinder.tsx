import Link from "next/link";
import { connection } from "next/server";
import type { AdminViewServerProps, Where } from "payload";
import { ageOn } from "@/lib/crm";
import { DIET, EDUCATION, GENDERS, MARITAL, labelOf } from "../collections/candidateOptions";
import { AdminPage, isAdminUser } from "./AdminPage";
import { CandidatePicker, ShortlistButton } from "./MatchFinderClient";
import { dobRange, eduRank, splitList, unmetWishes } from "./matching";

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const many = (v: string | string[] | undefined) => (Array.isArray(v) ? v : v ? [v] : []);
const num = (v: string) => (v && Number.isFinite(Number(v)) ? Number(v) : undefined);

/** /admin/match-finder — filter the candidate database and shortlist partners. */
export default async function MatchFinder(props: AdminViewServerProps) {
  if (!isAdminUser(props)) {
    return (
      <AdminPage props={props} eyebrow="Matchmaking" title="Match finder">
        {null}
      </AdminPage>
    );
  }
  await connection();
  const today = new Date();
  const { req } = props.initPageResult;
  const payload = req.payload;
  const sp = (props.searchParams ?? {}) as SP;

  const everyone = await payload.find({
    collection: "candidates",
    pagination: false,
    depth: 0,
    sort: "fullName",
    select: { fullName: true, gender: true, status: true },
    req,
    overrideAccess: false,
  });

  const forId = num(one(sp.for));
  const subject = forId
    ? await payload.findByID({ collection: "candidates", id: forId, depth: 0, req, overrideAccess: false, disableErrors: true })
    : null;

  // Filters: from the URL once submitted, otherwise pre-filled from the subject's wishes.
  const applied = one(sp.applied) === "1";
  const w = subject?.prefs;
  const f = {
    gender: applied ? one(sp.gender) : subject ? (subject.gender === "male" ? "female" : "male") : "",
    ageMin: applied ? num(one(sp.ageMin)) : (w?.ageMin ?? undefined),
    ageMax: applied ? num(one(sp.ageMax)) : (w?.ageMax ?? undefined),
    community: applied ? one(sp.community) : (w?.communities ?? ""),
    city: applied ? one(sp.city) : (w?.cities ?? ""),
    edu: applied ? one(sp.edu) : (w?.minEducation ?? ""),
    marital: applied ? many(sp.marital) : (w?.maritalStatus ?? []),
    diet: applied ? many(sp.diet) : (w?.diet ?? []),
    onHold: applied ? one(sp.onHold) === "1" : false,
  };

  const and: Where[] = [{ status: { in: f.onHold ? ["active", "on-hold"] : ["active"] } }];
  if (subject) and.push({ id: { not_equals: subject.id } });
  if (f.gender) and.push({ gender: { equals: f.gender } });
  const { earliest, latest } = dobRange(today, f.ageMin, f.ageMax);
  if (earliest) and.push({ dateOfBirth: { greater_than_equal: earliest } });
  if (latest) and.push({ dateOfBirth: { less_than_equal: latest } });
  const comms = splitList(f.community);
  if (comms.length) and.push({ or: comms.map((c) => ({ community: { contains: c } })) });
  const cities = splitList(f.city);
  if (cities.length) and.push({ or: cities.map((c) => ({ city: { contains: c } })) });
  if (f.edu) and.push({ educationLevel: { in: EDUCATION.filter((e) => eduRank(e.value) >= eduRank(f.edu)).map((e) => e.value) } });
  if (f.marital.length) and.push({ maritalStatus: { in: f.marital } });
  if (f.diet.length) and.push({ diet: { in: f.diet } });

  const results = await payload.find({
    collection: "candidates",
    where: { and },
    pagination: false,
    depth: 1,
    sort: "dateOfBirth",
    req,
    overrideAccess: false,
  });

  const shortlisted = new Set((subject?.shortlist ?? []).map((s) => (typeof s === "object" ? s.id : s)));
  const subjectAge = subject ? ageOn(subject.dateOfBirth, today) : 0;

  const rows = results.docs.map((c) => {
    const age = ageOn(c.dateOfBirth, today);
    // Two-way check: does our candidate fit what *they* are looking for?
    const theirUnmet = subject ? unmetWishes(subject, c.prefs, subjectAge) : [];
    const photo = (c.photos ?? []).find((p) => typeof p === "object" && p.mimeType?.startsWith("image/"));
    return { c, age, theirUnmet, photo: typeof photo === "object" ? photo : undefined };
  });

  return (
    <AdminPage
      props={props}
      eyebrow="Matchmaking"
      title={
        <>
          Match <em>finder</em>
        </>
      }
      lede="Pick a candidate to pre-fill the filters from their partner preferences, then shortlist suitable profiles."
    >
      <div className="ew-mf">
        <aside className="ew-mf__filters">
          <CandidatePicker
            current={subject ? String(subject.id) : ""}
            options={everyone.docs.map((c) => ({ id: String(c.id), name: c.fullName ?? "", gender: c.gender, status: c.status }))}
          />
          {subject && (
            <div className="ew-mf__subject">
              <p>
                <strong>{subject.fullName}</strong>, {subjectAge} · {labelOf(MARITAL, subject.maritalStatus)}
                {subject.community ? ` · ${subject.community}` : ""}
                {subject.city ? ` · ${subject.city}` : ""}
              </p>
              {w?.notes && <p className="ew-mf__wish">“{w.notes}”</p>}
              <p className="ew-mf__links">
                <Link href={`/admin/collections/candidates/${subject.id}`}>Open profile</Link>
                <span aria-hidden> · </span>
                {shortlisted.size} shortlisted
              </p>
            </div>
          )}

          <form method="get" className="ew-mf__form">
            {subject && <input type="hidden" name="for" value={subject.id} />}
            <input type="hidden" name="applied" value="1" />
            <label>
              <span>Gender</span>
              <select name="gender" defaultValue={f.gender} className="ew-input">
                <option value="">Any</option>
                {GENDERS.map((g) => (
                  <option key={g.value} value={g.value}>
                    {g.label}
                  </option>
                ))}
              </select>
            </label>
            <div className="ew-mf__pair">
              <label>
                <span>Age from</span>
                <input name="ageMin" type="number" min={18} max={80} defaultValue={f.ageMin ?? ""} className="ew-input" />
              </label>
              <label>
                <span>to</span>
                <input name="ageMax" type="number" min={18} max={80} defaultValue={f.ageMax ?? ""} className="ew-input" />
              </label>
            </div>
            <label>
              <span>Community</span>
              <input name="community" defaultValue={f.community} placeholder="e.g. Jain, Gujarati" className="ew-input" />
            </label>
            <label>
              <span>City</span>
              <input name="city" defaultValue={f.city} placeholder="e.g. Mumbai, Pune" className="ew-input" />
            </label>
            <label>
              <span>Education at least</span>
              <select name="edu" defaultValue={f.edu} className="ew-input">
                <option value="">Any</option>
                {EDUCATION.map((e) => (
                  <option key={e.value} value={e.value}>
                    {e.label}
                  </option>
                ))}
              </select>
            </label>
            <fieldset>
              <legend>Marital status</legend>
              {MARITAL.map((m) => (
                <label key={m.value} className="ew-check">
                  <input type="checkbox" name="marital" value={m.value} defaultChecked={f.marital.includes(m.value as never)} />
                  {m.label}
                </label>
              ))}
            </fieldset>
            <fieldset>
              <legend>Diet</legend>
              {DIET.map((d) => (
                <label key={d.value} className="ew-check">
                  <input type="checkbox" name="diet" value={d.value} defaultChecked={f.diet.includes(d.value as never)} />
                  {d.label}
                </label>
              ))}
            </fieldset>
            <label className="ew-check">
              <input type="checkbox" name="onHold" value="1" defaultChecked={f.onHold} />
              Include profiles on hold
            </label>
            <div className="ew-mf__btns">
              <button type="submit" className="ew-btn">
                Show matches
              </button>
              <Link className="ew-btn ew-btn--ghost" href={subject ? `/admin/match-finder?for=${subject.id}` : "/admin/match-finder"}>
                Reset
              </Link>
            </div>
          </form>
        </aside>

        <section className="ew-mf__results" aria-live="polite">
          <p className="ew-mf__count">
            {rows.length === 0
              ? everyone.totalDocs === 0
                ? "No candidates yet."
                : "No one matches these filters. Try widening the age range or clearing a filter."
              : `${rows.length} ${rows.length === 1 ? "profile matches" : "profiles match"}`}
          </p>
          {everyone.totalDocs === 0 && (
            <p className="ew-empty">
              Add candidates under Matchmaking → Candidates, or open a registration and use “Create candidate profile”.
            </p>
          )}
          <ul className="ew-mf__grid">
            {rows.map(({ c, age, theirUnmet, photo }) => (
              <li key={c.id} className="ew-match">
                <div className="ew-match__head">
                  {photo?.sizes?.thumb?.url || photo?.url ? (
                    // Private file: served through Payload's access-checked file route
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="ew-match__photo" src={photo.sizes?.thumb?.url ?? photo.url ?? ""} alt="" />
                  ) : (
                    <span className="ew-match__photo ew-match__photo--empty" aria-hidden>
                      {(c.fullName ?? "?").charAt(0)}
                    </span>
                  )}
                  <div>
                    <Link href={`/admin/collections/candidates/${c.id}`} className="ew-match__name">
                      {c.fullName}
                    </Link>
                    <p className="ew-match__sub">
                      {age} yrs · {labelOf(MARITAL, c.maritalStatus)}
                      {c.height ? ` · ${c.height}` : ""}
                    </p>
                  </div>
                </div>
                <dl className="ew-match__facts">
                  {c.community && (
                    <>
                      <dt>Community</dt>
                      <dd>{c.community}</dd>
                    </>
                  )}
                  {c.city && (
                    <>
                      <dt>City</dt>
                      <dd>{c.city}</dd>
                    </>
                  )}
                  {(c.educationLevel || c.education) && (
                    <>
                      <dt>Education</dt>
                      <dd>{[labelOf(EDUCATION, c.educationLevel), c.education].filter(Boolean).join(" · ")}</dd>
                    </>
                  )}
                  {c.occupation && (
                    <>
                      <dt>Work</dt>
                      <dd>{c.occupation}</dd>
                    </>
                  )}
                  {c.diet && (
                    <>
                      <dt>Diet</dt>
                      <dd>{labelOf(DIET, c.diet)}</dd>
                    </>
                  )}
                </dl>
                {subject && (
                  <p className={`ew-match__fit${theirUnmet.length ? " is-partial" : ""}`}>
                    {theirUnmet.length === 0
                      ? `${subject.firstName} also fits their wishes`
                      : `Doesn’t fit their wishes on: ${theirUnmet.join(", ")}`}
                  </p>
                )}
                {subject && (
                  <ShortlistButton
                    subjectId={subject.id}
                    candidateId={c.id}
                    initial={shortlisted.has(c.id)}
                  />
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AdminPage>
  );
}

