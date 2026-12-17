import { saveRegistration } from "@/lib/leads";
import { fail, isPhone, missing, readJson, str, tooLong } from "@/lib/validate";

/**
 * Receives the registration form, validates it and saves it to the admin's
 * Leads → Registrations inbox.
 */
const REQUIRED = [
  "firstName",
  "lastName",
  "gender",
  "dateOfBirth",
  "phone",
  "maritalStatus",
  "religionCaste",
  "height",
  "education",
  "occupation",
  "address",
  "lookingFor",
  "preferences",
  "contactName",
  "contactPhone",
  "consent",
] as const;

function ageFrom(dateOfBirth: string): number | null {
  const dob = new Date(`${dateOfBirth}T00:00:00Z`);
  if (Number.isNaN(dob.getTime())) return null;
  const now = new Date();
  let age = now.getUTCFullYear() - dob.getUTCFullYear();
  const m = now.getUTCMonth() - dob.getUTCMonth();
  if (m < 0 || (m === 0 && now.getUTCDate() < dob.getUTCDate())) age--;
  return age;
}

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body) return fail("Invalid request.");
  if (missing(body, REQUIRED).length) return fail("Please fill in all required fields.");
  if (tooLong(body)) return fail("One of the fields is too long.");
  if (!isPhone(str(body, "phone")) || !isPhone(str(body, "contactPhone"))) {
    return fail("Please enter a valid phone number.");
  }
  const age = ageFrom(str(body, "dateOfBirth"));
  if (age === null || age > 100) return fail("Please enter a valid date of birth.");
  if (age < 18) return fail("Registrations are open to adults aged 18 and above.");

  try {
    await saveRegistration({
      firstName: str(body, "firstName"),
      lastName: str(body, "lastName"),
      gender: str(body, "gender"),
      dateOfBirth: str(body, "dateOfBirth"),
      phone: str(body, "phone"),
      maritalStatus: str(body, "maritalStatus"),
      religionCaste: str(body, "religionCaste"),
      height: str(body, "height"),
      education: str(body, "education"),
      occupation: str(body, "occupation"),
      address: str(body, "address"),
      lookingFor: str(body, "lookingFor"),
      cityCommunity: str(body, "cityCommunity") || undefined,
      service: str(body, "service") || undefined,
      preferences: str(body, "preferences"),
      contactName: str(body, "contactName"),
      contactPhone: str(body, "contactPhone"),
      consent: true,
    });
  } catch (err) {
    console.error("Failed to save registration", err);
    return fail("We couldn’t save your details just now. Please try again, or message us on WhatsApp.", 500);
  }
  // TODO: notify the team by email once an email provider is chosen.
  return Response.json({ ok: true });
}
