import "server-only";
import config from "@payload-config";
import { getPayload } from "payload";
import type { Enquiry, Registration } from "@/payload-types";

type NewRegistration = Omit<Registration, "id" | "createdAt" | "updatedAt" | "status" | "notes" | "fullName">;
type NewEnquiry = Omit<Enquiry, "id" | "createdAt" | "updatedAt" | "status" | "notes">;

/**
 * Saves website form submissions to the admin's Leads inbox.
 * overrideAccess: visitors can't write to leads directly (the collections are
 * admin-only); these server routes validate first, then save on their behalf.
 */
export async function saveRegistration(data: NewRegistration) {
  const payload = await getPayload({ config });
  return payload.create({ collection: "registrations", overrideAccess: true, data: { ...data, status: "new" } });
}

export async function saveEnquiry(data: NewEnquiry) {
  const payload = await getPayload({ config });
  return payload.create({ collection: "enquiries", overrideAccess: true, data: { ...data, status: "new" } });
}
