import type { AdminViewServerProps } from "payload";
import { AdminPage, isAdminUser } from "./AdminPage";
import { PipelineBoard, type LeadCard } from "./PipelineBoard";

/** /admin/pipeline — every lead as a card on a stage board. */
export default async function Pipeline(props: AdminViewServerProps) {
  const payload = props.initPageResult.req.payload;
  let cards: LeadCard[] = [];
  let prices: Record<string, number> = {};

  if (isAdminUser(props)) {
    const req = props.initPageResult.req;
    const [regs, enqs, services] = await Promise.all([
      payload.find({ collection: "registrations", pagination: false, depth: 0, sort: "-createdAt", req, overrideAccess: false }),
      payload.find({ collection: "enquiries", pagination: false, depth: 0, sort: "-createdAt", req, overrideAccess: false }),
      payload.find({ collection: "services", pagination: false, depth: 0 }),
    ]);
    prices = Object.fromEntries(services.docs.map((s) => [s.slug, s.price]));
    cards = [
      ...regs.docs.map<LeadCard>((r) => ({
        key: `registrations-${r.id}`,
        collection: "registrations",
        id: r.id,
        name: r.fullName || `${r.firstName} ${r.lastName}`,
        kind: "Registration",
        detail: [`Looking for a ${r.lookingFor.toLowerCase()}`, r.cityCommunity].filter(Boolean).join(" · "),
        service: r.service ?? undefined,
        phone: r.phone,
        contactPhone: r.contactPhone,
        contactName: r.contactName,
        status: r.status,
        followUpAt: r.followUpAt ?? undefined,
        amountPaid: r.amountPaid ?? undefined,
        createdAt: r.createdAt,
      })),
      ...enqs.docs.map<LeadCard>((e) => ({
        key: `enquiries-${e.id}`,
        collection: "enquiries",
        id: e.id,
        name: e.name,
        kind: "Enquiry",
        detail: e.service,
        phone: e.phone,
        status: e.status,
        followUpAt: e.followUpAt ?? undefined,
        amountPaid: e.amountPaid ?? undefined,
        createdAt: e.createdAt,
      })),
    ].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  return (
    <AdminPage
      props={props}
      eyebrow="Leads"
      title={
        <>
          Pipeline <em>board</em>
        </>
      }
      lede="Drag a lead to move it to the next stage, or use the stage menu on the card. Set a follow-up date to get a reminder here and on the dashboard."
    >
      <PipelineBoard initial={cards} prices={prices} />
    </AdminPage>
  );
}
