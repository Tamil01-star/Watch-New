export interface ReferenceScene {
  id: string;
  index: string;
  label: string;
  eyebrow: string;
  headlinePrimary: string;
  headlineAccent: string;
  caption: string;
  /** Scroll range mapped to exact WebP frame positions from the reference video */
  startProgress: number;
  endProgress: number;
  /** Visual positioning kept strictly in open negative space so the watch is never covered */
  placement: 'top-left' | 'bottom-left' | 'left-split' | 'side-margins';
  meta?: { label: string; value: string }[];
}

/**
 * Exact 4-scene choreography derived frame-by-frame from
 * Design/Luxury_watch_commercial_production_f11c4620.mp4 (4.03s, 120 WebP frames).
 */
export const REFERENCE_SCENES: ReferenceScene[] = [
  {
    id: 'scene-reveal',
    index: '01',
    label: 'Reveal',
    eyebrow: '01 · Rising Reveal',
    headlinePrimary: 'TIMELESS BY',
    headlineAccent: 'Design.',
    caption: 'Warm champagne gold and brushed steel ascending through morning light.',
    startProgress: 0.0,
    endProgress: 0.17,
    placement: 'top-left',
  },
  {
    id: 'scene-dial',
    index: '02',
    label: 'Dial',
    eyebrow: '02 · The Dial',
    headlinePrimary: 'EVERY SECOND',
    headlineAccent: 'Matters.',
    caption: 'Concentric guilloché texture, faceted baton indices, dauphine hands beneath sapphire crystal.',
    startProgress: 0.17,
    endProgress: 0.42,
    placement: 'bottom-left',
    meta: [
      { label: 'Crystal', value: 'Domed Sapphire' },
      { label: 'Dial', value: 'Sunburst Guilloché' },
    ],
  },
  {
    id: 'scene-crown',
    index: '03',
    label: 'Profile',
    eyebrow: '03 · Case & Crown',
    headlinePrimary: 'PRECISION',
    headlineAccent: '& Form.',
    caption: 'Sculpted fluted crown, chamfered 316L lugs, and articulated two-tone bracelet links.',
    startProgress: 0.42,
    endProgress: 0.63,
    placement: 'left-split',
    meta: [
      { label: 'Case', value: '316L Brushed Steel' },
      { label: 'Accent', value: '18K Champagne PVD' },
    ],
  },
  {
    id: 'scene-finale',
    index: '04',
    label: 'Signature',
    eyebrow: '04 · Calibre WN-01',
    headlinePrimary: 'AN EXPRESSION',
    headlineAccent: 'Of Style.',
    caption: 'Balanced in warm ivory caustics — signature WATCH NEW silhouette.',
    startProgress: 0.63,
    endProgress: 1.0,
    placement: 'side-margins',
    meta: [
      { label: 'Diameter', value: '39 mm' },
      { label: 'Resistance', value: '50m / 5 ATM' },
    ],
  },
];
