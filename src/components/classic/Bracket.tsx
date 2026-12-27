import Crown from "./Crown";

/** The wrought-iron arm the sign hangs from: crown on top, scrolls at the wall. */
export default function Bracket() {
  return (
    <div className="qh-bracket" aria-hidden="true">
      <Crown className="qh-bracket-crown" />
      <span className="qh-beam" />
      <span className="qh-hook qh-hook-l" />
      <span className="qh-hook qh-hook-r" />
      <svg className="qh-scrolls" viewBox="0 0 220 190" fill="none" stroke="currentColor" strokeLinecap="round">
        <path strokeWidth="9" d="M214 0v186" />
        <path strokeWidth="5" d="M18 12c54 6 92 34 112 78 12 27 34 47 80 62" />
        <path strokeWidth="4" d="M206 40c-8 30-48 34-56 8-6-20 16-34 28-21 9 11-3 23-11 16" />
        <path strokeWidth="4" d="M208 128c-12-34-54-32-56-6-1 18 20 25 28 12 5-10-6-17-12-11" />
        <path strokeWidth="3.5" d="M92 18c-2 16-24 20-30 7-4-10 8-18 14-10" />
        <path strokeWidth="3.5" d="M121 72c14-3 24-16 18-29" />
      </svg>
    </div>
  );
}
