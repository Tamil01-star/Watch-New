import { ProductGrid } from '../components/products/ProductGrid';
import { PRODUCTS } from '../data/products';

export function NewArrivals() {
  const arrivals = PRODUCTS.filter((p) => p.isNewArrival);
  return (
    <div className="pt-[64px] sm:pt-[72px] bg-white min-h-screen">
      <div className="bg-[#F8F7F3] border-b border-[#E8E5DE] py-14">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="eyebrow">Fresh From the Atelier</p>
          <h1 className="font-display text-4xl sm:text-5xl mt-1">New Arrivals</h1>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14">
        <ProductGrid products={arrivals} columns={4} />
      </div>
    </div>
  );
}
