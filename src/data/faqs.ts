export interface FAQItem {
  category: 'Orders & Delivery' | 'Returns & Warranty' | 'Timepiece Care';
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    category: 'Orders & Delivery',
    question: 'How long does delivery take across India?',
    answer:
      'Standard insured delivery takes 4–6 business days across major cities. Express air delivery arrives in 2–3 business days. All orders above ₹9,999 qualify for complimentary standard shipping.',
  },
  {
    category: 'Orders & Delivery',
    question: 'Are the products and checkout live on this site?',
    answer:
      'This frontend is a luxury e-commerce demonstration built with sample catalog data, local-storage cart/wishlist persistence, and visual checkout flows. No real payments are charged.',
  },
  {
    category: 'Returns & Warranty',
    question: 'What is the return policy?',
    answer:
      'Unworn timepieces with protective stickers intact and complete collector packaging may be returned or exchanged within 14 days of delivery.',
  },
  {
    category: 'Returns & Warranty',
    question: 'What warranty is included?',
    answer:
      'Quartz and chronograph editions include a 2-year movement warranty, while Automatic and Heritage Mechanical calibres carry a 3-year warranty covering manufacturing defects.',
  },
  {
    category: 'Timepiece Care',
    question: 'Can I swap straps between leather and steel?',
    answer:
      'Yes. Most WATCH NEW cases feature quick-release spring bars so you can interchange compatible straps in seconds without specialized tools.',
  },
  {
    category: 'Timepiece Care',
    question: 'How water-resistant are WATCH NEW watches?',
    answer:
      'Dress leather editions are rated 30m (splash resistant), signature two-tone and automatic editions are 50m (5 ATM), and sports steel watches offer up to 100m (10 ATM).',
  },
];
