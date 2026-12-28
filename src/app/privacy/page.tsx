import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.legalName} collects and uses personal information from this website.`,
  robots: { index: false },
};

/** TEMPLATE — have the client review before launch. Change the date below when the wording changes. */
export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy policy" />
      <Section tone="cream">
        <div className="prose-brand mx-auto max-w-[70ch]">
          <p>
            <strong>{site.legalName}</strong> (&ldquo;we&rdquo;) respects your privacy. This
            policy explains what information we collect through this website and how we use it.
            You can reach us at {site.address.line1}, {site.address.town}, {site.address.county}{" "}
            {site.address.postcode}, or at <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
          <h2>What we collect</h2>
          <p>
            When you send an enquiry (table booking, room availability, private hire, gift
            card, careers or general contact) we collect the details you enter, typically your
            name, email address, phone number and the content of your message. When you join
            our newsletter we collect your email address and, optionally, your first name.
          </p>
          <p>
            When you send a form we also use your internet (IP) address to block spam.
          </p>
          <p>
            If you accept it in our cookie choices, we count your visit: the pages you look at, the
            website that sent you, your rough location (country, region or city) and your type of
            device and browser. We don&rsquo;t see who you are.
          </p>
          <h2>How we use it, and why we&rsquo;re allowed to</h2>
          <ul>
            <li>
              <strong>Enquiries:</strong> to reply to you and arrange what you&rsquo;ve asked for.
              We do this because you&rsquo;ve asked us to, and because it&rsquo;s in our legitimate
              interests to answer people who contact us.
            </li>
            <li>
              <strong>Job applications:</strong> to consider you for a role. This is in our
              legitimate interests as an employer.
            </li>
            <li>
              <strong>Newsletter:</strong> to send you our news, with your consent. You can
              unsubscribe at any time using the link in every email.
            </li>
            <li>
              <strong>Visitor numbers:</strong> to see which pages are useful, with your consent. You
              can change your mind at any time under &ldquo;Cookie choices&rdquo; at the bottom of
              every page.
            </li>
            <li>
              <strong>Spam checks:</strong> to keep our forms safe, which is in our legitimate
              interests.
            </li>
          </ul>
          <p>We don&rsquo;t sell your information or share it with anyone for their marketing.</p>
          <h2>Who handles it for us</h2>
          <ul>
            <li>Resend delivers our enquiry and newsletter emails.</li>
            <li>Vercel hosts this website and counts visits for us.</li>
            <li>Cloudflare checks that forms are sent by people, not spam robots.</li>
          </ul>
          <p>
            These are US companies, so your details may be handled outside the UK. When they are,
            they&rsquo;re covered by the safeguards in each company&rsquo;s data protection terms.
          </p>
          <h2>Cookies, maps and other websites</h2>
          <p>
            We only count visits from people who accept. Google Maps, and other
            organisations&rsquo; websites shown in our local guide, only load if you accept or ask
            to see them. Once open, their own privacy and cookie policies apply. Our{" "}
            <Link href="/cookies">cookie policy</Link> lists everything and lets you change your
            choice.
          </p>
          <h2>How long we keep it</h2>
          <p>
            Enquiries are retained for up to 12 months; job applications for up to 6 months;
            newsletter subscriptions until you unsubscribe.
          </p>
          <h2>Your rights</h2>
          <p>
            You can ask to see, correct, move or delete the personal information we hold about you,
            or object to or limit how we use it, by emailing{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>. Where we rely on your consent, you
            can withdraw it at any time. If you&rsquo;re unhappy with how we&rsquo;ve handled your
            data, please tell us first so we can put it right. You can also complain to the{" "}
            <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
              Information Commissioner&rsquo;s Office
            </a>
            .
          </p>
          <p className="text-sm text-muted">Last updated: December 2026.</p>
        </div>
      </Section>
    </>
  );
}
