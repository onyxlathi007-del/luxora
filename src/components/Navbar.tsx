import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { LuxoraLogo } from './LuxoraLogo';

export type ActiveView = 'home' | 'product' | 'cart' | 'wishlist';

interface NavbarProps {
  activeView: ActiveView;
  cartCount: number;
  wishlistCount: number;
  onNavigateHome: (sectionId?: string, filterOffers?: boolean) => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
}

export function Navbar({
  activeView,
  cartCount,
  wishlistCount,
  onNavigateHome,
  onOpenWishlist,
  onOpenCart,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#E4E0D7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Unique Brand Monogram + Wordmark (single line) */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigateHome();
          }}
          className="inline-flex items-center hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161614]"
          aria-label="LUXORA Home"
        >
          <LuxoraLogo size="md" />
        </button>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <button
            type="button"
            onClick={() => onNavigateHome('catalog-section', false)}
            className={`hover:text-[#161614] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b border-transparent hover:border-[#161614] ${
              activeView === 'home' ? 'text-[#161614]' : ''
            }`}
          >
            Shop
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('new-arrivals-section', false)}
            className="hover:text-[#161614] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b border-transparent hover:border-[#161614]"
          >
            New Arrivals
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('catalog-section', true)}
            className="hover:text-[#B91C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b border-transparent hover:border-[#B91C1C]"
          >
            Offers
          </button>
          <button
            type="button"
            onClick={onOpenWishlist}
            className={`hover:text-[#161614] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b ${
              activeView === 'wishlist'
                ? 'text-[#161614] border-[#161614]'
                : 'border-transparent hover:border-[#161614]'
            }`}
          >
            Wishlist{wishlistCount > 0 ? ` (${wishlistCount})` : ''}
          </button>
        </nav>

        {/* Zone 3: 1 primary action (Shopping Bag) + Mobile trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenCart();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-semibold tracking-wider uppercase bg-[#161614] text-[#F7F5F0] hover:bg-stone-800 transition-colors rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161614]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#161614] rounded-md hover:bg-stone-200/70 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4E0D7] bg-[#F7F5F0] px-4 py-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateHome('catalog-section', false);
            }}
            className="text-left py-2.5 px-3 text-sm font-medium text-[#161614] hover:bg-stone-200/50 rounded-md cursor-pointer"
          >
            Shop Collection
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateHome('new-arrivals-section', false);
            }}
            className="text-left py-2.5 px-3 text-sm font-medium text-[#161614] hover:bg-stone-200/50 rounded-md cursor-pointer"
          >
            New Arrivals
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateHome('catalog-section', true);
            }}
            className="text-left py-2.5 px-3 text-sm font-medium text-[#B91C1C] hover:bg-stone-200/50 rounded-md cursor-pointer"
          >
            Active Offers
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenWishlist();
            }}
            className="text-left py-2.5 px-3 text-sm font-medium text-[#161614] hover:bg-stone-200/50 rounded-md cursor-pointer"
          >
            Wishlist ({wishlistCount})
          </button>
        </div>
      )}
    </header>
  );
}
