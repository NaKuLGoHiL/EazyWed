import type { Candidate } from "@/payload-types";
import { EDUCATION } from "../collections/candidateOptions";

/** Comma-separated text → lowercased, trimmed list. */
export const splitList = (s?: string | null) =>
  (s ?? "")
    .split(",")
    .map((x) => x.trim().toLowerCase())
    .filter(Boolean);

export const eduRank = (v?: string | null) => EDUCATION.findIndex((e) => e.value === v);

/** Date-of-birth window (ISO, inclusive) for people aged ageMin..ageMax on `today`. */
export function dobRange(today: Date, ageMin?: number, ageMax?: number) {
  const y = today.getUTCFullYear();
  const m = today.getUTCMonth();
  const d = today.getUTCDate();
  // Aged ≥ ageMin → born on or before today minus ageMin years
  const latest = ageMin ? new Date(Date.UTC(y - ageMin, m, d, 23, 59, 59)) : undefined;
  // Aged ≤ ageMax → born after today minus (ageMax + 1) years
  const earliest = ageMax ? new Date(Date.UTC(y - ageMax - 1, m, d + 1, 0, 0, 0)) : undefined;
  return { earliest: earliest?.toISOString(), latest: latest?.toISOString() };
}

/**
 * Does `person` fit `wishes` (someone's partner preferences)?
 * Returns the list of unmet wishes (empty = fits). Unknown values don't count against.
 */
export function unmetWishes(person: Candidate, wishes: Candidate["prefs"], age: number) {
  const out: string[] = [];
  if (!wishes) return out;
  if (wishes.ageMin && age < wishes.ageMin) out.push("younger than they want");
  if (wishes.ageMax && age > wishes.ageMax) out.push("older than they want");
  if (wishes.maritalStatus?.length && !wishes.maritalStatus.includes(person.maritalStatus)) out.push("marital status");
  const comms = splitList(wishes.communities);
  if (comms.length && person.community && !comms.some((c) => person.community!.toLowerCase().includes(c))) out.push("community");
  const cities = splitList(wishes.cities);
  if (cities.length && person.city && !cities.some((c) => person.city!.toLowerCase().includes(c))) out.push("city");
  if (wishes.minEducation && person.educationLevel && eduRank(person.educationLevel) < eduRank(wishes.minEducation))
    out.push("education");
  if (wishes.diet?.length && person.diet && !wishes.diet.includes(person.diet)) out.push("diet");
  return out;
}
