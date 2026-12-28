import { useMemo, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { CinematicWatchExperience } from '../../components/CinematicWatchExperience/CinematicWatchExperience';
import { ProductGrid } from '../../components/ProductGrid/ProductGrid';
import { PRODUCTS } from '../../data/products';
import type { Product, WatchCategorySlug } from '../../types';
import { formatINR } from '../../utils/formatCurrency';

const CRAFTSMANSHIP_ITEMS = [
  {
    index: '01',
    title: 'Sunburst Guilloché Dial',
    subtitle: 'Concentric Relief & Warm Ivory Tone',
    description:
      'Fine radial brushing and concentric outer rings diffuse morning light evenly across faceted champagne baton indices and sculpted dauphine hands.',
    image: '/images/banners/chapter-dial.jpg',
  },
  {
    index: '02',
    title: 'Openworked Calibre',
    subtitle: 'Mechanical Transparency',
    description:
      'Exposed bridges, brushed gear trains, and balanced oscillation offer a calm glimpse into the mechanical heart beating beneath domed sapphire crystal.',
    image: '/images/products/automatic-skeleton-watch.jpg',
  },
  {
    index: '03',
    title: '316L Steel & Crown',
    subtitle: 'Architectural Case Profile',
    description:
      'Satin-brushed flanks transition into mirror-beveled lugs anchored by an ergonomically fluted champagne gold crown built for effortless winding.',
    image: '/images/products/classic-silver-chronograph.jpg',
  },
  {
    index: '04',
    title: 'Two-Tone & Leather',
    subtitle: 'Tactile Wrist Comfort',
    description:
      'From articulated brushed steel bracelets with gold center links to supple hand-stitched saddle leather, every strap drapes naturally.',
    image: '/images/products/minimalist-leather-watch.jpg',
  },
];

const DETAIL_TABS = [
  {
    id: 'architecture',
    label: 'Case & Crystal',
    headline: '39 mm Balanced Silhouette',
    copy: 'Proportionally sculpted to slide smoothly beneath tailored cuffs while holding strong architectural poise in bright daylight.',
    image: '/images/products/elegant-gold-edition.jpg',
    specs: [
      ['Case Diameter', '39 mm'],
      ['Case Thickness', '9.6 mm'],
      ['Case Material', '316L Steel & 18K Gold PVD'],
      ['Crystal', 'Anti-Reflective Sapphire'],
    ],
  },
  {
    id: 'dial',
    label: 'Dial & Hands',
    headline: 'Warm Champagne Legibility',
    copy: 'Dual-finish ivory dial featuring engraved concentric outer minute tracks, applied baton markers, and crisp diamond-cut dauphine hands.',
    image: '/images/banners/chapter-dial.jpg',
    specs: [
      ['Dial Finish', 'Sunburst & Guilloché'],
      ['Indices', 'Applied Champagne Baton'],
      ['Hands', 'Faceted Dauphine'],
      ['Water Resistance', '50 m / 5 ATM'],
    ],
  },
  {
    id: 'movement',
    label: 'Movement',
    headline: 'Calibre WN-01 Automatic',
    copy: 'Dependable self-winding precision designed for smooth sweep motion, quiet daily wear, and enduring serviceability.',
    image: '/images/products/automatic-skeleton-watch.jpg',
    specs: [
      ['Movement', 'Calibre WN-01 Automatic'],
      ['Jewels', '21–24 Synthetic Rubies'],
      ['Power Reserve', '42–48 Hours'],
      ['Warranty', 'Up to 3 Years'],
    ],
  },
] as const;

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<WatchCategorySlug | 'all'>('all');
  const [activeDetailTab, setActiveDetailTab] =
    useState<(typeof DETAIL_TABS)[number]['id']>('architecture');
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);

  const featuredProducts = useMemo(() => {
    if (selectedCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const currentDetail =
    DETAIL_TABS.find((t) => t.id === activeDetailTab) || DETAIL_TABS[0];

  return (
    <div className="bg-white text-[#171717]">
      {/* 1. Primary Reference Animation Stage — untouched (no background emblem here) */}
      <CinematicWatchExperience />

      {/* Content Wrapper with Soft Blurred WATCH NEW Emblem Background (excludes animation hero) */}
      <div className="relative overflow-x-clip">
        {/* Sticky viewport-height background layer — works cleanly on desktop & iOS/Android mobile */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
            <img
              src="/images/banners/bg-emblem.jpg"
              alt=""
              className="w-full h-full object-cover object-center blur-[7px] sm:blur-[9px] scale-105 opacity-75"
            />
            {/* Soft warm-ivory veil + subtle vignette shadow for crisp legibility */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.42) 0%, rgba(248,247,243,0.68) 65%, rgba(232,224,209,0.78) 100%)',
                boxShadow: 'inset 0 0 120px rgba(23, 23, 23, 0.08)',
              }}
            />
          </div>
        </div>

        {/* 2. Watch Storytelling Editorial Intro */}
        <section
          id="story"
          className="relative z-10 bg-white/55 backdrop-blur-[2px] py-16 sm:py-24 lg:py-32 border-t border-[#E8E5DE]"
        >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C2A16A]" />
              <p className="eyebrow">The Storytelling</p>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl leading-[1.04] text-[#171717]">
              Sculpted in Light, Built for{' '}
              <span className="italic text-[#C2A16A]">Permanence.</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#666666]">
              From the upward studio reveal to the sweeping profile of its fluted champagne crown,
              every contour of the WATCH NEW signature timepiece is tuned to soft natural light
              rather than harsh reflection.
            </p>
            <div className="grid grid-cols-3 gap-4 sm:gap-5 pt-4 border-t border-[#F2EEE6]">
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#171717]">120</p>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#777777] mt-1">
                  Frame Study
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#171717]">316L</p>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#777777] mt-1">
                  Brushed Steel
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#171717]">50m</p>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#777777] mt-1">
                  Depth Rating
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              <div className="bg-[#F8F7F3] border border-[#E8E5DE] p-1.5 sm:p-3 sm:mt-8">
                <img
                  src="/images/products/heritage-classic-watch.jpg"
                  alt="WATCH NEW Heritage Classic"
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
              <div className="bg-[#F2EEE6] border border-[#E8E5DE] p-1.5 sm:p-3 sm:mb-8">
                <img
                  src="/images/products/elegant-gold-edition.jpg"
                  alt="WATCH NEW Elegant Gold Edition"
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Craftsmanship Section */}
      <section
        id="craftsmanship"
        className="relative z-10 bg-[#F8F7F3]/52 backdrop-blur-[2px] py-16 sm:py-24 lg:py-32 border-t border-[#E8E5DE]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="max-w-2xl space-y-3 mb-10 sm:mb-14">
            <p className="eyebrow">Atelier Craftsmanship</p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#171717]">
              Every Surface <span className="italic text-[#C2A16A]">Considered.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#777777]">
              Four pillars define the tactile and optical character of every WATCH NEW timepiece.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 lg:gap-10">
            {CRAFTSMANSHIP_ITEMS.map((item) => (
              <article
                key={item.index}
                className="bg-white border border-[#E8E5DE] overflow-hidden grid grid-cols-1 sm:grid-cols-12 group"
              >
                <div className="sm:col-span-5 bg-[#F2EEE6] overflow-hidden aspect-[16/10] sm:aspect-auto">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="sm:col-span-7 p-5 sm:p-8 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#C2A16A]">
                      {item.index} · {item.subtitle}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl text-[#171717]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#666666]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Watch Details Presentation */}
      <section
        id="details"
        className="relative z-10 bg-white/55 backdrop-blur-[2px] py-16 sm:py-24 lg:py-32 border-t border-[#E8E5DE]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-12">
            <div className="space-y-2">
              <p className="eyebrow">Technical Architecture</p>
              <h2 className="font-display text-3xl sm:text-5xl text-[#171717]">
                Watch <span className="italic text-[#C2A16A]">Details.</span>
              </h2>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {DETAIL_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveDetailTab(tab.id)}
                  className={`shrink-0 px-4 py-2.5 min-h-[42px] text-[11px] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                    activeDetailTab === tab.id
                      ? 'bg-[#171717] border-[#171717] text-white'
                      : 'bg-[#F8F7F3] border-[#E8E5DE] text-[#171717] hover:border-[#C2A16A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#F8F7F3] border border-[#E8E5DE] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto bg-[#F2EEE6] overflow-hidden">
              <img
                src={currentDetail.image}
                alt={currentDetail.headline}
                className="w-full h-full object-cover transition-all duration-500"
              />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center gap-5 bg-white/85">
              <p className="eyebrow">{currentDetail.label}</p>
              <h3 className="font-display text-2xl sm:text-4xl text-[#171717]">
                {currentDetail.headline}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#666666]">
                {currentDetail.copy}
              </p>
              <dl className="divide-y divide-[#E8E5DE] border-t border-b border-[#E8E5DE]">
                {currentDetail.specs.map(([label, val]) => (
                  <div
                    key={label}
                    className="py-3 sm:py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
                  >
                    <dt className="text-[#777777]">{label}</dt>
                    <dd className="text-[#171717] font-medium text-right">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Collection & Visual Product Cards (UI Design Only) */}
      <section
        id="collection"
        className="relative z-10 bg-[#F8F7F3]/52 backdrop-blur-[2px] py-16 sm:py-24 lg:py-32 border-t border-[#E8E5DE]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-12">
            <div className="space-y-2.5">
              <p className="eyebrow">Featured Collection</p>
              <h2 className="font-display text-3xl sm:text-5xl text-[#171717]">
                Curated <span className="italic text-[#C2A16A]">Timepieces.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#777777]">
                Tap any edition to preview its design specifications.
              </p>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {(
                [
                  ['all', 'All'],
                  ['mens', "Men's"],
                  ['womens', "Women's"],
                  ['luxury', 'Luxury'],
                  ['classic', 'Classic'],
                  ['sports', 'Sports'],
                  ['smart', 'Smart'],
                ] as const
              ).map(([slug, label]) => (
                <button
                  key={slug}
                  type="button"
                  onClick={() => setSelectedCategory(slug)}
                  className={`shrink-0 px-4 py-2.5 min-h-[40px] text-[10px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                    selectedCategory === slug
                      ? 'border-[#171717] bg-[#171717] text-white'
                      : 'border-[#E8E5DE] bg-white text-[#171717] hover:border-[#C2A16A]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <ProductGrid products={featuredProducts} onInspect={setInspectedProduct} />
        </div>
      </section>

      {/* 6. Signature Product Showcase */}
      <section
        id="showcase"
        className="relative z-10 bg-white/55 backdrop-blur-[2px] py-16 sm:py-24 lg:py-32 border-t border-[#E8E5DE]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 bg-[#F2EEE6] border border-[#E8E5DE] p-2 sm:p-3">
            <img
              src="/images/products/automatic-skeleton-watch.jpg"
              alt="WATCH NEW Skeleton Automatic Showcase"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <p className="eyebrow">Signature Showcase</p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#171717] leading-tight">
              The Openwork <span className="italic text-[#C2A16A]">Automatic.</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#666666]">
              Designed as the visual centerpiece of the collection, exposing layered champagne
              bridges and brushed steel mechanics beneath anti-reflective sapphire glass.
            </p>
            <button
              type="button"
              onClick={() => {
                const skeleton = PRODUCTS.find((p) => p.slug === 'automatic-skeleton-watch');
                if (skeleton) setInspectedProduct(skeleton);
              }}
              className="btn-luxury-primary w-full sm:w-auto"
            >
              <span>Inspect Timepiece</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </section>

      {/* 7. Brand Story with Official WATCH NEW Logo */}
      <section
        id="brand-story"
        className="relative z-10 bg-[#F2EEE6]/52 backdrop-blur-[2px] py-16 sm:py-24 lg:py-32 border-t border-[#E8E5DE]"
      >
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center space-y-5 sm:space-y-6">
          <img
            src="/images/logo/logo.webp"
            alt="WATCH NEW official brand emblem"
            loading="lazy"
            className="w-28 h-28 sm:w-36 sm:h-36 mx-auto object-contain mix-blend-multiply"
          />
          <p className="eyebrow">WATCH NEW Philosophy</p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl text-[#171717] leading-tight">
            Quiet Elegance That <span className="italic text-[#C2A16A]">Outlasts Time.</span>
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#5F5F5F]">
            We believe luxury belongs in serene daylight — defined by crisp typography, honest
            proportions, warm ivory tones, and finely finished steel rather than noise.
          </p>
        <div className="pt-3">
            <a href="#hero" className="btn-luxury-secondary w-full sm:w-auto">
              Replay Film Experience
            </a>
          </div>
        </div>
      </section>
      </div>

      {/* Visual-Only Inspection Modal (Accessible Bottom-Sheet Friendly on Mobile) */}
      {inspectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/35 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4 animate-fade-in"
          onClick={() => setInspectedProduct(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${inspectedProduct.name} specifications preview`}
            className="w-full max-w-4xl bg-white border border-[#E8E5DE] shadow-2xl grid grid-cols-1 md:grid-cols-2 overflow-hidden relative max-h-[92svh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setInspectedProduct(null)}
              aria-label="Close timepiece preview"
              className="absolute top-3.5 right-3.5 z-10 w-10 h-10 bg-white/95 border border-[#E8E5DE] flex items-center justify-center text-[#171717] hover:border-[#C2A16A] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="bg-[#F8F7F3] aspect-[4/3] sm:aspect-square md:aspect-auto">
              <img
                src={inspectedProduct.images[0]}
                alt={inspectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="eyebrow">{inspectedProduct.brand}</p>
                <h3 className="font-display text-3xl sm:text-4xl text-[#171717] leading-tight">
                  {inspectedProduct.name}
                </h3>
                <p className="text-xl font-medium text-[#171717]">
                  {formatINR(inspectedProduct.price)}
                </p>
                <p className="text-sm leading-relaxed text-[#666666]">
                  {inspectedProduct.description}
                </p>

                <dl className="divide-y divide-[#F2EEE6] border-t border-b border-[#F2EEE6] text-xs pt-2">
                  {[
                    ['Movement', inspectedProduct.specs.movement],
                    ['Case Diameter', inspectedProduct.specs.caseDiameter],
                    ['Material', inspectedProduct.caseMaterial],
                    ['Crystal', inspectedProduct.specs.glass],
                    ['Water Resistance', inspectedProduct.waterResistance],
                    ['Warranty', inspectedProduct.specs.warranty],
                  ].map(([label, val]) => (
                    <div key={label} className="py-2.5 flex justify-between gap-3">
                      <dt className="text-[#777777]">{label}</dt>
                      <dd className="text-[#171717] font-medium text-right">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <button
                type="button"
                onClick={() => setInspectedProduct(null)}
                className="btn-luxury-secondary w-full"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
