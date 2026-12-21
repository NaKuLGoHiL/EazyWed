import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

export function Eyebrow({ children, tone = "dark" }: { children: React.ReactNode; tone?: "dark" | "light" }) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 text-[14px] font-medium tracking-[0.01em] ${
        tone === "dark" ? "text-graphite" : "text-gold-light"
      }`}
    >
      {/* Small gold ornament: a thin line and a diamond, like an invitation card */}
      <span aria-hidden className="flex items-center gap-1 text-gold">
        <span className="h-px w-5 bg-current" />
        <span className="size-1.5 rotate-45 border border-current" />
      </span>
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  as = "h2",
  tone = "dark",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  tone?: "dark" | "light";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <Reveal y={12}>
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <SplitText
        as={as}
        text={title}
        trigger={as === "h1" ? "mount" : "inView"}
        delay={as === "h1" ? 0.15 : 0}
        className={`${as === "h1" ? "text-h1" : "text-h2"} mt-5 ${tone === "light" ? "text-surface" : "text-ink"}`}
      />
      {body && (
        <Reveal delay={0.15}>
          <p
            className={`mt-6 text-[17px] leading-relaxed ${centered ? "mx-auto" : ""} max-w-xl ${
              tone === "light" ? "text-surface/75" : "text-ink-soft"
            }`}
          >
            {body}
          </p>
        </Reveal>
      )}
    </div>
  );
}
