import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export const OfferBanner: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-brand-black text-white py-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between relative z-10">
        <div className="text-center md:text-left mb-8 md:mb-0">
          <h2 className="text-3xl md:text-5xl font-serif mb-2">Limited Time Offer</h2>
          <p className="text-brand-gold text-xl tracking-widest uppercase font-bold">Flat 25% OFF Everything</p>
        </div>

        <div className="flex items-center space-x-4 md:space-x-8">
          <div className="text-center">
            <div className="text-3xl md:text-5xl font-serif border border-white/20 p-4 min-w-[80px]">
              {String(timeLeft.hours).padStart(2, '0')}
            </div>
            <span className="text-[10px] uppercase tracking-widest mt-2 block text-gray-400">Hours</span>
          </div>
          <div className="text-3xl md:text-5xl font-serif">:</div>
          <div className="text-center">
            <div className="text-3xl md:text-5xl font-serif border border-white/20 p-4 min-w-[80px]">
              {String(timeLeft.minutes).padStart(2, '0')}
            </div>
            <span className="text-[10px] uppercase tracking-widest mt-2 block text-gray-400">Minutes</span>
          </div>
          <div className="text-3xl md:text-5xl font-serif">:</div>
          <div className="text-center">
            <div className="text-3xl md:text-5xl font-serif border border-white/20 p-4 min-w-[80px]">
              {String(timeLeft.seconds).padStart(2, '0')}
            </div>
            <span className="text-[10px] uppercase tracking-widest mt-2 block text-gray-400">Seconds</span>
          </div>
        </div>

        <button className="mt-8 md:mt-0 btn-gold bg-white text-brand-black hover:bg-brand-gold hover:text-white">
          Claim Offer
        </button>
      </div>

      {/* Decorative Text */}
      <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 opacity-5 pointer-events-none whitespace-nowrap">
        <span className="text-[150px] font-bold uppercase tracking-tighter">SALE SALE SALE SALE SALE SALE SALE SALE</span>
      </div>
    </section>
  );
};
