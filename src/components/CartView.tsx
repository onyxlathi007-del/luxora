import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { formatCurrency, getDiscountPercent, Product } from '../data/products';
import { OfferBadge } from './OfferBadge';
import { ProductArtwork } from './ProductArtwork';

export interface CartItem {
  product: Product;
  variantName: string;
  quantity: number;
}

interface CartViewProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, variantName: string, delta: number) => void;
  onRemoveItem: (productId: string, variantName: string) => void;
  onClearCart: () => void;
  onContinueShopping: () => void;
  onSelectProduct: (product: Product) => void;
}

const FREE_SHIPPING_THRESHOLD = 250;
const STANDARD_SHIPPING_FEE = 18;

export function CartView({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onContinueShopping,
  onSelectProduct,
}: CartViewProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [orderConfirmation, setOrderConfirmation] = useState<{
    orderNumber: string;
    total: number;
    customerName: string;
    itemCount: number;
  } | null>(null);
  const [formError, setFormError] = useState('');

  const originalSubtotal = items.reduce(
    (sum, item) => sum + item.product.originalPrice * item.quantity,
    0
  );
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalSavings = Math.max(0, originalSubtotal - subtotal);
  const shippingFee =
    items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const totalAmount = subtotal + shippingFee;
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim() || !shippingAddress.trim()) {
      setFormError('Please complete your name, email, and shipping address.');
      return;
    }
    setFormError('');
    const orderNumber = `LXR-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderConfirmation({
      orderNumber,
      total: totalAmount,
      customerName: customerName.trim(),
      itemCount: totalCount,
    });
    onClearCart();
  };

  if (orderConfirmation) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="bg-white border border-[#E6E2DA] rounded-lg p-8 sm:p-12 space-y-5">
          <div className="w-12 h-12 mx-auto rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-stone-500">
              Order {orderConfirmation.orderNumber} Confirmed
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#161614]">
              Thank you, {orderConfirmation.customerName}
            </h1>
            <p className="text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
              Your order of {orderConfirmation.itemCount}{' '}
              {orderConfirmation.itemCount === 1 ? 'piece' : 'pieces'} totaling{' '}
              <span className="font-semibold text-[#161614] tabular-nums">
                {formatCurrency(orderConfirmation.total)}
              </span>{' '}
              is now being prepared at the LUXORA atelier.
            </p>
          </div>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setOrderConfirmation(null);
                onContinueShopping();
              }}
              className="px-6 py-3 rounded-md bg-[#161614] text-[#F7F5F0] text-xs font-semibold uppercase tracking-wider hover:bg-stone-800 transition-colors cursor-pointer"
            >
              Return to Storefront
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="flex items-center justify-between gap-4 mb-8">
        <div>
          <button
            type="button"
            onClick={onContinueShopping}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-600 hover:text-[#161614] transition-colors cursor-pointer mb-3"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Continue Shopping</span>
          </button>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#161614]">
            Shopping Bag ({totalCount})
          </h1>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={onClearCart}
            className="text-xs font-medium text-stone-500 hover:text-[#B91C1C] transition-colors underline underline-offset-4 cursor-pointer"
          >
            Clear Bag
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="bg-white border border-[#E6E2DA] rounded-lg p-12 text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#F1EFEA] text-stone-600 flex items-center justify-center">
            <ShoppingBag className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#161614]">
            Your bag is currently empty
          </h2>
          <p className="text-sm text-stone-500 max-w-md mx-auto">
            Explore our collection of timepieces, sculptural lighting, fragrances, and crafted leather goods.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onContinueShopping}
              className="px-6 py-3 rounded-md bg-[#161614] text-[#F7F5F0] text-xs font-semibold uppercase tracking-wider hover:bg-stone-800 transition-colors cursor-pointer"
            >
              Explore Collection
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Itemized Cart List */}
          <div className="lg:col-span-7 space-y-4">
            {/* Free shipping progress banner */}
            <div className="bg-white border border-[#E6E2DA] rounded-lg p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#161614]">
                  {remainingForFreeShipping === 0
                    ? 'Complimentary insured courier shipping unlocked.'
                    : `Add ${formatCurrency(remainingForFreeShipping)} more for complimentary shipping.`}
                </span>
                <span className="tabular-nums text-stone-500">
                  {Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100))}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-[#EFECE5] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#161614] transition-all duration-300"
                  style={{
                    width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                  }}
                />
              </div>
            </div>

            {items.map((item) => {
              const discountPercent = getDiscountPercent(item.product);
              const hasDiscount = discountPercent > 0;
              const lineTotal = item.product.price * item.quantity;
              const lineOriginalTotal = item.product.originalPrice * item.quantity;

              return (
                <div
                  key={`${item.product.id}-${item.variantName}`}
                  className="bg-white border border-[#E6E2DA] rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-5"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item.product)}
                    className="w-full sm:w-32 aspect-[4/3] bg-[#EFECE5] rounded-md overflow-hidden shrink-0 cursor-pointer"
                  >
                    <ProductArtwork product={item.product} />
                  </button>

                  <div className="flex-1 flex flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] uppercase tracking-wider text-stone-500">
                            {item.product.category}
                          </span>
                          {hasDiscount && <OfferBadge discountPercent={discountPercent} />}
                        </div>
                        <h3 className="font-sans text-base font-semibold text-[#161614]">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(item.product)}
                            className="text-left hover:underline underline-offset-4 cursor-pointer"
                          >
                            {item.product.name}
                          </button>
                        </h3>
                        <p className="text-xs text-stone-500">Finish: {item.variantName}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.variantName)}
                        aria-label={`Remove ${item.product.name}`}
                        className="p-2 text-stone-400 hover:text-[#B91C1C] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#F0EDE6]">
                      {/* Quantity Stepper */}
                      <div className="inline-flex items-center border border-[#E0DBD0] rounded-md bg-[#FAF9F6]">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.product.id, item.variantName, -1)
                          }
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          className="w-9 h-9 flex items-center justify-center text-stone-700 hover:bg-stone-200/60 transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-9 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.product.id, item.variantName, 1)
                          }
                          aria-label={`Increase quantity of ${item.product.name}`}
                          className="w-9 h-9 flex items-center justify-center text-stone-700 hover:bg-stone-200/60 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Line Item Total */}
                      <div className="text-right">
                        {hasDiscount ? (
                          <div className="flex items-baseline gap-2 justify-end">
                            <span className="text-base font-bold text-[#B91C1C] tabular-nums">
                              {formatCurrency(lineTotal)}
                            </span>
                            <span className="text-xs text-stone-400 line-through tabular-nums">
                              {formatCurrency(lineOriginalTotal)}
                            </span>
                          </div>
                        ) : (
                          <span className="text-base font-semibold text-[#161614] tabular-nums">
                            {formatCurrency(lineTotal)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary & Checkout Module */}
          <aside className="lg:col-span-5 bg-white border border-[#E6E2DA] rounded-lg p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
            <h2 className="font-display text-2xl font-semibold text-[#161614]">
              Order Summary
            </h2>

            <dl className="space-y-3 text-sm border-b border-[#F0EDE6] pb-5">
              {totalSavings > 0 && (
                <>
                  <div className="flex items-center justify-between text-stone-500">
                    <dt>Original Retail</dt>
                    <dd className="tabular-nums line-through">
                      {formatCurrency(originalSubtotal)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between text-[#B91C1C] font-medium">
                    <dt>Active Offer Savings</dt>
                    <dd className="tabular-nums">-{formatCurrency(totalSavings)}</dd>
                  </div>
                </>
              )}

              <div className="flex items-center justify-between text-stone-700">
                <dt>Subtotal ({totalCount} {totalCount === 1 ? 'item' : 'items'})</dt>
                <dd className="font-medium tabular-nums">{formatCurrency(subtotal)}</dd>
              </div>

              <div className="flex items-center justify-between text-stone-700">
                <dt>Insured Courier Shipping</dt>
                <dd className="font-medium tabular-nums">
                  {shippingFee === 0 ? 'Complimentary' : formatCurrency(shippingFee)}
                </dd>
              </div>
            </dl>

            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold uppercase tracking-wider text-[#161614]">
                Total Price
              </span>
              <span className="text-2xl font-bold text-[#161614] tabular-nums">
                {formatCurrency(totalAmount)}
              </span>
            </div>

            {/* Express Checkout Form */}
            <form onSubmit={handleCheckout} className="space-y-3.5 pt-2 border-t border-[#F0EDE6]">
              <h3 className="font-sans text-xs uppercase tracking-wider font-semibold text-stone-500">
                Shipping Details
              </h3>

              <div>
                <label htmlFor="checkout-name" className="sr-only">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  placeholder="Full Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E0DBD0] rounded-md text-[#161614] placeholder:text-stone-400 focus:outline-none focus:border-[#161614]"
                />
              </div>

              <div>
                <label htmlFor="checkout-email" className="sr-only">
                  Email Address
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  placeholder="Email Address"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E0DBD0] rounded-md text-[#161614] placeholder:text-stone-400 focus:outline-none focus:border-[#161614]"
                />
              </div>

              <div>
                <label htmlFor="checkout-address" className="sr-only">
                  Delivery Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  placeholder="Street Address, City & Postal Code"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E0DBD0] rounded-md text-[#161614] placeholder:text-stone-400 focus:outline-none focus:border-[#161614]"
                />
              </div>

              {formError && (
                <p className="text-xs text-[#B91C1C] font-medium" role="alert">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[46px] px-5 py-3 rounded-md bg-[#161614] text-[#F7F5F0] text-xs font-semibold uppercase tracking-wider hover:bg-stone-800 transition-colors cursor-pointer"
              >
                Complete Order · {formatCurrency(totalAmount)}
              </button>
            </form>
          </aside>
        </div>
      )}
    </div>
  );
}
