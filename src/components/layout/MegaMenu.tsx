import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '../../data/collections';

interface MegaMenuProps {
  onClose: () => void;
}

export function MegaMenu({ onClose }: MegaMenuProps) {
  return (
    <div
      className="absolute top-full left-0 right-0 bg-white border-b border-[#E8E5DE] shadow-[0_18px_50px_rgba(23,23,23,0.08)] animate-fade-in z-50"
      onMouseLeave={onClose}
    >
      <div className="max-w-[1440px] mx-auto px-8 lg:px-12 py-10 grid grid-cols-12 gap-8">
        <div className="col-span-3 space-y-5 border-r border-[#F2EEE6] pr-6">
          <p className="eyebrow">Explore Collections</p>
          <ul className="space-y-3 text-sm text-[#555555]">
            <li>
              <Link to="/collections" onClick={onClose} className="hover:text-[#C2A16A] transition-colors">
                All Collections
              </Link>
            </li>
            <li>
              <Link to="/shop?category=mens" onClick={onClose} className="hover:text-[#C2A16A] transition-colors">
                Men&apos;s Watches
              </Link>
            </li>
            <li>
              <Link to="/shop?category=womens" onClick={onClose} className="hover:text-[#C2A16A] transition-colors">
                Women&apos;s Watches
              </Link>
            </li>
            <li>
              <Link to="/new-arrivals" onClick={onClose} className="hover:text-[#C2A16A] transition-colors">
                New Arrivals
              </Link>
            </li>
            <li>
              <Link to="/best-sellers" onClick={onClose} className="hover:text-[#C2A16A] transition-colors">
                Best Sellers
              </Link>
            </li>
          </ul>
          <Link
            to="/shop"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#171717] hover:text-[#C2A16A] pt-2"
          >
            Shop Full Catalogue <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="col-span-9 grid grid-cols-4 gap-5">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.slug}
              to={`/shop?category=${col.categoryFilter}`}
              onClick={onClose}
              className="group space-y-2.5"
            >
              <div className="aspect-[4/4.3] bg-[#F8F7F3] border border-[#E8E5DE] overflow-hidden">
                <img
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#C2A16A]">
                  {col.eyebrow}
                </p>
                <p className="font-display text-lg text-[#171717] group-hover:text-[#C2A16A] transition-colors">
                  {col.name}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
