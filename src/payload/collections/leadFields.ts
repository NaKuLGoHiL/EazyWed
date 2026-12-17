import type { Field } from "payload";

/** Workflow fields shared by both lead inboxes. */
export const leadWorkflowFields: Field[] = [
  {
    name: "status",
    type: "select",
    required: true,
    defaultValue: "new",
    options: [
      { label: "New", value: "new" },
      { label: "Contacted", value: "contacted" },
      { label: "In progress", value: "in-progress" },
      { label: "Closed", value: "closed" },
    ],
    admin: { position: "sidebar", components: { Cell: "/payload/components/StatusCell" } },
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
