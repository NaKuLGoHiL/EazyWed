"use client";

import { AnimatePresence, m, useAnimate, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { registrationForm, type Service } from "@/content/site";
import { EASE_OUT } from "@/lib/motion";
import { ChoiceGroup, SelectField, TextArea, TextField } from "./fields";
import { SubmitButton, type SubmitState } from "./SubmitButton";
import { SuccessPanel } from "./SuccessPanel";
import { PHONE_PATTERN, focusFirstError, validateScope } from "./validation";

const STEPS = ["About you", "Background", "Preferences", "Point of contact"] as const;
const phoneMsg = { "data-pattern-message": "Please enter a valid phone number" };

export function RegisterForm({ services }: { services: Pick<Service, "slug" | "shortTitle" | "price">[] }) {
  const params = useSearchParams();
  const form = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<SubmitState>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const prefill = {
    lookingFor: params.get("lookingFor") ?? "",
    maritalStatus: params.get("status") ?? "",
    cityCommunity: params.get("city") ?? "",
    service: params.get("service") ?? "signature-match-program",
  };

  function validateStep(index: number) {
    const scope = form.current?.querySelector(`[data-step="${index}"]`);
    if (!scope) return true;
    const errs = validateScope(scope);
    setErrors(errs);
    if (Object.keys(errs).length) {
      focusFirstError(scope, errs);
      return false;
    }
    return true;
  }

  function go(to: number) {
    if (to > step && !validateStep(step)) return;
    setErrors({});
    setDirection(to > step ? 1 : -1);
    setStep(to);
    requestAnimationFrame(() =>
      form.current?.querySelector<HTMLElement>(`[data-step="${to}"] input, [data-step="${to}"] select`)?.focus(),
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < STEPS.length - 1) return go(step + 1);
    if (!validateStep(step)) return;

    setServerError(null);
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !body.ok) throw new Error(body.error ?? "Something went wrong. Please try again.");
      setState("sent");
      setTimeout(() => setDone(true), 700);
    } catch (err) {
      setState("idle");
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (done) {
    return (
      <SuccessPanel
        title="Thank you — welcome to EazyWed"
        body="We’ve received your details. Our team will reach out personally to take the next step with you and your family."
      />
    );
  }

  const progress = (step + 1) / STEPS.length;

  return (
    <form
      ref={form}
      noValidate
      onSubmit={onSubmit}
      className="rounded-[var(--radius-frame)] border border-hairline bg-ivory/70 p-6 shadow-[var(--shadow-warm)] backdrop-blur sm:p-10"
    >
      {/* Progress */}
      <div>
        <div className="flex items-baseline justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">
            Step {step + 1} of {STEPS.length}
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <m.p
              key={step}
              className="font-serif text-2xl text-cocoa"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            >
              {STEPS[step]}
            </m.p>
          </AnimatePresence>
        </div>
        <div
          className="mt-4 h-1.5 overflow-hidden rounded-full bg-sand"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-valuenow={step + 1}
          aria-label="Registration progress"
        >
          <m.div
            className="h-full origin-left rounded-full bg-gradient-to-r from-gold to-bronze"
            initial={false}
            animate={{ scaleX: progress }}
            transition={{ type: "spring", stiffness: 160, damping: 26 }}
          />
        </div>
        <ol className="mt-3 hidden grid-cols-4 gap-2 text-[12px] text-cocoa-soft sm:grid">
          {STEPS.map((s, i) => (
            <li key={s} className={i <= step ? "text-cocoa" : ""}>
              {s}
            </li>
          ))}
        </ol>
      </div>

      <div className="relative mt-8 overflow-hidden">
        <Step index={0} active={step} direction={direction}>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="firstName" label="First name" required autoComplete="given-name" error={errors.firstName} />
            <TextField name="lastName" label="Last name" required autoComplete="family-name" error={errors.lastName} />
          </div>
          <ChoiceGroup name="gender" label="Gender" options={registrationForm.genderOptions} required error={errors.gender} />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              name="dateOfBirth"
              type="date"
              label="Date of birth"
              required
              autoComplete="bday"
              error={errors.dateOfBirth}
            />
            <TextField
              name="phone"
              type="tel"
              label="Candidate’s phone number"
              required
              autoComplete="tel"
              pattern={PHONE_PATTERN}
              {...phoneMsg}
              error={errors.phone}
            />
          </div>
          <ChoiceGroup
            name="maritalStatus"
            label="Marital status"
            options={registrationForm.maritalStatusOptions}
            defaultValue={prefill.maritalStatus}
            required
            error={errors.maritalStatus}
          />
        </Step>

        <Step index={1} active={step} direction={direction}>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="religionCaste" label="Religion / caste" required error={errors.religionCaste} />
            <TextField name="height" label="Height (e.g. 5′ 6″)" required error={errors.height} />
            <TextField name="education" label="Education" required error={errors.education} />
            <TextField name="occupation" label="Occupation" required error={errors.occupation} />
          </div>
          <TextArea name="address" label="Address" rows={2} required autoComplete="street-address" error={errors.address} />
        </Step>

        <Step index={2} active={step} direction={direction}>
          <ChoiceGroup
            name="lookingFor"
            label="Looking for"
            options={registrationForm.lookingForOptions}
            defaultValue={prefill.lookingFor}
            required
            error={errors.lookingFor}
          />
          <TextField
            name="cityCommunity"
            label="Preferred city or community"
            defaultValue={prefill.cityCommunity}
            optional
          />
          <TextArea
            name="preferences"
            label="Tell us about the partner you hope to meet"
            required
            maxLength={2000}
            error={errors.preferences}
          />
          <SelectField
            name="service"
            label="Service"
            defaultValue={prefill.service}
            options={services.map((s) => ({ value: s.slug, label: `${s.shortTitle} — ${s.price}` }))}
          />
        </Step>

        <Step index={3} active={step} direction={direction}>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="contactName" label="Point of contact — name" required error={errors.contactName} />
            <TextField
              name="contactPhone"
              type="tel"
              label="Point of contact — phone"
              required
              pattern={PHONE_PATTERN}
              {...phoneMsg}
              error={errors.contactPhone}
            />
          </div>
          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-cocoa-soft">
              <input
                type="checkbox"
                name="consent"
                value="yes"
                required
                aria-invalid={Boolean(errors.consent)}
                className="mt-1 size-4 shrink-0 accent-bronze"
              />
              <span>
                I agree to EazyWed’s{" "}
                <Link href="/privacy-policy" className="text-cocoa underline underline-offset-2">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link href="/terms-and-conditions" className="text-cocoa underline underline-offset-2">
                  Terms
                </Link>
                , and to be contacted about my registration.
              </span>
            </label>
            {errors.consent && <p className="mt-1.5 pl-7 text-[13px] text-rose">{errors.consent}</p>}
          </div>
        </Step>
      </div>

      {serverError && (
        <p role="alert" className="mt-6 rounded-2xl bg-rose/10 px-4 py-3 text-sm text-rose">
          {serverError}
        </p>
      )}

      <div className="mt-10 flex items-center justify-between gap-4 border-t border-hairline pt-6">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => go(step - 1)}
            className="group inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold text-cocoa transition-colors hover:bg-cream"
          >
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" /> Back
          </button>
        ) : (
          <span />
        )}
        {step < STEPS.length - 1 ? (
          <button
            type="submit"
            className="group inline-flex h-14 items-center gap-2 rounded-full bg-cocoa px-8 text-[15px] font-semibold text-ivory transition-[background-color,transform] hover:bg-cocoa/90 active:scale-[0.97]"
          >
            Continue <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        ) : (
          <SubmitButton state={state} label="Submit registration" />
        )}
      </div>
    </form>
  );
}

function Step({
  index,
  active,
  direction,
  children,
}: {
  index: number;
  active: number;
  direction: number;
  children: React.ReactNode;
}) {
  const isActive = index === active;
  const [scope, animate] = useAnimate<HTMLFieldSetElement>();
  const reduced = useReducedMotion();
  const first = useRef(true);

  // Slide the step in whenever it becomes active (fields stay mounted, so
  // values are kept when moving back and forth).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!isActive || !scope.current) return;
    animate(
      scope.current,
      reduced ? { opacity: [0, 1] } : { opacity: [0, 1], x: [direction * 32, 0] },
      { duration: reduced ? 0.15 : 0.45, ease: EASE_OUT },
    );
  }, [isActive, direction, reduced, animate, scope]);

  return (
    <fieldset ref={scope} data-step={index} hidden={!isActive} className="space-y-5">
      <legend className="sr-only">{STEPS[index]}</legend>
      {children}
    </fieldset>
  );
}
