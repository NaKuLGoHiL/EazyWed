import { fail, isPhone, missing, readJson, str, tooLong } from "@/lib/validate";

/** Receives the contact form. Validates only for now (see register route). */
const REQUIRED = ["name", "phone", "service", "message"] as const;

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body) return fail("Invalid request.");
  if (missing(body, REQUIRED).length) return fail("Please fill in all required fields.");
  if (tooLong(body)) return fail("One of the fields is too long.");
  if (!isPhone(str(body, "phone"))) return fail("Please enter a valid phone number.");
  const email = str(body, "email");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please enter a valid email address.");

  // TODO(admin phase): save the enquiry and notify the team.
  return Response.json({ ok: true });
}
