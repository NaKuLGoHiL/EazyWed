"use client";

import { AnimatePresence, m } from "motion/react";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";
import { EASE_OUT } from "@/lib/motion";

/**
 * Accessible custom select (ARIA listbox pattern).
 * Keyboard: Enter/Space/↓ opens, ↑/↓/Home/End move, Enter selects, Esc closes.
 */
export function Listbox({
  label,
  icon,
  options,
  value,
  onChange,
  placeholder = "Select",
  placement = "up",
}: {
  label: string;
  icon?: ReactNode;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  placement?: "up" | "down";
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    list.current?.focus();
    function onDown(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  function openList() {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  }

  function choose(i: number) {
    onChange(options[i]);
    setOpen(false);
    button.current?.focus();
  }

  function onButtonKey(e: KeyboardEvent) {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      openList();
    }
  }

  function onListKey(e: KeyboardEvent) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((a) => Math.min(options.length - 1, a + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((a) => Math.max(0, a - 1));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(options.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
        e.preventDefault();
        setOpen(false);
        button.current?.focus();
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  }

  return (
    <div ref={root} className="relative h-full">
      <button
        ref={button}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}-value`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onButtonKey}
        className="group flex h-full w-full items-center gap-3 rounded-full px-5 text-left transition-colors hover:bg-cream/70"
      >
        {icon && <span className="text-bronze">{icon}</span>}
        <span className="min-w-0 flex-1">
          <span id={`${id}-label`} className="block truncate whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em] text-cocoa-soft">
            {label}
          </span>
          <span id={`${id}-value`} className={`block truncate text-[15px] ${value ? "text-cocoa" : "text-cocoa-soft/70"}`}>
            {value || placeholder}
          </span>
        </span>
        <ChevronDown
          className={`size-4 text-cocoa-soft transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          strokeWidth={1.8}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.ul
            ref={list}
            role="listbox"
            tabIndex={-1}
            aria-labelledby={`${id}-label`}
            aria-activedescendant={`${id}-opt-${active}`}
            onKeyDown={onListKey}
            className={`absolute left-2 right-2 z-30 min-w-[200px] rounded-2xl border border-hairline bg-ivory p-1.5 shadow-[var(--shadow-warm-lg)] outline-none ${
              placement === "up" ? "bottom-full mb-3 origin-bottom" : "top-full mt-3 origin-top"
            }`}
            initial={{ opacity: 0, scale: 0.94, y: placement === "up" ? 8 : -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: placement === "up" ? 4 : -4 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
          >
            {options.map((opt, i) => (
              <li
                key={opt}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={opt === value}
                onPointerEnter={() => setActive(i)}
                onClick={() => choose(i)}
                className={`flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] transition-colors ${
                  i === active ? "bg-cream text-cocoa" : "text-cocoa-soft"
                }`}
              >
                {opt}
                {opt === value && <Check className="size-4 text-bronze" />}
              </li>
            ))}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
