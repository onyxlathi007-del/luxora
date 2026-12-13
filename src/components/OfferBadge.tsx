interface OfferBadgeProps {
  discountPercent: number;
  size?: 'sm' | 'md';
}

export function OfferBadge({ discountPercent, size = 'sm' }: OfferBadgeProps) {
  if (discountPercent <= 0) {
    return null;
  }

  return (
    <span
      className={`animate-offer-blink inline-flex items-center gap-1.5 bg-[#B91C1C] text-white font-semibold tracking-wider uppercase select-none shadow-sm whitespace-nowrap shrink-0 ${
        size === 'md' ? 'px-3 py-1.5 text-xs rounded-md' : 'px-2.5 py-1 text-[11px] rounded'
      }`}
      aria-label={`Active offer: ${discountPercent}% off`}
    >
      <span>OFFER</span>
      <span aria-hidden="true" className="opacity-75">·</span>
      <span className="tabular-nums">-{discountPercent}%</span>
    </span>
  );
}
