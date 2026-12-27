import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Photo, Section, SectionHead, Card, CTABand } from "@/components/ui";
import Guidebook from "@/components/Guidebook";
import { attractions, walks } from "@/data/local";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About & Local Area",
  description:
    "The Queen’s Head is a Grade II listed village inn in Littlebury, a mile from Audley End House. Things to do nearby, from Saffron Walden to IWM Duxford, and walks from the village.",
};

/** Historic England's official record of the building */
const LISTING_URL = "https://historicengland.org.uk/listing/the-list/list-entry/1278172";

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="A listed inn on the village High Street"
        lede="The Queen’s Head is a timber-framed, Grade II listed inn in the heart of Littlebury, a mile from Audley End House and a mile and a half from Saffron Walden."
        image="pubSign"
      />

      <Section tone="cream">
        <div className="grid items-start gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-4xl md:text-[3.4rem]">The village pub, with rooms upstairs</h2>
            <p className="mt-8 border-l-0 font-display text-2xl leading-snug text-ink md:text-[1.9rem]">
              We believe a pub should be the living room of its village, somewhere for a
              pint after work, a family celebration, a quiet evening for two,
              or a bed for the night after a day out at Audley End.
            </p>
            <div className="mt-8 border-t border-wine pt-6">
            <p className="mt-4">
              {site.comingSoon.menu ? (
                <>
                  Inside you&rsquo;ll find old beams and plenty of character, a well-kept bar,
                  and bedrooms upstairs for anyone who wants to make a night of it. Our kitchen
                  is getting ready for a new menu, so for now we&rsquo;re serving drinks only.
                </>
              ) : (
                <>
                  Inside you&rsquo;ll find old beams and plenty of character, with Spanish tapas,
                  Mediterranean dishes and British pub classics on the menu, and bedrooms upstairs
                  for anyone who wants to make a night of it.
                </>
              )}
            </p>
            <p className="mt-4">
              We&rsquo;re open to everyone Wednesday to Saturday from 6pm, and seven days a week
              for private bookings.
            </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book" className="btn btn-primary">
                Book a table
              </Link>
              <Link href="/private-dining" className="btn btn-outline">
                Private hire
              </Link>
            </div>
          </div>
          <div className="reveal relative aspect-[4/5] overflow-hidden rounded-[var(--radius-sm)] ring-1 ring-oak/30 ring-offset-8 ring-offset-cream lg:mt-24">
            <Photo id="friendsToast" sizes="(max-width: 1024px) 100vw, 40vw" />
          </div>
        </div>
      </Section>

      {/* The building — facts from the official listing */}
      <Section tone="ink">
        <SectionHead title="Part of Littlebury’s history" center light />
        <ul className="reveal-stagger mx-auto grid max-w-4xl gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-gold/30">
          {[
            { k: "Grade II", v: "Listed as a building of special architectural and historic interest since 1967." },
            { k: "Timber-framed", v: "A timber-framed and plastered building, with 18th-century features on the outside." },
            { k: "Littlebury", v: "It stands on the village High Street (the B1383), a mile from Audley End House." },
          ].map((f) => (
            <li key={f.k} className="text-center md:px-8">
              <p className="font-display text-3xl text-gold">{f.k}</p>
              <p className="mt-2 text-pretty text-white">{f.v}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center">
          <a href={LISTING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
            Read the Historic England listing
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </Section>

      {/* Local area */}
      <Section tone="white" id="local-area">
        <SectionHead
          title="Things to see and do nearby"
          lede="Audley End is on our doorstep and Saffron Walden is just down the road, with Duxford, Thaxted and Cambridge all within easy reach."
        />
        <ul className="reveal-stagger grid gap-x-12 gap-y-10 md:grid-cols-2">
          {attractions.map((a) => (
            <li key={a.name} className="flex flex-col border-t border-wine pt-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-xl">{a.name}</h3>
                <span className="shrink-0 text-sm font-semibold text-wine">{a.distance}</span>
              </div>
              <p className="mt-2 flex-1 text-sm text-body">{a.desc}</p>
              <a href={a.url} data-place={a.name} aria-haspopup="dialog" className="mt-3 self-start py-1 text-sm font-semibold text-wine underline decoration-1 underline-offset-4">
                Map and details<span className="sr-only"> for {a.name}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted">
          Distances are approximate, from the pub. Opening times change with the seasons, so
          please check before you set off.
        </p>
      </Section>

      {/* Walks */}
      <Section tone="cream" id="walks">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHead
              title="Walks around Littlebury"
              lede="Rolling farmland, quiet lanes and the Icknield Way close by. Here are a few published routes to get you started."
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] shadow-lift">
              <Photo id="countryside" sizes="(max-width: 1024px) 100vw, 40vw" />
            </div>
          </div>
          <div className="reveal-stagger grid gap-5 sm:grid-cols-2">
            {walks.map((w) => (
              <Card key={w.name} className="flex flex-col">
                <h3 className="text-xl">{w.name}</h3>
                {w.distance && <p className="mt-1 text-sm font-semibold text-wine">{w.distance}</p>}
                <p className="mt-3 flex-1 text-sm text-body">{w.desc}</p>
                {w.embed ? (
                  <a href={w.url} data-place={w.name} aria-haspopup="dialog" className="mt-4 text-sm font-semibold text-wine underline decoration-1 underline-offset-4">
                    See the route
                  </a>
                ) : (
                  <a href={w.url} target="_blank" rel="noopener noreferrer" className="mt-4 text-sm font-semibold text-wine underline decoration-1 underline-offset-4">
                    Route on {w.source}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </Card>
            ))}
          </div>
        </div>
        <p className="mt-10 text-sm text-muted">
          Please check the weather and footpath conditions before setting out, and follow the
          Countryside Code.
        </p>
      </Section>

      <CTABand
        title="Make a day of it"
        text={
          site.comingSoon.menu
            ? "Explore Audley End and Saffron Walden, then come back to us for a drink by the fire."
            : "Explore Audley End and Saffron Walden, then come back to us for something to eat and drink."
        }
        primary={{ href: "/book", label: "Book a table" }}
        secondary={{ href: "/rooms", label: "Stay the night" }}
      />
      <Guidebook places={[...attractions, ...walks.filter((w) => w.embed)]} />
    </>
  );
}
