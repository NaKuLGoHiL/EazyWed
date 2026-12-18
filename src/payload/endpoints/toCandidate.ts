import type { Endpoint } from "payload";

const GENDER: Record<string, "male" | "female"> = { male: "male", female: "female" };
const MARITAL: Record<string, "unmarried" | "divorced" | "widowed"> = {
  unmarried: "unmarried",
  divorcee: "divorced",
  divorced: "divorced",
  "widow/widower": "widowed",
  widow: "widowed",
  widower: "widowed",
};

/**
 * POST /api/registrations/:id/to-candidate — create a candidate profile from a
 * website registration (admins only). Returns the existing profile if one
 * was already made from this registration.
 */
export const toCandidateEndpoint: Endpoint = {
  path: "/:id/to-candidate",
  method: "post",
  handler: async (req) => {
    if ((req.user as { role?: string } | null)?.role !== "admin") {
      return Response.json({ error: "Only admins can create candidate profiles." }, { status: 403 });
    }
    const id = Number(req.routeParams?.id);
    if (!Number.isFinite(id)) return Response.json({ error: "Unknown registration." }, { status: 400 });

    const existing = await req.payload.find({
      collection: "candidates",
      where: { registration: { equals: id } },
      limit: 1,
      depth: 0,
      req,
    });
    if (existing.docs[0]) return Response.json({ id: existing.docs[0].id, existed: true });

    const r = await req.payload.findByID({ collection: "registrations", id, depth: 0, req });
    const dob = /^\d{4}-\d{2}-\d{2}$/.test(r.dateOfBirth) ? `${r.dateOfBirth}T00:00:00.000Z` : undefined;
    const gender = GENDER[r.gender.toLowerCase()];
    const marital = MARITAL[r.maritalStatus.toLowerCase()];
    if (!dob || !gender || !marital) {
      return Response.json({ error: "This registration has an unusual gender, marital status or date of birth. Create the profile by hand." }, { status: 422 });
    }

    const lookingFor = r.lookingFor.toLowerCase();
    const doc = await req.payload.create({
      collection: "candidates",
      req,
      data: {
        firstName: r.firstName,
        lastName: r.lastName,
        gender,
        dateOfBirth: dob,
        maritalStatus: marital,
        height: r.height,
        community: r.religionCaste,
        city: r.cityCommunity ?? undefined,
        education: r.education,
        occupation: r.occupation,
        phone: r.phone,
        contactName: r.contactName,
        contactPhone: r.contactPhone,
        about: `Address: ${r.address}`,
        registration: id,
        status: "active",
        prefs: { notes: `From the registration form (looking for a ${lookingFor}): ${r.preferences}` },
      },
    });
    return Response.json({ id: doc.id, existed: false }, { status: 201 });
  },
};
