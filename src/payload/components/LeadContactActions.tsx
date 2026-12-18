"use client";

import { useFormFields } from "@payloadcms/ui";
import { phoneDigits, whatsappHref } from "@/lib/crm";

function Row({ label, phone, name }: { label: string; phone?: string; name?: string }) {
  const wa = whatsappHref(phone, name ? `Hello ${name.split(" ")[0]}, this is EazyWed Matrimonial Haven.` : undefined);
  const digits = phoneDigits(phone);
  if (!wa || !digits) return null;
  return (
    <div className="ew-contact">
      <span className="ew-contact__label">{label}</span>
      <div className="ew-contact__btns">
        <a className="ew-contact__btn ew-contact__btn--wa" href={wa} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        <a className="ew-contact__btn" href={`tel:+${digits}`}>
          Call
        </a>
      </div>
    </div>
  );
}

/** Quick WhatsApp / call buttons in the sidebar of a lead or candidate. */
export default function LeadContactActions() {
  const v = useFormFields(([fields]) => ({
    phone: fields.phone?.value as string | undefined,
    contactPhone: fields.contactPhone?.value as string | undefined,
    contactName: fields.contactName?.value as string | undefined,
    name: (fields.name?.value ?? fields.firstName?.value) as string | undefined,
  }));
  if (!phoneDigits(v.phone) && !phoneDigits(v.contactPhone)) return null;
  return (
    <div className="ew-contact-wrap">
      <Row label={v.name ? `${v.name}` : "Phone"} phone={v.phone} name={v.name} />
      {v.contactPhone && v.contactPhone !== v.phone && (
        <Row label={v.contactName ? `${v.contactName} (family)` : "Family contact"} phone={v.contactPhone} name={v.contactName} />
      )}
    </div>
  );
}
