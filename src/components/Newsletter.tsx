import React from 'react';
import { Mail, Send } from 'lucide-react';

export const Newsletter: React.FC = () => {
  return (
    <section className="section-padding luxury-gradient">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
          <Mail className="text-brand-gold" size={30} />
        </div>
        <h2 className="text-3xl md:text-5xl font-serif mb-4">Join The Inner Circle</h2>
        <p className="text-gray-600 mb-8 max-w-lg mx-auto">
          Get <span className="font-bold text-brand-black">10% OFF</span> on your first order and stay updated with our latest collections and exclusive offers.
        </p>
        
        <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Your Email Address" 
            className="flex-1 px-6 py-4 bg-white border-none focus:ring-2 focus:ring-brand-gold outline-none text-sm tracking-wider"
            required
          />
          <button className="btn-gold flex items-center justify-center space-x-2">
            <span>Subscribe</span>
            <Send size={16} />
          </button>
        </form>
        <p className="mt-4 text-[10px] text-gray-400 uppercase tracking-widest">
          No spam, just pure luxury fashion. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
};
