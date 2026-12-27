import type { Metadata } from "next";
import { PageHero, Photo, Section, SectionHead, Card, Notice, CTABand, FormPanel } from "@/components/ui";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { vacancies, perks } from "@/data/careers";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Careers: Join the Team",
  description:
    "Jobs at The Queen’s Head, Littlebury, current vacancies and how to get in touch about working with us.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        title={site.comingSoon.menu ? "Join a small team in a very old pub" : "Come and work somewhere you’d choose to eat"}
        lede={
          site.comingSoon.menu
            ? "We’re a small, friendly team in a beautiful old building, running the bar and getting the kitchen ready to open. If that sounds like your kind of place, we’d like to hear from you."
            : "We’re a small, friendly team in a beautiful old building, cooking and serving food we’re proud of. If that sounds like your kind of place, we’d like to hear from you."
        }
        image="pints"
      >
        <a href="#apply" className="btn btn-gold">
          Apply or enquire
        </a>
      </PageHero>

      {vacancies.length > 0 && (
        <Section tone="white">
          <SectionHead title="Current openings" />
          <div className="reveal-stagger grid gap-10 lg:grid-cols-3">
            {vacancies.map((v) => (
              <Card key={v.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-2xl">{v.title}</h3>
                  {v.pay && <p className="font-display text-lg text-wine">{v.pay}</p>}
                </div>
                {v.type && <p className="mt-1 text-sm text-muted">{v.type}</p>}
                <p className="mt-4 text-body">{v.summary}</p>
                {v.responsibilities.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-sm text-body">
                    {v.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                )}
                <a href="#apply" className="btn btn-outline btn-sm mt-6">
                  Apply for this role
                </a>
              </Card>
            ))}
          </div>
        </Section>
      )}

      <Section tone="cream" id="apply" className="scroll-mt-20">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHead
              title={vacancies.length ? "Tell us about yourself" : "No vacancies right now"}
              lede={
                vacancies.length
                  ? "No CV yet? Don’t worry, a few lines about you and your experience is plenty to start a conversation."
                  : "We’re fully staffed at the moment, but good people are always worth knowing about. Send us your details and we’ll keep them on file."
              }
            />
            {perks.length > 0 && (
              <Card>
                <h3 className="text-xl">Why work here</h3>
                <ul className="mt-3 space-y-2 text-body">
                  {perks.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </Card>
            )}
            <div className="relative mt-8 hidden aspect-[540/484] max-w-sm overflow-hidden rounded-[var(--radius-sm)] lg:block">
              <Photo id="fire" sizes="384px" />
            </div>
          </div>

          <FormPanel title="Apply or get in touch">
            <EnquiryForm
              type="careers"
              submitLabel="Send application"
              fields={[
                { name: "role", label: "Role you’re interested in", type: "select", required: true, options: vacancies.length
                  ? [...vacancies.map((v) => v.title), "General enquiry / anything suitable"]
                  : ["Kitchen", "Front of house & bar", "Housekeeping", "Anything suitable"] },
                { name: "availability", label: "When could you start?", half: true, placeholder: "e.g. two weeks’ notice" },
                { name: "cvLink", label: "Link to CV or LinkedIn (optional)", type: "url", half: true, placeholder: "https://" },
                { name: "experience", label: "A bit about you and your experience", type: "textarea", required: true },
              ]}
              note={
                <Notice>
                  Your details are only used to consider you for a role at The Queen&rsquo;s
                  Head and are kept for no more than six months. You can also email a CV to
                  us at <a href={`mailto:${site.email}`}>{site.email}</a>.
                </Notice>
              }
              successTitle="Application received"
              successBody="Thanks for getting in touch. We read every application and will reply within a week."
            />
          </FormPanel>
        </div>
      </Section>

      <CTABand
        title="Come and see us first"
        text="The best way to know whether you’d like working here is to spend an evening in the pub."
        primary={{ href: "/book", label: "Book a table" }}
        secondary={{ href: "/about", label: "About the pub" }}
      />

    </>
  );
}
