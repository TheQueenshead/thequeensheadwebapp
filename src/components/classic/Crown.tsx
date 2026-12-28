/** The crown from the top of the pub's sign bracket and its posters. */
export default function Crown({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 56" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 42 6 20l13 9 6-17 11 14 11-14 6 17 13-9-6 22Z" />
      <circle cx="5" cy="16" r="3.4" />
      <circle cx="24" cy="8" r="3.4" />
      <circle cx="48" cy="8" r="3.4" />
      <circle cx="67" cy="16" r="3.4" />
      <path d="M34.4 4h3.2v4.4H42v3.2h-4.4V18h-3.2v-6.4H30V8.4h4.4Z" />
      <rect x="11" y="45" width="50" height="7" rx="1.5" />
    </svg>
  );
}
