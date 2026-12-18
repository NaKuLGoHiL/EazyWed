"use client";

import { useAnimate, useReducedMotion } from "motion/react";
import { useEffect } from "react";
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

const shell =
  "peer block w-full rounded-2xl border bg-surface px-4 pb-2.5 pt-6 text-[16px] text-ink outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-transparent focus:border-graphite focus:shadow-[0_0_0_4px_rgb(201_162_94/0.18)]";

const floatingLabel =
  "pointer-events-none absolute left-4 top-[18px] origin-left text-[15px] text-ink-soft transition-all duration-300 ease-[var(--ease-out-quint)] peer-focus:top-2.5 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-[0.14em] peer-focus:text-graphite peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.14em]";

const fixedLabel =
  "pointer-events-none absolute left-4 top-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft";

/** Wrapper that shakes once when an error appears and renders the message. */
function FieldShell({
  error,
  errorId,
  children,
  className = "",
}: {
  error?: string;
  errorId: string;
  children: ReactNode;
  className?: string;
}) {
  // Animate imperatively: re-keying would remount the input and wipe its value.
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const reduced = useReducedMotion();
  useEffect(() => {
    if (error && !reduced && scope.current) {
      animate(scope.current, { x: [0, -4, 4, -3, 3, 0] }, { duration: 0.4 });
    }
  }, [error, reduced, animate, scope]);

  return (
    <div className={className}>
      <div ref={scope} className="relative">
        {children}
      </div>
      {error && (
        <p id={errorId} className="mt-1.5 pl-1 text-[13px] text-clay">
          {error}
        </p>
      )}
    </div>
  );
}

type Common = { label: string; error?: string; className?: string; optional?: boolean };

export function TextField({
  label,
  error,
  className,
  optional,
  ...props
}: Common & InputHTMLAttributes<HTMLInputElement> & { name: string }) {
  const id = `f-${props.name}`;
  const errorId = `${id}-error`;
  const isDate = props.type === "date";
  return (
    <FieldShell error={error} errorId={errorId} className={className}>
      <input
        id={id}
        placeholder=" "
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${shell} ${error ? "border-clay" : "border-hairline"} ${isDate ? "min-h-[58px]" : ""}`}
        {...props}
      />
      <label htmlFor={id} className={isDate ? fixedLabel : floatingLabel}>
        {label}
        {optional && <span className="normal-case tracking-normal opacity-70"> (optional)</span>}
      </label>
    </FieldShell>
  );
}

export function TextArea({
  label,
  error,
  className,
  optional,
  ...props
}: Common & TextareaHTMLAttributes<HTMLTextAreaElement> & { name: string }) {
  const id = `f-${props.name}`;
  const errorId = `${id}-error`;
  return (
    <FieldShell error={error} errorId={errorId} className={className}>
      <textarea
        id={id}
        placeholder=" "
        rows={4}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${shell} resize-none ${error ? "border-clay" : "border-hairline"}`}
        {...props}
      />
      <label htmlFor={id} className={floatingLabel}>
        {label}
        {optional && <span className="normal-case tracking-normal opacity-70"> (optional)</span>}
      </label>
    </FieldShell>
  );
}

export function SelectField({
  label,
  error,
  className,
  options,
  ...props
}: Common & SelectHTMLAttributes<HTMLSelectElement> & { name: string; options: { value: string; label: string }[] }) {
  const id = `f-${props.name}`;
  const errorId = `${id}-error`;
  return (
    <FieldShell error={error} errorId={errorId} className={className}>
      <select
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${shell} appearance-none pr-10 ${error ? "border-clay" : "border-hairline"}`}
        {...props}
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <label htmlFor={id} className={fixedLabel}>
        {label}
      </label>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
    </FieldShell>
  );
}

/** Pill-style radio group. */
export function ChoiceGroup({
  label,
  name,
  options,
  error,
  defaultValue,
  required,
}: {
  label: string;
  name: string;
  options: string[];
  error?: string;
  defaultValue?: string;
  required?: boolean;
}) {
  const errorId = `f-${name}-error`;
  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="mb-2 pl-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">{label}</legend>
      <FieldShell error={error} errorId={errorId}>
        <div className="flex flex-wrap gap-2">
          {options.map((o) => (
            <label key={o} className="cursor-pointer">
              <input
                type="radio"
                name={name}
                value={o}
                required={required}
                defaultChecked={defaultValue === o}
                className="peer sr-only"
              />
              <span className="inline-flex h-11 items-center rounded-full border border-hairline bg-surface px-5 text-sm text-ink transition-colors duration-300 hover:border-graphite/50 peer-checked:border-graphite peer-checked:bg-graphite peer-checked:text-surface peer-focus-visible:ring-2 peer-focus-visible:ring-ink peer-focus-visible:ring-offset-2">
                {o}
              </span>
            </label>
          ))}
        </div>
      </FieldShell>
    </fieldset>
  );
}
