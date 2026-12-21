import { getTranslation } from "@payloadcms/translations";
import { EntityType, groupNavItems } from "@payloadcms/ui/shared";
import type { ServerProps, VisibleEntities } from "payload";
import IslandBar, { type IslandGroup } from "./IslandBar";

type Props = ServerProps & { visibleEntities?: VisibleEntities };

/**
 * Replaces Payload's left sidebar with a floating "dynamic island" bar at the top.
 * Groups and permissions are worked out exactly as the default sidebar does.
 */
export default function IslandNav({ payload, permissions, i18n, user, visibleEntities }: Props) {
  if (!payload?.config || !i18n || !permissions) return null;
  const { collections, globals } = payload.config;
  const visible = visibleEntities ?? { collections: [], globals: [] };

  const groups = groupNavItems(
    [
      ...collections
        .filter(({ slug }) => visible.collections.includes(slug))
        .map((entity) => ({ type: EntityType.collection as const, entity })),
      ...globals
        .filter(({ slug }) => visible.globals.includes(slug))
        .map((entity) => ({ type: EntityType.global as const, entity })),
    ],
    permissions,
    i18n,
  );

  const isAdmin = (user as { role?: string } | undefined)?.role === "admin";
  const items: IslandGroup[] = [
    ...(isAdmin
      ? [
          {
            label: "Workspace",
            links: [
              { label: "Pipeline", href: "/admin/pipeline" },
              { label: "Match finder", href: "/admin/match-finder" },
              { label: "Reports", href: "/admin/reports" },
            ],
          },
        ]
      : []),
    ...groups.map((g) => ({
      label: g.label,
      links: g.entities.map((e) => ({
        label: getTranslation(e.label, i18n),
        href: e.type === EntityType.collection ? `/admin/collections/${e.slug}` : `/admin/globals/${e.slug}`,
      })),
    })),
  ];

  const name = (user as { name?: string; email?: string } | undefined)?.name ?? "";
  return <IslandBar groups={items} isAdmin={isAdmin} initial={(name || "A").charAt(0).toUpperCase()} />;
}
