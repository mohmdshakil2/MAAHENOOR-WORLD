import React from 'react';
import { motion } from 'motion/react';
import { Truck, RotateCcw, Users } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000" 
          alt="Maahenoor World Collection" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 flex flex-col justify-center items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="text-white uppercase tracking-[0.3em] text-sm mb-4 block font-semibold">
            Luxury Meets Modesty
          </span>
          <h1 className="text-5xl md:text-8xl text-white font-serif mb-8 leading-tight">
            New Collection <br />
            <span className="italic">is Live ✨</span>
          </h1>
          <button className="btn-gold">
            Shop Now
          </button>

          {/* Trust Badges */}
          <div className="mt-16 flex flex-wrap gap-8">
            <div className="flex items-center text-white/90 space-x-2">
              <Truck size={20} className="text-brand-gold" />
              <span className="text-xs uppercase tracking-wider">Fast Delivery</span>
            </div>
            <div className="flex items-center text-white/90 space-x-2">
              <RotateCcw size={20} className="text-brand-gold" />
              <span className="text-xs uppercase tracking-wider">Easy Returns</span>
            </div>
            <div className="flex items-center text-white/90 space-x-2">
              <Users size={20} className="text-brand-gold" />
              <span className="text-xs uppercase tracking-wider">10,000+ Happy Queens</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
