import Image from "next/image";
import Link from "next/link";
import {
  asSeenOn,
  closingLine,
  consultingHomepageExtra,
  finalCta,
  founder,
  founderSession,
  hero,
  services,
  servicesIntro,
  solutions,
  steps,
  testimonials,
  testimonialsIntro,
} from "@/content/site";
import { ButtonLink, Eyebrow, PhotoPlaceholder, Ticks } from "@/components/ui";

export default function HomePage() {
  const [signature, profileDesign, consulting] = services;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest text-sand">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="relative mx-auto max-w-4xl px-5 py-28 text-center md:py-40">
          <h1 className="text-5xl font-medium leading-tight md:text-7xl">{hero.title}</h1>
          <p className="mt-8 font-display text-xl text-white">{hero.welcome}</p>
          <div className="mx-auto mt-4 max-w-2xl space-y-2 text-sm leading-relaxed md:text-base">
            {hero.body.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="mt-10">
            <ButtonLink href={hero.cta.href}>{hero.cta.label}</ButtonLink>
          </div>
        </div>
      </section>

      {/* Solutions strip */}
      <section className="bg-sand px-5 py-16 text-center">
        <Eyebrow>{solutions.eyebrow}</Eyebrow>
        <h2 className="mt-3 text-4xl md:text-5xl">{solutions.title}</h2>
      </section>

      {/* Founder */}
      <section id="about" className="scroll-mt-24 bg-blush">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[2fr_3fr]">
          <div className="relative mx-auto aspect-[591/1280] w-full max-w-xs overflow-hidden rounded-t-full shadow-xl">
            <Image src={founder.image.src} alt={founder.image.alt} fill sizes="(min-width: 768px) 320px, 80vw" className="object-cover" />
          </div>
          <div>
            <Eyebrow>{founder.eyebrow}</Eyebrow>
            <h2 className="mt-4 text-3xl md:text-4xl">
              {founder.headedBy} <span className="font-semibold">{founder.name}</span>
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed">
              {founder.paragraphs.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <p className="mt-8 text-2xl text-rose">{founder.motto}</p>
            <p className="font-display tracking-[0.3em]">{founder.mottoEnglish}</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24 bg-sand px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <Eyebrow>{servicesIntro.eyebrow}</Eyebrow>
            <h2 className="mt-3 text-4xl md:text-5xl">{servicesIntro.title}</h2>
          </div>

          {/* Signature program */}
          <div className="mt-16 grid items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl md:text-4xl">{signature.title}</h2>
              <p className="mt-3 font-medium text-rose">{signature.homepagePrice}</p>
              <p className="mt-4 leading-relaxed">{signature.description}</p>
              <div className="mt-6">
                <Ticks items={signature.homepageFeatures} />
              </div>
              <div className="mt-8">
                <ButtonLink href={signature.cta.href}>{signature.cta.label}</ButtonLink>
              </div>
            </div>
            <PhotoPlaceholder label="Wedding photo" className="aspect-[4/3] rounded-2xl" />
          </div>

          {/* Profile design */}
          <div className="mt-20 grid items-center gap-10 md:grid-cols-2">
            <PhotoPlaceholder label="Wedding couple photo" className="aspect-square rounded-2xl md:order-first" />
            <div>
              <h2 className="text-3xl md:text-4xl">{profileDesign.title}</h2>
              <p className="mt-3 font-medium text-rose">{profileDesign.homepagePrice}</p>
              <div className="mt-6">
                <Ticks items={profileDesign.homepageFeatures} />
              </div>
              <div className="mt-8">
                <ButtonLink href={profileDesign.cta.href}>{profileDesign.cta.label}</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-step process */}
      <section className="bg-linen px-5 py-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.title} className="flex flex-col rounded-2xl bg-white/70 p-6 shadow-sm">
              <PhotoPlaceholder label={step.title} className="mb-6 aspect-[3/2] rounded-xl" />
              <p className="font-display text-sm uppercase tracking-[0.2em] text-rose">{step.label}</p>
              <h3 className="mt-2 text-3xl">{step.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed">{step.description}</p>
              <p className="mt-4 font-medium">{step.price}</p>
              <div className="mt-6">
                <ButtonLink href={step.cta.href} variant="outline">
                  {step.cta.label}
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Consulting & counselling */}
      <section className="bg-sand px-5 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl md:text-4xl">{consulting.title}</h2>
            <p className="mt-4 leading-relaxed">{consulting.description}</p>
            <p className="mt-4 leading-relaxed">{consultingHomepageExtra}</p>
            <p className="mt-6 font-medium text-rose">{consulting.homepagePrice}</p>
            <div className="mt-8">
              <ButtonLink href={consulting.cta.href}>{consulting.cta.label}</ButtonLink>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <PhotoPlaceholder label="Traditional ritual" className="aspect-[3/4] rounded-2xl" />
            <PhotoPlaceholder label="Bridal bouquet" className="mt-10 aspect-[3/4] rounded-2xl" />
          </div>
        </div>
      </section>

      {/* Founder guidance session */}
      <section className="bg-blush px-5 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <PhotoPlaceholder label="Outdoor wedding setup" className="aspect-[4/3] rounded-2xl" />
          <div>
            <h2 className="text-3xl md:text-4xl">{founderSession.title}</h2>
            <div className="mt-4 space-y-4 leading-relaxed">
              {founderSession.paragraphs.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <div className="mt-8">
              <ButtonLink href={founderSession.cta.href}>{founderSession.cta.label}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Closing line */}
      <section className="bg-sand px-5 py-16 text-center">
        <Image src="/images/flower.jpg" alt="" width={125} height={81} className="mx-auto mb-6 rounded" />
        <p className="mx-auto max-w-3xl font-serif text-2xl italic md:text-3xl">{closingLine}</p>
      </section>

      {/* Testimonials */}
      <section className="bg-forest px-5 py-20 text-sand">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-4xl md:text-5xl">{testimonialsIntro.title}</h2>
          <p className="mt-3 font-display text-rose">{testimonialsIntro.subtitle}</p>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-2xl bg-white/5 p-6 text-left">
                <PhotoPlaceholder label="Couple photo" className="mb-5 aspect-[3/2] rounded-xl" />
                <blockquote className="text-sm leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-4">
                  <span className="block font-serif text-xl">{t.name}</span>
                  <span className="text-xs text-sand/70">{t.date}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* As seen on */}
      <section className="bg-sand px-5 py-16 text-center">
        <h2 className="text-4xl">{asSeenOn.title}</h2>
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5">
          {Array.from({ length: asSeenOn.logos }, (_, i) => (
            <PhotoPlaceholder key={i} label="Press logo" className="aspect-[3/2] rounded-lg" />
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-rose px-5 py-20 text-center text-white">
        <h2 className="mx-auto max-w-3xl text-4xl md:text-5xl">{finalCta.title}</h2>
        <div className="mt-8">
          <Link
            href={finalCta.cta.href}
            className="inline-block rounded-full bg-white px-7 py-3 text-sm font-medium text-rose transition-colors hover:bg-forest hover:text-white"
          >
            {finalCta.cta.label}
          </Link>
        </div>
      </section>
    </>
  );
}
