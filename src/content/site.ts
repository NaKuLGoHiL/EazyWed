/**
 * Site content.
 *
 * Managed in the admin panel (/admin) since phase 2. The values here only
 * SEED an empty database (src/payload/seed.ts); editing them changes nothing
 * on a site that already has content:
 *   services, faqs, testimonials, site.contact, site.social,
 *   hero (eyebrow, headline, body), stats, founder.paragraphs.
 * Everything else here is still rendered directly from this file.
 *
 * Revamp notes (see CONTENT-ISSUES.md):
 * - One price per service, taken from the live Pricing page.
 *   TODO(client): confirm all prices.
 * - Typos from the live site are fixed.
 * - Placeholder testimonials / press logos are kept but never rendered.
 */

export type NavItem = { label: string; href: string };

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  price: string;
  priceUnit: string;
  priceNote?: string;
  description: string;
  features: string[];
  details?: string[];
  bestFor: string;
  recommended?: boolean;
  cta: { label: string; href: string };
};

export type Stat = {
  label: string;
  value: string;
  /** When set, the value counts up from 0 to this number */
  countTo?: number;
  suffix?: string;
  icon: "calendar" | "heart" | "file" | "video";
  href?: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  date: string;
  /** true = template placeholder from the old site; never rendered */
  placeholder: boolean;
};

export type Faq = { q: string; a: string };

export const site = {
  name: "EazyWed",
  fullName: "EazyWed Matrimonial Haven",
  tagline: "Matrimonial Haven",
  url: "https://www.eazywed.com",
  logoLight: "/images/logo.png",
  brochure: "/docs/eazywed-brochure.pdf",
  founded: 2015,
  contact: {
    phone: "+91 92244 48860",
    phoneHref: "tel:+919224448860",
    whatsappHref: "https://wa.me/919224448860",
    whatsappMessageHref:
      "https://wa.me/919224448860?text=Hi%20EazyWed%2C%20I%27d%20like%20to%20know%20more%20about%20your%20matchmaking%20services.",
    email: "info@eazywed.com",
    address: ["Suite 301, Turf View, 63,", "Dadarkar Compound, Opp. Tardeo Rd,", "Mumbai, Maharashtra 400034"],
    mapQuery: "Turf View, Dadarkar Compound, Tardeo Road, Mumbai 400034",
    // TODO(client): add office hours once confirmed (not shown until then)
  },
  social: [
    { label: "Instagram", handle: "@eazywed_by_hemalishah", href: "https://www.instagram.com/eazywed_by_hemalishah" },
    { label: "Facebook", handle: "@eazywedbyhemalishah", href: "https://www.facebook.com/eazywedbyhemalishah" },
  ],
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const languages = [
  { code: "en", label: "English", available: true },
  { code: "hi", label: "हिन्दी", available: false },
  { code: "gu", label: "ગુજરાતી", available: false },
];

export const hero = {
  eyebrow: "Bespoke matchmaking · Mumbai",
  /** Each entry is one line of the headline; wrap the emphasised word in *asterisks* */
  headline: ["Not just a match,", "the *right* one."],
  body: "Where timeless traditions meet intelligent matchmaking. We believe marriages are about values, families and compatibility — not just profiles.",
  image: { src: "/images/hero.jpg", alt: "A floral wedding arch framing a glowing “Will You Marry Me?” sign" },
  floatingCard: {
    title: "Families guided",
    subtitle: `personally, since 2015`,
  },
};

export const matchFinder = {
  lookingFor: { label: "Looking for", options: ["Bride", "Groom"] },
  maritalStatus: { label: "Marital status", options: ["Unmarried", "Divorcee", "Widow/Widower"] },
  city: { label: "City or community", placeholder: "e.g. Mumbai, Gujarati Jain" },
  submit: "Begin",
};

/**
 * Only facts that are true today.
 * TODO(client): add real numbers (e.g. successful marriages, active members).
 */
export const stats: Stat[] = [
  { icon: "calendar", label: "Matchmaking since", value: "2015" },
  { icon: "heart", label: "Years of personal guidance", value: "10+", countTo: 10, suffix: "+" },
  { icon: "file", label: "Biodata design delivered in", value: "24–48h" },
  { icon: "video", label: "Founder guidance session", value: "Complimentary", href: "/contact" },
];

export const intro = {
  eyebrow: "Where technology meets tradition",
  statement: "Marriages are made in heaven. *Finding* them takes care, wisdom and a little intelligence.",
  pillars: [
    {
      icon: "sparkles" as const,
      title: "AI-assisted matching",
      body: "We use AI and ML tools to analyse preferences and lifestyle, so every biodata you receive is worth your time.",
    },
    {
      icon: "user" as const,
      title: "Founder-led guidance",
      body: "Every family is guided personally by Hemali Manish Shah — from the first call to the first meeting.",
    },
    {
      icon: "users" as const,
      title: "Family-first process",
      body: "Private family groups, consultations with high tea, and room for parents at every step of the journey.",
    },
  ],
};

export const founder = {
  eyebrow: "Founder’s insight",
  name: "Hemali Manish Shah",
  role: "Founder, EazyWed",
  paragraphs: [
    "Since 2015, Hemali has fostered beautiful unions through personalised matchmaking and consultation. Guided by a passion for bringing hearts together, she found her calling in the intricate world of matrimonial alliances — helping individuals find their perfect life partners.",
    "Whether you’re seeking a traditional arrangement or a modern twist to matrimony, she and her team are here to guide you every step of the way.",
  ],
  gujarati: "પરમેશ્વર જોડી બનાવે છે, અને અમારી વિશેષજ્ઞતા તેને જોડવાની છે।",
  gujaratiTranslation: "God makes the pair; our expertise is in bringing them together.",
  motto: "स्वर्गसंगमः योगिता",
  mottoEnglish: "Made in Heaven",
  image: { src: "/images/founder.jpg", alt: "Hemali Manish Shah, founder of EazyWed, standing beside a floral installation" },
};

export const servicesIntro = {
  eyebrow: "Our services",
  title: "Moments fused with *elegance* & charm",
  body: "Three thoughtfully designed ways to begin — choose the one that fits where you are in your journey.",
};

export const services: Service[] = [
  {
    slug: "signature-match-program",
    title: "EazyWed Signature Match Program",
    shortTitle: "Signature Match",
    tagline: "Until you find your perfect match",
    price: "₹14,999",
    priceUnit: "one-time registration",
    priceNote: "Valid until you find your match",
    description:
      "A premium, personalised matchmaking experience for individuals and families seeking serious, compatible alliances — with dedicated support throughout the journey.",
    features: [
      "AI-curated & manually reviewed matches",
      "Curated biodata delivered on WhatsApp",
      "Daily personalised follow-ups",
      "Private family communication group",
      "Dedicated query-resolution call",
      "Basic profile upgrade",
      "Complimentary connections with interested profiles",
    ],
    bestFor: "Those looking for a serious, guided matchmaking experience with personal attention.",
    recommended: true,
    cta: { label: "Enrol now", href: "/register?service=signature-match-program" },
  },
  {
    slug: "profile-design",
    title: "Exclusive Matrimonial Profile Design",
    shortTitle: "Profile Design",
    tagline: "Make the right first impression",
    price: "₹1,499",
    priceUnit: "one-time",
    description:
      "A professionally designed matrimonial biodata that highlights your values, lifestyle and preferences — crafted to make the right first impression.",
    features: [
      "Personalised biodata layout & design",
      "Professionally structured content",
      "Optimised for WhatsApp & digital sharing",
      "Print-ready & shareable PDF",
      "One revision included",
    ],
    details: ["Delivery in 24–48 hours"],
    bestFor: "Individuals who already have matches but want a strong, polished profile.",
    cta: { label: "Design my biodata", href: "/register?service=profile-design" },
  },
  {
    slug: "consulting-counselling",
    title: "Personal Consulting & Counselling",
    shortTitle: "Consulting & Counselling",
    tagline: "Clarity before commitment",
    price: "₹1,999",
    priceUnit: "per session · 1 hour",
    description:
      "A private one-hour session combining professional consulting and expert counselling, held in a comfortable setting with high tea — family members welcome.",
    features: [
      "One-hour personalised consultation",
      "Match expectations & compatibility guidance",
      "Family involvement (optional)",
      "Comfortable, private setting with high tea",
      "Actionable next-step recommendations",
    ],
    details: ["In-person in Mumbai, or online"],
    bestFor: "Those who want clarity before committing to matchmaking.",
    cta: { label: "Book a session", href: "/contact?service=consulting-counselling" },
  },
];

export const steps = {
  eyebrow: "How it works",
  title: "Three calm steps to *your* person",
  items: [
    {
      title: "Register",
      body: "Share your details and preferences. We build an understanding of you and your family — not just a profile.",
    },
    {
      title: "Personal consultation",
      body: "Meet our team one-on-one, with family if you like. We refine what matters most and how we’ll search.",
    },
    {
      title: "Curated matches",
      body: "Receive AI-matched, hand-reviewed biodata on WhatsApp, with daily follow-ups until you find the one.",
    },
  ],
};

export const founderSession = {
  eyebrow: "Complimentary",
  title: "A founder guidance session, on us",
  body: "Connect one-on-one with Hemali over a video call at your convenience. Leave with clarity, direction and confidence — from the very first step.",
  channels: ["Google Meet", "FaceTime", "WhatsApp video"],
  cta: { label: "Schedule session", href: "/contact?service=founder-session" },
};

export const stories = {
  eyebrow: "Love stories",
  title: "Your story could be *next*",
  body: "We’re gathering words from the couples and families we’ve guided. Until then, let’s begin writing yours.",
};

/** Placeholder testimonials from the old Wix template — never rendered. */
export const testimonials: Testimonial[] = [];

export const faqs: Faq[] = [
  {
    q: "How does EazyWed’s matchmaking work?",
    a: "You register and share your details and preferences. We get to know you and your family, then use AI-assisted tools together with personal review to shortlist compatible profiles, and send curated biodata to you on WhatsApp with daily follow-ups.",
  },
  {
    q: "What are your fees?",
    a: "The Signature Match Program is a one-time registration of ₹14,999, valid until you find your match. Matrimonial profile design is ₹1,499 one-time, and personal consulting & counselling is ₹1,999 per one-hour session. The founder guidance session is complimentary.",
  },
  {
    q: "Is the registration fee refundable?",
    a: "Refund requests are considered after a minimum of 3 months from registration. If you are not satisfied with our services, 30% of the one-time registration fee can be refunded, subject to the conditions in our Refund Policy.",
  },
  {
    q: "Is my biodata kept private?",
    a: "We never sell or rent your personal information to third parties. Your details are used to find and suggest compatible matches — our Privacy Policy explains exactly what we collect and how it is used.",
  },
  {
    q: "Do I need to visit your office?",
    a: "No. Consultations can be held in person at our Tardeo, Mumbai office or online. The founder guidance session is held over Google Meet, FaceTime or WhatsApp video.",
  },
  {
    q: "Can my family be involved?",
    a: "Absolutely. We create a private family communication group, and parents or family members are welcome at consulting and counselling sessions.",
  },
];

export const finalCta = {
  title: "Let’s begin *your* story",
  body: "Register today, or say hello on WhatsApp — we usually reply within the day.",
};

export const pricingPage = {
  eyebrow: "Pricing",
  title: "Simple, *transparent* pricing",
  body: "No hidden charges. Choose the service that fits where you are — or start with a complimentary founder session.",
  refundNote:
    "Refunds: after 3 months, 30% of the one-time registration fee can be refunded if you are not satisfied, subject to our Refund Policy.",
};

export const contactPage = {
  eyebrow: "Contact",
  title: "We’d love to *hear* from you",
  body: "Ask a question, book a consultation or schedule your complimentary founder session.",
  serviceOptions: [
    { value: "founder-session", label: "Complimentary founder session" },
    { value: "signature-match-program", label: "Signature Match Program" },
    { value: "profile-design", label: "Profile design" },
    { value: "consulting-counselling", label: "Consulting & counselling" },
    { value: "other", label: "Something else" },
  ],
};

export const registerPage = {
  eyebrow: "Register",
  title: "Let’s start *your* journey",
  body: "Four short steps. Everything you share stays private and is used only to find your match.",
};

export const registrationForm = {
  genderOptions: ["Male", "Female"],
  maritalStatusOptions: ["Unmarried", "Divorcee", "Widow/Widower"],
  lookingForOptions: ["Bride", "Groom"],
};
