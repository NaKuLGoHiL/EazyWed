"use client";

import { useAuth } from "@payloadcms/ui";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin/pipeline", label: "Pipeline" },
  { href: "/admin/match-finder", label: "Match finder" },
  { href: "/admin/reports", label: "Reports" },
];

/** Sidebar links to the custom CRM pages (admins only). */
export default function CrmNav() {
  const { user } = useAuth();
  const pathname = usePathname();
  if ((user as { role?: string } | null)?.role !== "admin") return null;
  return (
    <div className="ew-crm-nav">
      <p className="ew-crm-nav__label">Workspace</p>
      {links.map((l) => (
        <Link key={l.href} href={l.href} className={`ew-crm-nav__link${pathname?.startsWith(l.href) ? " is-active" : ""}`}>
          {l.label}
        </Link>
      ))}
    </div>
  );
}
