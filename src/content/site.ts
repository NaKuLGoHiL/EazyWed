/**
 * All site content lives here, copied as-is from the live Wix site
 * (www.eazywed.com, captured Dec 2026). Pages render from this file, and the
 * admin-panel phase will seed its database from it.
 *
 * Content is intentionally NOT corrected — see CONTENT-ISSUES.md for the
 * conflicts and typos the client needs to decide on.
 */

export type NavItem = { label: string; href: string };

export type Service = {
  slug: string;
  title: string;
  /** Price line exactly as it appears on the homepage */
  homepagePrice: string;
  /** Price line exactly as it appears on the pricing page */
  pricingPrice: string;
  pricingNote?: string;
  description: string;
  pricingDescription: string;
  homepageFeatures: string[];
  pricingFeatures: string[];
  extra?: string[];
  bestFor: string;
  cta: { label: string; href: string };
};

export type Step = {
  label: string;
  title: string;
  description: string;
  price: string;
  cta: { label: string; href: string };
};

export type Testimonial = {
  quote: string;
  name: string;
  date: string;
  /** true = Wix template placeholder still showing on the live site */
  placeholder: boolean;
};

export const site = {
  name: "EazyWed",
  fullName: "EazyWed Matrimonial Haven",
  logo: "/images/logo.png",
  brochure: "/docs/eazywed-brochure.pdf",
  contact: {
    phone: "+91 9224448860",
    phoneHref: "tel:+919224448860",
    whatsappHref: "https://wa.me/919224448860",
    email: "info@eazywed.com",
    address: [
      "Suite 301, Turf View, 63,",
      "Dadarkar Compound Opp.",
      "Tardeo Rd, Mumbai,",
      "Maharashtra 400034",
    ],
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/eazywed_by_hemalishah" },
    { label: "Facebook", href: "https://www.facebook.com/eazywedbyhemalishah" },
  ],
  copyright: "© 2025 EazyWed. Designed & Developed by ZootechX.",
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact Us", href: "/contact" },
];

export const hero = {
  title: "Bespoke Matchmaking For your Perfect Match",
  welcome: "Welcome to EazyWed Matrimonial Haven",
  body: [
    "Where timeless traditions meet intelligent matchmaking.",
    "We believe marriages are not just about profiles, but about values, families, and compatibility.",
    "With our AI-powered match matching and personalised guidance, we help you find not just a match, but the right one.",
  ],
  image: { src: "/images/hero.jpg", alt: "Floral arch with a neon “Will You Marry Me?” sign" },
  cta: { label: "Register Now", href: "/register" },
};

export const solutions = {
  eyebrow: "We provide EazyWed Solutions",
  title: "Where Technology Meets Tradition",
};

export const founder = {
  eyebrow: "FOUNDER'S INSIGHTS",
  headedBy: "Headed by",
  name: "Hemali Manish Shah.",
  paragraphs: [
    "Since 2015, she has fostered beautiful unions through personalized matchmaking and consultation services. Guided by a passion for bringing hearts together, she embarked on a journey in the intricate world of matrimonial alliances, helping individuals find their perfect life partners.",
    "We leverage cutting-edge AI and ML tools to meticulously analyze your preferences and lifestyle, ensuring we find you your perfect life partner. Whether you're seeking a traditional arrangement or a modern twist to matrimony, we’re here to guide you every step of the way.",
  ],
  motto: "\"स्वर्गसंगमः योगिता\"",
  mottoEnglish: "MADE IN HEAVEN",
  image: { src: "/images/founder.jpg", alt: "Hemali Manish Shah, founder of EazyWed" },
};

export const servicesIntro = {
  eyebrow: "Our Services",
  title: "Moments Fused with Elegance & Charm",
};

export const services: Service[] = [
  {
    slug: "signature-match-program",
    title: "EazyWed Signature Match Program",
    homepagePrice: "One-Time-Registration – Rs.19,999/-, Until you find your Perfect Match.",
    pricingPrice: "₹14,999 / One-Time Registration",
    pricingNote: "Valid until you find your match",
    description:
      "A thoughtfully curated premium matchmaking experience designed for individuals who seek exclusively, precision, and personal attention throughout their journey.",
    pricingDescription:
      "A premium, personalized matchmaking experience designed for individuals and families seeking serious, compatible alliances with dedicated support throughout the journey.",
    homepageFeatures: [
      "Basic Profile Upgrade",
      "Dedicated Quesry Resolution Call",
      "Private Family Communication Group",
      "Biodata Shared on WhatsApp for Quick Access",
      "AI-Matched Curated Biodata Delivered on WhatsApp",
      "Daily Personalized Follow-Ups",
      "Complimentary Connections with Interested Profiles",
    ],
    pricingFeatures: [
      "AI-curated & manually reviewed matches",
      "Dedicated query-resolution call",
      "Private family communication group",
      "Curated biodata shared via WhatsApp",
      "Daily personalized follow-ups",
      "Complimentary connections with interested profiles",
    ],
    bestFor: "Those looking for a serious, guided matchmaking experience with personal attention.",
    cta: { label: "Enroll Now", href: "/contact" },
  },
  {
    slug: "profile-design",
    title: "Exclusive Matrimonial Profile Design",
    homepagePrice: "₹1,499/- (One-Time)",
    pricingPrice: "₹1,499 / One-Time",
    description: "",
    pricingDescription:
      "A professionally designed matrimonial biodata that highlights your values, lifestyle, and preferences — crafted to make the right first impression.",
    homepageFeatures: [
      "Personalized Biodata Layout & Design",
      "Professionally Structured Content & Formatting",
      "Profile Highlighting Values, Lifestyle & Preferences",
      "Optimized for WhatsApp & Digital Sharing",
      "Print - Ready & Shareable PDF Format",
      "One Revision Included",
    ],
    pricingFeatures: [
      "Personalized biodata layout & design",
      "Professionally structured content",
      "Optimized for WhatsApp & digital sharing",
      "Print-ready & shareable PDF",
      "1 revision included",
    ],
    extra: ["Delivery: 24–48 hours"],
    bestFor: "Individuals who already have matches but want a strong, polished profile.",
    cta: { label: "Get Your Profile Designed", href: "/contact" },
  },
  {
    slug: "consulting-counselling",
    title: "Personal Consulting & Counselling",
    homepagePrice: "Personal Consulting &  Counselling - ₹1,999/- per session",
    pricingPrice: "₹1,999 / Per Session (1 Hour)",
    description:
      "A thoughtfully curated one-hour session combining professional consulting and expert counselling to help you move forward with clarity and confidence.",
    pricingDescription:
      "A private, one-on-one consulting session designed to help you and your family gain clarity, alignment, and confidence before taking the next step.",
    homepageFeatures: [],
    pricingFeatures: [
      "One-hour personalized consultation",
      "Match expectations & compatibility guidance",
      "Family involvement (optional)",
      "Conducted in a comfortable, private setting",
      "Actionable next-step recommendations",
    ],
    extra: ["Mode: In-person / Online (as applicable)"],
    bestFor: "Those who want clarity before committing to matchmaking.",
    cta: { label: "Contact Now", href: "/contact" },
  },
];

/** Extra paragraph shown under the consulting block on the homepage */
export const consultingHomepageExtra =
  "Conducted in a private conference-room environment, the session includes high tea and the flexibility to involve family members, ensuring comfort, Understanding, and compatibility at every stage.";

export const steps: Step[] = [
  {
    label: "Step 1",
    title: "Registration",
    description:
      "We gather candidate details and employ advanced algorithms to identify your ideal match.",
    price: "One Time Registration Fees - Rs 7500",
    cta: { label: "Register Now", href: "/register" },
  },
  {
    label: "Stage 2",
    title: "Personal Consulting",
    description:
      "Our team will coordinate meetings with compatible candidates, providing a conference room setting for up to an hour, accompanied by high tea and the choice of including family members.",
    price: "Personal Consulting - Rs 3000",
    cta: { label: "Contact Us", href: "/contact" },
  },
  {
    label: "03",
    title: "Personal Counselling",
    description:
      "A personalized one-on-one session with the candidate for clarification and counseling by our expert in a conference room setting, lasting one hour, accompanied by high tea and the choice of including family members.",
    price: "Personal Counselling - Rs 7500",
    cta: { label: "Contact Us", href: "/contact" },
  },
];

export const founderSession = {
  title: "Complimentary Founder Guidance Session",
  paragraphs: [
    "Connect One-on-One with our founder through a virtual session conducted via google Meet, Facetime, or WhatsApp video call at your convenience.",
    "This personalized interaction is designed to offer clarity, direction, and confidence as you begin your matchmaking journey, ensuring you feel guided and supported from the very first step.",
  ],
  cta: { label: "Schedule Session", href: "/contact" },
};

export const closingLine =
  "Let's embark on this journey together to make it EazyWed, where every story is unique, and every union is celebrated.";

const placeholderQuote =
  "Use this space to share a testimonial quote about the business, its products or its services. Insert a quote from a real customer or client here to build trust and win over site visitors.";

export const testimonialsIntro = {
  title: "What Our Clients Say",
  subtitle: "Letters From Âme's Couples",
};

export const testimonials: Testimonial[] = [
  { quote: placeholderQuote, name: "Brianna & Amir.", date: "Aug, 2035", placeholder: true },
  { quote: placeholderQuote, name: "Jia & Heng.", date: "Nov, 2035", placeholder: true },
  { quote: placeholderQuote, name: "Megan & Gill.", date: "Oct, 2035", placeholder: true },
];

export const asSeenOn = {
  title: "As Seen On",
  /** The live site shows 5 unlabelled Wix template logos; real press logos needed. */
  logos: 5,
};

export const finalCta = {
  title: "Let’s Start Planning the Best Day of Your Life",
  cta: { label: "Get Started", href: "/contact" },
};

export const pricingPage = {
  title: "Our Pricings",
};

export const contactPage = {
  title: "Contact Us",
  subtitle: "Get in Touch",
};

export const registerPage = {
  title: "Register Now",
  subtitle: "Let’s Start Your Process",
};

export const registrationForm = {
  submitLabel: "Submit",
  feeLabel: "Register",
  fee: "₹14,999",
  maritalStatusOptions: ["Unmarried", "Divorcee", "Widow/Widower"],
  genderOptions: ["Male", "Female"],
};
