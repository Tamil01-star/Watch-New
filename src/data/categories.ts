import type { Category } from '../types';

export const CATEGORIES: Category[] = [
  {
    slug: 'mens',
    name: "Men's Watches",
    subtitle: 'Architectural precision',
    description: 'Statement chronographs, automatic calibres, and everyday steel silhouettes.',
    image: '/images/products/classic-silver-chronograph.jpg',
    count: 14,
  },
  {
    slug: 'womens',
    name: "Women's Watches",
    subtitle: 'Graceful proportion',
    description: 'Warm champagne dials, slim gold profiles, and refined bracelet artistry.',
    image: '/images/products/minimalist-leather-watch.jpg',
    count: 10,
  },
  {
    slug: 'luxury',
    name: 'Luxury Watches',
    subtitle: 'Haute horlogerie',
    description: 'Skeletonized automatics and limited editions crafted for discerning collectors.',
    image: '/images/products/automatic-skeleton-watch.jpg',
    count: 8,
  },
  {
    slug: 'classic',
    name: 'Classic Watches',
    subtitle: 'Enduring elegance',
    description: 'Clean sunburst dials, Roman numerals, and supple Italian leather straps.',
    image: '/images/products/heritage-classic-watch.jpg',
    count: 12,
  },
  {
    slug: 'sports',
    name: 'Sports Watches',
    subtitle: 'Engineered resilience',
    description: 'Tachymeter bezels, 100m water resistance, and luminous precision hands.',
    image: '/images/products/premium-black-dial.jpg',
    count: 9,
  },
  {
    slug: 'smart',
    name: 'Smart Watches',
    subtitle: 'Connected refinement',
    description: 'Hybrid and smart timepieces uniting subtle wellness tracking with dress styling.',
    image: '/images/products/elegant-gold-edition.jpg',
    count: 6,
  },
];
