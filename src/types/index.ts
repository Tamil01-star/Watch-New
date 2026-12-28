export type WatchCategorySlug =
  | 'mens'
  | 'womens'
  | 'luxury'
  | 'classic'
  | 'sports'
  | 'smart';

export type MovementType = 'Automatic' | 'Quartz' | 'Chronograph' | 'Mechanical' | 'Smart';
export type StrapMaterial = 'Stainless Steel' | 'Two-Tone Steel' | 'Leather' | 'Mesh Steel' | 'Silicone' | 'Ceramic';
export type GenderType = 'Men' | 'Women' | 'Unisex';

export interface ProductSpec {
  caseDiameter: string;
  caseThickness: string;
  caseMaterial: string;
  glass: string;
  movement: string;
  waterResistance: string;
  strapWidth: string;
  powerReserve?: string;
  warranty: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewCount: number;
  category: WatchCategorySlug;
  gender: GenderType;
  dialColor: string;
  strapMaterial: StrapMaterial;
  strapOptions: string[];
  movementType: MovementType;
  caseMaterial: string;
  waterResistance: string;
  badge?: string;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  shortDescription: string;
  description: string;
  images: string[];
  specs: ProductSpec;
  reviews: ProductReview[];
  stock: number;
}

export interface Category {
  slug: WatchCategorySlug;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  count: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedStrap: string;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pinCode: string;
  isDefault?: boolean;
}

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  selectedStrap: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered';
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress: Omit<Address, 'id' | 'label' | 'isDefault'>;
  paymentMethod: 'upi' | 'card' | 'cod';
  paymentStatus: 'Pending Integration' | 'Cash on Delivery';
}
