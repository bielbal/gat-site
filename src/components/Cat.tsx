/** Mascote do gat: gatinho com olhos de prompt >_ (mesma identidade do favicon). */
export function CatMascot({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 512 512" role="img" aria-label="gat">
      <defs>
        <linearGradient id="gat-faixa" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#B7F04A" />
          <stop offset=".38" stopColor="#22D3EE" />
          <stop offset=".68" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#EC4899" />
        </linearGradient>
      </defs>
      <polygon points="148,232 162,92 254,174" fill="currentColor" />
      <polygon points="364,232 350,92 258,174" fill="currentColor" />
      <polygon points="180,194 188,130 230,170" fill="url(#gat-faixa)" />
      <polygon points="332,194 324,130 282,170" fill="url(#gat-faixa)" />
      <ellipse cx="256" cy="308" rx="142" ry="118" fill="currentColor" />
      <circle cx="256" cy="278" r="10" fill="url(#gat-faixa)" />
      <polyline
        points="184,300 216,320 184,340"
        fill="none"
        stroke="var(--cat-eye, #111)"
        strokeWidth="19"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="284"
        y1="340"
        x2="332"
        y2="340"
        stroke="var(--cat-eye, #111)"
        strokeWidth="19"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Patinha decorativa. */
export function Paw({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <ellipse cx="50" cy="66" rx="24" ry="19" fill="currentColor" />
      <ellipse cx="18" cy="42" rx="10" ry="14" fill="currentColor" transform="rotate(-18 18 42)" />
      <ellipse cx="38" cy="28" rx="10" ry="15" fill="currentColor" transform="rotate(-6 38 28)" />
      <ellipse cx="62" cy="28" rx="10" ry="15" fill="currentColor" transform="rotate(6 62 28)" />
      <ellipse cx="82" cy="42" rx="10" ry="14" fill="currentColor" transform="rotate(18 82 42)" />
    </svg>
  );
}
