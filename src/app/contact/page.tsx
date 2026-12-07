import type { Metadata } from "next";
import { PageHero, Section, CTABand, HoursBoard, FormPanel } from "@/components/ui";
import EnquiryForm from "@/components/forms/EnquiryForm";
import MapEmbed from "@/components/MapEmbed";
import { SocialLinks } from "@/components/SocialLinks";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description:
    "Find The Queen’s Head in Littlebury, near Saffron Walden. Address, opening hours, map, directions and how to get in touch.",
};

export default function ContactPage() {
  const waText = encodeURIComponent("Hello, I’d like to make an enquiry at The Queen’s Head.");
  return (
    <>
      <PageHero
        title="Say hello"
        lede="Send us a message, or drop in when the bar is open. We’re a small team, so if we don’t reply straight away we’re probably pulling a pint. We’ll get back to you soon."
        image="pubSign"
        caption="The sign on the High Street, Littlebury."
      />

      {/* Where we are: address and getting here, beside the map */}
      <Section tone="cream">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <h2 className="text-3xl md:text-[2.6rem]">Find us</h2>
            <address className="mt-5 font-display text-2xl not-italic leading-snug text-ink">
              {site.address.line1}, {site.address.town}
              <br />
              {site.address.county} {site.address.postcode}
            </address>
            <a href={site.map.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6">
              Get directions
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
            <dl className="mt-10 divide-y divide-dashed divide-black/15 border-y border-dashed border-black/15">
              <div className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
                <dt className="font-display text-lg text-wine">By car</dt>
                <dd className="text-body">On the High Street (B1383), a mile and a half north-west of Saffron Walden. The M11 (junction 9) is about three miles away.</dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
                <dt className="font-display text-lg text-wine">By train</dt>
                <dd className="text-body">Audley End station has direct trains from London Liverpool Street (from about 55 minutes) and Cambridge (about 20 minutes). It&rsquo;s about two miles from us, a short taxi ride or a 45-minute walk.</dd>
              </div>
            </dl>
          </div>
          <MapEmbed className="lg:sticky lg:top-28" />
        </div>
      </Section>

      {/* Talk to us: hours board beside the message form */}
      <Section tone="white">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-16">
          <div className="space-y-10">
            <HoursBoard />
            <div>
              <h2 className="text-2xl">Other ways to reach us</h2>
              <dl className="mt-4 divide-y divide-dashed divide-black/15 border-y border-dashed border-black/15 [&>div]:sm:!grid-cols-[5.5rem_1fr]">
                {site.phone && (
                  <div className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
                    <dt className="font-display text-lg text-wine">Phone</dt>
                    <dd><a href={site.phoneHref} className="font-semibold text-ink">{site.phone}</a></dd>
                  </div>
                )}
                <div className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
                  <dt className="font-display text-lg text-wine">Email</dt>
                  <dd><a href={`mailto:${site.email}`} className="font-semibold text-ink [overflow-wrap:anywhere]">{site.email}</a></dd>
                </div>
                {site.whatsapp && (
                  <div className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
                    <dt className="font-display text-lg text-wine">WhatsApp</dt>
                    <dd>
                      <a href={`https://wa.me/${site.whatsapp}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink">
                        Chat with us on WhatsApp
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
              <SocialLinks dark className="mt-5" />
              <p className="mt-4 text-sm text-muted">Hours may change over Christmas, so check Instagram before you set off.</p>
            </div>
          </div>

          <FormPanel title="Send us a message" lede="We’ll reply as soon as we can, usually within a day.">
            <EnquiryForm
              type="contact"
              submitLabel="Send message"
              fields={[
                { name: "subject", label: "What’s it about?", type: "select", required: true, options: ["General question", "Feedback", "Lost property", "Supplier / trade", "Press", "Something else"] },
                { name: "message", label: "Your message", type: "textarea", required: true },
              ]}
              successTitle="Message sent, thank you"
              successBody="We’ll reply as soon as we can, usually within a day."
            />
          </FormPanel>
        </div>
      </Section>

      <CTABand
        title="Ready when you are"
        text="Just want a table? Send a booking request and we’ll confirm it."
        primary={{ href: "/book", label: "Book a table" }}
        secondary={{ href: "/events", label: "What’s on" }}
      />

    </>
  );
}
