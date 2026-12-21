import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "light" | "outline-light" | "dark" | "premium";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  /** Peacock Teal, Deep Teal on hover */
  primary:
    "bg-graphite text-white shadow-[0_8px_20px_-10px_rgb(0_77_80/0.45)] hover:bg-graphite-dark active:bg-graphite-dark",
  /** Secondary: transparent with a teal border, mint on hover */
  outline: "border-[1.5px] border-graphite bg-transparent text-graphite hover:bg-mist active:bg-mist",
  /** For dark sections: white fill, Midnight Green text */
  light: "bg-white text-ink hover:bg-mist active:bg-mist",
  "outline-light": "border-[1.5px] border-white/60 text-white hover:border-white hover:bg-white/10",
  dark: "bg-ink text-white hover:bg-ink/90",
  /** Antique Gold with Midnight Green text */
  premium: "bg-gold text-ink hover:bg-gold-light active:bg-gold-light",
};

const sizes: Record<Size, string> = {
  sm: "h-11 px-5 text-[15px]",
  md: "h-12 px-6 text-[15px]",
  lg: "h-[52px] px-7 text-[16px]",
};

/** Button label. (Formerly rolled up on hover; kept as a plain wrapper so callers don't change.) */
export function RollingLabel({ children }: { children: ReactNode }) {
  return <span className="block">{children}</span>;
}

export function buttonClasses(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `group inline-flex items-center justify-center gap-2 rounded-[var(--radius-control)] font-[family-name:var(--font-button)] font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow] duration-200 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${extra}`;
}

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  external,
  className = "",
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  external?: boolean;
  /** No longer used (the magnetic hover was removed); accepted so callers don't change. */
  magnetic?: boolean;
  className?: string;
  ariaLabel?: string;
}) {
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="transition-transform duration-200 group-hover:translate-x-0.5">{icon}</span>
      )}
    </>
  );

  return external ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={buttonClasses(variant, size, className)}
    >
      {content}
    </a>
  ) : (
    <Link href={href} aria-label={ariaLabel} className={buttonClasses(variant, size, className)}>
      {content}
    </Link>
  );
}
