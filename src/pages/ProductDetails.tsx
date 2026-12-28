import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Heart, Minus, Plus, RotateCcw, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductGrid } from '../components/products/ProductGrid';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatINR } from '../utils/formatCurrency';

export function ProductDetails() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const product = PRODUCTS.find((p) => p.slug === slug || p.id === slug);
  const [activeImg, setActiveImg] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [qty, setQty] = useState(1);
  const [selectedStrap, setSelectedStrap] = useState(
    product?.strapOptions[0] || product?.strapMaterial || ''
  );
  const [tab, setTab] = useState<'specs' | 'delivery' | 'returns' | 'reviews'>('specs');

  if (!product) {
    return (
      <div className="pt-[120px] pb-28 text-center px-6 bg-white">
        <h1 className="font-display text-4xl mb-4">Timepiece Not Found</h1>
        <Link to="/shop" className="btn-luxury-primary">Return to Shop</Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const strapChoice = selectedStrap || product.strapOptions[0] || product.strapMaterial;
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="pt-[64px] sm:pt-[72px] bg-white min-h-screen">
      <div className="bg-[#F8F7F3] border-b border-[#E8E5DE]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-3 text-[11px] uppercase tracking-[0.16em] text-[#777777] flex items-center gap-2">
          <Link to="/" className="hover:text-[#171717]">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#171717]">Shop</Link>
          <span>/</span>
          <span className="text-[#171717] truncate">{product.name}</span>
        </div>
      </div>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Gallery */}
        <div className="lg:col-span-7 space-y-3.5">
          <div
            className="aspect-[4/4.2] bg-[#F8F7F3] border border-[#E8E5DE] overflow-hidden cursor-zoom-in relative"
            onClick={() => setZoomed((z) => !z)}
          >
            <img
              src={product.images[activeImg] || product.images[0]}
              alt={product.name}
              className={`w-full h-full object-cover transition-transform duration-500 ${zoomed ? 'scale-125 cursor-zoom-out' : ''}`}
            />
            {product.discountPercent && (
              <span className="absolute top-4 left-4 bg-white border border-[#E8E5DE] text-[10px] uppercase tracking-[0.16em] px-3 py-1">
                Save {product.discountPercent}%
              </span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-3">
            {product.images.map((img, i) => (
              <button
                key={`${img}-${i}`}
                type="button"
                onClick={() => { setActiveImg(i); setZoomed(false); }}
                className={`aspect-square border overflow-hidden cursor-pointer ${activeImg === i ? 'border-[#C2A16A]' : 'border-[#E8E5DE]'}`}
              >
                <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3 border-b border-[#F2EEE6] pb-6">
            <div className="flex items-center justify-between">
              <span className="eyebrow">{product.brand}</span>
              <span className="inline-flex items-center gap-1 text-xs text-[#777777]">
                <Star className="w-3.5 h-3.5 fill-[#C2A16A] text-[#C2A16A]" />
                {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl leading-tight">{product.name}</h1>
            <div className="flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-medium">{formatINR(product.price)}</span>
              {product.originalPrice && (
                <span className="text-base text-[#999999] line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#2E6F40] ml-auto">
                {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
            <p className="text-sm text-[#666666] leading-relaxed">{product.description}</p>
          </div>

          <div className="space-y-2.5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#777777]">
              Strap Variant: <span className="text-[#171717] font-medium">{strapChoice}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.strapOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSelectedStrap(opt)}
                  className={`px-3.5 py-2 text-xs border cursor-pointer ${
                    strapChoice === opt
                      ? 'border-[#171717] bg-[#171717] text-white'
                      : 'border-[#E8E5DE] bg-[#F8F7F3] hover:border-[#C2A16A]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex gap-2.5">
              <div className="flex items-center border border-[#E8E5DE] bg-[#F8F7F3] h-[50px]">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3.5 h-full cursor-pointer">
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3.5 text-sm font-medium">{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(product.stock || 10, q + 1))} className="px-3.5 h-full cursor-pointer">
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => addToCart(product, qty, strapChoice)}
                className="btn-luxury-primary flex-1 h-[50px]"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle wishlist"
                className={`w-[50px] h-[50px] border flex items-center justify-center cursor-pointer ${wishlisted ? 'border-[#C2A16A] bg-[#F2EEE6] text-[#C2A16A]' : 'border-[#E8E5DE]'}`}
              >
                <Heart className="w-4 h-4" fill={wishlisted ? '#C2A16A' : 'none'} />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                addToCart(product, qty, strapChoice, false);
                navigate('/checkout');
              }}
              className="btn-luxury-secondary w-full h-[48px]"
            >
              Buy Now (Demo Checkout)
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center pt-2">
            <div className="border border-[#E8E5DE] p-3">
              <Truck className="w-4 h-4 text-[#C2A16A] mx-auto mb-1" />
              <p className="text-[10px] uppercase tracking-[0.12em]">Insured Delivery</p>
            </div>
            <div className="border border-[#E8E5DE] p-3">
              <ShieldCheck className="w-4 h-4 text-[#C2A16A] mx-auto mb-1" />
              <p className="text-[10px] uppercase tracking-[0.12em]">{product.specs.warranty.split(' ')[0]} Yr Warranty</p>
            </div>
            <div className="border border-[#E8E5DE] p-3">
              <RotateCcw className="w-4 h-4 text-[#C2A16A] mx-auto mb-1" />
              <p className="text-[10px] uppercase tracking-[0.12em]">14-Day Return</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="bg-[#F8F7F3] border-y border-[#E8E5DE] py-14">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div role="tablist" className="flex gap-6 overflow-x-auto border-b border-[#E8E5DE] mb-8 [scrollbar-width:none]">
            {([
              ['specs', 'Specifications'],
              ['delivery', 'Delivery Info'],
              ['returns', 'Return Policy'],
              ['reviews', `Reviews (${product.reviews.length})`],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={`shrink-0 pb-3.5 text-[11px] uppercase tracking-[0.18em] border-b-2 cursor-pointer ${
                  tab === key ? 'border-[#C2A16A] text-[#171717] font-medium' : 'border-transparent text-[#777777]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div role="tabpanel" className="bg-white border border-[#E8E5DE] p-6 sm:p-10 max-w-4xl">
            {tab === 'specs' && (
              <dl className="divide-y divide-[#F2EEE6]">
                {Object.entries({
                  'Case Material': product.specs.caseMaterial,
                  'Case Diameter': product.specs.caseDiameter,
                  'Dial Colour': product.dialColor,
                  'Strap Material': product.strapMaterial,
                  'Movement Type': product.specs.movement,
                  'Water Resistance': product.specs.waterResistance,
                  Crystal: product.specs.glass,
                  Warranty: product.specs.warranty,
                }).map(([k, v]) => (
                  <div key={k} className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 text-sm">
                    <dt className="text-[#777777]">{k}</dt>
                    <dd className="sm:col-span-2 font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            {tab === 'delivery' && (
              <p className="text-sm text-[#555555] leading-relaxed">
                Standard insured delivery takes 4–6 business days (complimentary above ₹9,999).
                Express air delivery arrives in 2–3 business days for ₹599.
              </p>
            )}
            {tab === 'returns' && (
              <p className="text-sm text-[#555555] leading-relaxed">
                Unworn watches in complete original collector packaging may be returned or
                exchanged within 14 days of receipt.
              </p>
            )}
            {tab === 'reviews' && (
              <div className="space-y-5">
                {product.reviews.length === 0 ? (
                  <p className="text-sm text-[#777777]">No reviews yet for this edition.</p>
                ) : (
                  product.reviews.map((r) => (
                    <div key={r.id} className="border-b border-[#F2EEE6] last:border-0 pb-4 last:pb-0 space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-[#171717]">{r.author}</span>
                        <span className="text-[#777777]">{r.date}</span>
                      </div>
                      <h4 className="font-medium text-sm">{r.title}</h4>
                      <p className="text-sm text-[#666666]">{r.comment}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16">
        <p className="eyebrow mb-1">Curated Pairings</p>
        <h2 className="font-display text-3xl sm:text-4xl mb-8">Related Watches</h2>
        <ProductGrid products={related} columns={3} />
      </section>
    </div>
  );
}
