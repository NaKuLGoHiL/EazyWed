import type { Access, FieldAccess } from "payload";

type Role = "admin" | "editor";

function roleOf(user: unknown): Role | undefined {
  return (user as { role?: Role } | null)?.role;
}

/** Anyone, including the public website. */
export const anyone: Access = () => true;

/** Admins only (users, leads). */
export const isAdmin: Access = ({ req }) => roleOf(req.user) === "admin";

/** Admins and editors (site content). */
export const isStaff: Access = ({ req }) => ["admin", "editor"].includes(roleOf(req.user) ?? "");

/** Admins, or the signed-in user acting on their own account. */
export const isAdminOrSelf: Access = ({ req }) => {
  if (roleOf(req.user) === "admin") return true;
  if (!req.user) return false;
  return { id: { equals: req.user.id } };
};

export const isAdminField: FieldAccess = ({ req }) => roleOf(req.user) === "admin";
