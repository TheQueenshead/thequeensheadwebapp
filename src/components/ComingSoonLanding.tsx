import Link from "next/link";
import { Photo, Section, SectionHead } from "@/components/ui";
import StoryVideo from "@/components/StoryVideo";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { site } from "@/data/site";

/** Homepage while site.comingSoon.home is true: drinks now, food soon. */
export default function ComingSoonLanding() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative isolate flex min-h-[80svh] items-end overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 -z-10">
          <Photo id="barInterior" sizes="100vw" priority className="hero-photo" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 to-black/30" />
        <div className="hero-in container-site w-full pb-16 pt-32 md:pb-24">
          <p className="eyebrow !text-gold mb-4">Littlebury · Saffron Walden · Essex</p>
          <h1 className="max-w-[15ch] text-5xl leading-[1.02] text-white md:text-7xl">
            The bar is open. Food is coming soon.
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg text-white/85 md:text-xl">
            Pull up a stool for a well-kept pint, a glass of wine or something by the
            fire. Our kitchen is getting ready for a new seasonal menu, and we&rsquo;ll
            let you know the moment food is on.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#notify" className="btn btn-gold">
              Tell me when food&rsquo;s on
            </a>
            <a
              href={site.map.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
            >
              Get directions
            </a>
          </div>
        </div>
      </section>

      {/* ---------- NOW / NEXT ---------- */}
      <Section tone="cream">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-[var(--radius-md)] bg-white shadow-soft">
            <div className="relative aspect-[16/9]">
              <Photo id="ale" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="p-7">
              <p className="eyebrow mb-2">Open now</p>
              <h2 className="text-2xl">Drinks at the bar</h2>
              <p className="mt-3 text-body">
                A well-kept bar and the same warm welcome the Queen&rsquo;s
                Head has offered for centuries.
              </p>
              <dl className="mt-5 space-y-2 text-sm">
                {site.openingHours.map((h) => (
                  <div
                    key={h.label}
                    className="flex justify-between gap-4 border-b border-dashed border-black/10 pb-2"
                  >
                    <dt className="font-semibold text-ink">{h.label}</dt>
                    <dd className="text-right text-muted">{h.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="overflow-hidden rounded-[var(--radius-md)] bg-white shadow-soft">
            <div className="relative aspect-[16/9]">
              <Photo id="chef" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="p-7">
              <p className="eyebrow mb-2">Coming soon</p>
              <h2 className="text-2xl">A new seasonal menu</h2>
              <p className="mt-3 text-body">
                We&rsquo;re putting the finishing touches to the kitchen and the menu.
                We&rsquo;re not serving food yet, so please eat before you visit for now.
              </p>
              <p className="mt-4 text-sm text-muted">
                Full allergen information will be published with the menu.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ---------- VIDEO ---------- */}
      <Section tone="ink">
        <SectionHead
          eyebrow="Our story on film"
          title="Come and see for yourself"
          lede="Behind the bar and around the village, the Queen's Head as our regulars know it."
          center
          light
        />
        <div className="reveal">
          <StoryVideo />
        </div>
      </Section>

      {/* ---------- NOTIFY ---------- */}
      <Section tone="white" id="notify">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3">Be the first to know</p>
          <h2 className="gold-rule text-3xl md:text-[2.5rem]">
            We&rsquo;ll tell you when food is on
          </h2>
          <p className="mb-8 mt-5 text-body">
            Join our newsletter for the menu launch, opening night and the odd bit of
            village news. No spam, unsubscribe any time.
          </p>
          <div className="text-left">
            <NewsletterForm />
          </div>
        </div>
      </Section>

      {/* ---------- FOOTER NOTE ---------- */}
      <Section tone="cream" className="!py-12">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <address className="not-italic text-body">
            <strong className="text-ink">{site.legalName}</strong>
            <br />
            {site.address.line1}, {site.address.town}, {site.address.postcode}
          </address>
          <div className="flex flex-wrap gap-3">
            <Link href="/rooms" className="btn btn-outline">
              Our rooms
            </Link>
            <Link href="/private-dining" className="btn btn-primary">
              Private bookings
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
