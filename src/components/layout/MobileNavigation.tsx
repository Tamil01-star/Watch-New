import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop All', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Best Sellers', to: '/best-sellers' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'FAQs & Policies', to: '/faq' },
];

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const { items: wishlist } = useWishlist();
  const { itemCount } = useCart();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden bg-[#171717]/25 backdrop-blur-[2px] flex justify-end animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className="w-full max-w-[320px] h-full bg-white border-l border-[#E8E5DE] flex flex-col justify-between shadow-2xl animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="overflow-y-auto">
          <div className="px-5 h-[64px] border-b border-[#E8E5DE] flex items-center justify-between">
            <Link to="/" onClick={onClose} className="flex items-center gap-2">
              <img
                src="/images/logo/logo.webp"
                alt="WATCH NEW logo"
                className="w-9 h-9 object-contain mix-blend-multiply"
              />
              <span className="font-display text-lg font-semibold tracking-[0.2em] uppercase">
                Watch New
              </span>
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="w-10 h-10 flex items-center justify-center text-[#171717] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="px-6 py-4 divide-y divide-[#F2EEE6]">
            {LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={onClose}
                className="py-3.5 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#171717] hover:text-[#C2A16A] transition-colors"
              >
                <span>{link.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C2A16A]" />
              </Link>
            ))}
          </nav>

          <div className="px-6 py-4 grid grid-cols-2 gap-2.5 border-t border-[#E8E5DE]">
            <Link
              to="/wishlist"
              onClick={onClose}
              className="py-2.5 text-center border border-[#E8E5DE] bg-[#F8F7F3] text-[10px] uppercase tracking-[0.16em]"
            >
              Wishlist ({wishlist.length})
            </Link>
            <Link
              to="/cart"
              onClick={onClose}
              className="py-2.5 text-center border border-[#171717] bg-[#171717] text-white text-[10px] uppercase tracking-[0.16em]"
            >
              Cart ({itemCount})
            </Link>
          </div>
        </div>

        <div className="px-6 py-5 bg-[#F8F7F3] border-t border-[#E8E5DE]">
          <Link
            to="/account"
            onClick={onClose}
            className="block text-[11px] uppercase tracking-[0.2em] text-[#171717] hover:text-[#C2A16A]"
          >
            My Account / Sign In &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
