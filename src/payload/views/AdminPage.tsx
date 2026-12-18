import { DefaultTemplate } from "@payloadcms/next/templates";
import { Gutter } from "@payloadcms/ui";
import { redirect } from "next/navigation";
import type { AdminViewServerProps } from "payload";
import type { ReactNode } from "react";

/**
 * Frame for custom admin pages: the normal admin chrome (nav, header) plus an
 * admins-only guard. Custom views are not protected by Payload automatically.
 */
export function AdminPage({
  props,
  title,
  eyebrow,
  lede,
  actions,
  children,
}: {
  props: AdminViewServerProps;
  title: ReactNode;
  eyebrow: string;
  lede?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const { initPageResult, params, searchParams } = props;
  const user = initPageResult.req.user;
  if (!user) redirect("/admin/login");
  const isAdmin = (user as { role?: string }).role === "admin";

  return (
    <DefaultTemplate
      i18n={initPageResult.req.i18n}
      locale={initPageResult.locale}
      params={params}
      payload={initPageResult.req.payload}
      permissions={initPageResult.permissions}
      searchParams={searchParams}
      user={user}
      visibleEntities={initPageResult.visibleEntities}
    >
      <Gutter>
        <div className="ew-page">
          <header className="ew-page__head">
            <div>
              <p className="ew-eyebrow">{eyebrow}</p>
              <h1 className="ew-page__title">{title}</h1>
              {lede && <p className="ew-page__lede">{lede}</p>}
            </div>
            {isAdmin && actions && <div className="ew-page__actions">{actions}</div>}
          </header>
          {isAdmin ? children : <p className="ew-empty">This page is for admins only.</p>}
        </div>
      </Gutter>
    </DefaultTemplate>
  );
}

export function isAdminUser(props: AdminViewServerProps) {
  return (props.initPageResult.req.user as { role?: string } | null)?.role === "admin";
}
