/**
 * Quiet decorative line art: a mandala and a peacock-feather eye.
 * Pure SVG in currentColor; set colour and opacity with classes. Always aria-hidden.
 */

const PETALS = 16;

export function Mandala({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.8" aria-hidden className={className}>
      <circle cx="100" cy="100" r="96" />
      <circle cx="100" cy="100" r="88" strokeDasharray="1 4" />
      <circle cx="100" cy="100" r="62" />
      <circle cx="100" cy="100" r="22" />
      <circle cx="100" cy="100" r="8" />
      {Array.from({ length: PETALS }, (_, i) => (
        <g key={i} transform={`rotate(${(360 / PETALS) * i} 100 100)`}>
          {/* outer petal */}
          <path d="M100 14 C110 30 110 46 100 58 C90 46 90 30 100 14 Z" />
          {/* inner petal */}
          <path d="M100 40 C106 50 106 60 100 78 C94 60 94 50 100 40 Z" />
          <circle cx="100" cy="26" r="1.6" fill="currentColor" stroke="none" />
        </g>
      ))}
    </svg>
  );
}

/** A single peacock-feather "eye": nested teardrops with a fine quill. */
export function FeatherEye({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 120" fill="none" aria-hidden className={className}>
      <path d="M30 118 V62" stroke="currentColor" strokeWidth="0.9" />
      {Array.from({ length: 7 }, (_, i) => (
        <path
          key={i}
          d={`M30 ${70 - i * 3} C${14 - i} ${58 - i * 4} ${16 - i} ${30 - i * 2} 30 ${14 - i} C${44 + i} ${30 - i * 2} ${46 + i} ${58 - i * 4} 30 ${70 - i * 3} Z`}
          stroke="currentColor"
          strokeWidth="0.6"
          opacity={0.5}
          transform={`translate(0 ${i * 0.5})`}
        />
      ))}
      <path d="M30 60 C20 52 21 34 30 26 C39 34 40 52 30 60 Z" fill="currentColor" opacity="0.25" />
      <ellipse cx="30" cy="44" rx="5" ry="8" fill="currentColor" opacity="0.55" />
    </svg>
  );
}
