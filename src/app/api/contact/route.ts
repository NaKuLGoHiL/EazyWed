import { saveEnquiry } from "@/lib/leads";
import { fail, isPhone, missing, readJson, str, tooLong } from "@/lib/validate";

/** Receives the contact form, validates it and saves it to Leads → Enquiries. */
const REQUIRED = ["name", "phone", "service", "message"] as const;

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body) return fail("Invalid request.");
  if (missing(body, REQUIRED).length) return fail("Please fill in all required fields.");
  if (tooLong(body)) return fail("One of the fields is too long.");
  if (!isPhone(str(body, "phone"))) return fail("Please enter a valid phone number.");
  const email = str(body, "email");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please enter a valid email address.");

  try {
    await saveEnquiry({
      name: str(body, "name"),
      phone: str(body, "phone"),
      email: email || undefined,
      service: str(body, "service"),
      message: str(body, "message"),
    });
  } catch (err) {
    console.error("Failed to save enquiry", err);
    return fail("We couldn’t save your details just now. Please try again, or message us on WhatsApp.", 500);
  }
  // TODO: notify the team by email once an email provider is chosen.
  return Response.json({ ok: true });
}
