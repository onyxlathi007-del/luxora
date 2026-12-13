import { ArrowLeft, Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../data/products';
import { ProductCard } from './ProductCard';

interface WishlistViewProps {
  products: Product[];
  wishlistIds: string[];
  onBack: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onMoveAllToCart: () => void;
}

export function WishlistView({
  products,
  wishlistIds,
  onBack,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  onMoveAllToCart,
}: WishlistViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-600 hover:text-[#161614] transition-colors cursor-pointer mb-3"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Storefront</span>
          </button>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#161614]">
            Saved Wishlist ({products.length})
          </h1>
        </div>

        {products.length > 0 && (
          <button
            type="button"
            onClick={onMoveAllToCart}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-md bg-[#161614] text-[#F7F5F0] text-xs font-semibold uppercase tracking-wider hover:bg-stone-800 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Add All to Bag</span>
          </button>
        )}
      </div>

      {products.length === 0 ? (
        <div className="bg-white border border-[#E6E2DA] rounded-lg p-12 text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#F1EFEA] text-stone-600 flex items-center justify-center">
            <Heart className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#161614]">
            No pieces saved yet
          </h2>
          <p className="text-sm text-stone-500 max-w-md mx-auto">
            Tap the heart icon on any object to save it here for later comparison or purchase.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onBack}
              className="px-6 py-3 rounded-md bg-[#161614] text-[#F7F5F0] text-xs font-semibold uppercase tracking-wider hover:bg-stone-800 transition-colors cursor-pointer"
            >
              Browse Collection
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      )}
    </div>
  );
}
