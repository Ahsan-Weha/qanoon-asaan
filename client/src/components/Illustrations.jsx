// Lightweight inline SVG illustrations (no image downloads).

export function HeroIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 420 360" className={className} role="img" aria-label="A citizen reading a simple legal guide with a shield and scales of justice">
      <defs>
        <linearGradient id="hg1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ccfbf1" />
          <stop offset="1" stopColor="#dbeafe" />
        </linearGradient>
      </defs>
      <circle cx="210" cy="180" r="160" fill="url(#hg1)" className="dark:opacity-20" />
      {/* Book */}
      <g transform="translate(90 150)">
        <path d="M0 20 Q60 0 120 20 L120 150 Q60 130 0 150Z" fill="#fff" stroke="#163262" strokeWidth="4" strokeLinejoin="round" />
        <path d="M120 20 Q180 0 240 20 L240 150 Q180 130 120 150Z" fill="#f2f6fc" stroke="#163262" strokeWidth="4" strokeLinejoin="round" />
        <g stroke="#9db9e3" strokeWidth="6" strokeLinecap="round">
          <path d="M22 50h76M22 72h60M22 94h70" />
          <path d="M142 50h76M142 72h56" />
        </g>
        <path d="M142 98l12 12 26-26" stroke="#0d9488" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Scales */}
      <g transform="translate(150 40)" stroke="#0b1f3a" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M60 10v80M30 90h60M15 28h90" />
        <path d="M15 28l-14 30h28zM105 28l-14 30h28z" fill="#5eead4" />
        <circle cx="60" cy="10" r="6" fill="#0b1f3a" />
      </g>
      {/* Shield */}
      <g transform="translate(300 70)">
        <path d="M40 0l40 14v32c0 30-18 48-40 58C18 94 0 76 0 46V14z" fill="#0f2448" />
        <path d="M22 50l12 12 26-26" stroke="#5eead4" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Speech bubble */}
      <g transform="translate(40 60)">
        <rect width="90" height="62" rx="18" fill="#fff" stroke="#163262" strokeWidth="4" />
        <path d="M24 60l-6 20 22-18" fill="#fff" stroke="#163262" strokeWidth="4" strokeLinejoin="round" />
        <text x="45" y="44" textAnchor="middle" fontSize="36" fontWeight="800" fill="#0d9488" fontFamily="system-ui">?</text>
      </g>
    </svg>
  );
}

export function CheckScene({ className = '' }) {
  return (
    <svg viewBox="0 0 160 110" className={className} aria-hidden="true">
      <rect x="10" y="52" width="100" height="34" rx="10" fill="#9db9e3" />
      <path d="M28 52l12-20h40l14 20" fill="#c6d7f0" />
      <circle cx="34" cy="88" r="10" fill="#0b1f3a" />
      <circle cx="88" cy="88" r="10" fill="#0b1f3a" />
      <rect x="104" y="14" width="48" height="34" rx="6" fill="#fff" stroke="#0d9488" strokeWidth="3" />
      <circle cx="117" cy="28" r="6" fill="#5eead4" />
      <path d="M128 25h16M128 33h12" stroke="#0b1f3a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function SearchScene({ className = '' }) {
  return (
    <svg viewBox="0 0 160 110" className={className} aria-hidden="true">
      <rect x="20" y="40" width="80" height="56" rx="10" fill="#c6d7f0" />
      <path d="M45 40v-10a15 15 0 0 1 30 0v10" stroke="#0b1f3a" strokeWidth="5" fill="none" />
      <circle cx="105" cy="45" r="24" fill="#fff" fillOpacity="0.7" stroke="#d97706" strokeWidth="6" />
      <path d="M122 62l20 20" stroke="#d97706" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

export function ArrestScene({ className = '' }) {
  return (
    <svg viewBox="0 0 160 110" className={className} aria-hidden="true">
      <path d="M20 50l50-30 50 30" fill="#9db9e3" />
      <rect x="28" y="50" width="84" height="48" fill="#e3ecf8" stroke="#0b1f3a" strokeWidth="3" />
      <rect x="60" y="68" width="20" height="30" fill="#0b1f3a" />
      <circle cx="130" cy="34" r="22" fill="#fff" stroke="#e11d48" strokeWidth="5" />
      <path d="M130 22v12l8 6" stroke="#0b1f3a" strokeWidth="4" strokeLinecap="round" fill="none" />
      <text x="130" y="72" textAnchor="middle" fontSize="13" fontWeight="800" fill="#e11d48" fontFamily="system-ui">24h</text>
    </svg>
  );
}
