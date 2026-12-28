import { ArrowUpRight } from 'lucide-react';
import type { Product } from '../../types';
import { formatINR } from '../../utils/formatCurrency';

interface ProductCardProps {
  product: Product;
  onInspect: (product: Product) => void;
}

export function ProductCard({ product, onInspect }: ProductCardProps) {
  return (
    <article
      onClick={() => onInspect(product)}
      className="group bg-white border border-[#E8E5DE] hover:border-[#C2A16A] transition-all duration-500 flex flex-col cursor-pointer"
    >
      <div className="relative aspect-[4/4.5] bg-[#F8F7F3] overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 bg-white/95 border border-[#E8E5DE] text-[#171717] text-[8px] sm:text-[9px] uppercase tracking-[0.18em] px-2 sm:px-2.5 py-0.5 sm:py-1">
            {product.badge}
          </span>
        )}
      </div>

      <div className="p-3.5 sm:p-6 flex-1 flex flex-col justify-between gap-3 sm:gap-4">
        <div>
          <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#C2A16A] font-medium truncate">
            {product.movementType} · {product.specs.caseDiameter}
          </p>
          <h3 className="font-display text-lg sm:text-2xl text-[#171717] mt-1 leading-snug group-hover:text-[#C2A16A] transition-colors">
            {product.name}
          </h3>
          <p className="hidden sm:block text-xs text-[#777777] mt-1.5 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-2.5 sm:pt-3 border-t border-[#F2EEE6] flex items-center justify-between gap-1">
          <span className="text-xs sm:text-sm font-medium text-[#171717]">
            {formatINR(product.price)}
          </span>
          <span className="inline-flex items-center gap-0.5 sm:gap-1 text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#171717] group-hover:text-[#C2A16A] transition-colors">
            <span className="hidden sm:inline">View Details</span>
            <span className="sm:hidden">View</span>
            <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={1.6} />
          </span>
        </div>
      </div>
    </article>
  );
}
