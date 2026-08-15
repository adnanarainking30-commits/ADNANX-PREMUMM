export type Currency = 'PKR' | 'USD' | 'USDT';
export type Theme = 'light' | 'dark';

export type ProductCategory = 
  | 'all'
  | 'ai-pro'
  | 'ai-video-creation'
  | 'design-editing'
  | 'pro-education'
  | 'streaming';

export interface ProductPlan {
  id: string;
  name: string;
  duration: string;
  pricePKR: number;
  priceUSD: number;
  originalPricePKR?: number;
  originalPriceUSD?: number;
  isPopular?: boolean;
  accountType: 'Private Account (Personal Mail)' | 'Private Profile' | 'Shared Profile' | 'Activation Key / Invite' | 'Student Plan';
  features: string[];
  warranty: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  image: string;
  fallbackInitials: string;
  iconSlug?: string;
  iconBgColor?: string;
  badge?: 'HOT' | 'BEST SELLER' | '50% OFF' | 'INSTANT' | 'TRENDING' | 'EXCLUSIVE';
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  warrantyInfo: string;
  instantDelivery: boolean;
  plans: ProductPlan[];
  highlights: string[];
  requirements?: string;
  faq?: { question: string; answer: string }[];
  seoTitle?: string;
  seoDescription?: string;
  imageAlt?: string;
}

export interface CartItem {
  product: Product;
  selectedPlan: ProductPlan;
  quantity: number;
  customEmail?: string;
}

export interface PaymentMethodInfo {
  id: string;
  name: string;
  accountTitle: string;
  accountNumber: string;
  iban?: string;
  branchCode?: string;
  bankName?: string;
  badge?: string;
  instructions: string;
  icon: string;
  badgeText?: string;
  network?: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  location: string;
  productName: string;
  verified: boolean;
}

export type Review = CustomerReview;
