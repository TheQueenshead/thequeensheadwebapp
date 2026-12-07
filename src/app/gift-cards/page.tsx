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
            ? "A Queen’s Head gift card is a lovely way to treat someone to an evening at the bar, a meal once our kitchen opens, or a night in one of our rooms. Tell us what you have in mind and we’ll arrange it."
            : "A Queen’s Head gift card is a lovely way to treat someone to dinner, drinks or a night in one of our rooms. Tell us what you have in mind and we’ll arrange it."
        }
        image="giftCard"
      >
        <a href="#enquire" className="btn btn-gold">
          Order a gift card
        </a>
      </PageHero>

      <Section tone="cream" id="enquire" className="scroll-mt-20">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHead title="How it works" />
            <ol className="reveal border-t-[3px] border-oak">
              {[
                ["Tell us the amount", "Let us know the value you’d like and who it’s for."],
                ["We get in touch", "We’ll confirm and take payment over the phone or by bank transfer."],
                ["Choose delivery", "Collect the card from the bar, or we can post it to you or straight to the lucky recipient."],
                ["They enjoy it", "We’ll explain exactly what it can be used for and how long it’s valid when we confirm your order."],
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
              We don&rsquo;t take card details through the website. Questions? Email{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-wine underline">
                {site.email}
              </a>
              .
            </p>
          </div>

          <FormPanel title="Order a gift card" lede="We’ll be in touch to arrange payment and delivery.">
            <EnquiryForm
              type="gift-card"
              submitLabel="Send gift card enquiry"
              fields={[
                { name: "amount", label: "Gift card value (£)", type: "number", min: 1, required: true, half: true, placeholder: "100" },
                { name: "recipient", label: "Recipient’s name (optional)", half: true },
                { name: "delivery", label: "Delivery preference", type: "select", required: true, options: ["Collect from the bar", "Post to me", "Post directly to the recipient"] },
                { name: "message", label: "Message for the card (optional)", type: "textarea", placeholder: "Happy birthday, Mum!" },
              ]}
              note={
                <Notice>
                  Gift cards are paid for over the phone or by bank transfer once we&rsquo;ve
                  confirmed your order.
                </Notice>
              }
              successTitle="Thanks, we’ll be in touch"
              successBody="We’ll call or email to arrange payment and get your gift card on its way."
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
