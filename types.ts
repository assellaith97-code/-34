export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  stock: number;
  featured: boolean;
  specs: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
}

export interface HeroData {
  title: string;
  subtitle: string;
  buttonText: string;
  badge: string;
}

export interface StoreConfig {
  storeName: string;
  tagline: string;
  currency: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FavoriteItem {
  product: Product;
  addedAt: string;
  note: string;
}

export interface StoreState {
  config: StoreConfig;
  hero: HeroData;
  categories: Category[];
  products: Product[];
}