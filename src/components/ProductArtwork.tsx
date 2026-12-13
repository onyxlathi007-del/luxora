import { useState } from 'react';
import { Product } from '../data/products';

interface ProductArtworkProps {
  product: Product;
  className?: string;
}

export function ProductArtwork({ product, className = '' }: ProductArtworkProps) {
  const [imgError, setImgError] = useState(false);

  if (product.image && !imgError) {
    return (
      <img
        src={product.image}
        alt={product.name}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${className}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-[#EFECE5] via-[#E8E3D9] to-[#DDD7CA] relative overflow-hidden ${className}`}
      role="img"
      aria-label={product.name}
    >
      {/* Subtle architectural plinth lighting */}
      <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#D4CEC1]/70 to-transparent pointer-events-none" />
      <div className="w-[72%] h-[72%] flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-[1.04]">
        {product.svgStudioType === 'carafe' && <CarafeIllustration />}
        {product.svgStudioType === 'sconce' && <SconceIllustration />}
        {product.svgStudioType === 'atomizer' && <AtomizerIllustration />}
        {product.svgStudioType === 'folio' && <FolioIllustration />}
        {!product.svgStudioType && <FallbackStudioMark category={product.category} />}
      </div>
    </div>
  );
}

function CarafeIllustration() {
  return (
    <svg viewBox="0 0 240 180" fill="none" className="w-full h-full drop-shadow-md">
      <ellipse cx="120" cy="154" rx="56" ry="9" fill="#BEB7A8" opacity="0.55" />
      {/* Thermal stoneware server */}
      <path
        d="M84 94C80 116 76 138 80 148C82 153 158 153 160 148C164 138 160 116 156 94H84Z"
        fill="#F4F1EA"
        stroke="#2B2926"
        strokeWidth="2"
      />
      {/* Server handle */}
      <path
        d="M158 102C176 102 178 134 160 138"
        stroke="#2B2926"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Conical pour-over dripper */}
      <path
        d="M72 44L90 92H150L168 44H72Z"
        fill="#E5E0D4"
        stroke="#2B2926"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Fluted ceramic ribs */}
      <line x1="95" y1="50" x2="103" y2="86" stroke="#A69F91" strokeWidth="1.5" />
      <line x1="120" y1="50" x2="120" y2="86" stroke="#A69F91" strokeWidth="1.5" />
      <line x1="145" y1="50" x2="137" y2="86" stroke="#A69F91" strokeWidth="1.5" />
      {/* Collar band */}
      <rect x="85" y="90" width="70" height="7" rx="2" fill="#2B2926" />
    </svg>
  );
}

function SconceIllustration() {
  return (
    <svg viewBox="0 0 240 180" fill="none" className="w-full h-full drop-shadow-md">
      {/* Ambient warm wall halo */}
      <circle cx="132" cy="84" r="56" fill="#F3E2BA" opacity="0.55" />
      {/* Wall backplate */}
      <rect x="58" y="42" width="14" height="84" rx="2" fill="#232321" />
      {/* Articulated arm */}
      <path d="M72 72H128" stroke="#232321" strokeWidth="4" strokeLinecap="round" />
      <circle cx="102" cy="72" r="4" fill="#B69554" />
      {/* Dome sconce shade */}
      <path
        d="M104 68C104 49 121 36 142 36C163 36 180 49 180 68H104Z"
        fill="#2B2B28"
      />
      {/* Warm inner glow */}
      <ellipse cx="142" cy="70" rx="26" ry="6" fill="#F5D598" />
      {/* Subtle lower stem */}
      <line x1="142" y1="76" x2="142" y2="128" stroke="#232321" strokeWidth="2" strokeDasharray="3 4" opacity="0.35" />
    </svg>
  );
}

function AtomizerIllustration() {
  return (
    <svg viewBox="0 0 240 180" fill="none" className="w-full h-full drop-shadow-md">
      <ellipse cx="120" cy="154" rx="48" ry="8" fill="#BEB7A8" opacity="0.55" />
      {/* Main brushed brass cylinder */}
      <rect x="94" y="42" width="52" height="108" rx="6" fill="url(#brassGrad)" stroke="#4C3F23" strokeWidth="1.5" />
      {/* Cap seam */}
      <line x1="94" y1="74" x2="146" y2="74" stroke="#4C3F23" strokeWidth="1.5" />
      {/* Engraved detail */}
      <rect x="108" y="96" width="24" height="32" rx="2" stroke="#4C3F23" strokeWidth="1" opacity="0.5" />
      {/* Secondary glass refill vial */}
      <rect x="160" y="76" width="18" height="72" rx="4" fill="#C98A3D" fillOpacity="0.85" stroke="#4C3F23" strokeWidth="1.5" />
      <rect x="163" y="64" width="12" height="12" rx="1" fill="#232321" />
      <defs>
        <linearGradient id="brassGrad" x1="94" y1="42" x2="146" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DFC484" />
          <stop offset="0.5" stopColor="#BA9B5A" />
          <stop offset="1" stopColor="#8F7137" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function FolioIllustration() {
  return (
    <svg viewBox="0 0 240 180" fill="none" className="w-full h-full drop-shadow-md">
      <ellipse cx="120" cy="154" rx="70" ry="8" fill="#BEB7A8" opacity="0.55" />
      {/* Leather sleeve body */}
      <rect x="52" y="38" width="136" height="110" rx="6" fill="#8C7E6E" stroke="#362F28" strokeWidth="2" />
      {/* Stitched perimeter */}
      <rect x="60" y="46" width="120" height="94" rx="4" stroke="#EDE8DF" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
      {/* Diagonal slip pocket */}
      <path d="M52 108L188 86V142C188 145.3 185.3 148 182 148H58C54.7 148 52 145.3 52 142V108Z" fill="#776A5B" stroke="#362F28" strokeWidth="1.5" />
      {/* Brass zipper pull */}
      <rect x="184" y="54" width="8" height="18" rx="2" fill="#C5A358" stroke="#362F28" strokeWidth="1.2" />
    </svg>
  );
}

function FallbackStudioMark({ category }: { category: string }) {
  return (
    <div className="text-center px-6">
      <div className="w-12 h-12 mx-auto mb-3 border border-[#161614]/20 rounded-full flex items-center justify-center font-display text-xl text-[#161614]">
        V
      </div>
      <p className="text-xs uppercase tracking-[0.2em] text-stone-500">{category}</p>
    </div>
  );
}
