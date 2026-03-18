import React from 'react';
import { CATEGORIES } from '../constants';
import { motion } from 'motion/react';

export const CategoryGrid: React.FC = () => {
  return (
    <section className="section-padding max-w-7xl mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl mb-2">Shop By Category</h2>
        <div className="w-20 h-1 bg-brand-gold mx-auto" />
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {CATEGORIES.map((cat, index) => (
          <motion.div
            key={cat.id}
            whileHover={{ y: -10 }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[3/4] overflow-hidden mb-4">
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-6 left-0 w-full text-center">
                <span className="text-4xl mb-2 block">{cat.icon}</span>
                <h3 className="text-white text-xl font-serif uppercase tracking-widest">{cat.name}</h3>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
