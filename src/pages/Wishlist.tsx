import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/formatCurrency';

export function Wishlist() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="pt-[64px] sm:pt-[72px] bg-white min-h-screen">
      <div className="bg-[#F8F7F3] border-b border-[#E8E5DE] py-12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="eyebrow">Saved Favourites</p>
          <h1 className="font-display text-4xl sm:text-5xl mt-1">Wishlist</h1>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        {items.length === 0 ? (
          <div className="max-w-lg mx-auto text-center py-16 px-6 border border-[#E8E5DE] bg-[#F8F7F3] space-y-5">
            <Heart className="w-8 h-8 text-[#C2A16A] mx-auto" strokeWidth={1.4} />
            <h2 className="font-display text-3xl">Your wishlist is empty</h2>
            <p className="text-sm text-[#777777]">
              Save timepieces you love here — persisted automatically in your browser.
            </p>
            <Link to="/shop" className="btn-luxury-primary">Explore Watches</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-7">
            {items.map((p) => (
              <div key={p.id} className="bg-white border border-[#E8E5DE] flex flex-col justify-between">
                <Link to={`/product/${p.slug}`} className="aspect-[4/4.5] bg-[#F8F7F3] overflow-hidden block">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </Link>
                <div className="p-4 sm:p-5 space-y-3.5">
                  <div>
                    <Link to={`/product/${p.slug}`} className="font-display text-lg sm:text-xl hover:text-[#C2A16A] block">
                      {p.name}
                    </Link>
                    <p className="text-sm font-medium mt-0.5">{formatINR(p.price)}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(p, 1);
                        removeFromWishlist(p.id);
                      }}
                      className="btn-luxury-primary flex-1 py-2.5 text-[10px]"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(p.id)}
                      aria-label="Remove from wishlist"
                      className="px-3 border border-[#E8E5DE] text-[#777777] hover:text-[#171717] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
