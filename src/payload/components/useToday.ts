"use client";

import { useSyncExternalStore } from "react";
import { istDay } from "@/lib/crm";

const subscribe = () => () => {};

/**
 * Today's date ("YYYY-MM-DD", India time), read in the browser only.
 * Null during the server render, so admin pages never read the clock on the server.
 */
export function useToday(): string | null {
  return useSyncExternalStore(subscribe, () => istDay(new Date()), () => null);
}
