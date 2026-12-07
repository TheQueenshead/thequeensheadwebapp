import type { Metadata } from "next";
import { PageHero, Section, SectionHead, Notice, CTABand, FormPanel } from "@/components/ui";
import EnquiryForm from "@/components/forms/EnquiryForm";
import BookingComLink from "@/components/BookingComLink";
import { rooms, roomsInfo } from "@/data/rooms";
import { site } from "@/data/site";

export const metadata: Metadata = site.comingSoon.rooms
  ? {
      title: "Rooms: Stay at the Inn",
      description:
        "Bedrooms above a 14th-century pub in Littlebury, near Saffron Walden and Audley End. See our rooms and rates, or send us an availability enquiry.",
    }
  : {
      title: "Rooms: Stay at the Inn",
      description:
        "Six characterful bedrooms above a 14th-century pub in Littlebury, near Saffron Walden and Audley End. Breakfast included, dogs welcome, free parking. Check availability.",
    };

export default function RoomsPage() {
  return site.comingSoon.rooms ? <RoomsComingSoon /> : <FullRooms />;
}

/** Shown while site.comingSoon.rooms is true — rooms are shown on Booking.com */
function RoomsComingSoon() {
  const hasListing = Boolean(site.bookingComUrl);
  return (
    <>
      <PageHero
        title="Rooms above the pub"
        lede="Six bedrooms upstairs at a 14th-century inn. Our room pages are coming soon; until then, send us your dates and we’ll tell you what’s free."
      >
        <a href="#enquire" className="btn btn-gold">
          Check availability
        </a>
        <BookingComLink className="btn btn-outline-light" label="See the rooms on Booking.com" />
      </PageHero>

      <RoomEnquiry
        intro={
          <>
            <SectionHead
              title="Ask us about a stay"
              lede={
                hasListing
                  ? "Photos, rates and live availability for every room are on Booking.com. If you’d rather book direct, send us your dates and we’ll reply with what’s free."
                  : "We’ll reply with availability, rates and how to confirm, usually within a few hours."
              }
            />
            <dl className="divide-y divide-dashed divide-black/15 border-y border-dashed border-black/15">
              {[
                { k: "Where", v: `Upstairs at the inn, on the High Street in ${site.address.town}.` },
                { k: "Nearby", v: "A mile from Audley End House and a mile and a half from Saffron Walden." },
                { k: "Downstairs", v: "The bar is open to everyone Wednesday to Saturday from 6pm." },
              ].map((x) => (
                <div key={x.k} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-6">
                  <dt className="font-display text-lg text-wine">{x.k}</dt>
                  <dd className="text-body">{x.v}</dd>
                </div>
              ))}
            </dl>
            {site.phone && (
              <a href={site.phoneHref} className="btn btn-outline mt-8">
                Call {site.phone}
              </a>
            )}
          </>
        }
      />

      <CTABand
        title="Make a night of it"
        text={
          site.comingSoon.menu
            ? "A drink by the fire downstairs and no taxi home. The bar is open Wednesday to Saturday from 6pm."
            : "Dinner downstairs, a nightcap by the fire and no taxi home. Book a table for the evening of your stay."
        }
        primary={{ href: "/book", label: "Book a table" }}
        secondary={{ href: "/events", label: "What’s on" }}
      />
    </>
  );
}

/** Full room list, text-led: each room reads like an entry in an old inn's register */
function FullRooms() {
  return (
    <>
      <PageHero
        title="Six rooms, seven centuries of sleep"
        lede="Oak beams, deep mattresses and a proper breakfast in the morning. Every room is different; all of them are quiet."
      >
        <a href="#enquire" className="btn btn-gold">
          Check availability
        </a>
      </PageHero>

      <Section tone="cream">
        <dl className="reveal mb-14 grid gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x-[6px] sm:divide-oak">
          {[
            { k: "Check-in", v: roomsInfo.checkIn },
            { k: "Check-out", v: roomsInfo.checkOut },
            { k: "Breakfast", v: "Included" },
          ].map((x) => (
            <div key={x.k} className="sm:px-6 sm:first:pl-0">
              <dt className="text-sm text-muted">{x.k}</dt>
              <dd className="font-display text-2xl text-ink">{x.v}</dd>
            </div>
          ))}
        </dl>

        <ol className="border-t-[6px] border-oak">
          {rooms.map((r) => (
            <li
              key={r.slug}
              id={r.slug}
              className="reveal grid scroll-mt-28 gap-6 border-b border-dashed border-black/15 py-10 lg:grid-cols-[1fr_1.4fr_auto] lg:gap-12"
            >
              <div>
                <h2 className="text-3xl">{r.name}</h2>
                <p className="mt-2 font-display text-xl text-wine">
                  from £{r.from} <span className="text-base text-muted">per night</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {r.dogFriendly && <span className="tag">Dog friendly</span>}
                  {r.accessible && <span className="tag">Step-free access</span>}
                </div>
              </div>
              <div>
                <p className="text-body">{r.desc}</p>
                <p className="mt-4 text-sm text-muted">
                  {r.bed} · sleeps {r.sleeps} · {r.size}
                </p>
                <p className="mt-2 text-sm text-body">{r.features.join(" · ")}</p>
              </div>
              <div className="lg:pt-1">
                <a href="#enquire" className="btn btn-outline btn-sm">
                  Enquire
                </a>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <SectionHead title="The small print, kept small" lede={roomsInfo.breakfast} />
          <ul className="divide-y divide-dashed divide-black/15 border-y border-dashed border-black/15">
            {roomsInfo.policies.map((p) => (
              <li key={p} className="py-3 text-body">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <RoomEnquiry roomNames={rooms.map((r) => r.name)} />

      <CTABand
        title="Make a night of it"
        text={
          site.comingSoon.menu
            ? "A drink by the fire downstairs and no taxi home. The bar is open Wednesday to Saturday from 6pm."
            : "Dinner downstairs, a nightcap by the fire and no taxi home. Book a table for the evening of your stay."
        }
        primary={{ href: "/book", label: "Book a table" }}
        secondary={{ href: "/events", label: "What’s on" }}
      />
    </>
  );
}

/** Direct availability enquiry — pass roomNames to offer a room choice */
function RoomEnquiry({ roomNames, intro }: { roomNames?: string[]; intro?: React.ReactNode }) {
  return (
    <Section tone="cream" id="enquire" className="scroll-mt-20">
      <div className={intro ? "grid items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16" : "mx-auto max-w-3xl"}>
        {intro ? (
          <div>{intro}</div>
        ) : (
          <SectionHead
            title="Check availability"
            lede="Tell us when you’d like to come and which room you have in mind. We’ll reply with availability and how to confirm your booking, usually within a few hours."
            center
          />
        )}
        <FormPanel>
          <EnquiryForm
            type="room"
            submitLabel="Send availability enquiry"
            fields={[
              { name: "checkIn", label: "Check-in date", type: "date", required: true, half: true, notBeforeToday: true },
              { name: "checkOut", label: "Check-out date", type: "date", required: true, half: true, notBeforeToday: true },
              ...(roomNames
                ? [{ name: "room", label: "Preferred room", type: "select" as const, half: true, options: ["Any room", ...roomNames] }]
                : []),
              { name: "adults", label: "Adults", type: "number", min: 1, max: 12, required: true, half: true },
              { name: "requests", label: "Anything else we should know?", type: "textarea", placeholder: "Special occasion, dogs, late arrival…" },
            ]}
            note={
              <Notice>
                This is an availability enquiry rather than an instant booking. Nothing is
                reserved until you hear from us.
              </Notice>
            }
            successTitle="Thanks, we’ll check the diary"
            successBody="We’ll email you shortly with availability and how to confirm your stay."
          />
        </FormPanel>
      </div>
    </Section>
  );
}
