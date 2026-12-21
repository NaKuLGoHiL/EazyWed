"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { istDay } from "@/lib/crm";

export type IslandGroup = { label: string; links: { label: string; href: string }[] };
type Counts = { registrations: number; enquiries: number; due: number };
type Mode = null | "status" | "account" | "menu" | `group:${string}`;

const OPEN_STAGES = "where[status][not_in][0]=signed&where[status][not_in][1]=closed";

async function total(collection: string, query: string): Promise<number> {
  const res = await fetch(`/api/${collection}?${query}&limit=0&depth=0`, { credentials: "include" });
  if (!res.ok) throw new Error(String(res.status));
  return ((await res.json()) as { totalDocs: number }).totalDocs;
}

/** Live lead counts for admins (refreshed on navigation, tab focus and every minute). */
function useCounts(enabled: boolean, pathname: string | null) {
  const [counts, setCounts] = useState<Counts | null>(null);
  const load = useCallback(async () => {
    if (!enabled) return;
    const endOfToday = encodeURIComponent(`${istDay(new Date())}T23:59:59.999+05:30`);
    const due = `where[followUpAt][less_than_equal]=${endOfToday}&${OPEN_STAGES}`;
    try {
      const [registrations, enquiries, dueR, dueE] = await Promise.all([
        total("registrations", "where[status][equals]=new"),
        total("enquiries", "where[status][equals]=new"),
        total("registrations", due),
        total("enquiries", due),
      ]);
      setCounts({ registrations, enquiries, due: dueR + dueE });
    } catch {
      setCounts(null);
    }
  }, [enabled]);

  useEffect(() => {
    void load();
  }, [load, pathname]);
  useEffect(() => {
    const onFocus = () => void load();
    window.addEventListener("focus", onFocus);
    const t = window.setInterval(load, 60_000);
    return () => {
      window.removeEventListener("focus", onFocus);
      window.clearInterval(t);
    };
  }, [load]);
  return counts;
}

const noop = () => () => {};
const isActive = (pathname: string | null, href: string) => !!pathname && (pathname === href || pathname.startsWith(`${href}/`));

function Mark() {
  return (
    <svg viewBox="0 0 32 32" width="20" height="20" aria-hidden>
      <circle cx="12.5" cy="17" r="7.5" fill="none" stroke="#e4c88d" strokeWidth="2" />
      <circle cx="19.5" cy="17" r="7.5" fill="none" stroke="#ffffff" strokeWidth="2" />
      <path d="M16 4.5 18 7l-2 2.5L14 7z" fill="#e4c88d" />
    </svg>
  );
}

function LinkGrid({ links, pathname }: { links: IslandGroup["links"]; pathname: string | null }) {
  return (
    <div className="ew-island__links">
      {links.map((l) => (
        <Link key={l.href} href={l.href} className={isActive(pathname, l.href) ? "is-active" : undefined}>
          {l.label}
          <span aria-hidden>→</span>
        </Link>
      ))}
    </div>
  );
}

/**
 * The admin's navigation as a floating "dynamic island": a compact dark bar at the top that
 * morphs open to show a group's pages, the live lead status or the account menu.
 */
export default function IslandBar({ groups, isAdmin, initial }: { groups: IslandGroup[]; isAdmin: boolean; initial: string }) {
  const pathname = usePathname();
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const counts = useCounts(isAdmin, pathname);
  const [mode, setMode] = useState<Mode>(null);
  const root = useRef<HTMLDivElement>(null);
  const panelId = useId();

  // Close whenever the page changes
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMode(null);
  }

  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMode(null);
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setMode(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [mode]);

  if (!mounted) return null;

  const toggle = (m: Exclude<Mode, null>) => setMode((cur) => (cur === m ? null : m));
  const fresh = counts ? counts.registrations + counts.enquiries : 0;
  const due = counts?.due ?? 0;
  const alert = isAdmin && fresh + due > 0;
  const status = !isAdmin
    ? null
    : !counts
      ? "…"
      : fresh + due === 0
        ? "All caught up"
        : [fresh > 0 && `${fresh} new`, due > 0 && `${due} due`].filter(Boolean).join(" · ");
  const openGroup = mode?.startsWith("group:") ? groups.find((g) => `group:${g.label}` === mode) : undefined;

  return createPortal(
    <div className="ew-island-strip">
      <div ref={root} className={`ew-island${mode ? " is-open" : ""}${alert ? " has-alert" : ""}`}>
        <nav className="ew-island__bar" aria-label="Admin">
          <Link href="/admin" className={`ew-island__home${pathname === "/admin" ? " is-active" : ""}`} aria-label="Dashboard">
            <Mark />
          </Link>

          <div className="ew-island__tabs">
            {groups.map((g) => {
              const key = `group:${g.label}` as const;
              const here = g.links.some((l) => isActive(pathname, l.href));
              return (
                <button
                  key={g.label}
                  type="button"
                  className={`ew-island__tab${mode === key ? " is-open" : ""}${here ? " is-here" : ""}`}
                  aria-expanded={mode === key}
                  aria-controls={panelId}
                  onClick={() => toggle(key)}
                >
                  {g.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className={`ew-island__tab ew-island__menu${mode === "menu" ? " is-open" : ""}`}
            aria-expanded={mode === "menu"}
            aria-controls={panelId}
            onClick={() => toggle("menu")}
          >
            Menu
          </button>

          {status && (
            <button
              type="button"
              className={`ew-island__status${mode === "status" ? " is-open" : ""}`}
              aria-expanded={mode === "status"}
              aria-controls={panelId}
              onClick={() => toggle("status")}
            >
              <span className="ew-island__dot" aria-hidden />
              <span aria-live="polite">{status}</span>
            </button>
          )}

          <button
            type="button"
            className={`ew-island__avatar${mode === "account" ? " is-open" : ""}`}
            aria-expanded={mode === "account"}
            aria-controls={panelId}
            aria-label="Account"
            onClick={() => toggle("account")}
          >
            {initial}
          </button>
        </nav>

        <div id={panelId} className="ew-island__panel" hidden={!mode} key={mode ?? "closed"}>
          {openGroup && (
            <>
              <p className="ew-island__heading">{openGroup.label}</p>
              <LinkGrid links={openGroup.links} pathname={pathname} />
            </>
          )}

          {mode === "menu" &&
            groups.map((g) => (
              <div key={g.label} className="ew-island__section">
                <p className="ew-island__heading">{g.label}</p>
                <LinkGrid links={g.links} pathname={pathname} />
              </div>
            ))}

          {mode === "status" && (
            <>
              <p className="ew-island__heading">Today</p>
              <div className="ew-island__stats">
                <Link className="ew-island__stat" href="/admin/collections/registrations?where[status][equals]=new">
                  <span className="ew-island__num">{counts?.registrations ?? "–"}</span>
                  <span className="ew-island__label">New registrations</span>
                </Link>
                <Link className="ew-island__stat" href="/admin/collections/enquiries?where[status][equals]=new">
                  <span className="ew-island__num">{counts?.enquiries ?? "–"}</span>
                  <span className="ew-island__label">New enquiries</span>
                </Link>
                <Link className={`ew-island__stat${due > 0 ? " is-due" : ""}`} href="/admin">
                  <span className="ew-island__num">{counts ? due : "–"}</span>
                  <span className="ew-island__label">Follow-ups due</span>
                </Link>
              </div>
            </>
          )}

          {mode === "account" && (
            <LinkGrid
              pathname={pathname}
              links={[
                { label: "My account", href: "/admin/account" },
                { label: "View website", href: "/" },
                { label: "Log out", href: "/admin/logout" },
              ]}
            />
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
