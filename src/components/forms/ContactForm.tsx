"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { contactPage } from "@/content/site";
import { SelectField, TextArea, TextField } from "./fields";
import { SubmitButton, type SubmitState } from "./SubmitButton";
import { SuccessPanel } from "./SuccessPanel";
import { PHONE_PATTERN, focusFirstError, validateScope } from "./validation";

export function ContactForm() {
  const params = useSearchParams();
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<SubmitState>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const service = params.get("service") ?? "";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const errs = validateScope(el);
    setErrors(errs);
    if (Object.keys(errs).length) return focusFirstError(el, errs);

    setServerError(null);
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(el))),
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
        title="Message received"
        body="Thank you for reaching out. We’ll get back to you personally, usually within a working day."
      />
    );
  }

  return (
    <form
      ref={form}
      noValidate
      onSubmit={onSubmit}
      className="space-y-5 rounded-[var(--radius-frame)] border border-hairline bg-ivory/70 p-6 shadow-[var(--shadow-warm)] backdrop-blur sm:p-10"
    >
      <h2 className="font-serif text-3xl text-cocoa">Send us a message</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="name" label="Your name" required autoComplete="name" error={errors.name} />
        <TextField
          name="phone"
          type="tel"
          label="Phone / WhatsApp"
          required
          autoComplete="tel"
          pattern={PHONE_PATTERN}
          data-pattern-message="Please enter a valid phone number"
          error={errors.phone}
        />
      </div>
      <TextField name="email" type="email" label="Email" optional autoComplete="email" error={errors.email} />
      <SelectField
        name="service"
        label="I’m interested in"
        defaultValue={service}
        required
        options={contactPage.serviceOptions}
        error={errors.service}
      />
      <TextArea name="message" label="Your message" required maxLength={2000} error={errors.message} />

      {serverError && (
        <p role="alert" className="rounded-2xl bg-rose/10 px-4 py-3 text-sm text-rose">
          {serverError}
        </p>
      )}

      <div className="flex items-center justify-between gap-4 pt-2">
        <p className="text-xs text-cocoa-soft">We never share your details.</p>
        <SubmitButton state={state} label="Send message" />
      </div>
    </form>
  );
}
