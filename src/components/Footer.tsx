import Link from "next/link";
import Logo from "./Logo";
import { CookieChoices } from "./CookieBanner";
import NewsletterForm from "./forms/NewsletterForm";
import { site } from "@/data/site";
import { footerNav } from "@/data/nav";
import { SocialLinks } from "./SocialLinks";

export default function Footer({ showBlog = true }: { showBlog?: boolean }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-oxblood text-white">
      <div className="container-site grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-[36ch] text-pretty text-sm leading-relaxed text-white">
            {site.comingSoon.menu
              ? "A restored 14th-century inn in the heart of Littlebury. A well-kept bar, private hire seven days a week and a warm Essex welcome."
              : "A restored 14th-century inn in the heart of Littlebury. Good food, good drink, six cosy bedrooms and a warm Essex welcome."}
          </p>
          <SocialLinks className="mt-6" />
        </div>

        <div>
          <h2 className="mb-4 font-display text-2xl text-gold">
            Visit
          </h2>
          <ul className="space-y-2.5 text-sm">
            {footerNav.visit.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-display text-2xl text-gold">
            More
          </h2>
          <ul className="space-y-2.5 text-sm">
            {footerNav.more.filter((l) => showBlog || l.href !== "/blog").map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-display text-2xl text-gold">
            Find us
          </h2>
          <address className="not-italic text-sm leading-relaxed text-white">
            {site.legalName}
            <br />
            {site.address.line1}, {site.address.town}
            <br />
            {site.address.county} {site.address.postcode}
            <br />
            {site.phone && (
              <>
                <a href={site.phoneHref} className="hover:text-gold">
                  {site.phone}
                </a>
                <br />
              </>
            )}
            <a href={`mailto:${site.email}`} className="hover:text-gold">
              {site.email}
            </a>
          </address>
          <h2 className="mb-3 mt-7 font-display text-2xl text-gold">
            Newsletter
          </h2>
          <NewsletterForm compact />
        </div>
      </div>

      <div className="border-t border-gold/40">
        <div className="container-site flex flex-wrap items-center justify-between gap-3 py-6 text-xs text-white">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/cookies" className="hover:text-white">
              Cookies
            </Link>
            <CookieChoices className="hover:text-white" />
            <Link href="/accessibility" className="hover:text-white">
              Accessibility
            </Link>
            <span>
              Website by{" "}
              <a href="https://attable.io" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Attable
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
