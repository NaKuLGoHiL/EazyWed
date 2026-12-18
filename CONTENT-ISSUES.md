# Content issues and decisions

This file tracks problems found on the old Wix site (captured Dec 2026) and how the revamp (branch `revamp/ui`) handles each one. **Items marked "needs client sign-off" must be confirmed before launch.**

## ✅ Resolved in the revamp

- Typos are fixed: "Quesry" → "Query", "exclusively" → "exclusivity", "match matching" → "matchmaking", "google Meet / Facetime" → "Google Meet / FaceTime", the stray capital in "Understanding", and the "Print - Ready" spacing.
- Placeholder testimonials ("Brianna & Amir", "Jia & Heng", "Megan & Gill", dated 2035) and the "Letters From Âme's Couples" subtitle are **never shown**. The section shows "Your story could be next" until real testimonials exist.
- The "As Seen On" template logos have been removed.
- "About" and "Services" in the navigation now link to real sections.
- The mismatched step labels ("Step 1 / Stage 2 / 03") are gone. The new "How it works" section has three consistent steps.
- The copyright year is now computed automatically.
- The badly named URLs `/blank` and `/terms-and-conditons` permanently redirect to `/pricing` and `/terms-and-conditions`.

## ⚠️ Decided, pending client confirmation

### Prices (needs client sign-off)

The old site listed several prices for the same services. The revamp uses **one price per service, taken from the old Pricing page and the brochure**:

| Service | Revamp price | Other prices on the old site |
| --- | --- | --- |
| Signature Match Program | ₹14,999 one-time | Rs.19,999 (homepage), Rs 7,500 ("Step 1 – Registration") |
| Profile Design | ₹1,499 one-time | — |
| Consulting & Counselling | ₹1,999 per 1-hour session | Rs 3,000 (Consulting), Rs 7,500 (Counselling) |

### Legal placeholders filled in (needs client or lawyer sign-off)

- Terms: `[Website Name]` → "EazyWed".
- Terms §11: `[Your Country/State]` → "India and the State of Maharashtra".
- Terms §12: `[Your Jurisdiction]` → "Mumbai, India".
- Privacy: `[Contact Information]` → info@eazywed.com.

## ✍️ New copy written for the revamp (needs client sign-off)

This text is new: the client didn't provide it, so they should confirm it is accurate.

- Hero: "Not just a match, the right one." (adapted from the old copy "not just a match, but the right one").
- Stat cards: "Matchmaking since 2015", "10+ years of personal guidance", "Biodata design delivered in 24–48h", "Complimentary founder guidance session". All are taken from the old site; no counts were invented.
- The three intro pillars (AI-assisted matching, Founder-led guidance, Family-first process).
- "How it works" steps: Register → Personal consultation → Curated matches.
- Register page sidebar: "Our team reads every registration personally", "We call to understand you, your family and what matters most".
- Pricing "Everything included" cards, e.g. "Every journey is overseen by Hemali Manish Shah".
- Response-time promises: "we usually reply within the day" (closing call to action) and "usually within a working day" (contact success message).
- All 6 FAQ answers. They are based on the old site's content and policies.
- The match-finder field "City or community" and the "Most chosen" / "Recommended" badge on the Signature program.

## ❓ Still open (client decision needed)

- **Refunds contradict each other:** Terms §5.1 says the registration fee is "non-refundable", but the Refund Policy (and the new FAQ) offers 30% after 3 months.
- **The legal text describes a different product:** the Terms and Privacy Policy talk about user accounts, public profiles and "other users of the website". The site has none of these. The Privacy Policy also says "information that is part of your public profile may be visible to other users", so the marketing copy has been kept to "never sold or rented" to avoid contradicting it.
- **Office hours:** unknown, so they are not shown. Once confirmed, enter them in Admin → Settings → Contact & social; they then appear on the Contact page.
- **Real numbers:** successful marriages, active members and similar counts would strengthen the stat cards.
- **Photos:** real photos are needed for the services and for testimonials (with consent). Art-directed placeholders are used for now.
- **Logo:** only a white, AI-generated PNG exists. A vector (SVG) logo in dark and light versions is needed. The header uses a text wordmark in the meantime.
- **Language options:** resolved. The site is English only; the language picker and the Gujarati/Sanskrit lines were removed (the founder quote and "Made in Heaven" motto are shown in English).
