import { ArrowRight, Search, Sparkles, Tag, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CartItem, CartView } from './components/CartView';
import { LuxoraLogo } from './components/LuxoraLogo';
import { ActiveView, Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailView } from './components/ProductDetailView';
import { WishlistView } from './components/WishlistView';
import {
  getDiscountPercent,
  HERO_IMAGE,
  PRODUCT_CATEGORIES,
  Product,
  ProductCategory,
  PRODUCTS,
} from './data/products';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

const CART_STORAGE_KEY = 'luxora_cart_v1';
const WISHLIST_STORAGE_KEY = 'luxora_wishlist_v1';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);

  // Catalog filter & search states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');
  const [onlyOffers, setOnlyOffers] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  // Persistent Cart & Wishlist
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved) as Array<{
        productId: string;
        variantName: string;
        quantity: number;
      }>;
      return parsed
        .map((entry) => {
          const found = PRODUCTS.find((p) => p.id === entry.productId);
          if (!found) return null;
          return {
            product: found,
            variantName: entry.variantName,
            quantity: Math.max(1, entry.quantity),
          };
        })
        .filter((x): x is CartItem => x !== null);
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [toastMessage, setToastMessage] = useState<{
    text: string;
    actionLabel?: string;
    onAction?: () => void;
  } | null>(null);

  useEffect(() => {
    try {
      const compact = cart.map((item) => ({
        productId: item.product.id,
        variantName: item.variantName,
        quantity: item.quantity,
      }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  const showToast = (text: string, actionLabel?: string, onAction?: () => void) => {
    setToastMessage({ text, actionLabel, onAction });
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0],
    [selectedProductId]
  );

  const relatedProducts = useMemo(() => {
    return PRODUCTS.filter(
      (p) => p.id !== selectedProduct.id && p.category === selectedProduct.category
    )
      .concat(
        PRODUCTS.filter(
          (p) => p.id !== selectedProduct.id && p.category !== selectedProduct.category
        )
      )
      .slice(0, 3);
  }, [selectedProduct]);

  const wishlistedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const newArrivals = useMemo(
    () => PRODUCTS.filter((p) => p.isNewArrival),
    []
  );

  const filteredCatalog = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesOffers = !onlyOffers || getDiscountPercent(product) > 0;
      const matchesQuery =
        query === '' ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.shortTagline.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesOffers && matchesQuery;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
        break;
    }

    return sorted;
  }, [searchQuery, selectedCategory, onlyOffers, sortBy]);

  const activeOfferCount = useMemo(
    () => PRODUCTS.filter((p) => getDiscountPercent(p) > 0).length,
    []
  );

  const handleAddToCart = (
    product: Product,
    variantName = product.variants[0]?.name ?? 'Standard',
    quantity = 1
  ) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.variantName === variantName
      );
      if (existingIdx >= 0) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { product, variantName, quantity }];
    });

    showToast(`${product.name} added to bag`, 'View Bag', () => {
      setActiveView('cart');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const handleUpdateCartQuantity = (
    productId: string,
    variantName: string,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.variantName === variantName) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, variantName: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.variantName === variantName)
      )
    );
  };

  const handleToggleWishlist = (productId: string) => {
    const targetProduct = PRODUCTS.find((p) => p.id === productId);
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (targetProduct) showToast(`Removed ${targetProduct.name} from wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (targetProduct) {
        showToast(`Saved ${targetProduct.name} to wishlist`, 'View Wishlist', () => {
          setActiveView('wishlist');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
      return [...prev, productId];
    });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setActiveView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = (sectionId?: string, filterOffers?: boolean) => {
    setActiveView('home');
    if (typeof filterOffers === 'boolean') {
      setOnlyOffers(filterOffers);
      if (filterOffers) {
        setSelectedCategory('All');
      }
    }
    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleMoveAllWishlistToCart = () => {
    wishlistedProducts.forEach((product) => {
      handleAddToCart(product, product.variants[0]?.name ?? 'Standard', 1);
    });
    setActiveView('cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#161614]">
      <Navbar
        activeView={activeView}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onNavigateHome={handleNavigateHome}
        onOpenWishlist={() => {
          setActiveView('wishlist');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenCart={() => {
          setActiveView('cart');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <>
            {/* 1. Architectural Hero Banner */}
            <section className="border-b border-[#E4E0D7] bg-[#F2EFE8]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                  <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-2">
                    <div className="space-y-5">
                      <p className="text-xs uppercase tracking-[0.2em] font-medium text-stone-500">
                        LUXORA Winter Atelier
                      </p>
                      <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#161614] leading-[1.06] text-balance">
                        Rare objects sculpted for quiet daily rituals.
                      </h1>
                      <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-md">
                        Skeleton tourbillon timepieces, solid walnut vinyl audio, Italian marble chess sets, architectural lighting, and bespoke eyewear.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleNavigateHome('catalog-section', false)}
                        className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-md bg-[#161614] text-[#F7F5F0] text-xs font-semibold uppercase tracking-wider hover:bg-stone-800 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Explore Collection</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigateHome('catalog-section', true)}
                        className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-md border border-[#161614]/25 bg-white text-[#161614] text-xs font-semibold uppercase tracking-wider hover:border-[#161614] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Tag className="w-3.5 h-3.5 text-[#B91C1C]" aria-hidden="true" />
                        <span>Seasonal Offers ({activeOfferCount})</span>
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="relative aspect-[16/9] lg:h-full w-full rounded-lg overflow-hidden border border-[#E4E0D7] bg-[#E8E3D9]">
                      <img
                        src={HERO_IMAGE}
                        alt="LUXORA brass table lamp, wireless acoustic speaker, and amber fragrance bottle on travertine plinth"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none" />
                      <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 text-white">
                        <div className="space-y-0.5">
                          <p className="text-[11px] uppercase tracking-[0.18em] text-white/80">
                            LUXORA Signature Edit
                          </p>
                          <p className="font-display text-xl sm:text-2xl font-medium">
                            Solis Brass · Monolith Audio · Aurea No. 13
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSelectProduct(PRODUCTS[0])}
                          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white/95 text-[#161614] text-xs font-semibold hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>Explore Tourbillon</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Search Bar, Categories & Featured Collection */}
            <section
              id="catalog-section"
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div className="space-y-1.5">
                  <p className="text-xs uppercase tracking-[0.18em] text-stone-500 font-medium">
                    Curated Catalog
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#161614]">
                    Featured Products
                  </h2>
                </div>

                {/* Live Search Bar */}
                <div className="w-full md:w-96 relative">
                  <label htmlFor="store-search" className="sr-only">
                    Search LUXORA products
                  </label>
                  <Search
                    className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="store-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search turntables, watches, chess, espresso..."
                    className="w-full pl-10 pr-10 py-2.5 min-h-[44px] bg-white border border-[#DED9CE] rounded-md text-sm text-[#161614] placeholder:text-stone-400 focus:outline-none focus:border-[#161614] transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-stone-400 hover:text-[#161614] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Category Filter Strip + Offer Filter + Sort */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E4E0D7]">
                <div
                  className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
                  role="tablist"
                  aria-label="Product Categories"
                >
                  {PRODUCT_CATEGORIES.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-3.5 py-2 min-h-[40px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-[#161614] text-[#F7F5F0]'
                            : 'bg-white border border-[#E4E0D7] text-stone-600 hover:text-[#161614] hover:border-stone-400'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-3 shrink-0 flex-wrap">
                  <button
                    type="button"
                    aria-pressed={onlyOffers}
                    onClick={() => setOnlyOffers((prev) => !prev)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-md text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      onlyOffers
                        ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                        : 'bg-white text-[#B91C1C] border-[#B91C1C]/30 hover:border-[#B91C1C]'
                    }`}
                  >
                    <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Offers Only</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <label htmlFor="sort-select" className="text-xs text-stone-500 whitespace-nowrap">
                      Sort:
                    </label>
                    <select
                      id="sort-select"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="min-h-[40px] px-3 py-1.5 bg-white border border-[#E4E0D7] rounded-md text-xs font-medium text-[#161614] focus:outline-none focus:border-[#161614] cursor-pointer"
                    >
                      <option value="featured">Featured</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="rating">Top Rated</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Search / Filter Result Summary */}
              {(searchQuery || selectedCategory !== 'All' || onlyOffers) && (
                <div className="mb-6 flex items-center justify-between gap-4 text-xs text-stone-600">
                  <p className="tabular-nums">
                    Showing <span className="font-semibold text-[#161614]">{filteredCatalog.length}</span>{' '}
                    {filteredCatalog.length === 1 ? 'product' : 'products'}
                    {searchQuery ? ` for “${searchQuery}”` : ''}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                      setOnlyOffers(false);
                    }}
                    className="font-medium text-[#161614] underline underline-offset-4 cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              )}

              {/* Product Grid */}
              {filteredCatalog.length === 0 ? (
                <div className="bg-white border border-[#E6E2DA] rounded-lg p-12 text-center space-y-3">
                  <h3 className="font-display text-2xl font-semibold text-[#161614]">
                    No matching products found
                  </h3>
                  <p className="text-sm text-stone-500">
                    Try adjusting your search keywords or clearing active category filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                      setOnlyOffers(false);
                    }}
                    className="mt-2 px-5 py-2.5 rounded-md bg-[#161614] text-[#F7F5F0] text-xs font-semibold uppercase tracking-wider hover:bg-stone-800 transition-colors cursor-pointer"
                  >
                    Show All Products
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {filteredCatalog.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlistIds.includes(product.id)}
                      onSelectProduct={handleSelectProduct}
                      onAddToCart={(p) => handleAddToCart(p)}
                      onToggleWishlist={handleToggleWishlist}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* 3. New Arrivals Section */}
            <section
              id="new-arrivals-section"
              className="border-t border-[#E4E0D7] bg-[#F1EFE9]"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-stone-500 font-medium">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Collector&apos;s Edit</span>
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#161614]">
                      New Arrivals
                    </h2>
                  </div>
                  <p className="text-sm text-stone-600 max-w-md">
                    Limited-run skeleton horology, walnut vinyl playback, Carrara marble games, and Sabae titanium eyewear.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {newArrivals.map((product) => (
                    <ProductCard
                      key={`new-${product.id}`}
                      product={product}
                      isWishlisted={wishlistIds.includes(product.id)}
                      onSelectProduct={handleSelectProduct}
                      onAddToCart={(p) => handleAddToCart(p)}
                      onToggleWishlist={handleToggleWishlist}
                    />
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {activeView === 'product' && (
          <ProductDetailView
            key={selectedProduct.id}
            product={selectedProduct}
            relatedProducts={relatedProducts}
            isWishlisted={wishlistIds.includes(selectedProduct.id)}
            wishlistIds={wishlistIds}
            onBack={() => handleNavigateHome('catalog-section')}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            onGoToCart={() => {
              setActiveView('cart');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'cart' && (
          <CartView
            items={cart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onClearCart={() => setCart([])}
            onContinueShopping={() => handleNavigateHome('catalog-section', false)}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {activeView === 'wishlist' && (
          <WishlistView
            products={wishlistedProducts}
            wishlistIds={wishlistIds}
            onBack={() => handleNavigateHome('catalog-section', false)}
            onSelectProduct={handleSelectProduct}
            onAddToCart={(p) => handleAddToCart(p)}
            onToggleWishlist={handleToggleWishlist}
            onMoveAllToCart={handleMoveAllWishlistToCart}
          />
        )}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-[#E4E0D7] bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-stone-500">
          <div className="space-y-1.5">
            <LuxoraLogo size="sm" />
            <p>Curated luxury objects, horology, vinyl audio, and bespoke essentials.</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => handleNavigateHome('catalog-section', false)}
              className="hover:text-[#161614] transition-colors cursor-pointer"
            >
              Collection
            </button>
            <button
              type="button"
              onClick={() => handleNavigateHome('new-arrivals-section', false)}
              className="hover:text-[#161614] transition-colors cursor-pointer"
            >
              New Arrivals
            </button>
            <button
              type="button"
              onClick={() => handleNavigateHome('catalog-section', true)}
              className="hover:text-[#161614] transition-colors cursor-pointer"
            >
              Offers
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveView('wishlist');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#161614] transition-colors cursor-pointer"
            >
              Wishlist
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveView('cart');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#161614] transition-colors cursor-pointer"
            >
              Shopping Bag
            </button>
          </div>

          <p className="tabular-nums">© {new Date().getFullYear()} LUXORA Atelier.</p>
        </div>
      </footer>

      {/* Non-blocking Action Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#161614] text-[#F7F5F0] px-4 py-3 rounded-lg shadow-lg flex items-center gap-4 text-xs max-w-sm border border-stone-700"
        >
          <span className="font-medium leading-snug">{toastMessage.text}</span>
          {toastMessage.actionLabel && toastMessage.onAction && (
            <button
              type="button"
              onClick={() => {
                toastMessage.onAction?.();
                setToastMessage(null);
              }}
              className="font-semibold uppercase tracking-wider text-amber-300 hover:text-amber-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {toastMessage.actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
