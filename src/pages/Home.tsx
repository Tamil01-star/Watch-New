import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import { CinematicWatchExperience } from '../components/CinematicWatchExperience/CinematicWatchExperience';
import { ProductGrid } from '../components/products/ProductGrid';
import { CATEGORIES } from '../data/categories';
import { COLLECTIONS } from '../data/collections';
import { PRODUCTS } from '../data/products';
import { TESTIMONIALS } from '../data/reviews';

export function Home() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="bg-white text-[#171717]">
      {/* 1. Preserved Existing Cinematic Watch Animation Hero (120 WebP frames) */}
      <CinematicWatchExperience />

      {/* Content wrapper with your soft blurred WATCH NEW emblem background (excludes hero) */}
      <div className="relative overflow-x-clip">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
            <img
              src="/images/banners/bg-emblem.jpg"
              alt=""
              className="w-full h-full object-cover object-center blur-[7px] sm:blur-[9px] scale-105 opacity-70"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.48) 0%, rgba(248,247,243,0.72) 65%, rgba(232,224,209,0.82) 100%)',
                boxShadow: 'inset 0 0 120px rgba(23, 23, 23, 0.08)',
              }}
            />
          </div>
        </div>

        {/* 2. Featured Collections */}
        <section className="relative z-10 py-16 sm:py-24 bg-white/55 backdrop-blur-[2px] border-t border-[#E8E5DE]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="eyebrow">Curated Houses</p>
                <h2 className="font-display text-3xl sm:text-5xl mt-1">
                  Featured <span className="italic text-[#C2A16A]">Collections</span>
                </h2>
              </div>
              <Link to="/collections" className="btn-luxury-secondary self-start sm:self-auto">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {COLLECTIONS.map((col) => (
                <Link
                  key={col.slug}
                  to={`/shop?category=${col.categoryFilter}`}
                  className="group bg-white border border-[#E8E5DE] hover:border-[#C2A16A] transition-all overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/4.4] bg-[#F8F7F3] overflow-hidden">
                    <img
                      src={col.image}
                      alt={col.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.2em] text-[#C2A16A]">
                        {col.eyebrow}
                      </p>
                      <h3 className="font-display text-2xl mt-0.5">{col.name}</h3>
                    </div>
                    <p className="text-xs text-[#777777] line-clamp-2">{col.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3. New Arrivals */}
        <section className="relative z-10 py-16 sm:py-24 bg-[#F8F7F3]/55 backdrop-blur-[2px] border-t border-[#E8E5DE]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="eyebrow">Just Released</p>
                <h2 className="font-display text-3xl sm:text-5xl mt-1">
                  New <span className="italic text-[#C2A16A]">Arrivals</span>
                </h2>
              </div>
              <Link to="/new-arrivals" className="btn-luxury-secondary self-start sm:self-auto">
                Explore All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <ProductGrid products={newArrivals} columns={4} />
          </div>
        </section>

        {/* 4. Best-Selling Watches */}
        <section className="relative z-10 py-16 sm:py-24 bg-white/55 backdrop-blur-[2px] border-t border-[#E8E5DE]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="eyebrow">Collector Favourites</p>
                <h2 className="font-display text-3xl sm:text-5xl mt-1">
                  Best-Selling <span className="italic text-[#C2A16A]">Watches</span>
                </h2>
              </div>
              <Link to="/best-sellers" className="btn-luxury-secondary self-start sm:self-auto">
                Shop Bestsellers <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <ProductGrid products={bestSellers} columns={4} />
          </div>
        </section>

        {/* 5. Shop by Category */}
        <section className="relative z-10 py-16 sm:py-24 bg-[#F8F7F3]/55 backdrop-blur-[2px] border-t border-[#E8E5DE]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
              <p className="eyebrow">Browse the Atelier</p>
              <h2 className="font-display text-3xl sm:text-5xl">
                Shop by <span className="italic text-[#C2A16A]">Category</span>
              </h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/shop?category=${cat.slug}`}
                  className="group bg-white border border-[#E8E5DE] hover:border-[#C2A16A] transition-all overflow-hidden"
                >
                  <div className="aspect-[4/3] bg-[#F2EEE6] overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-4 sm:p-5 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.2em] text-[#C2A16A]">
                        {cat.subtitle}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl">{cat.name}</h3>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C2A16A] shrink-0 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Exclusive Watch Collection Feature */}
        <section className="relative z-10 py-16 sm:py-24 bg-white/55 backdrop-blur-[2px] border-t border-[#E8E5DE]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 bg-[#F2EEE6] border border-[#E8E5DE] p-2.5">
              <img
                src="/images/products/automatic-skeleton-watch.jpg"
                alt="Exclusive Skeleton Automatic"
                loading="lazy"
                className="w-full aspect-[4/3.6] object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="eyebrow">Exclusive Edition</p>
              <h2 className="font-display text-4xl sm:text-5xl leading-tight">
                The Openwork <span className="italic text-[#C2A16A]">Skeleton Automatic</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#5F5F5F]">
                Engineered for collectors who admire every gear tooth and ruby jewel. Dual domed
                sapphire crystal reveals layered champagne gold bridges suspended within brushed
                316L steel.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/product/automatic-skeleton-watch" className="btn-luxury-primary">
                  View Edition <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/shop?category=luxury" className="btn-luxury-secondary">
                  Explore Luxury
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Brand Craftsmanship */}
        <section className="relative z-10 py-16 sm:py-24 bg-[#F2EEE6]/55 backdrop-blur-[2px] border-t border-[#E8E5DE]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="eyebrow">Brand Craftsmanship</p>
              <h2 className="font-display text-3xl sm:text-5xl leading-tight">
                Sunlit Dial <span className="italic text-[#C2A16A]">Artistry</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#5F5F5F]">
                Every WATCH NEW timepiece brings together concentric guilloché texture, chamfered
                lugs, faceted dauphine hands, and reliable daily movements backed by up to 3 years
                warranty.
              </p>
              <Link to="/about" className="btn-luxury-secondary">
                Read Our Story <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-7 bg-white border border-[#E8E5DE] p-2.5">
              <img
                src="/images/banners/chapter-dial.jpg"
                alt="Macro dial craftsmanship"
                loading="lazy"
                className="w-full aspect-video object-cover"
              />
            </div>
          </div>
        </section>

        {/* 8. Promotional Banner (Light Mode Warm Ivory & Champagne Gold) */}
        <section className="relative z-10 py-16 sm:py-20 bg-white/65 backdrop-blur-[2px] border-y border-[#E8E5DE]">
          <div className="max-w-4xl mx-auto px-5 text-center space-y-4">
            <p className="eyebrow">Welcome Privilege · Demo Code: WATCHNEW10</p>
            <h2 className="font-display text-3xl sm:text-5xl">
              Enjoy <span className="italic text-[#C2A16A]">10% Off</span> Your First Timepiece
            </h2>
            <p className="text-sm text-[#666666]">
              Apply <strong className="text-[#171717]">WATCHNEW10</strong> (10%) or{' '}
              <strong className="text-[#171717]">LUXURY15</strong> (15%) inside your shopping bag.
              Complimentary insured delivery above ₹9,999.
            </p>
            <div className="pt-2">
              <Link to="/shop" className="btn-luxury-primary">
                Shop the Collection <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 9. Customer Reviews */}
        <section className="relative z-10 py-16 sm:py-24 bg-[#F8F7F3]/55 backdrop-blur-[2px]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
              <p className="eyebrow">Collector Impressions</p>
              <h2 className="font-display text-3xl sm:text-5xl">
                Customer <span className="italic text-[#C2A16A]">Reviews</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <article
                  key={t.id}
                  className="bg-white border border-[#E8E5DE] p-7 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#C2A16A] text-[#C2A16A]" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-[#555555]">&ldquo;{t.quote}&rdquo;</p>
                  </div>
                  <div className="pt-3 border-t border-[#F2EEE6]">
                    <p className="font-medium text-sm text-[#171717]">{t.author}</p>
                    <p className="text-xs text-[#777777]">
                      {t.city} · {t.productName}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Newsletter Subscription */}
        <section className="relative z-10 py-16 sm:py-24 bg-[#F2EEE6]/60 backdrop-blur-[2px] border-t border-[#E8E5DE]">
          <div className="max-w-xl mx-auto px-5 text-center space-y-5">
            <img
              src="/images/logo/logo.webp"
              alt="WATCH NEW logo"
              loading="lazy"
              className="w-20 h-20 mx-auto object-contain mix-blend-multiply"
            />
            <p className="eyebrow">Private Register</p>
            <h2 className="font-display text-3xl sm:text-4xl">Join the WATCH NEW Journal</h2>
            <p className="text-sm text-[#666666]">
              Receive early notices on limited editions and private atelier launches.
            </p>
            {subscribed ? (
              <p className="inline-flex items-center gap-2 text-sm text-[#2E6F40] bg-white border border-[#E8E5DE] px-5 py-3">
                <CheckCircle2 className="w-4 h-4" />
                Thank you for joining the demo newsletter register.
              </p>
            ) : (
              <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 bg-white border border-[#E8E5DE] px-4 py-3 text-sm focus:outline-none focus:border-[#C2A16A]"
                />
                <button type="submit" className="btn-luxury-primary">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
