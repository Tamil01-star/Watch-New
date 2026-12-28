import type { WatchCategorySlug } from '../types';

export interface CollectionItem {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  categoryFilter: WatchCategorySlug | 'all';
  image: string;
  pieceCount: number;
}

export const COLLECTIONS: CollectionItem[] = [
  {
    slug: 'atelier-gold',
    name: 'Atelier Champagne Gold',
    eyebrow: 'Signature Series',
    description:
      'Sunburst ivory dials paired with warm 18K champagne gold PVD bezels and two-tone articulated bracelets.',
    categoryFilter: 'luxury',
    image: '/images/products/elegant-gold-edition.jpg',
    pieceCount: 4,
  },
  {
    slug: 'skeleton-mechanical',
    name: 'Openwork Mechanical',
    eyebrow: 'Limited Craftsmanship',
    description:
      'Exposed bridges, brushed gear trains, and sapphire exhibition backs celebrating horological transparency.',
    categoryFilter: 'luxury',
    image: '/images/products/automatic-skeleton-watch.jpg',
    pieceCount: 2,
  },
  {
    slug: 'heritage-dress',
    name: 'Heritage Classic',
    eyebrow: 'Timeless Proportion',
    description:
      'Fluted bezels, Roman numerals, and hand-stitched Italian leather crafted for effortless daily elegance.',
    categoryFilter: 'classic',
    image: '/images/products/heritage-classic-watch.jpg',
    pieceCount: 5,
  },
  {
    slug: 'modern-chronographs',
    name: 'Architectural Chronographs',
    eyebrow: 'Precision Timing',
    description:
      'Multi-register brushed stainless steel watches tuned for boardrooms, travel, and weekend wear.',
    categoryFilter: 'mens',
    image: '/images/products/classic-silver-chronograph.jpg',
    pieceCount: 4,
  },
];
