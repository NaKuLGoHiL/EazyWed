# EazyWed

The website for **EazyWed Matrimonial Haven**, a matchmaking service in Mumbai. It is being rebuilt from scratch in Next.js to replace the current Wix site at www.eazywed.com.

## Status: phase 0, a clone of the current site

This first version recreates the live Wix site in Next.js. It keeps the same pages, text, prices and colours, so the revamp has a baseline to start from.

- The text is copied **as-is**, including the mistakes. Everything the client needs to decide on is listed in [CONTENT-ISSUES.md](CONTENT-ISSUES.md).
- The layout is rebuilt from the page structure and the site's colour palette. It is close to the original, but not a pixel-perfect copy.
- The registration form checks what is entered, but **does not save or send anything yet**. Saving leads and emailing the team come with the admin panel.

## Tech

- Next.js 16 (App Router, Cache Components), React 19, TypeScript
- Tailwind CSS 4. The design colours are defined in `src/app/globals.css` (`@theme`).
- Fonts: Cormorant Garamond (headings), Poppins (body), Fahkwang (accents), loaded via `next/font`

## Project layout

```
src/
  app/
    (site)/            public pages: home, pricing, contact, register, legal pages
    api/register/      form submission endpoint (validation only for now)
    layout.tsx         fonts and default metadata
    globals.css        design colours and fonts
  components/          Header, Footer, RegistrationForm, LegalContent, ui helpers
  content/
    site.ts            all page text, prices, services, contact details
    legal.ts           privacy, refund, terms text
public/
  images/              the client's own images (logo, hero, founder, flower)
  docs/                brochure PDF
```

All text and prices are kept in `src/content/`. The admin-panel phase will load this into the database, so the pages won't need rewriting.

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

1. **Phase 0: clone the current site** (this version)
2. Set up the admin panel and content system (manage prices, services, testimonials and FAQ, and see form leads in an inbox)
3. Redesign and new pages (About, Services, Success Stories, FAQ)
4. Blog (categories, SEO, RSS)
5. SEO, accessibility and performance checks, plus analytics
6. Deploy to Vercel and switch the domain
