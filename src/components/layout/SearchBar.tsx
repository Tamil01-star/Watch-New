import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { formatINR } from '../../utils/formatCurrency';

interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchBar({ isOpen, onClose }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.dialColor.toLowerCase().includes(q) ||
        p.movementType.toLowerCase().includes(q) ||
        p.strapMaterial.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#171717]/30 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search watches"
        className="w-full max-w-3xl bg-white border border-[#E8E5DE] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-[#E8E5DE]">
          <Search className="w-5 h-5 text-[#C2A16A] shrink-0" strokeWidth={1.6} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chronographs, gold editions, leather, automatic..."
            className="w-full bg-transparent text-sm sm:text-base text-[#171717] placeholder:text-[#999999] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 text-[#777777] hover:text-[#171717] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 bg-[#F8F7F3]/70 max-h-[68vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <span className="eyebrow">
              {query.trim() ? `Matches for "${query}"` : 'Curated Suggestions'}
            </span>
            <Link
              to={query.trim() ? `/shop?search=${encodeURIComponent(query)}` : '/shop'}
              onClick={onClose}
              className="text-[11px] uppercase tracking-[0.16em] text-[#171717] hover:text-[#C2A16A] inline-flex items-center gap-1"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {matches.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#777777]">
              No watches matched &ldquo;{query}&rdquo;. Try searching for &ldquo;gold&rdquo;,
              &ldquo;automatic&rdquo;, or &ldquo;chronograph&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {matches.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-3.5 p-3 bg-white border border-[#E8E5DE] hover:border-[#C2A16A] transition-colors group"
                >
                  <div className="w-16 h-16 bg-[#F8F7F3] shrink-0 overflow-hidden">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[9px] uppercase tracking-[0.18em] text-[#C2A16A]">
                      {p.movementType}
                    </p>
                    <p className="font-display text-lg text-[#171717] truncate">{p.name}</p>
                    <p className="text-xs text-[#777777]">{formatINR(p.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
