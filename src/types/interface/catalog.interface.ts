export interface Product {
  id: string;
  category_id: string;
  title: string;
  tags: string[];
  description: string;
  price: number;
  old_price: number | null;
  image_path: string;
  sku: string;
  brand: string;
  stock: number;
  featured: boolean;
  reviews: { id: string; created_at: string; rating: number; body: string }[];
  rating: number;
}

export interface Category {
  id: string;
  name: string;
  image_path: string;
}
