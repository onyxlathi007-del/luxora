import { ArrowLeft, Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react';
import { useState } from 'react';
import { formatCurrency, getDiscountPercent, Product } from '../data/products';
import { OfferBadge } from './OfferBadge';
import { ProductArtwork } from './ProductArtwork';
import { ProductCard } from './ProductCard';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
  isWishlisted: boolean;
  wishlistIds: string[];
  onBack: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, variantName: string, quantity: number) => void;
  onToggleWishlist: (productId: string) => void;
  onGoToCart: () => void;
}

export function ProductDetailView({
  product,
  relatedProducts,
  isWishlisted,
  wishlistIds,
  onBack,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  onGoToCart,
}: ProductDetailViewProps) {
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants[0]?.name ?? 'Standard'
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const discountPercent = getDiscountPercent(product);
  const hasDiscount = discountPercent > 0;

  const handleAdd = () => {
    onAddToCart(product, selectedVariant, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Back / Breadcrumb */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-[#161614] transition-colors cursor-pointer py-2"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Collection</span>
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs text-stone-500">
          <span>{product.category}</span>
          <span aria-hidden="true">/</span>
          <span className="font-mono text-stone-700">{product.sku}</span>
        </div>
      </div>

      {/* Contiguous Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Studio Gallery */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <div className="relative aspect-[4/3] w-full bg-[#EFECE5] border border-[#E6E2DA] rounded-lg overflow-hidden">
            <ProductArtwork product={product} />
            {hasDiscount && (
              <div className="absolute top-4 left-4 z-10">
                <OfferBadge discountPercent={discountPercent} size="md" />
              </div>
            )}
          </div>
        </div>

        {/* Right Purchase Controls & Specifications */}
        <div className="lg:col-span-5 bg-white border border-[#E6E2DA] rounded-lg p-6 sm:p-8 space-y-6">
          <div className="space-y-3 border-b border-[#F0EDE6] pb-6">
            <div className="flex items-center justify-between gap-3 text-xs text-stone-500">
              <span className="uppercase tracking-[0.14em] font-medium">
                {product.category}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums text-stone-700 font-medium">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-stone-400">· {product.reviewCount} reviews</span>
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#161614] leading-tight text-balance">
              {product.name}
            </h1>

            {/* Pricing Display */}
            <div className="pt-2 flex items-center flex-wrap gap-3">
              {hasDiscount ? (
                <>
                  <span className="text-2xl font-bold text-[#B91C1C] tabular-nums">
                    {formatCurrency(product.price)}
                  </span>
                  <span className="text-lg text-stone-400 line-through tabular-nums">
                    {formatCurrency(product.originalPrice)}
                  </span>
                  <OfferBadge discountPercent={discountPercent} />
                </>
              ) : (
                <span className="text-2xl font-semibold text-[#161614] tabular-nums">
                  {formatCurrency(product.price)}
                </span>
              )}
            </div>

            {hasDiscount && (
              <p className="text-xs font-medium text-[#B91C1C] tabular-nums">
                Limited seasonal offer — you save{' '}
                {formatCurrency(product.originalPrice - product.price)} per piece.
              </p>
            )}
          </div>

          <p className="text-sm text-stone-600 leading-relaxed">{product.description}</p>

          {/* Finish / Variant Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-wider text-stone-500 font-medium">
                Finish / Edition
              </span>
              <span className="font-medium text-[#161614]">{selectedVariant}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => {
                const isSelected = selectedVariant === variant.name;
                return (
                  <button
                    key={variant.name}
                    type="button"
                    onClick={() => setSelectedVariant(variant.name)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-md text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'border-[#161614] bg-[#161614] text-[#F7F5F0]'
                        : 'border-[#E0DBD0] bg-[#FAF9F6] text-[#161614] hover:border-stone-400'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: variant.swatchHex }}
                      aria-hidden="true"
                    />
                    <span>{variant.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Primary Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div
                className="inline-flex items-center border border-[#E0DBD0] rounded-md bg-[#FAF9F6]"
                role="group"
                aria-label="Quantity"
              >
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-11 flex items-center justify-center text-stone-700 hover:bg-stone-200/60 transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-11 flex items-center justify-center text-stone-700 hover:bg-stone-200/60 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 min-h-[44px] px-5 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  addedFeedback
                    ? 'bg-emerald-800 text-white'
                    : 'bg-[#161614] text-[#F7F5F0] hover:bg-stone-800'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Added · {formatCurrency(product.price * quantity)}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>Add to Cart · {formatCurrency(product.price * quantity)}</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                className={`min-h-[42px] px-4 py-2 rounded-md border text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  isWishlisted
                    ? 'border-[#B91C1C]/30 bg-[#FEF2F2] text-[#B91C1C]'
                    : 'border-[#E0DBD0] bg-white text-[#161614] hover:bg-stone-50'
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${isWishlisted ? 'fill-[#B91C1C] text-[#B91C1C]' : ''}`}
                  aria-hidden="true"
                />
                <span>{isWishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}</span>
              </button>

              <button
                type="button"
                onClick={onGoToCart}
                className="min-h-[42px] px-4 py-2 rounded-md border border-[#E0DBD0] bg-white text-[#161614] hover:bg-stone-50 text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap"
              >
                View Shopping Bag
              </button>
            </div>
          </div>

          {/* Specifications */}
          <div className="pt-4 border-t border-[#F0EDE6] space-y-3">
            <h2 className="font-sans text-xs uppercase tracking-[0.14em] font-semibold text-stone-500">
              Specifications
            </h2>
            <dl className="divide-y divide-[#F0EDE6] text-xs">
              {product.specs.map((spec) => (
                <div key={spec.label} className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-stone-500 shrink-0">{spec.label}</dt>
                  <dd className="text-[#161614] font-medium text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Shipping & Warranty */}
          <div className="pt-2 grid grid-cols-2 gap-3 text-xs text-stone-600">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-stone-500 shrink-0" aria-hidden="true" />
              <span>Free delivery over $250</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-stone-500 shrink-0" aria-hidden="true" />
              <span>2-Year Atelier Warranty</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#E4E0D7]">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#161614]">
              Complementary Pieces
            </h2>
            <button
              type="button"
              onClick={onBack}
              className="text-xs font-semibold uppercase tracking-wider text-stone-600 hover:text-[#161614] underline underline-offset-4 cursor-pointer"
            >
              Browse Full Catalog
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                isWishlisted={wishlistIds.includes(item.id)}
                onSelectProduct={onSelectProduct}
                onAddToCart={(p) => onAddToCart(p, p.variants[0]?.name ?? 'Standard', 1)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
