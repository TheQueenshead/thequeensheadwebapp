import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Photo, Section, SectionHead, Notice, CTABand, HoursBoard } from "@/components/ui";
import MenuTabs from "@/components/MenuTabs";
import { menus, dietaryKey } from "@/data/menu";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { site } from "@/data/site";

export const metadata: Metadata = site.comingSoon.menu
  ? {
      title: "Menu: Coming Soon",
      description:
        "Our new seasonal menu at The Queen’s Head, Littlebury is coming soon. Serving drinks only for now; food is coming soon.",
    }
  : {
      title: "Menu: Food & Drink",
      description:
        "Spanish tapas, Mediterranean dining and British pub classics at The Queen’s Head, Littlebury. Full menu with dietary information.",
    };

// Re-render every hour so the holiday hours stay right without a redeploy
export const revalidate = 3600;

export default function MenuPage() {
  return site.comingSoon.menu ? <MenuComingSoon /> : <FullMenu />;
}

/** Shown while site.comingSoon.menu is true */
function MenuComingSoon() {
  return (
    <>
      <PageHero
        title="Food is coming soon"
        lede="For now we’re serving drinks only. Our kitchen is getting ready for a new seasonal menu, and we’ll share it here as soon as food is on."
        image="handpump"
      >
        <Link href="/book" className="btn btn-gold">
          Book a table
        </Link>
        {site.phone && (
        <a href={site.phoneHref} className="btn btn-outline-light">
          Call {site.phone}
        </a>
        )}
      </PageHero>

      <Section tone="cream">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-16">
          <HoursBoard className="reveal" />
          <div>
            <SectionHead
              title="Be the first to see it"
              lede="Join our newsletter and we’ll let you know as soon as we start serving food. Full allergen information will be published with the new menu."
            />
            <NewsletterForm />
            <div className="mt-10 grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
              <div className="relative aspect-[540/484] w-full overflow-hidden rounded-[var(--radius-md)] shadow-soft sm:w-48">
                <Photo id="pints" sizes="(max-width: 640px) 90vw, 192px" />
              </div>
              <p className="text-body">
                Until then, the bar is open to everyone Wednesday to Saturday from 6pm. Come in
                for a pint or a glass of wine by the fire.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <CTABand
        title="Planning a visit?"
        text="Send a booking request and we’ll confirm your table."
        primary={{ href: "/book", label: "Book a table" }}
        secondary={{ href: "/private-dining", label: "Private hire" }}
      />
    </>
  );
}

function FullMenu() {
  return (
    <>
      <PageHero
        title="Cooked from scratch, every day"
        lede="Spanish tapas, Mediterranean dining and British pub classics, small plates made for sharing, generous mains and a few old favourites done properly."
        image="steak"
      >
        <Link href="/book" className="btn btn-gold">
          Book a table
        </Link>
        <a href="#allergens" className="btn btn-outline-light">
          Allergen information
        </a>
      </PageHero>

      <Section tone="cream">
        <div className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {site.openingHours.map((h) => (
            <p key={h.label}>
              <strong className="text-ink">{h.label}:</strong> {h.value}
            </p>
          ))}
        </div>
        <MenuTabs menus={menus} />
      </Section>

      <Section tone="white" id="allergens" className="!py-14">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl">Dietary key</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {dietaryKey.map((d) => (
                <li key={d.tag} className="flex items-center gap-3 text-sm">
                  <span className="tag">{d.tag}</span> {d.label}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl">Allergens</h2>
            <Notice>
              <p>
                Our kitchen handles all 14 regulated
                allergens, so while we take every care we cannot guarantee any dish is
                completely free from traces. <strong>Please tell us about any allergy or
                intolerance when you book and again when you order</strong>, we&rsquo;re
                always happy to talk you through the menu or adapt a dish where we safely can.
              </p>
            </Notice>
            <p className="mt-4 text-sm text-muted">
              {site.showMenuPrices
                ? "Menus change with the seasons and availability; prices include VAT."
                : "Menus change with the seasons and availability. Please ask a member of the team for current prices."}
            </p>
          </div>
        </div>
      </Section>

      <CTABand
        title="Tables go quickly"
        text="The kitchen is open Wednesday to Saturday from 6pm. Send a booking request and we’ll confirm your table."
        primary={{ href: "/book", label: "Book a table" }}
        secondary={{ href: "/private-dining", label: "Feasting menus for groups" }}
      />
    </>
  );
}
