import Link from "next/link";
import type { ReactNode } from "react";

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
}) {
  const styles =
    variant === "primary"
      ? "bg-rose text-white hover:bg-forest"
      : "border border-forest text-forest hover:bg-forest hover:text-sand";
  return (
    <Link
      href={href}
      className={`inline-block rounded-full px-7 py-3 text-sm font-medium tracking-wide transition-colors ${styles}`}
    >
      {children}
    </Link>
  );
}

/**
 * Stands in for the Wix stock / template photos, which are licensed for
 * Wix sites only and so were not copied. Replace with real photos later.
 */
export function PhotoPlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex items-center justify-center bg-gradient-to-br from-blush via-linen to-sage/60 text-center text-xs uppercase tracking-[0.2em] text-forest/50 ${className}`}
    >
      <span className="px-6">{label}</span>
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-display text-sm uppercase tracking-[0.25em] text-rose">{children}</p>;
}

export function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden className="text-rose">
            ✔
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function PageHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="bg-blush px-5 py-16 text-center">
      <h1 className="text-5xl font-medium md:text-6xl">{title}</h1>
      {subtitle && <p className="mt-3 font-display text-lg text-rose">{subtitle}</p>}
    </div>
  );
}
