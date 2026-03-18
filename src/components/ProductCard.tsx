import React from 'react';
import { Product } from '../types';
import { Star, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-brand-beige mb-4">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.discount && (
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 uppercase">
              {product.discount}
            </span>
          )}
          {product.isNew && (
            <span className="bg-brand-gold text-white text-[10px] font-bold px-2 py-1 uppercase">
              New
            </span>
          )}
        </div>

        {/* Quick Add Button */}
        <button 
          onClick={() => onAddToCart(product)}
          className="absolute bottom-0 left-0 w-full bg-brand-black text-white py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center space-x-2 hover:bg-brand-gold"
        >
          <ShoppingCart size={18} />
          <span className="text-xs uppercase tracking-widest font-bold">Quick Add</span>
        </button>
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-widest text-gray-500">{product.category}</span>
          <div className="flex items-center text-brand-gold">
            <Star size={12} fill="currentColor" />
            <span className="text-[10px] ml-1 text-brand-black font-medium">{product.rating}</span>
          </div>
        </div>
        <h3 className="font-serif text-lg group-hover:text-brand-gold transition-colors">{product.name}</h3>
        <div className="flex items-center space-x-3">
          <span className="font-bold text-brand-black">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">₹{product.originalPrice}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
