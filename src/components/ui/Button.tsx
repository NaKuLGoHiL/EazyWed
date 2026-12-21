import Link from "next/link";
import type { ReactNode } from "react";
import { Magnetic } from "@/components/motion/Magnetic";

type Variant = "primary" | "outline" | "light" | "outline-light" | "dark";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-graphite text-paper shadow-[0_10px_24px_-12px_rgb(157_23_77/0.5)] hover:-translate-y-px hover:bg-graphite-dark hover:shadow-[0_14px_28px_-12px_rgb(157_23_77/0.55)]",
  outline: "border border-ink/15 bg-surface/50 text-ink hover:-translate-y-px hover:border-ink/40 hover:bg-surface",
  /** For dark sections: paper fill, ink text */
  light: "bg-paper text-ink hover:-translate-y-px hover:bg-surface",
  "outline-light": "border border-paper/30 text-paper hover:-translate-y-px hover:border-paper/70 hover:bg-paper/10",
  dark: "bg-ink text-paper hover:-translate-y-px hover:bg-ink/90",
};

const sizes: Record<Size, string> = {
  sm: "h-11 px-5 text-[13.5px]",
  md: "h-12 px-6 text-[14.5px]",
  lg: "h-14 px-8 text-[15.5px]",
};

/** The label rolls up and is replaced by a copy on hover. */
export function RollingLabel({ children }: { children: ReactNode }) {
  return (
    <span className="relative block overflow-hidden">
      <span className="block transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

export function buttonClasses(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[0.01em] whitespace-nowrap transition-[background-color,border-color,color,transform] duration-300 active:scale-[0.97] ${variants[variant]} ${sizes[size]} ${extra}`;
}

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  external,
  magnetic = true,
  className = "",
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  external?: boolean;
  magnetic?: boolean;
  className?: string;
  ariaLabel?: string;
}) {
  const content = (
    <>
      <RollingLabel>{children}</RollingLabel>
      {icon && (
        <span className="transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
    </>
  );

  const link = external ? (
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

  return magnetic ? <Magnetic>{link}</Magnetic> : link;
}
