import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/formatCurrency';

export function Cart() {
  const {
    items,
    subtotal,
    couponCode,
    couponLabel,
    discountAmount,
    shippingFee,
    total,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [codeInput, setCodeInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(codeInput);
    setCouponMsg({ ok: res.ok, text: res.message });
    if (res.ok) setCodeInput('');
  };

  return (
    <div className="pt-[64px] sm:pt-[72px] bg-white min-h-screen">
      <div className="bg-[#F8F7F3] border-b border-[#E8E5DE] py-12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="eyebrow">Your Selection</p>
          <h1 className="font-display text-4xl sm:text-5xl mt-1">Shopping Cart</h1>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        {items.length === 0 ? (
          <div className="max-w-lg mx-auto text-center py-16 px-6 border border-[#E8E5DE] bg-[#F8F7F3] space-y-5">
            <ShoppingBag className="w-8 h-8 text-[#C2A16A] mx-auto" strokeWidth={1.4} />
            <h2 className="font-display text-3xl">Your cart is empty</h2>
            <p className="text-sm text-[#777777]">
              Explore our signature luxury watches to add your favourites.
            </p>
            <Link to="/shop" className="btn-luxury-primary">Continue Shopping</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 divide-y divide-[#E8E5DE] border-y border-[#E8E5DE]">
              {items.map((item) => (
                <div key={`${item.product.id}-${item.selectedStrap}`} className="py-6 flex gap-4 sm:gap-6">
                  <Link
                    to={`/product/${item.product.slug}`}
                    className="w-24 sm:w-28 h-28 sm:h-32 bg-[#F8F7F3] border border-[#E8E5DE] shrink-0 overflow-hidden"
                  >
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between gap-3">
                    <div className="flex justify-between gap-3">
                      <div>
                        <Link to={`/product/${item.product.slug}`} className="font-display text-xl sm:text-2xl hover:text-[#C2A16A]">
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-[#777777] mt-0.5">{item.selectedStrap}</p>
                      </div>
                      <span className="text-sm sm:text-base font-medium">
                        {formatINR(item.product.price * item.quantity)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-[#E8E5DE] bg-[#F8F7F3]">
                        <button type="button" onClick={() => updateQuantity(item.product.id, item.selectedStrap, item.quantity - 1)} className="px-3 py-1.5 cursor-pointer">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3.5 text-xs font-medium">{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.product.id, item.selectedStrap, item.quantity + 1)} className="px-3 py-1.5 cursor-pointer">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id, item.selectedStrap)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#777777] hover:text-[#171717] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4">
              <div className="bg-[#F8F7F3] border border-[#E8E5DE] p-6 sm:p-8 space-y-5 sticky top-24">
                <h2 className="font-display text-2xl">Order Summary</h2>

                {/* Coupon */}
                <form onSubmit={handleCoupon} className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.18em] text-[#777777] flex items-center gap-1.5">
                    <Tag className="w-3 h-3 text-[#C2A16A]" /> Demo Coupon (WATCHNEW10 / LUXURY15)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value)}
                      placeholder="Enter code"
                      className="flex-1 bg-white border border-[#E8E5DE] px-3 py-2 text-xs uppercase focus:outline-none focus:border-[#C2A16A]"
                    />
                    <button type="submit" className="px-4 py-2 bg-[#171717] text-white text-[10px] uppercase tracking-[0.16em] cursor-pointer hover:bg-[#C2A16A]">
                      Apply
                    </button>
                  </div>
                  {couponMsg && (
                    <p className={`text-xs ${couponMsg.ok ? 'text-[#2E6F40]' : 'text-[#B3261E]'}`}>
                      {couponMsg.text}
                    </p>
                  )}
                  {couponCode && (
                    <div className="flex items-center justify-between bg-white border border-[#C2A16A]/60 px-3 py-1.5 text-xs">
                      <span>{couponCode} · {couponLabel}</span>
                      <button type="button" onClick={removeCoupon} aria-label="Remove coupon" className="cursor-pointer">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </form>

                <div className="space-y-2.5 text-sm border-t border-[#E8E5DE] pt-4">
                  <div className="flex justify-between text-[#777777]">
                    <span>Subtotal</span>
                    <span className="text-[#171717]">{formatINR(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#2E6F40]">
                      <span>Discount</span>
                      <span>-{formatINR(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#777777]">
                    <span>Shipping</span>
                    <span className="text-[#171717]">
                      {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#E8E5DE] text-base font-medium">
                    <span>Total Amount</span>
                    <span>{formatINR(total)}</span>
                  </div>
                </div>

                <Link to="/checkout" className="btn-luxury-primary w-full text-center">
                  Proceed to Checkout
                </Link>
                <Link to="/shop" className="btn-luxury-secondary w-full text-center">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
