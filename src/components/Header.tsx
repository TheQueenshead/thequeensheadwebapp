"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { mainNav } from "@/data/nav";
import { site } from "@/data/site";

// While the kitchen is closed the thing people can book today is private
// hire, so that becomes the main button. It flips back to tables once
// site.comingSoon.menu is switched off.
const primaryCta = site.comingSoon.menu
  ? { href: "/private-dining", label: "Private hire", short: "Hire" }
  : { href: "/book", label: "Book a Table", short: "Book" };
// Only offer "Stay" once there's somewhere to send people
const showStay = !site.comingSoon.rooms || Boolean(site.bookingComUrl);

export default function Header({ showBlog = true }: { showBlog?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
  }

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const nav = mainNav.filter((item) => showBlog || item.href !== "/blog");

  // The homepage opens with the name in huge letters, so the small one waits
  // until that has scrolled away
  const hideLogo = pathname === "/" && !scrolled && !open;

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={`sticky top-0 z-50 bg-oxblood text-white transition-shadow duration-300 ${
        scrolled ? "header-scrolled" : ""
      }`}
    >
      <nav
        className="flex items-center justify-between gap-2 px-[var(--gutter)] py-3 sm:gap-4"
        aria-label="Main"
      >
        <Logo className={`transition-opacity duration-300 ${hideLogo ? "invisible opacity-0" : ""}`} />

        {/* Full nav only from xl (1280px) — below that the logo, eight links and
            both buttons don't fit on one line, so the menu button is used */}
        <ul className="hidden items-center gap-5 whitespace-nowrap xl:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`border-b-2 py-1 text-[0.95rem] font-medium transition-colors hover:border-gold ${
                  isActive(item.href)
                    ? "border-gold text-white"
                    : "border-transparent text-white"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {showStay && (
            <Link href="/rooms" className="btn btn-outline-light btn-sm hidden whitespace-nowrap md:inline-flex">
              Stay
            </Link>
          )}
          <Link href={primaryCta.href} className="btn btn-gold btn-sm whitespace-nowrap">
            {/* Short label on phones so the header fits a 320px screen */}
            <span className="sm:hidden" aria-hidden="true">{primaryCta.short}</span>
            <span className="sr-only sm:not-sr-only">{primaryCta.label}</span>
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[5px] border border-gold xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`block h-0.5 w-5 bg-white transition-transform ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span className={`block h-0.5 w-5 bg-white ${open ? "opacity-0" : ""}`} />
            <span
              className={`block h-0.5 w-5 bg-white transition-transform ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100vh-100%)] overflow-y-auto border-t border-gold/40 bg-oxblood xl:hidden"
      >
        <ul className="flex flex-col gap-1 px-[var(--gutter)] py-6">
          {[{ href: "/", label: "Home" }, ...nav, { href: "/faq", label: "FAQ" }].map(
            (item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`block py-2.5 font-display text-3xl ${
                    pathname === item.href ? "text-gold" : "text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
          <li className="mt-4 flex flex-wrap gap-3">
            <Link href={primaryCta.href} className="btn btn-gold">
              {primaryCta.label}
            </Link>
            {showStay && (
              <Link href="/rooms" className="btn btn-outline-light">
                Stay
              </Link>
            )}
          </li>
        </ul>
      </div>
    </header>
  );
}
