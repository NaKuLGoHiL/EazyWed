/**
 * Receives the registration / contact form.
 *
 * For now it only validates the submission. Storing leads and emailing the
 * team comes with the admin-panel phase (see the plan in README.md).
 */

const required = [
  "firstName",
  "lastName",
  "gender",
  "phone",
  "birthDay",
  "birthMonth",
  "birthYear",
  "religionCaste",
  "education",
  "height",
  "occupation",
  "address",
  "preferences",
  "contactName",
  "contactPhone",
] as const;

const MAX_FIELD_LENGTH = 2000;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  if (typeof body !== "object" || body === null) {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const missing = required.filter((key) => typeof data[key] !== "string" || !(data[key] as string).trim());
  if (missing.length > 0) {
    return Response.json({ ok: false, error: "Please fill in all required fields." }, { status: 400 });
  }

  const tooLong = Object.values(data).some((v) => typeof v === "string" && v.length > MAX_FIELD_LENGTH);
  if (tooLong) {
    return Response.json({ ok: false, error: "One of the fields is too long." }, { status: 400 });
  }

  const phonePattern = /^[+\d][\d\s-]{6,19}$/;
  if (!phonePattern.test(String(data.phone).trim()) || !phonePattern.test(String(data.contactPhone).trim())) {
    return Response.json({ ok: false, error: "Please enter a valid phone number." }, { status: 400 });
  }

  // TODO (admin phase): save the lead to the database and notify the team.
  return Response.json({ ok: true });
}
