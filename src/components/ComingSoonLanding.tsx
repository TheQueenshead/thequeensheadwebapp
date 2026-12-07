import Link from "next/link";
import { HoursBoard, Photo, Section, SectionHead, TimberBand } from "@/components/ui";
import StoryVideo from "@/components/StoryVideo";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { site } from "@/data/site";

/** Homepage while site.comingSoon.home is true: drinks now, food soon. */
export default function ComingSoonLanding() {
  return (
    <>
      {/* ---------- HERO: the painted sign ---------- */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_40%,rgba(232,201,153,0.16),transparent_60%)]"
        />
        <div className="container-site grid items-center gap-10 py-14 md:grid-cols-[1.15fr_1fr] md:gap-14 md:py-20">
          <div className="hero-in">
            <h1 className="max-w-[14ch] text-balance text-5xl leading-[1.02] text-white md:text-[4.25rem]">
              The bar is open. Food is coming soon.
            </h1>
            <p className="mt-6 max-w-[48ch] text-pretty text-lg text-white/85">
              Pull up a stool for a well-kept pint, a glass of wine or something by the
              fire. Our kitchen is getting ready for a new seasonal menu, and we&rsquo;ll
              let you know the moment food is on.
            </p>
            <dl className="mt-7 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-sm)] border border-white/15 bg-white/15 text-sm">
              {site.openingHours.map((h) => (
                <div key={h.label} className="bg-ink px-4 py-3">
                  <dt className="text-white/65">{h.label}</dt>
                  <dd className="mt-0.5 font-semibold text-gold">{h.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#visit" className="btn btn-gold">
                Plan your visit
              </a>
              <Link href="/private-dining" className="btn btn-outline-light">
                Private hire
              </Link>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-[420px] md:max-w-none">
            <div className="relative aspect-[540/484] overflow-hidden rounded-[var(--radius-sm)] ring-1 ring-gold/40 ring-offset-8 ring-offset-ink">
              <Photo id="pubSign" sizes="(max-width: 768px) 90vw, 45vw" priority className="hero-photo" />
            </div>
            <figcaption className="mt-5 text-sm text-white/65">
              The sign on the High Street, {site.address.town}.
            </figcaption>
          </figure>
        </div>
      </section>
      <TimberBand />

      {/* ---------- VISIT: the hours board ---------- */}
      <Section tone="cream" id="visit" className="scroll-mt-20">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-16">
          <HoursBoard className="reveal" />

          <div>
            <SectionHead
              title="Come in for a drink"
              lede="A well-kept bar and the same warm welcome the Queen’s Head has offered for centuries."
            />
            <div className="reveal grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <address className="not-italic text-body">
                  <strong className="text-ink">{site.name}</strong>
                  <br />
                  {site.address.line1}, {site.address.town}
                  <br />
                  {site.address.county} {site.address.postcode}
                </address>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={site.map.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Get directions
                    <span className="sr-only"> (opens Google Maps in a new tab)</span>
                  </a>
                  <Link href="/book" className="btn btn-outline">
                    Book a table
                  </Link>
                </div>
              </div>
              <div className="relative aspect-[540/484] w-full overflow-hidden rounded-[var(--radius-md)] shadow-soft sm:w-56">
                <Photo id="handpump" sizes="(max-width: 640px) 90vw, 224px" />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ---------- THE BUILDING ---------- */}
      <Section tone="white">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="reveal relative aspect-[540/484] overflow-hidden rounded-[var(--radius-md)] shadow-lift">
            <Photo id="fire" sizes="(max-width: 1024px) 100vw, 45vw" />
          </div>
          <div>
            <SectionHead
              title="A listed inn on the village High Street"
              lede="Timber-framed, Grade II listed and part of Littlebury since the 14th century, a mile from Audley End House."
            />
            <dl className="reveal grid gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x-[6px] sm:divide-oak">
              {[
                { k: "Grade II", v: "Listed since 1967" },
                { k: "Timber-framed", v: "Plastered, with 18th-century features outside" },
                { k: "The B1383", v: "On the High Street, Littlebury" },
              ].map((f) => (
                <div key={f.k} className="sm:px-5 sm:first:pl-0 sm:last:pr-0">
                  <dt className="font-display text-xl whitespace-nowrap text-wine">{f.k}</dt>
                  <dd className="mt-1 text-sm text-muted">{f.v}</dd>
                </div>
              ))}
            </dl>
            <Link href="/about" className="btn btn-outline mt-9">
              Our story and the local area
            </Link>
          </div>
        </div>
      </Section>

      {/* ---------- FILM ---------- */}
      <Section tone="ink">
        <SectionHead
          title="Come and see for yourself"
          lede="Behind the bar and around the village, the Queen’s Head as our regulars know it."
          center
          light
        />
        <div className="reveal">
          <StoryVideo />
        </div>
      </Section>

      {/* ---------- PRIVATE HIRE ---------- */}
      <Section tone="cream">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="order-2 lg:order-1">
            <SectionHead
              title="Private hire, seven days a week"
              lede="Birthdays, christenings, wakes, company dinners and family get-togethers. Tell us what you have in mind and we’ll look after the rest."
            />
            <Link href="/private-dining" className="btn btn-primary">
              Plan a private event
            </Link>
          </div>
          <div className="reveal relative order-1 aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] shadow-lift lg:order-2">
            <Photo id="candlelitParty" sizes="(max-width: 1024px) 100vw, 45vw" />
          </div>
        </div>
      </Section>

      {/* ---------- FOOD SOON + NEWSLETTER ---------- */}
      <Section tone="white" id="notify" className="scroll-mt-20">
        <div className="mx-auto max-w-2xl">
          <SectionHead
            title="We’ll tell you when food is on"
            lede="We’re putting the finishing touches to the kitchen and a new seasonal menu, with full allergen information. Join the newsletter for the menu launch, opening night and the odd bit of village news."
            center
          />
          <NewsletterForm />
        </div>
      </Section>
    </>
  );
}
