import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatINR } from '../../utils/formatCurrency';
import { QuickViewModal } from './QuickViewModal';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [quickOpen, setQuickOpen] = useState(false);

  const wishlisted = isWishlisted(product.id);

  return (
    <>
      <article className="group bg-white border border-[#E8E5DE] hover:border-[#C2A16A] transition-all duration-500 flex flex-col">
        <div className="relative aspect-[4/4.6] bg-[#F8F7F3] overflow-hidden">
          <Link to={`/product/${product.slug}`} className="block w-full h-full">
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
          </Link>

          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 flex flex-col gap-1 pointer-events-none">
            {product.discountPercent && product.discountPercent > 0 && (
              <span className="bg-white/95 border border-[#E8E5DE] text-[#171717] text-[9px] uppercase tracking-[0.14em] px-2 py-0.5 font-medium">
                {product.discountPercent}% Off
              </span>
            )}
            {product.badge && (
              <span className="bg-[#F2EEE6]/95 text-[#171717] text-[9px] uppercase tracking-[0.14em] px-2 py-0.5">
                {product.badge}
              </span>
            )}
          </div>

          {/* Wishlist */}
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className={`absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 border border-[#E8E5DE] flex items-center justify-center transition-colors cursor-pointer hover:border-[#C2A16A] ${
              wishlisted ? 'text-[#C2A16A]' : 'text-[#171717]'
            }`}
          >
            <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill={wishlisted ? '#C2A16A' : 'none'} />
          </button>

          {/* Hover Quick Actions (Desktop) */}
          <div className="hidden sm:flex absolute inset-x-3 bottom-3 gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <button
              type="button"
              onClick={() => addToCart(product, 1)}
              className="flex-1 bg-[#171717] hover:bg-[#C2A16A] text-white text-[10px] uppercase tracking-[0.16em] py-2.5 px-3 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </button>
            <button
              type="button"
              onClick={() => setQuickOpen(true)}
              aria-label={`Quick view ${product.name}`}
              className="bg-white/95 hover:bg-[#F2EEE6] border border-[#E8E5DE] text-[#171717] p-2.5 cursor-pointer"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between gap-2.5">
          <div>
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#C2A16A] font-medium truncate">
                {product.movementType}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] text-[#777777]">
                <Star className="w-3 h-3 fill-[#C2A16A] text-[#C2A16A]" />
                {product.rating.toFixed(1)}
              </span>
            </div>
            <Link
              to={`/product/${product.slug}`}
              className="font-display text-lg sm:text-xl text-[#171717] leading-snug hover:text-[#C2A16A] transition-colors block"
            >
              {product.name}
            </Link>
            <p className="hidden sm:block text-xs text-[#777777] mt-0.5 line-clamp-1">
              {product.dialColor} · {product.strapMaterial}
            </p>
          </div>

          <div className="pt-2 border-t border-[#F2EEE6] flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-xs sm:text-base font-medium text-[#171717]">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-[10px] sm:text-xs text-[#999999] line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => addToCart(product, 1)}
              className="sm:hidden text-[9px] uppercase tracking-[0.16em] font-medium text-[#171717] underline underline-offset-4 cursor-pointer"
            >
              Add
            </button>
          </div>
        </div>
      </article>

      <QuickViewModal product={product} isOpen={quickOpen} onClose={() => setQuickOpen(false)} />
    </>
  );
}
