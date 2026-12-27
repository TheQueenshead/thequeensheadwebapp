import Link from "next/link";
import Crown from "./classic/Crown";

/**
 * The name as it appears on the pub's own posters: crown, Caslon, and
 * Littlebury between two rules. If the client supplies a logo file, swap the
 * inner markup for an <Image />.
 */
export default function Logo({
  className = "",
}: {
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="Home: The Queen’s Head, Littlebury"
      className={`flex items-center gap-2 no-underline sm:gap-3 hover:no-underline ${className}`}
    >
      <Crown className="h-6 w-auto shrink-0 text-gold sm:h-7" />
      <span className="leading-none whitespace-nowrap text-white">
        <span className="block font-display text-[1.35rem] font-medium sm:text-[1.6rem]">The Queen&rsquo;s Head</span>
        <span className="qh-lockup-place">Littlebury</span>
      </span>
    </Link>
  );
}
