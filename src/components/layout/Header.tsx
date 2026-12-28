import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { MegaMenu } from './MegaMenu';
import { SearchBar } from './SearchBar';
import { MobileNavigation } from './MobileNavigation';

export function Header() {
  const { itemCount, openDrawer } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { isScrolled } = useScrollAnimation();
  const location = useLocation();

  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';
  const solidBg = !isHome || isScrolled || megaOpen || mobileOpen;

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-[10.5px] uppercase tracking-[0.18em] font-medium whitespace-nowrap py-1 transition-colors ${
      isActive ? 'text-[#171717]' : 'text-[#555555] hover:text-[#171717]'
    } after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:bg-[#C2A16A] after:transition-all after:duration-300 ${
      isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
    }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          solidBg
            ? 'bg-white/95 backdrop-blur-md border-b border-[#E8E5DE] shadow-[0_1px_18px_rgba(23,23,23,0.03)]'
            : 'bg-gradient-to-b from-[#F8F7F3]/90 via-[#F8F7F3]/35 to-transparent border-b border-transparent'
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 h-[64px] sm:h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0 group"
            aria-label="WATCH NEW Home"
          >
            <img
              src="/images/logo/logo.webp"
              alt="WATCH NEW logo"
              className="w-9 h-9 sm:w-10 sm:h-10 object-contain mix-blend-multiply brightness-[1.05] contrast-[1.05]"
            />
            <span className="font-display text-base sm:text-xl font-semibold tracking-[0.2em] uppercase text-[#171717] whitespace-nowrap">
              Watch New
            </span>
          </Link>

          {/* Desktop Center Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Main Navigation">
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/shop" className={linkClass}>
              Shop
            </NavLink>
            <button
              type="button"
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen((v) => !v)}
              className="inline-flex items-center gap-1 text-[10.5px] uppercase tracking-[0.18em] font-medium text-[#555555] hover:text-[#171717] py-1 cursor-pointer whitespace-nowrap"
            >
              <span>Collections</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
            </button>
            <NavLink to="/new-arrivals" className={linkClass}>
              New Arrivals
            </NavLink>
            <NavLink to="/best-sellers" className={linkClass}>
              Best Sellers
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search watches"
              className="p-2 text-[#171717] hover:text-[#C2A16A] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <Link
              to="/account"
              aria-label="Account"
              className="hidden sm:inline-flex p-2 text-[#171717] hover:text-[#C2A16A] transition-colors"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </Link>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative p-2 text-[#171717] hover:text-[#C2A16A] transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {wishlistItems.length > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[15px] h-[15px] px-0.5 rounded-full bg-[#C2A16A] text-white text-[9px] font-semibold flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Shopping cart"
              className="relative p-2 text-[#171717] hover:text-[#C2A16A] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {itemCount > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[15px] h-[15px] px-0.5 rounded-full bg-[#171717] text-white text-[9px] font-semibold flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 text-[#171717] hover:text-[#C2A16A] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {megaOpen && <MegaMenu onClose={() => setMegaOpen(false)} />}
      </header>

      <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileNavigation isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
