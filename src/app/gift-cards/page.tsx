import type { Metadata } from "next";
import { PageHero, Section, SectionHead, Notice, CTABand, FormPanel } from "@/components/ui";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Gift Cards",
  description:
    "Give the gift of a meal, a drink or a night away at The Queen’s Head, Littlebury. Enquire about gift cards.",
};


export default function GiftCardsPage() {
  return (
    <>
      <PageHero
        title="Give someone a night at the pub"
        lede={
          site.comingSoon.menu
            ? "A Queen’s Head gift card is a lovely way to treat someone to an evening at the bar, a meal once our kitchen opens, or a night in one of our rooms. Tell us what you have in mind and we’ll get back to you."
            : "A Queen’s Head gift card is a lovely way to treat someone to dinner, drinks or a night in one of our rooms. Tell us what you have in mind and we’ll get back to you."
        }
        image="giftCard"
      >
        <a href="#enquire" className="btn btn-gold">
          Ask about a gift card
        </a>
      </PageHero>

      <Section tone="cream" id="enquire" className="scroll-mt-20">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHead title="How it works" />
            <ol className="reveal border-t border-wine">
              {[
                ["Tell us what you have in mind", "Let us know the amount you’re thinking of and who it’s for."],
                ["We get in touch", "We’ll reply by email or phone to talk it through."],
                ["You decide", "It’s only an enquiry, not an order, so there’s no commitment."],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-dashed border-black/15 py-5">
                  <span className="font-display text-4xl leading-none text-wine" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-display text-xl text-ink">{t}</p>
                    <p className="mt-1 text-body">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-muted">
              Prefer email? Write to{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-wine underline">
                {site.email}
              </a>
              .
            </p>
          </div>

          <FormPanel title="Ask about a gift card" lede="Send us an enquiry and we’ll get back to you.">
            <EnquiryForm
              type="gift-card"
              submitLabel="Send gift card enquiry"
              fields={[
                { name: "amount", label: "Amount you have in mind (£)", type: "number", min: 1, required: true, half: true, placeholder: "100" },
                { name: "recipient", label: "Recipient’s name (optional)" },
                { name: "message", label: "Anything else we should know? (optional)", type: "textarea", placeholder: "It’s for my mum’s birthday in March" },
              ]}
              note={
                <Notice>
                  This is an enquiry only. Sending it doesn&rsquo;t place an order.
                </Notice>
              }
              successTitle="Thanks, we’ll be in touch"
              successBody="We’ve got your gift card enquiry and we’ll reply by email or phone."
            />
          </FormPanel>
        </div>
      </Section>

      <CTABand
        title="Not sure what to give?"
        text={
          site.comingSoon.menu
            ? "An evening by the fire, or a night in one of our rooms? Get in touch and we’ll help you decide."
            : "Dinner for two, an evening with friends or a night in one of our rooms, have a look and we’ll help you decide."
        }
        primary={site.comingSoon.menu ? { href: "/contact", label: "Ask us" } : { href: "/menu", label: "See the menu" }}
        secondary={{ href: "/rooms", label: "See the rooms" }}
      />

    </>
  );
}
