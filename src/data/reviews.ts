export interface Testimonial {
  id: string;
  author: string;
  city: string;
  rating: number;
  productName: string;
  quote: string;
  date: string;
}

/** Sample demonstration customer testimonials */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    author: 'Aarav Kulkarni',
    city: 'Mumbai',
    rating: 5,
    productName: 'Classic Silver Chronograph',
    quote:
      'The champagne sub-dial rings catch daylight gracefully without feeling loud. Easily the most refined watch under ₹10,000 I have owned.',
    date: 'November 2026',
  },
  {
    id: 't-2',
    author: 'Ananya Sharma',
    city: 'Bengaluru',
    rating: 5,
    productName: 'Elegant Gold Edition',
    quote:
      'The warm ivory guilloché dial looks truly heirloom-grade. Arrived in an exquisite light-ivory presentation box with insured delivery.',
    date: 'December 2026',
  },
  {
    id: 't-3',
    author: 'Siddharth Rao',
    city: 'Hyderabad',
    rating: 5,
    productName: 'Automatic Skeleton Watch',
    quote:
      'Watching the openworked balance wheel oscillate beneath domed sapphire crystal never gets old. Finishing is crisp from bezel to clasp.',
    date: 'November 2026',
  },
];
