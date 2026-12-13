import { Check, Heart, ShoppingBag, Star } from 'lucide-react';
import { useState } from 'react';
import { formatCurrency, getDiscountPercent, Product } from '../data/products';
import { OfferBadge } from './OfferBadge';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const discountPercent = getDiscountPercent(product);
  const hasDiscount = discountPercent > 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleWishlist(product.id);
  };

  return (
    <article className="group bg-white border border-[#E6E2DA] rounded-lg overflow-hidden flex flex-col transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-12px_rgba(22,22,20,0.12)]">
      {/* Studio Image Container (4:3) */}
      <div
        onClick={() => onSelectProduct(product)}
        className="relative aspect-[4/3] w-full bg-[#EFECE5] overflow-hidden cursor-pointer"
      >
        <ProductArtwork product={product} />

        <div className="absolute inset-x-0 bottom-0 px-3.5 py-2.5 bg-gradient-to-t from-black/55 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none flex items-center justify-between text-[11px] font-medium tracking-wider uppercase text-white">
          <span>View Details</span>
          <span className="font-mono opacity-85">{product.sku}</span>
        </div>

        {/* Animated OFFER badge — rendered strictly on products with active discounts */}
        {hasDiscount && (
          <div className="absolute top-3 left-3 z-10 pointer-events-none">
            <OfferBadge discountPercent={discountPercent} />
          </div>
        )}

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={isWishlisted}
          className={`absolute top-2.5 right-2.5 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161614] ${
            isWishlisted
              ? 'bg-[#161614] text-white shadow-sm'
              : 'bg-white/90 text-[#161614] hover:bg-white shadow-sm'
          }`}
        >
          <Heart
            className={`w-4 h-4 transition-transform duration-150 ${
              isWishlisted ? 'fill-[#DC2626] text-[#DC2626] scale-110' : ''
            }`}
          />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          {/* Category + Rating Metadata (unboxed text, zero pills) */}
          <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
            <span className="uppercase tracking-[0.11em] font-medium truncate">
              {product.category}
              {product.editionLabel ? ` · ${product.editionLabel}` : ''}
            </span>
            <span className="inline-flex items-center gap-1 tabular-nums shrink-0 text-stone-700 font-medium">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-stone-400">({product.reviewCount})</span>
            </span>
          </div>

          {/* Product Name */}
          <h3 className="font-sans text-base font-semibold text-[#161614] leading-snug">
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="text-left hover:underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#161614]"
            >
              {product.name}
            </button>
          </h3>

          <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">
            {product.shortTagline}
          </p>
        </div>

        {/* Pricing + Add to Cart Row */}
        <div className="pt-3 border-t border-[#F0EDE6] space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            {hasDiscount ? (
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <span className="text-lg font-bold text-[#B91C1C] tabular-nums">
                  {formatCurrency(product.price)}
                </span>
                <span className="text-sm text-stone-400 line-through tabular-nums">
                  {formatCurrency(product.originalPrice)}
                </span>
              </div>
            ) : (
              <span className="text-lg font-semibold text-[#161614] tabular-nums">
                {formatCurrency(product.price)}
              </span>
            )}

            {hasDiscount && (
              <span className="text-xs font-medium text-[#B91C1C] tabular-nums whitespace-nowrap">
                Save {formatCurrency(product.originalPrice - product.price)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`w-full py-2.5 px-4 min-h-[42px] rounded-md text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161614] ${
              justAdded
                ? 'bg-emerald-800 text-white'
                : 'bg-[#161614] text-[#F7F5F0] hover:bg-stone-800'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
