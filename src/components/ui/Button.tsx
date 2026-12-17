import Link from "next/link";
import type { ReactNode } from "react";
import { Magnetic } from "@/components/motion/Magnetic";

type Variant = "primary" | "outline" | "light" | "outline-light" | "dark";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-bronze text-ivory shadow-[0_8px_20px_-8px_rgb(169_116_58/0.7)] hover:bg-bronze-dark",
  outline: "border border-cocoa/15 bg-ivory/40 text-cocoa hover:border-bronze hover:text-bronze",
  light: "bg-ivory text-cocoa hover:bg-cream",
  "outline-light": "border border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory/10",
  dark: "bg-cocoa text-ivory hover:bg-cocoa/90",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-[13px]",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-8 text-[15px]",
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
  return `group inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide whitespace-nowrap transition-[background-color,border-color,color,transform] duration-300 active:scale-[0.97] ${variants[variant]} ${sizes[size]} ${extra}`;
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
