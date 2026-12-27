/** Six bedroom keys on their hooks behind the bar. */
export default function Keys() {
  return (
    <div className="qh-keys" aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} className="qh-key">
          <svg viewBox="0 0 60 190" fill="none" stroke="currentColor">
            <path strokeWidth="5" strokeLinecap="round" d="M30 2v14c0 6 8 6 8 0" opacity=".55" />
            <circle cx="30" cy="38" r="19" strokeWidth="6" />
            <circle cx="30" cy="38" r="8" strokeWidth="2.5" />
            <path strokeWidth="6" d="M30 57v112" />
            <path strokeWidth="4" d="M22 64h16M23 71h14" />
            <path fill="currentColor" stroke="none" d="M33 140h18v9h-7v7h7v11H33z" />
          </svg>
        </span>
      ))}
    </div>
  );
}
