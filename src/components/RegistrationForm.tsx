"use client";

import { useState, type FormEvent } from "react";
import { registrationForm } from "@/content/site";

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const inputClass =
  "w-full rounded-md border border-forest/25 bg-white px-3 py-2.5 text-sm outline-none focus:border-rose focus:ring-2 focus:ring-rose/20";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">
        {label}
        {required && <span className="text-rose"> *</span>}
      </span>
      {children}
    </label>
  );
}

export function RegistrationForm({ source }: { source: "contact" | "register" }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: "sending" });
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source }),
      });
      const body = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !body.ok) throw new Error(body.error ?? "Something went wrong");
      setStatus({ state: "sent" });
      form.reset();
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : "Something went wrong" });
    }
  }

  if (status.state === "sent") {
    return (
      <div role="status" className="rounded-2xl bg-white p-10 text-center shadow-sm">
        <h2 className="text-3xl">Thank you!</h2>
        <p className="mt-3 text-sm">We have received your details and will get in touch with you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-2xl bg-white p-7 shadow-sm md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="First name" required>
          <input name="firstName" required autoComplete="given-name" className={inputClass} />
        </Field>
        <Field label="Last name" required>
          <input name="lastName" required autoComplete="family-name" className={inputClass} />
        </Field>
      </div>

      <fieldset>
        <legend className="mb-1 text-sm font-medium">
          Gender<span className="text-rose"> *</span>
        </legend>
        <div className="flex gap-6 text-sm">
          {registrationForm.genderOptions.map((g) => (
            <label key={g} className="flex items-center gap-2">
              <input type="radio" name="gender" value={g} required className="accent-rose" /> {g}
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Candidate's Phone Number" required>
        <input name="phone" type="tel" required autoComplete="tel" className={inputClass} />
      </Field>

      <fieldset>
        <legend className="mb-1 text-sm font-medium">
          Birthday<span className="text-rose"> *</span>
        </legend>
        <div className="grid grid-cols-3 gap-3">
          <input name="birthDay" type="number" min={1} max={31} placeholder="Day" required aria-label="Day" className={inputClass} />
          <select name="birthMonth" required aria-label="Month" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Month
            </option>
            {months.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
          <input
            name="birthYear"
            type="number"
            min={1900}
            max={2100}
            placeholder="Year"
            required
            aria-label="Year"
            className={inputClass}
          />
        </div>
      </fieldset>

      <Field label="Marital Status">
        <select name="maritalStatus" defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select
          </option>
          {registrationForm.maritalStatusOptions.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Religion/Caste" required>
          <input name="religionCaste" required className={inputClass} />
        </Field>
        <Field label="Education" required>
          <input name="education" required className={inputClass} />
        </Field>
        <Field label="Height" required>
          <input name="height" required className={inputClass} />
        </Field>
        <Field label="Occupation" required>
          <input name="occupation" required className={inputClass} />
        </Field>
      </div>

      <Field label="Address" required>
        <textarea name="address" required rows={2} autoComplete="street-address" className={inputClass} />
      </Field>

      <Field label="Your Preferences" required>
        <textarea name="preferences" required rows={3} className={inputClass} />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Point of Contact (Name)" required>
          <input name="contactName" required className={inputClass} />
        </Field>
        <Field label="Point of Contact (Phone Number)" required>
          <input name="contactPhone" type="tel" required className={inputClass} />
        </Field>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-sand pt-6">
        <p className="text-sm">
          {registrationForm.feeLabel} <span className="font-serif text-2xl font-semibold">{registrationForm.fee}</span>
        </p>
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="rounded-full bg-rose px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-forest disabled:opacity-60"
        >
          {status.state === "sending" ? "Sending…" : registrationForm.submitLabel}
        </button>
      </div>

      {status.state === "error" && (
        <p role="alert" className="text-sm text-rose">
          {status.message}
        </p>
      )}
    </form>
  );
}
