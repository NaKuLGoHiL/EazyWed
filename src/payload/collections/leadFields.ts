import type { Field } from "payload";
import { STAGES } from "@/lib/crm";

/** Workflow fields shared by both lead inboxes (and the pipeline board). */
export const leadWorkflowFields: Field[] = [
  {
    name: "status",
    label: "Stage",
    type: "select",
    required: true,
    defaultValue: "new",
    options: STAGES.map((s) => ({ label: s.label, value: s.value })),
    admin: { position: "sidebar", components: { Cell: "/payload/components/StatusCell" } },
  },
  {
    name: "contactActions",
    type: "ui",
    admin: { position: "sidebar", components: { Field: "/payload/components/LeadContactActions" } },
  },
  {
    name: "followUpAt",
    label: "Follow up on",
    type: "date",
    admin: {
      position: "sidebar",
      date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" },
      description: "Shows as due / overdue on the pipeline and dashboard.",
      components: { Cell: "/payload/components/FollowUpCell" },
    },
  },
  {
    name: "amountPaid",
    label: "Amount received (₹)",
    type: "number",
    min: 0,
    admin: {
      position: "sidebar",
      condition: (_, siblingData) => siblingData?.status === "signed",
      description: "Used for revenue in Reports. Only enter money actually received.",
    },
  },
  {
    name: "signedAt",
    label: "Signed on",
    type: "date",
    admin: {
      position: "sidebar",
      readOnly: true,
      condition: (_, siblingData) => siblingData?.status === "signed",
      date: { displayFormat: "d MMM yyyy" },
    },
    hooks: {
      // Stamped when the lead moves to Signed; cleared if it moves out again.
      beforeChange: [
        ({ value, siblingData, originalDoc }) => {
          const status = siblingData?.status ?? originalDoc?.status;
          if (status !== "signed") return null;
          return value ?? originalDoc?.signedAt ?? new Date().toISOString();
        },
      ],
    },
  },
  {
    name: "notes",
    type: "textarea",
    admin: { position: "sidebar", description: "Internal notes — never shown to the client." },
  },
];

/** A submitted value: shown in the admin, not editable there. */
export function submitted(field: Field): Field {
  return { ...field, admin: { ...(field.admin ?? {}), readOnly: true } } as Field;
}
