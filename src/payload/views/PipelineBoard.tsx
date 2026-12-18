"use client";

import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useToday } from "../components/useToday";
import { STAGES, formatINR, istDay, phoneDigits, whatsappHref, type Stage } from "@/lib/crm";

export type LeadCard = {
  key: string;
  collection: "registrations" | "enquiries";
  id: number;
  name: string;
  kind: "Registration" | "Enquiry";
  detail: string;
  service?: string;
  phone: string;
  contactPhone?: string;
  contactName?: string;
  status: Stage;
  followUpAt?: string;
  amountPaid?: number;
  createdAt: string;
};

type Patch = Partial<Pick<LeadCard, "status" | "followUpAt" | "amountPaid">>;

const ago = (iso: string, now: number) => {
  const days = Math.floor((now - new Date(iso).getTime()) / 86_400_000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return months === 1 ? "a month ago" : `${months} months ago`;
};

const dayFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });

export function PipelineBoard({ initial, prices }: { initial: LeadCard[]; prices: Record<string, number> }) {
  const [cards, setCards] = useState(initial);
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | "Registration" | "Enquiry">("all");
  const [dragging, setDragging] = useState<LeadCard | null>(null);
  const [signing, setSigning] = useState<LeadCard | null>(null);
  const [error, setError] = useState<string | null>(null);
  // "Today" comes from the browser (the admin server render must not read the clock).
  const today = useToday();
  const now = today ? Date.parse(`${today}T12:00:00+05:30`) : null;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor),
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter(
      (c) =>
        (kind === "all" || c.kind === kind) &&
        (!q || c.name.toLowerCase().includes(q) || c.phone.replace(/\s/g, "").includes(q.replace(/\s/g, ""))),
    );
  }, [cards, query, kind]);

  const dueCount = today
    ? cards.filter((c) => c.followUpAt && !["signed", "closed"].includes(c.status) && istDay(new Date(c.followUpAt)) <= today).length
    : 0;

  async function save(card: LeadCard, patch: Patch) {
    const before = cards;
    setError(null);
    setCards((cs) => cs.map((c) => (c.key === card.key ? { ...c, ...patch } : c)));
    try {
      const res = await fetch(`/api/${card.collection}/${card.id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...patch, followUpAt: "followUpAt" in patch ? (patch.followUpAt ?? null) : undefined }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const { doc } = await res.json();
      setCards((cs) =>
        cs.map((c) =>
          c.key === card.key
            ? { ...c, status: doc.status, followUpAt: doc.followUpAt ?? undefined, amountPaid: doc.amountPaid ?? undefined }
            : c,
        ),
      );
    } catch {
      setCards(before);
      setError(`Couldn't save the change to ${card.name}. Check your connection and try again.`);
    }
  }

  function move(card: LeadCard, to: Stage) {
    if (card.status === to) return;
    if (to === "signed") setSigning(card);
    else save(card, { status: to });
  }

  function onDragStart(e: DragStartEvent) {
    setDragging(cards.find((c) => c.key === e.active.id) ?? null);
  }

  function onDragEnd(e: DragEndEvent) {
    setDragging(null);
    const card = cards.find((c) => c.key === e.active.id);
    const to = e.over?.id as Stage | undefined;
    if (card && to) move(card, to);
  }

  return (
    <div className="ew-board-wrap">
      <div className="ew-board-tools">
        <input
          type="search"
          className="ew-input"
          placeholder="Search name or phone"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search leads"
        />
        <div className="ew-seg" role="group" aria-label="Lead type">
          {(["all", "Registration", "Enquiry"] as const).map((k) => (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
              {k === "all" ? "All" : k === "Enquiry" ? "Enquiries" : "Registrations"}
            </button>
          ))}
        </div>
        {dueCount > 0 && <span className="ew-due ew-due--overdue">{dueCount} follow-up{dueCount === 1 ? "" : "s"} due</span>}
      </div>

      {error && (
        <p className="ew-banner" role="alert">
          {error}
        </p>
      )}

      <DndContext sensors={sensors} onDragStart={onDragStart} onDragEnd={onDragEnd} onDragCancel={() => setDragging(null)}>
        <div className="ew-board">
          {STAGES.map((stage) => {
            const list = visible.filter((c) => c.status === stage.value);
            const received = stage.value === "signed" ? list.reduce((n, c) => n + (c.amountPaid ?? 0), 0) : 0;
            return (
              <Column key={stage.value} id={stage.value} label={stage.label} count={list.length} received={received}>
                {list.length === 0 && <p className="ew-col__empty">Drop a lead here</p>}
                {list.map((card) => (
                  <Card key={card.key} card={card} now={now} today={today} onMove={move} onSave={save} />
                ))}
              </Column>
            );
          })}
        </div>
        <DragOverlay dropAnimation={{ duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }}>
          {dragging ? <CardBody card={dragging} now={now} today={today} overlay /> : null}
        </DragOverlay>
      </DndContext>

      {signing && (
        <SignDialog
          card={signing}
          suggested={signing.service ? prices[signing.service] : undefined}
          onCancel={() => setSigning(null)}
          onConfirm={(amount) => {
            save(signing, { status: "signed", amountPaid: amount });
            setSigning(null);
          }}
        />
      )}
    </div>
  );
}

function Column({
  id,
  label,
  count,
  received,
  children,
}: {
  id: string;
  label: string;
  count: number;
  received: number;
  children: React.ReactNode;
}) {
  const { isOver, setNodeRef } = useDroppable({ id });
  return (
    <section ref={setNodeRef} className={`ew-col ew-col--${id}${isOver ? " is-over" : ""}`} aria-label={label}>
      <header className="ew-col__head">
        <span className={`ew-col__dot ew-col__dot--${id}`} aria-hidden />
        <h2>{label}</h2>
        <span className="ew-col__count">{count}</span>
      </header>
      {id === "signed" && received > 0 && <p className="ew-col__sum">{formatINR(received)} received</p>}
      <div className="ew-col__list">{children}</div>
    </section>
  );
}

function Card({
  card,
  now,
  today,
  onMove,
  onSave,
}: {
  card: LeadCard;
  now: number | null;
  today: string | null;
  onMove: (c: LeadCard, to: Stage) => void;
  onSave: (c: LeadCard, p: Patch) => void;
}) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id: card.key });
  return (
    <div ref={setNodeRef} className={`ew-card-wrap${isDragging ? " is-dragging" : ""}`} {...attributes} {...listeners}>
      <CardBody card={card} now={now} today={today} onMove={onMove} onSave={onSave} />
    </div>
  );
}

function CardBody({
  card,
  now,
  today,
  onMove,
  onSave,
  overlay = false,
}: {
  card: LeadCard;
  now: number | null;
  today: string | null;
  onMove?: (c: LeadCard, to: Stage) => void;
  onSave?: (c: LeadCard, p: Patch) => void;
  overlay?: boolean;
}) {
  const [editingFollowUp, setEditingFollowUp] = useState(false);
  const open = !["signed", "closed"].includes(card.status);
  const fDay = card.followUpAt ? istDay(new Date(card.followUpAt)) : null;
  const due = open && fDay && today ? (fDay < today ? "overdue" : fDay === today ? "today" : null) : null;
  const wa = whatsappHref(card.phone, `Hello ${card.name.split(" ")[0]}, this is EazyWed Matrimonial Haven.`);
  const tel = phoneDigits(card.phone);
  const familyWa = card.contactPhone && card.contactPhone !== card.phone ? whatsappHref(card.contactPhone) : null;
  // Interactive bits must not start a drag
  const stop = { onPointerDown: (e: React.PointerEvent) => e.stopPropagation(), onKeyDown: (e: React.KeyboardEvent) => e.stopPropagation() };

  return (
    <article className={`ew-lcard${overlay ? " is-overlay" : ""}${due ? ` is-${due}` : ""}`}>
      <div className="ew-lcard__top">
        <span className={`ew-kind ew-kind--${card.collection}`}>{card.kind}</span>
        {now && <span className="ew-lcard__age">{ago(card.createdAt, now)}</span>}
      </div>
      <Link href={`/admin/collections/${card.collection}/${card.id}`} className="ew-lcard__name" {...stop}>
        {card.name}
      </Link>
      <p className="ew-lcard__detail">{card.detail}</p>

      {card.status === "signed" && typeof card.amountPaid === "number" && (
        <p className="ew-lcard__amount">{formatINR(card.amountPaid)} received</p>
      )}

      <div className="ew-lcard__follow">
        {editingFollowUp && onSave ? (
          <input
            type="date"
            className="ew-input ew-input--sm"
            autoFocus
            defaultValue={fDay ?? ""}
            {...stop}
            onBlur={() => setEditingFollowUp(false)}
            onChange={(e) => {
              const v = e.target.value;
              onSave(card, { followUpAt: v ? `${v}T09:00:00.000+05:30` : undefined });
              setEditingFollowUp(false);
            }}
            aria-label={`Follow-up date for ${card.name}`}
          />
        ) : (
          <button type="button" className={`ew-follow-btn${due ? ` ew-follow-btn--${due}` : ""}`} onClick={() => setEditingFollowUp(true)} {...stop}>
            {card.followUpAt
              ? `${due === "overdue" ? "Overdue · " : due === "today" ? "Today · " : "Follow up "}${dayFmt.format(new Date(card.followUpAt))}`
              : "+ Follow-up date"}
          </button>
        )}
      </div>

      <div className="ew-lcard__actions">
        {wa && (
          <a className="ew-icon-btn ew-icon-btn--wa" href={wa} target="_blank" rel="noopener noreferrer" title="WhatsApp" aria-label={`WhatsApp ${card.name}`} {...stop}>
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden>
              <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" />
            </svg>
          </a>
        )}
        {familyWa && (
          <a className="ew-icon-btn" href={familyWa} target="_blank" rel="noopener noreferrer" title={`WhatsApp ${card.contactName ?? "family contact"}`} aria-label={`WhatsApp ${card.contactName ?? "family contact"}`} {...stop}>
            Family
          </a>
        )}
        {tel && (
          <a className="ew-icon-btn" href={`tel:+${tel}`} title="Call" aria-label={`Call ${card.name}`} {...stop}>
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden>
              <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
            </svg>
          </a>
        )}
        {onMove && (
          <select
            className="ew-stage-select"
            value={card.status}
            onChange={(e) => onMove(card, e.target.value as Stage)}
            aria-label={`Stage for ${card.name}`}
            {...stop}
          >
            {STAGES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        )}
      </div>
    </article>
  );
}

function SignDialog({
  card,
  suggested,
  onCancel,
  onConfirm,
}: {
  card: LeadCard;
  suggested?: number;
  onCancel: () => void;
  onConfirm: (amount?: number) => void;
}) {
  const [value, setValue] = useState(suggested ? String(suggested) : "");
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);
  return (
    <div className="ew-modal" role="dialog" aria-modal="true" aria-labelledby="ew-sign-title" onClick={onCancel}>
      <form
        className="ew-modal__card"
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          const n = Number(value);
          onConfirm(value.trim() && Number.isFinite(n) && n >= 0 ? n : undefined);
        }}
      >
        <p className="ew-eyebrow">Mark as signed</p>
        <h2 id="ew-sign-title">{card.name}</h2>
        <label className="ew-modal__label" htmlFor="ew-amount">
          Amount received (₹)
        </label>
        <input
          id="ew-amount"
          className="ew-input"
          inputMode="numeric"
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value.replace(/[^\d]/g, ""))}
          placeholder="e.g. 14999"
        />
        <p className="ew-modal__hint">
          {suggested ? "Pre-filled with the price of the service they chose. " : ""}
          Only enter money actually received; it is used for revenue in Reports. You can leave it empty and add it later.
        </p>
        <div className="ew-modal__btns">
          <button type="button" className="ew-btn ew-btn--ghost" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="ew-btn">
            Mark as signed
          </button>
        </div>
      </form>
    </div>
  );
}
