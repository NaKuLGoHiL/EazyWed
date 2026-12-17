"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Contact } from "@/lib/cms";

const ContactContext = createContext<Contact | null>(null);

/** Gives client components the admin-managed contact details. */
export function ContactProvider({ contact, children }: { contact: Contact; children: ReactNode }) {
  return <ContactContext.Provider value={contact}>{children}</ContactContext.Provider>;
}

export function useContact(): Contact {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error("useContact must be used inside <ContactProvider>");
  return ctx;
}
