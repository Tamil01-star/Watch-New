import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductGrid } from '../components/products/ProductGrid';
import { CATEGORIES } from '../data/categories';
import { MOVEMENT_TYPES, PRODUCTS, STRAP_MATERIALS } from '../data/products';
import type { WatchCategorySlug } from '../types';
import { formatINR } from '../utils/formatCurrency';

export function Shop() {
  const [params, setParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [search, setSearch] = useState(params.get('search') || '');
  const [category, setCategory] = useState<WatchCategorySlug | 'all'>(
    (params.get('category') as WatchCategorySlug | 'all') || 'all'
  );
  const [movement, setMovement] = useState<string>('all');
  const [strap, setStrap] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(25000);
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'popular' | 'price-asc' | 'price-desc'>('featured');

  useEffect(() => {
    setCategory((params.get('category') as WatchCategorySlug | 'all') || 'all');
    if (params.get('search')) setSearch(params.get('search') || '');
  }, [params]);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.dialColor.toLowerCase().includes(q) ||
          p.movementType.toLowerCase().includes(q)
      );
    }
    if (category !== 'all') list = list.filter((p) => p.category === category);
    if (movement !== 'all') list = list.filter((p) => p.movementType === movement);
    if (strap !== 'all') list = list.filter((p) => p.strapMaterial === strap);
    if (inStockOnly) list = list.filter((p) => p.stock > 0);
    list = list.filter((p) => p.price <= maxPrice);

    switch (sortBy) {
      case 'newest':
        list.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
        break;
      case 'popular':
        list.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      default:
        list.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
    }
    return list;
  }, [search, category, movement, strap, inStockOnly, maxPrice, sortBy]);

  const resetAll = () => {
    setSearch('');
    setCategory('all');
    setMovement('all');
    setStrap('all');
    setInStockOnly(false);
    setMaxPrice(25000);
    setSortBy('featured');
    setParams({});
  };

  const Filters = (
    <div className="space-y-6">
      <div>
        <h3 className="text-[11px] font-sans uppercase tracking-[0.2em] font-semibold mb-3">
          Category
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`block text-sm py-1 cursor-pointer ${category === 'all' ? 'text-[#C2A16A] font-medium' : 'text-[#666666] hover:text-[#171717]'}`}
          >
            All Watches
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setCategory(c.slug)}
              className={`block text-sm py-1 cursor-pointer ${category === c.slug ? 'text-[#C2A16A] font-medium' : 'text-[#666666] hover:text-[#171717]'}`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-5 border-t border-[#E8E5DE]">
        <div className="flex justify-between text-xs mb-2">
          <span className="uppercase tracking-[0.18em] font-semibold text-[11px]">Max Price</span>
          <span className="font-medium">{formatINR(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={5000}
          max={25000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="pt-5 border-t border-[#E8E5DE]">
        <h3 className="text-[11px] font-sans uppercase tracking-[0.2em] font-semibold mb-2">
          Watch Type / Movement
        </h3>
        <select
          value={movement}
          onChange={(e) => setMovement(e.target.value)}
          className="w-full border border-[#E8E5DE] bg-[#F8F7F3] px-3 py-2.5 text-sm focus:outline-none focus:border-[#C2A16A]"
        >
          <option value="all">All Movements</option>
          {MOVEMENT_TYPES.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>

      <div className="pt-5 border-t border-[#E8E5DE]">
        <h3 className="text-[11px] font-sans uppercase tracking-[0.2em] font-semibold mb-2">
          Strap Type
        </h3>
        <select
          value={strap}
          onChange={(e) => setStrap(e.target.value)}
          className="w-full border border-[#E8E5DE] bg-[#F8F7F3] px-3 py-2.5 text-sm focus:outline-none focus:border-[#C2A16A]"
        >
          <option value="all">All Straps</option>
          {STRAP_MATERIALS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <label className="flex items-center gap-2.5 text-sm text-[#555555] pt-4 border-t border-[#E8E5DE] cursor-pointer">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="accent-[#C2A16A]"
        />
        <span>Available In Stock Only</span>
      </label>

      <button type="button" onClick={resetAll} className="btn-luxury-secondary w-full py-2.5 text-[10px]">
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="pt-[64px] sm:pt-[72px] bg-white min-h-screen">
      <div className="bg-[#F8F7F3] border-b border-[#E8E5DE] py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <p className="eyebrow">Sample E-Commerce Catalogue</p>
            <h1 className="font-display text-4xl sm:text-5xl mt-1">
              {category === 'all'
                ? 'Shop All Watches'
                : CATEGORIES.find((c) => c.slug === category)?.name || 'Watches'}
            </h1>
            <p className="text-sm text-[#777777] mt-1">
              {filtered.length} timepiece{filtered.length === 1 ? '' : 's'} shown (demo data)
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#C2A16A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, dial, movement..."
              className="w-full bg-white border border-[#E8E5DE] pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#C2A16A]"
            />
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
        <div className="flex items-center justify-between gap-4 pb-5 mb-8 border-b border-[#F2EEE6]">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 border border-[#E8E5DE] bg-[#F8F7F3] text-xs uppercase tracking-[0.16em]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
          </button>

          <p className="hidden lg:block text-xs uppercase tracking-[0.16em] text-[#777777]">
            Showing {filtered.length} Watches
          </p>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label="Sort watches"
            className="ml-auto border border-[#E8E5DE] bg-[#F8F7F3] px-3 py-2 text-xs uppercase tracking-[0.12em] focus:outline-none focus:border-[#C2A16A]"
          >
            <option value="featured">Sort: Featured</option>
            <option value="newest">Sort: Newest</option>
            <option value="popular">Sort: Popularity</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <aside className="hidden lg:block lg:col-span-3">{Filters}</aside>
          <div className="lg:col-span-9">
            <ProductGrid products={filtered} columns={3} />
          </div>
        </div>
      </div>

      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#171717]/30 flex justify-start"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="w-full max-w-xs h-full bg-white p-6 overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E8E5DE]">
              <h2 className="font-display text-2xl">Filters</h2>
              <button type="button" onClick={() => setMobileFiltersOpen(false)} className="p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            {Filters}
          </div>
        </div>
      )}
    </div>
  );
}
