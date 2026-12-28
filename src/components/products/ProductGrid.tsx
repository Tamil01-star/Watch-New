import type { Product } from '../../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  columns?: 3 | 4;
}

export function ProductGrid({ products, columns = 3 }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="border border-[#E8E5DE] bg-[#F8F7F3] py-16 px-6 text-center">
        <p className="font-display text-2xl text-[#171717] mb-2">No matching watches found</p>
        <p className="text-sm text-[#777777]">Try clearing one or more filters.</p>
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-2 ${
        columns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
      } gap-3.5 sm:gap-6 lg:gap-7`}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
