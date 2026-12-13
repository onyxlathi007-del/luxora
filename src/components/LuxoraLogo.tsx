import { useId } from 'react';

interface LuxoraLogoProps {
  size?: 'sm' | 'md';
}

export function LuxoraLogo({ size = 'md' }: LuxoraLogoProps) {
  const uid = useId().replace(/:/g, '');
  const stoneGradId = `luxora-stone-${uid}`;
  const brassGradId = `luxora-brass-${uid}`;

  const iconDimension = size === 'sm' ? 24 : 30;

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={iconDimension}
        height={iconDimension}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={stoneGradId} x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F4F1EA" />
            <stop offset="60%" stopColor="#EAE5DA" />
            <stop offset="100%" stopColor="#DDD6C7" />
          </linearGradient>
          <linearGradient id={brassGradId} x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DEC07D" />
            <stop offset="50%" stopColor="#B69554" />
            <stop offset="100%" stopColor="#8A6C34" />
          </linearGradient>
        </defs>

        {/* Warm Travertine Plinth Tile */}
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="5"
          fill={`url(#${stoneGradId})`}
          stroke="#D2CABC"
          strokeWidth="1.25"
        />

        {/* Subtle Architectural Sunlight Shadow Facet */}
        <path d="M18 2L34 18V30C34 32.2 32.2 34 30 34H18L2 18L18 2Z" fill="#CFC7B6" opacity="0.22" />

        {/* Brushed Brass Diamond Crest */}
        <polygon
          points="18,6 30,18 18,30 6,18"
          stroke={`url(#${brassGradId})`}
          strokeWidth="1.5"
          fill="#F7F5F0"
          fillOpacity="0.65"
        />

        {/* Obsidian Architectural Monogram 'L' with Brass Accent */}
        <path
          d="M14.2 12V22.5H22.2"
          stroke="#161614"
          strokeWidth="2.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <circle cx="22.5" cy="14" r="1.4" fill={`url(#${brassGradId})`} />
      </svg>

      <span
        className={`font-display font-semibold tracking-[0.2em] leading-none text-[#161614] ${
          size === 'sm' ? 'text-xl' : 'text-2xl'
        }`}
      >
        LUXORA
      </span>
    </span>
  );
}
