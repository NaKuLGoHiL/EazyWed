/** Small server-side helpers shared by the form endpoints. */

export const MAX_FIELD_LENGTH = 2000;
const PHONE = /^[+0-9][0-9 -]{6,19}$/;

export type Body = Record<string, unknown>;

export async function readJson(request: Request): Promise<Body | null> {
  try {
    const body: unknown = await request.json();
    return typeof body === "object" && body !== null && !Array.isArray(body) ? (body as Body) : null;
  } catch {
    return null;
  }
}

export function str(body: Body, key: string): string {
  const v = body[key];
  return typeof v === "string" ? v.trim() : "";
}

export function missing(body: Body, keys: readonly string[]): string[] {
  return keys.filter((k) => !str(body, k));
}

export function tooLong(body: Body): boolean {
  return Object.values(body).some((v) => typeof v === "string" && v.length > MAX_FIELD_LENGTH);
}

export function isPhone(v: string): boolean {
  return PHONE.test(v);
}

export function fail(error: string, status = 400) {
  return Response.json({ ok: false, error }, { status });
}
