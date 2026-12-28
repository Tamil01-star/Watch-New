import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/formatCurrency';

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    closeDrawer,
    updateQuantity,
    removeFromCart,
  } = useCart();

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#171717]/30 backdrop-blur-[2px] flex justify-end animate-fade-in"
      onClick={closeDrawer}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart drawer"
        className="w-full max-w-md h-full bg-white border-l border-[#E8E5DE] shadow-2xl flex flex-col animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E8E5DE] flex items-center justify-between">
          <div>
            <p className="eyebrow">Your Selection</p>
            <h2 className="font-display text-2xl text-[#171717]">Shopping Bag</h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping bag"
            className="p-2 text-[#777777] hover:text-[#171717] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#F8F7F3] border border-[#E8E5DE] flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-[#C2A16A]" strokeWidth={1.4} />
              </div>
              <h3 className="font-display text-2xl">Your bag is empty</h3>
              <p className="text-sm text-[#777777] max-w-xs">
                Discover timeless watches crafted in champagne gold and brushed steel.
              </p>
              <Link to="/shop" onClick={closeDrawer} className="btn-luxury-primary">
                Shop All Watches
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[#F2EEE6]">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedStrap}`}
                  className="py-4 first:pt-0 flex gap-4"
                >
                  <Link
                    to={`/product/${item.product.slug}`}
                    onClick={closeDrawer}
                    className="w-20 h-24 bg-[#F8F7F3] border border-[#E8E5DE] shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          to={`/product/${item.product.slug}`}
                          onClick={closeDrawer}
                          className="font-display text-lg text-[#171717] hover:text-[#C2A16A] block truncate"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-[#777777]">{item.selectedStrap}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id, item.selectedStrap)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#999999] hover:text-[#171717] cursor-pointer p-0.5"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-[#E8E5DE] bg-[#F8F7F3]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.selectedStrap, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1 hover:text-[#C2A16A] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-medium">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.selectedStrap, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="px-2.5 py-1 hover:text-[#C2A16A] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-medium">
                        {formatINR(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#E8E5DE] bg-[#F8F7F3] px-6 py-5 space-y-4">
            <div className="space-y-1.5 text-sm">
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
              <div className="flex justify-between pt-2 border-t border-[#E8E5DE] font-medium text-[#171717]">
                <span>Total</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>
            <div className="grid gap-2">
              <Link to="/checkout" onClick={closeDrawer} className="btn-luxury-primary w-full text-center">
                Proceed to Checkout
              </Link>
              <Link to="/cart" onClick={closeDrawer} className="btn-luxury-secondary w-full text-center">
                View Shopping Bag
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
