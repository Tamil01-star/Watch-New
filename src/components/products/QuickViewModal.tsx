import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, X } from 'lucide-react';
import type { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatINR } from '../../utils/formatCurrency';

interface QuickViewModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [selectedStrap, setSelectedStrap] = useState(
    product.strapOptions[0] || product.strapMaterial
  );

  if (!isOpen) return null;

  const wishlisted = isWishlisted(product.id);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#171717]/35 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} quick view`}
        className="w-full max-w-4xl bg-white border border-[#E8E5DE] shadow-2xl grid grid-cols-1 md:grid-cols-2 overflow-hidden relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 bg-white/95 border border-[#E8E5DE] flex items-center justify-center cursor-pointer hover:border-[#C2A16A]"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="bg-[#F8F7F3] aspect-[4/4.2] md:aspect-auto">
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="eyebrow">{product.brand}</p>
            <h2 className="font-display text-3xl text-[#171717]">{product.name}</h2>
            <div className="flex items-center gap-3">
              <span className="text-xl font-medium">{formatINR(product.price)}</span>
              {product.originalPrice && (
                <span className="text-sm text-[#999999] line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs text-[#777777] ml-auto">
                <Star className="w-3.5 h-3.5 fill-[#C2A16A] text-[#C2A16A]" />
                {product.rating.toFixed(1)}
              </span>
            </div>
            <p className="text-sm text-[#666666] leading-relaxed">{product.description}</p>

            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#777777] mb-2">
                Strap: <span className="text-[#171717]">{selectedStrap}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.strapOptions.map((strap) => (
                  <button
                    key={strap}
                    type="button"
                    onClick={() => setSelectedStrap(strap)}
                    className={`px-3 py-1.5 text-xs border cursor-pointer ${
                      selectedStrap === strap
                        ? 'border-[#171717] bg-[#171717] text-white'
                        : 'border-[#E8E5DE] bg-[#F8F7F3] text-[#171717] hover:border-[#C2A16A]'
                    }`}
                  >
                    {strap}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  addToCart(product, 1, selectedStrap);
                  onClose();
                }}
                className="btn-luxury-primary flex-1"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle wishlist"
                className={`px-4 border cursor-pointer ${
                  wishlisted
                    ? 'border-[#C2A16A] bg-[#F2EEE6] text-[#C2A16A]'
                    : 'border-[#E8E5DE] hover:border-[#C2A16A]'
                }`}
              >
                <Heart className="w-4 h-4" fill={wishlisted ? '#C2A16A' : 'none'} />
              </button>
            </div>
            <Link
              to={`/product/${product.slug}`}
              onClick={onClose}
              className="btn-luxury-secondary w-full text-center"
            >
              View Full Product Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
