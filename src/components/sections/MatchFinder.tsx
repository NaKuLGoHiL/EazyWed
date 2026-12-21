"use client";

import { AnimatePresence, m, type PanInfo } from "motion/react";
import { useRouter } from "next/navigation";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, HeartHandshake, MapPin, Search, Users, X } from "lucide-react";
import { matchFinder } from "@/content/site";
import { EASE_OUT } from "@/lib/motion";
import { Listbox } from "@/components/forms/Listbox";
import { RollingLabel } from "@/components/ui/Button";

type Values = { lookingFor: string; status: string; city: string };

function buildHref(v: Values) {
  const params = new URLSearchParams();
  if (v.lookingFor) params.set("lookingFor", v.lookingFor);
  if (v.status) params.set("status", v.status);
  if (v.city.trim()) params.set("city", v.city.trim());
  const qs = params.toString();
  return `/register${qs ? `?${qs}` : ""}`;
}

/**
 * EazyWed has no public profile database, so this "search" starts a lead:
 * the choices carry over into the registration form.
 */
export function MatchFinder() {
  const router = useRouter();
  const [values, setValues] = useState<Values>({ lookingFor: "", status: "", city: "" });
  const [sheetOpen, setSheetOpen] = useState(false);

  // true only on the client, after hydration (safe for portals)
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const closeSheet = useCallback(() => setSheetOpen(false), []);

  function submit(e?: FormEvent) {
    e?.preventDefault();
    setSheetOpen(false);
    router.push(buildHref(values));
  }

  return (
    <>
      {/* Desktop / tablet: docked pill */}
      <m.form
        onSubmit={submit}
        role="search"
        aria-label="Start your match search"
        className="hidden h-[78px] items-center rounded-full border border-surface/60 bg-surface p-2 shadow-[var(--shadow-soft-lg)] lg:flex"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 20, delay: 0.75 }}
      >
        <div className="h-full flex-1">
          <Listbox
            label={matchFinder.lookingFor.label}
            icon={<HeartHandshake className="size-5" strokeWidth={1.5} />}
            options={matchFinder.lookingFor.options}
            value={values.lookingFor}
            onChange={(v) => setValues((s) => ({ ...s, lookingFor: v }))}
            placeholder="Bride or groom"
          />
        </div>
        <Divider />
        <div className="h-full flex-1">
          <Listbox
            label={matchFinder.maritalStatus.label}
            icon={<Users className="size-5" strokeWidth={1.5} />}
            options={matchFinder.maritalStatus.options}
            value={values.status}
            onChange={(v) => setValues((s) => ({ ...s, status: v }))}
            placeholder="Any"
          />
        </div>
        <Divider />
        <label className="group flex h-full flex-[1.2] items-center gap-3 rounded-full px-5 transition-colors hover:bg-paper/70 focus-within:bg-paper/70 has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-ink">
          <MapPin className="size-5 text-graphite" strokeWidth={1.5} />
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
              {matchFinder.city.label}
            </span>
            <input
              value={values.city}
              onChange={(e) => setValues((s) => ({ ...s, city: e.target.value }))}
              placeholder={matchFinder.city.placeholder}
              className="w-full bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-soft/60"
            />
          </span>
        </label>
        <div className="flex items-center gap-1.5 pl-2">
          <button
            type="submit"
            className="group flex h-[58px] items-center gap-2 rounded-full bg-graphite px-7 text-[15px] font-semibold text-surface shadow-[0_10px_24px_-12px_rgb(157_23_77/0.5)] transition-[background-color,transform] duration-300 hover:bg-graphite-dark active:scale-[0.97]"
          >
            <Search className="size-4" strokeWidth={2} />
            <RollingLabel>{matchFinder.submit}</RollingLabel>
          </button>
          <button
            type="submit"
            aria-label="Continue to registration"
            className="group flex size-[58px] items-center justify-center rounded-full border border-graphite/30 text-graphite transition-[background-color,color,transform] duration-300 hover:bg-graphite hover:text-surface active:scale-[0.95]"
          >
            <ArrowRight className="size-5 transition-transform duration-500 group-hover:-rotate-45" strokeWidth={1.8} />
          </button>
        </div>
      </m.form>

      {/* Mobile: opens a bottom sheet */}
      <m.button
        type="button"
        onClick={() => setSheetOpen(true)}
        className="flex h-16 w-full items-center gap-3 rounded-full bg-surface pl-5 pr-2 text-left shadow-[var(--shadow-soft-lg)] lg:hidden"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 20, delay: 0.75 }}
      >
        <Search className="size-5 text-graphite" strokeWidth={1.6} />
        <span className="flex-1">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft">Find your match</span>
          <span className="block text-sm text-ink">Bride or groom · status · city</span>
        </span>
        <span className="flex size-12 items-center justify-center rounded-full bg-graphite text-surface">
          <ArrowRight className="size-5" />
        </span>
      </m.button>

      {/* Portalled: the hero card is transformed, which would trap a fixed element inside it */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {sheetOpen && <MatchSheet values={values} setValues={setValues} onSubmit={submit} onClose={closeSheet} />}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

function Divider() {
  return (
    <m.span
      aria-hidden
      className="h-9 w-px bg-hairline"
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: 1 }}
    />
  );
}

const selectClass =
  "mt-1.5 h-14 w-full appearance-none rounded-2xl border border-hairline bg-surface px-4 text-[16px] font-normal normal-case tracking-normal text-ink outline-none focus:border-graphite";

function MatchSheet({
  values,
  setValues,
  onSubmit,
  onClose,
}: {
  values: Values;
  setValues: React.Dispatch<React.SetStateAction<Values>>;
  onSubmit: (e?: FormEvent) => void;
  onClose: () => void;
}) {
  const lenis = useLenis();

  useEffect(() => {
    lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [lenis, onClose]);

  function onDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.y > 110 || info.velocity.y > 600) onClose();
  }

  return (
    <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Find your match">
      <m.div
        className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <m.form
        onSubmit={onSubmit}
        className="absolute inset-x-0 bottom-0 rounded-t-[28px] bg-paper px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 34 }}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.6 }}
        onDragEnd={onDragEnd}
      >
        <div aria-hidden className="mx-auto h-1.5 w-12 rounded-full bg-ink/15" />
        <div className="mt-4 flex items-center justify-between">
          <h2 className="font-serif text-3xl">Find your match</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-10 items-center justify-center rounded-full bg-surface"
          >
            <X className="size-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <label className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
            {matchFinder.lookingFor.label}
            <select
              className={selectClass}
              value={values.lookingFor}
              onChange={(e) => setValues((s) => ({ ...s, lookingFor: e.target.value }))}
            >
              <option value="">Bride or groom</option>
              {matchFinder.lookingFor.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
            {matchFinder.maritalStatus.label}
            <select
              className={selectClass}
              value={values.status}
              onChange={(e) => setValues((s) => ({ ...s, status: e.target.value }))}
            >
              <option value="">Any</option>
              {matchFinder.maritalStatus.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
            {matchFinder.city.label}
            <input
              className={selectClass}
              value={values.city}
              onChange={(e) => setValues((s) => ({ ...s, city: e.target.value }))}
              placeholder={matchFinder.city.placeholder}
            />
          </label>
        </div>

        <button
          type="submit"
          className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-graphite text-[15px] font-semibold text-surface active:scale-[0.98]"
        >
          {matchFinder.submit} <ArrowRight className="size-4" />
        </button>
      </m.form>
    </div>
  );
}
