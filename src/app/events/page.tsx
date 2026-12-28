import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero, Photo, Section, SectionHead, Card, FormPanel } from "@/components/ui";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { events, recurring } from "@/data/events";
import { upcoming, groupByMonth, eventDateParts } from "@/lib/events";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Events & What’s On",
  description:
    "Events at The Queen’s Head, Littlebury. See what’s coming up and sign up to our newsletter to hear about new events first.",
};

// Re-render every hour so past dates disappear without a redeploy
export const revalidate = 3600;

export default function EventsPage() {
  const list = upcoming(events);
  const months = groupByMonth(list);

  return (
    <>
      <PageHero
        title="Events at the Queen’s Head"
        lede="What’s coming up at the pub. Join the newsletter to hear about new events first."
        image="liveMusic"
      >
        <a href="#newsletter" className="btn btn-gold">
          Get event news first
        </a>
      </PageHero>

      {/* Regulars */}
      {recurring.length > 0 && (
        <Section tone="white" className="!py-12">
          <div className="reveal-stagger grid gap-4 md:grid-cols-4">
            {recurring.map((r) => (
              <Card key={r.title}>
                <p className="text-xs font-semibold uppercase tracking-wider text-wine">{r.day}</p>
                <h2 className="mt-1 text-xl">{r.title}</h2>
                <p className="mt-1 text-sm text-muted">{r.desc}</p>
              </Card>
            ))}
          </div>
        </Section>
      )}

      {/* Empty diary: one section — why to drop in anyway, and the sign-up */}
      {months.length === 0 && (
        <Section tone="cream" id="newsletter" className="scroll-mt-20">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <SectionHead
                title="Nothing in the diary just now"
                lede="New events go on Instagram and to the newsletter first. In the meantime there’s always a reason to drop in."
              />
              <dl className="divide-y divide-dashed divide-black/15 border-y border-dashed border-black/15">
                {site.openingHours.map((h) => (
                  <div key={h.label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                    <dt className="font-display text-lg text-wine">{h.label}</dt>
                    <dd className="text-body">{h.value}</dd>
                  </div>
                ))}
              </dl>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-8">
                Follow on Instagram
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
            <FormPanel
              title="Get event news first"
              lede="We’ll email you when new events are announced, roughly once a month, never more."
            >
              <NewsletterForm />
            </FormPanel>
          </div>
        </Section>
      )}

      {/* Calendar */}
      {months.length > 0 && (
      <Section tone="cream">
        <SectionHead title="Coming up" />
        <div className="space-y-14">
          {months.map(([month, evs]) => (
            <div key={month}>
              <h3 className="mb-6 font-display text-2xl text-wine">{month}</h3>
              <ol className="reveal-stagger space-y-8 border-t border-wine pt-8">
                {evs.map((e) => {
                  const d = eventDateParts(e.date);
                  return (
                    <li
                      key={e.slug}
                      id={e.slug}
                      className={`grid scroll-mt-28 gap-5 border-b border-dashed border-black/20 pb-8 md:gap-8 ${e.poster || e.image ? "md:grid-cols-[96px_200px_1fr]" : "md:grid-cols-[96px_1fr]"}`}
                    >
                      <time
                        dateTime={e.date}
                        className="flex flex-row items-center justify-center gap-2 self-start rounded-[var(--radius-sm)] bg-wine p-4 font-display text-white md:flex-col md:gap-0"
                      >
                        <span className="text-4xl font-bold leading-none">{d.day}</span>
                        <span className="text-xs uppercase tracking-widest">{d.mon}</span>
                        <span className="text-xs text-white md:mt-1">{d.weekday.slice(0, 3)}</span>
                      </time>
                      {e.poster ? (
                        <a
                          href={e.poster}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative block aspect-[2/3] max-w-[200px] overflow-hidden rounded-[var(--radius-sm)] bg-white md:max-w-none"
                          aria-label={`View the full poster for ${e.title}`}
                        >
                          <Image src={e.poster} alt={e.posterAlt ?? `Poster for ${e.title}`} fill sizes="220px" className="object-contain" />
                        </a>
                      ) : e.image && (
                        <div className="relative hidden aspect-[2/3] overflow-hidden rounded-[var(--radius-sm)] md:block">
                          <Photo id={e.image} sizes="220px" />
                        </div>
                      )}
                      <div className="flex flex-col">
                        <h4 className="text-2xl">{e.title}</h4>
                        <p className="mt-1 text-sm font-semibold text-wine">
                          {d.weekday} · {e.time}
                          {e.price ? ` · ${e.price}` : ""}
                        </p>
                        <p className="mt-3 flex-1 text-body">{e.desc}</p>
                        {e.bookVia && (
                          <p className="mt-4">
                            <a href={e.bookVia.href} className="btn btn-outline btn-sm">{e.bookVia.label}</a>
                          </p>
                        )}
                        {e.bookable && (
                          <div className="mt-4">
                            <Link href={`/book?event=${e.slug}`} className="btn btn-outline btn-sm">
                              Book for this event
                            </Link>
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </Section>
      )}

      {/* Newsletter */}
      {months.length > 0 && (
      <Section tone="ink" id="newsletter">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHead
              title="Be the first to know"
              lede="Join the list and we’ll email you when new events are announced, roughly once a month, never more."
              light
            />
          </div>
          <div className="form-panel text-body">
            <NewsletterForm />
          </div>
        </div>
      </Section>
      )}
    </>
  );
}
