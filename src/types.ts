export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  discount?: string;
  description: string;
  fabric: string;
  stock: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  icon: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}
