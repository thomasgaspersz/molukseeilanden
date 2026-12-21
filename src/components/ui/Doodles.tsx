type P = { className?: string };

/** Handgetekende accenten uit het ontwerp. Puur decoratief. */
export const SunDoodle = ({ className }: P) => (
  <svg viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth="4.6" strokeLinecap="round" aria-hidden="true" className={className}>
    <path d="M16 52c4-14 14-20 24-19 11 1 18 9 18 20M5 23l11 7M29 5l3 17M59 3 50 21M91 20 68 32M71 50l26 8M58 65l10 11" />
  </svg>
);

export const Brush = ({ className }: P) => (
  <svg viewBox="0 0 240 28" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M2 20C36 8 82 1 128 2c42 1 79 8 109 18l-5 2 3 4-9-1C190 16 160 12 122 11 78 10 42 15 8 26c-6 2-9-4-6-6Z" />
  </svg>
);

/** Monsterablad: hartvorm met insnijdingen via een masker, zodat elke achtergrond erdoorheen schijnt. */
export const Monstera = ({ className }: P) => (
  <svg viewBox="0 0 200 220" aria-hidden="true" className={`monstera ${className}`}>
    <mask id="monstera-slits">
      <rect width="200" height="220" fill="#fff" />
      <g fill="none" stroke="#000" strokeWidth="8" strokeLinecap="round">
        <path d="M122 62Q160 38 204 42M124 88Q166 72 210 84M122 114Q162 108 206 128M118 140Q150 142 188 170M112 164Q134 172 158 204" />
        <path d="M78 62Q40 38 -4 42M76 88Q34 72 -10 84M78 114Q38 108 -6 128M82 140Q50 142 12 170M88 164Q66 172 42 204" />
        <path d="M100 30V214" strokeWidth="2.2" />
      </g>
      <g>
        <ellipse cx="113" cy="76" rx="3" ry="6" transform="rotate(50 113 76)" />
        <ellipse cx="87" cy="76" rx="3" ry="6" transform="rotate(-50 87 76)" />
        <ellipse cx="112" cy="104" rx="3" ry="6" transform="rotate(60 112 104)" />
        <ellipse cx="88" cy="104" rx="3" ry="6" transform="rotate(-60 88 104)" />
      </g>
    </mask>
    <path mask="url(#monstera-slits)" fill="currentColor" d="M100 28C112 6 146 0 168 18c26 21 34 62 24 100-10 40-46 78-92 100C54 196 18 158 8 118-2 80 6 39 32 18 54 0 88 6 100 28Z" />
  </svg>
);
