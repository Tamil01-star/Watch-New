import type { Product } from '../../types';
import { ProductCard } from '../ProductCard/ProductCard';

interface ProductGridProps {
  products: Product[];
  onInspect: (product: Product) => void;
}

export function ProductGrid({ products, onInspect }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onInspect={onInspect} />
      ))}
    </div>
  );
}
