# EazyWed

The website for **EazyWed Matrimonial Haven**, a matchmaking service in Mumbai. It is being rebuilt from scratch in Next.js to replace the current Wix site at www.eazywed.com.

## Status: phase 1, the UI revamp (branch `revamp/ui`)

The site has been redesigned from scratch in a warm, editorial style.

- **Pages:** Home, Pricing, Contact, Register (a 4-step form), Privacy, Refund, Terms and a custom 404.
- **Motion:**
  - the hero animates in on load (the frame opens, the photo zooms slowly, the headline reveals line by line and a gold underline draws in)
  - smooth scrolling with Lenis, sections that reveal as you scroll, parallax, a founder photo whose arch frame opens as you scroll, and a progress line that fills through the steps
  - buttons that pull towards the cursor, cards that tilt, numbers that count up, an accordion that opens smoothly, and a submit button that turns into a spinner and then a check mark, followed by a burst of petals
  - page transitions using React `<ViewTransition>`
- **Reduced motion:** when the visitor's device asks for reduced motion, the site drops to short fades only.
- **Without JavaScript:** all content is still visible.
- **Lighthouse (mobile, local production build):**
  - Home: Performance 99–100. A first run with a cold image cache scored 89.
  - Pricing and Register: 100 on Performance.
  - All three pages: Accessibility, Best Practices and SEO at 100.
- **Forms:** they validate both in the browser and on the server (`/api/register`, `/api/contact`), but **nothing is stored or emailed yet**. That comes with the admin panel.
- **Prices and photos:** there is one price per service, taken from the old Pricing page, and the client must confirm them. Service images are art-directed placeholders until real photos arrive. Placeholder testimonials are never shown.

## Tech

- Next.js 16 (App Router, Cache Components), React 19, TypeScript
- Tailwind CSS 4. Design tokens are in `src/app/globals.css` (`@theme`).
- `motion` (Framer Motion), `lenis` (smooth scroll), `lucide-react` (icons)
- Fonts via `next/font`: Cormorant Garamond, Manrope, Tiro Devanagari Hindi and Noto Serif Gujarati

## Project layout

```
src/
  app/(site)/          pages + shared layout (nav, footer, WhatsApp button, JSON-LD)
  app/api/             register + contact endpoints (validation only for now)
  components/motion/   Reveal, SplitText, CountUp, Magnetic, Parallax, Tilt, ScrollProgress
  components/sections/ Hero, MatchFinder, Stats, Intro, Founder, Services, Steps, …
  components/forms/    fields, Listbox, RegisterForm, ContactForm, SubmitButton, PetalBurst
  components/layout/   Navbar, MobileMenu, LanguageChip, Footer, WhatsAppFab
  content/             all text, prices and legal copy (future admin-panel seed)
  lib/                 motion constants, text helpers, server validation
```

## Old URL redirects

Old Wix URLs permanently redirect (308) to the new ones, so existing links and search rankings keep working:

| Old (Wix)              | New                     |
| ---------------------- | ----------------------- |
| `/blank`               | `/pricing`              |
| `/contactus`           | `/contact`              |
| `/contactus-1`         | `/register`             |
| `/terms-and-conditons` | `/terms-and-conditions` |

## Images

Only the client's own uploads were copied from the Wix site: the logo, hero photo, founder photo, flower illustration and brochure. The other photos on the live site are Wix template or stock images, which are licensed for use on Wix only. They are shown here as labelled placeholders (`PhotoPlaceholder`) until real photos are supplied.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Roadmap

1. Phase 0: clone the current site
2. **Phase 1: UI revamp** (this version)
3. Set up the admin panel and content system (manage prices, services, testimonials and FAQ, and see form leads in an inbox)
4. Blog (categories, SEO, RSS)
5. SEO, accessibility and performance checks, plus analytics
6. Deploy to Vercel and switch the domain
