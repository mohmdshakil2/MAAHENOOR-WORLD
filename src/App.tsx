/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductCard } from './components/ProductCard';
import { OfferBanner } from './components/OfferBanner';
import { SocialProof } from './components/SocialProof';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { PRODUCTS } from './constants';
import { Product, CartItem } from './types';
import { motion } from 'motion/react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: 'M' }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const bestSellers = PRODUCTS.filter(p => p.isBestSeller);

  return (
    <div className="min-h-screen">
      <Navbar 
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)} 
      />
      
      <main>
        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2: Categories */}
        <CategoryGrid />

        {/* Section 3: Best Sellers */}
        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <h2 className="text-3xl md:text-4xl mb-2">Best Sellers</h2>
                <p className="text-gray-500 uppercase tracking-widest text-sm">Most Loved by Our Queens</p>
              </div>
              <a href="#" className="text-brand-gold font-bold uppercase tracking-widest text-sm border-b-2 border-brand-gold pb-1 hover:text-brand-black hover:border-brand-black transition-all">
                View All Products
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {bestSellers.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                />
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Offer Banner */}
        <OfferBanner />

        {/* Section 4: Social Proof */}
        <SocialProof />

        {/* Section 6: About */}
        <section className="section-padding bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-[4/5] bg-brand-nude relative z-10 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800" 
                    alt="About Maahenoor World" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 w-full h-full border-4 border-brand-gold -z-0" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <span className="text-brand-gold uppercase tracking-widest font-bold text-sm">Our Story</span>
                <h2 className="text-4xl md:text-5xl leading-tight">Empowering Every Woman Through Fashion</h2>
                <p className="text-gray-600 leading-relaxed">
                  Maahenoor World was created to make stylish fashion affordable for every woman. We believe that luxury shouldn't come with a heavy price tag. Our collections are carefully curated to blend trendy designs with modest silhouettes, ensuring you feel like a queen every single day.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  From elegant abayas to trendy accessories, we bring you the best of insta-fashion at budget-friendly prices. Join our community of 10,000+ happy customers today.
                </p>
                <button className="btn-gold">Read More About Us</button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 7: Newsletter */}
        <Newsletter />
      </main>

      <Footer />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />
    </div>
  );
}
