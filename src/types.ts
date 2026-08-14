export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'camisetas' | 'conjuntos' | 'jeans' | 'gorras' | 'calzado' | 'combos';
  priceCRC: number;
  priceUSD: number;
  originalPriceCRC?: number;
  image: string;
  galleryImages: string[];
  sizes: string[];
  colors?: string[];
  description: string;
  features: string[];
  tag?: string;
  inStock: boolean;
  stockCount?: number;
  rating: number;
  reviewsCount: number;
  isNew?: boolean;
  isFeatured?: boolean;
  isViral?: boolean;
}

export interface CartItem {
  id: string; // unique cart item id (productId + size + color)
  product: Product;
  selectedSize: string;
  selectedColor?: string;
  quantity: number;
}

export interface OrderFormState {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  province: string;
  canton: string;
  exactAddress: string;
  shippingType: 'tienda' | 'express_ptas' | 'correos_cr' | 'encomienda';
  paymentMethod: 'sinpe' | 'efectivo' | 'transferencia';
  notes: string;
}

export interface StoreReview {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  source: 'Google Maps' | 'TikTok' | 'Instagram';
  photosCount?: number;
}

export interface TikTokVideo {
  id: string;
  title: string;
  views: string;
  likes: string;
  thumbnail: string;
  url: string;
  tag: string;
  duration: string;
}
