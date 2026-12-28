export type ProductCategory =
  | 'Sütlü Tatlılar'
  | 'Kazandibi'
  | 'Trileçe'
  | 'Magnolia'
  | 'Tiramisu'
  | 'Diğer Tatlılar';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  ingredients: string;
  allergens: string;
  /** İşletme tarafından girilebilir fiyat (null ise "Fiyat bilgisi için yazın" gösterilir) */
  price: number | null;
  unitLabel: string;
  image?: string;
  fitMode?: 'cover' | 'contain';
  isRealPhoto?: boolean;
  featured?: boolean;
  note?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  topic: 'Lezzet' | 'Hizmet' | 'Ortam';
  text: string;
  isDemo: boolean;
}

export interface WorkingHour {
  day: string;
  hours: string;
  closed?: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  coverImage?: string;
  coverIsRealPhoto?: boolean;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedCategories: ProductCategory[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface SpecialOrderFormData {
  fullName: string;
  phone: string;
  orderType: string;
  eventDate: string;
  servingCount: string;
  notes: string;
}

export interface StoreState {
  products: Product[];
  reviews: Review[];
  workingHours: WorkingHour[];
}

export type RouteId =
  | 'home'
  | 'products'
  | 'atmosphere'
  | 'special-orders'
  | 'hygiene'
  | 'blog'
  | 'blog-detail'
  | 'contact';
