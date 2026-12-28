import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, RotateCcw, ShieldCheck, Truck, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#F8F7F3] border-t border-[#E8E5DE] text-[#171717]">
      {/* Service Assurance Strip */}
      <div className="border-b border-[#E8E5DE]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-3.5 justify-center md:justify-start">
            <Truck className="w-5 h-5 text-[#C2A16A] shrink-0" strokeWidth={1.5} />
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] font-medium">
                Complimentary Insured Delivery
              </p>
              <p className="text-xs text-[#777777]">On orders above ₹9,999 across India</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5 justify-center">
            <ShieldCheck className="w-5 h-5 text-[#C2A16A] shrink-0" strokeWidth={1.5} />
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] font-medium">
                Up to 3-Year Warranty
              </p>
              <p className="text-xs text-[#777777]">Authentic movement assurance</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5 justify-center md:justify-end">
            <RotateCcw className="w-5 h-5 text-[#C2A16A] shrink-0" strokeWidth={1.5} />
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] font-medium">
                14-Day Effortless Returns
              </p>
              <p className="text-xs text-[#777777]">Unworn watches in collector box</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-5">
          <Link to="/" className="inline-flex items-center gap-3">
            <img
              src="/images/logo/logo.webp"
              alt="WATCH NEW logo"
              className="w-12 h-12 object-contain mix-blend-multiply"
            />
            <span className="font-display text-2xl font-semibold tracking-[0.22em] uppercase">
              Watch New
            </span>
          </Link>
          <p className="text-sm leading-relaxed text-[#777777] max-w-xs">
            Timeless luxury timepieces crafted in warm ivory, champagne gold, and brushed 316L
            stainless steel.
          </p>
          <div className="flex items-center gap-3 pt-1">
            {[
              { Icon: Instagram, label: 'Instagram', to: '/about' },
              { Icon: Facebook, label: 'Facebook', to: '/about' },
              { Icon: Youtube, label: 'YouTube', to: '/about' },
              { Icon: Mail, label: 'Contact', to: '/contact' },
            ].map(({ Icon, label, to }) => (
              <Link
                key={label}
                to={to}
                aria-label={label}
                className="w-9 h-9 border border-[#E8E5DE] bg-white flex items-center justify-center hover:border-[#C2A16A] hover:text-[#C2A16A] transition-colors"
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-sans uppercase tracking-[0.22em] font-semibold mb-5">
            Shop
          </h3>
          <ul className="space-y-3 text-sm text-[#777777]">
            <li><Link to="/shop" className="hover:text-[#C2A16A]">All Watches</Link></li>
            <li><Link to="/collections" className="hover:text-[#C2A16A]">Collections</Link></li>
            <li><Link to="/new-arrivals" className="hover:text-[#C2A16A]">New Arrivals</Link></li>
            <li><Link to="/best-sellers" className="hover:text-[#C2A16A]">Best Sellers</Link></li>
            <li><Link to="/shop?category=luxury" className="hover:text-[#C2A16A]">Luxury Editions</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-sans uppercase tracking-[0.22em] font-semibold mb-5">
            Client Care
          </h3>
          <ul className="space-y-3 text-sm text-[#777777]">
            <li><Link to="/contact" className="hover:text-[#C2A16A]">Contact Us</Link></li>
            <li><Link to="/faq#shipping" className="hover:text-[#C2A16A]">Shipping Information</Link></li>
            <li><Link to="/faq#returns" className="hover:text-[#C2A16A]">Return Policy</Link></li>
            <li><Link to="/faq" className="hover:text-[#C2A16A]">FAQs</Link></li>
            <li><Link to="/account" className="hover:text-[#C2A16A]">My Account</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-sans uppercase tracking-[0.22em] font-semibold mb-5">
            House of WATCH NEW
          </h3>
          <ul className="space-y-3 text-sm text-[#777777]">
            <li><Link to="/about" className="hover:text-[#C2A16A]">Our Story</Link></li>
            <li><Link to="/wishlist" className="hover:text-[#C2A16A]">Saved Wishlist</Link></li>
            <li><Link to="/cart" className="hover:text-[#C2A16A]">Shopping Bag</Link></li>
          </ul>
          <p className="text-xs text-[#777777] mt-6 pt-5 border-t border-[#E8E5DE]">
            Kala Ghoda Atelier, Mumbai<br />concierge@watchnew.in
          </p>
        </div>
      </div>

      <div className="border-t border-[#E8E5DE] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#777777]">
          <p>&copy; 2026 WATCH NEW. All Rights Reserved.</p>
          <p className="text-[11px]">Frontend E-Commerce Demonstration · Sample Catalog Data</p>
        </div>
      </div>
    </footer>
  );
}
