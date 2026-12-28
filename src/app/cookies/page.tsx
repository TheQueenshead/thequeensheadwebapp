import type { Metadata } from "next";
import Link from "next/link";
import { CookieChoices } from "@/components/CookieBanner";
import { PageHero, Section } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `The cookies used on the ${site.name} website, and how to accept or reject them.`,
  robots: { index: false },
};

const used = [
  {
    name: "Your cookie choice",
    who: "This website",
    does: "Remembers what you accepted or rejected, so we don’t keep asking. The cookie is called qh-cookies-2 and does nothing else.",
    when: "Set when you choose. Lasts six months.",
  },
  {
    name: "Form security check",
    who: "Cloudflare Turnstile",
    does: "Checks that forms are sent by people, not spam robots. It looks at technical details of your browser and internet connection. We need it to keep the forms safe, so it isn’t part of the accept or reject choice.",
    when: "Only when you start filling in a form.",
  },
  {
    name: "Visitor numbers",
    who: "Vercel Web Analytics, from the company that hosts this website",
    does: "Counts visits, so we can see which pages people look at, which website sent them, roughly where they are (country, region or city) and what kind of device and browser they use. It doesn’t set any cookies. It can’t recognise you from one day to the next, or on other websites.",
    when: "Only if you accept.",
  },
  {
    name: "Maps",
    who: "Google Maps",
    does: "Shows where we are and the way to local places. Google may set cookies and use what it learns under its own privacy policy.",
    when: "Only if you accept, or press the button to show a map.",
  },
  {
    name: "Websites in our local guide",
    who: "The attraction or organisation you open",
    does: "Lets you look at a local attraction’s website without leaving ours. Each one may set its own cookies, including for visitor statistics or adverts, and has its own cookie policy.",
    when: "Only when you open one, and only if you accept or press the button to open it.",
  },
];

export default function CookiesPage() {
  return (
    <>
      <PageHero title="Cookie policy" />
      <Section tone="cream">
        <div className="prose-brand mx-auto max-w-[70ch]">
          <p>
            Cookies are small files a website saves on your phone or computer. This page covers
            those, and anything similar, on this website.
          </p>
          <p>
            <strong>We only count your visit if you say yes.</strong> We have no advertising or social
            media trackers. Maps and other websites shown inside ours may use cookies, so those wait
            for your yes too. The one exception is the security check on our forms, explained below.
          </p>
          <h2>Your choice</h2>
          <p>
            You can accept everything, reject everything or choose for yourself, and change your mind
            whenever you like. If you say no, the rest of the website works as normal, and you&rsquo;ll see a button where a
            map or another website would be.
          </p>
          <p>
            <CookieChoices className="btn btn-primary" />
          </p>
          <h2>What we use</h2>
          {used.map((c) => (
            <div key={c.name} className="border-t border-wine/30 py-5 first-of-type:border-wine">
              <h3 className="!mt-0">{c.name}</h3>
              <dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-[7rem_1fr]">
                <dt className="font-semibold">Who</dt>
                <dd>{c.who}</dd>
                <dt className="font-semibold">What it does</dt>
                <dd>{c.does}</dd>
                <dt className="font-semibold">When</dt>
                <dd>{c.when}</dd>
              </dl>
            </div>
          ))}
          <h2>Removing cookies</h2>
          <p>
            If you change from accept to reject, we stop counting your visit and stop loading maps
            and other websites straight away. We can&rsquo;t delete cookies those companies have already saved, but you can,
            in your browser&rsquo;s settings.
          </p>
          <h2>Find out more</h2>
          <ul>
            <li><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google&rsquo;s privacy policy</a></li>
            <li><a href="https://www.cloudflare.com/turnstile-privacy-policy/" target="_blank" rel="noopener noreferrer">Cloudflare Turnstile&rsquo;s privacy notice</a></li>
            <li><a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noopener noreferrer">How Vercel Web Analytics handles privacy</a></li>
            <li><Link href="/privacy">Our privacy policy</Link></li>
          </ul>
          <p>
            Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
          <p className="text-sm text-muted">Last updated: December 2026.</p>
        </div>
      </Section>
    </>
  );
}
