import type { Metadata } from "next";
import { PageHero, Photo, Section, SectionHead, Notice, CTABand } from "@/components/ui";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { spaces, setMenus } from "@/data/spaces";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Private Hire",
  description:
    "Private hire seven days a week at The Queen’s Head, Littlebury: birthdays, christenings, wakes, company dinners and family get-togethers.",
};

export default function PrivateDiningPage() {
  const hire = site.privateHire;
  const kitchenClosed = site.comingSoon.menu;

  // Only confirmed facts are shown; empty settings in site.ts stay hidden
  const facts: { term: string; detail: string }[] = [
    { term: "When", detail: "Seven days a week, daytime or evening." },
    ...(hire.capacity ? [{ term: "Numbers", detail: hire.capacity }] : []),
    ...(hire.priceGuide ? [{ term: "Price guide", detail: hire.priceGuide }] : []),
    {
      term: "Food",
      detail:
        hire.catering ||
        (kitchenClosed
          ? "Our kitchen isn’t open yet. Tell us what you’d like for food and we’ll talk through the options for your date."
          : "We’ll put together food to suit your group, your budget and any dietary needs."),
    },
    { term: "Drinks", detail: "From our bar, arranged around your event." },
    {
      term: "Replies",
      detail: hire.replyWithin
        ? `Every enquiry is answered personally, within ${hire.replyWithin}.`
        : "Every enquiry is answered personally by the team.",
    },
  ];

  return (
    <>
      <PageHero
        title="Private hire, seven days a week"
        lede="Birthdays, christenings, wakes, company dinners and family get-togethers. Tell us what you have in mind and we’ll look after the rest."
        image="candlelitParty"
      >
        <a href="#enquire" className="btn btn-gold">
          Send an enquiry
        </a>
      </PageHero>

      {spaces.length > 0 && (
      <Section tone="cream">
        <SectionHead
          title={spaces.length === 1 ? "Our space" : "Ways to gather"}
          lede="Capacities are a guide. Tell us about your event and we’ll suggest the right space and layout."
        />
        <div className="reveal-stagger grid gap-8 md:grid-cols-2">
          {spaces.map((s) => (
            <article key={s.name} className="lift overflow-hidden rounded-[var(--radius-md)] bg-white shadow-soft">
              <div className="relative aspect-[16/9]">
                <Photo id={s.image} sizes="(max-width: 768px) 100vw, 50vw" />
                <div className="absolute left-4 top-4 flex gap-2">
                  <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-gold">
                    {s.seated} seated
                  </span>
                  {s.standing && (
                    <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-gold">
                      {s.standing} standing
                    </span>
                  )}
                </div>
              </div>
              <div className="p-7">
                <h3 className="text-2xl">{s.name}</h3>
                <p className="mt-2 text-body">{s.desc}</p>
                <dl className="mt-4 space-y-1.5 text-sm">
                  <div className="flex gap-2">
                    <dt className="font-semibold text-ink">Ideal for:</dt>
                    <dd className="text-muted">{s.ideal}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-semibold text-ink">Hire:</dt>
                    <dd className="text-muted">{s.hire}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </Section>
      )}

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] shadow-lift">
            <Photo id="friendsDinner" sizes="(max-width: 1024px) 100vw, 40vw" />
          </div>
          <div>
            <SectionHead
              title="How private hire works"
              lede="Whether it’s a celebration or a gathering after a funeral, we keep it simple and personal."
            />
            <dl className="reveal divide-y divide-dashed divide-black/15 border-y border-dashed border-black/15">
              {facts.map((f) => (
                <div key={f.term} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="font-display text-lg text-wine">{f.term}</dt>
                  <dd className="text-body">{f.detail}</dd>
                </div>
              ))}
            </dl>
            {setMenus.length > 0 && (
              <ul className="mt-8 divide-y divide-dashed divide-black/15">
                {setMenus.map((m) => (
                  <li key={m.name} className="flex items-baseline justify-between gap-6 py-4">
                    <div>
                      <p className="font-semibold text-ink">{m.name}</p>
                      <p className="text-sm text-muted">{m.desc}</p>
                    </div>
                    <p className="shrink-0 font-display text-lg text-wine">{m.price}</p>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-8">
              <h3 className="text-xl">Useful to tell us</h3>
              <p className="mt-2 text-body">
                Your date and a rough start time, how many people, the occasion, any food and
                drink ideas, and anything we can do to make the day easier, such as step-free
                access or a quiet corner.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="cream" id="enquire" className="scroll-mt-20">
        <div className="mx-auto max-w-3xl">
          <SectionHead
            title="Tell us about your event"
            lede="The more you can tell us, the better we can help. We’ll come back to you with availability and a quote."
            center
          />
          <div className="form-panel text-body">
            <EnquiryForm
              type="private-dining"
              submitLabel="Send private hire enquiry"
              fields={[
                { name: "date", label: "Preferred date", type: "date", required: true, half: true },
                { name: "guests", label: "Number of guests", type: "number", min: 2, max: 200, required: true, half: true },
                ...(spaces.length
                  ? [{ name: "space", label: "Space", type: "select" as const, half: true, options: ["Not sure, advise me", ...spaces.map((s) => s.name)] }]
                  : []),
                { name: "eventType", label: "Type of event", type: "select", half: true, options: ["Birthday", "Wedding / reception", "Anniversary", "Wake / celebration of life", "Christening", "Corporate dinner or meeting", "Christmas party", "Other"] },
                { name: "budget", label: "Rough budget (optional)", half: true, placeholder: "e.g. £40 per head" },
                { name: "requests", label: "Tell us more", type: "textarea", placeholder: "Timings, food and drink ideas, accommodation, anything else…" },
              ]}
              note={
                <Notice>
                  Your date is only held once we&rsquo;ve confirmed it with you.
                </Notice>
              }
            />
          </div>
        </div>
      </Section>
      <CTABand
        title="Something smaller in mind?"
        text={
          kitchenClosed
            ? "Not every occasion needs the whole pub. Join us for a drink Wednesday to Saturday from 6pm, or book a table."
            : "Not every occasion needs the whole pub. Book a table for dinner, or have a look at what the kitchen is cooking."
        }
        primary={{ href: "/book", label: "Book a table" }}
        secondary={kitchenClosed ? { href: "/contact", label: "Find us" } : { href: "/menu", label: "See the menu" }}
      />

    </>
  );
}
