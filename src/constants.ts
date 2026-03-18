import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'dresses', name: 'Dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800', icon: '👗' },
  { id: 'modest', name: 'Modest Wear', image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=800', icon: '🧕' },
  { id: 'accessories', name: 'Accessories', image: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?q=80&w=800', icon: '👜' },
  { id: 'new', name: 'New Arrivals', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800', icon: '🔥' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Elegant Silk Abaya',
    price: 4500,
    originalPrice: 5500,
    image: 'https://images.unsplash.com/photo-1621112904887-419379ce6824?q=80&w=800',
    category: 'modest',
    rating: 4.9,
    reviews: 128,
    isBestSeller: true,
    discount: '20% OFF',
    description: 'A luxurious silk abaya perfect for special occasions. Features delicate embroidery and a flowing silhouette.',
    fabric: 'Premium Silk',
    stock: 5
  },
  {
    id: '2',
    name: 'Floral Summer Dress',
    price: 2800,
    image: 'https://images.unsplash.com/photo-1572804013307-f971ad9b7152?q=80&w=800',
    category: 'dresses',
    rating: 4.7,
    reviews: 85,
    isNew: true,
    description: 'Lightweight and breathable floral dress for warm summer days.',
    fabric: 'Cotton Blend',
    stock: 12
  },
  {
    id: '3',
    name: 'Golden Statement Necklace',
    price: 1200,
    originalPrice: 1500,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800',
    category: 'accessories',
    rating: 4.8,
    reviews: 42,
    discount: '20% OFF',
    description: 'A stunning gold-plated necklace that adds a touch of luxury to any outfit.',
    fabric: 'Gold Plated Alloy',
    stock: 8
  },
  {
    id: '4',
    name: 'Premium Chiffon Hijab',
    price: 850,
    image: 'https://images.unsplash.com/photo-1584589167171-541ce45f1eea?q=80&w=800',
    category: 'modest',
    rating: 5.0,
    reviews: 210,
    isBestSeller: true,
    description: 'Soft, high-quality chiffon hijab available in multiple shades.',
    fabric: 'Premium Chiffon',
    stock: 50
  }
];
