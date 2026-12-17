import { fail, isPhone, missing, readJson, str, tooLong } from "@/lib/validate";

/**
 * Receives the registration form.
 * Validates only for now — storing leads and notifying the team arrives with
 * the admin panel.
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

  // TODO(admin phase): save the lead and notify the team.
  return Response.json({ ok: true });
}
