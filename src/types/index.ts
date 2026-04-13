export interface ApiProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  material: string;
  category: { id: number };
}

export interface ApiCategory {
  id: number;
  title: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  material: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
}

export interface FilterOptions {
  searchQuery: string;
  selectedCategories: string[];
  priceRange: {
    min: number;
    max: number;
  };
}
