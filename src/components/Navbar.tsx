import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search, User, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu className={isScrolled ? 'text-brand-black' : 'text-white'} />
        </button>

        {/* Logo */}
        <div className="flex-1 md:flex-none text-center md:text-left">
          <h1 className={`text-2xl md:text-3xl font-bold tracking-tighter ${
            isScrolled ? 'text-brand-black' : 'text-white'
          }`}>
            MAAHENOOR <span className="font-light">WORLD</span>
          </h1>
        </div>

        {/* Desktop Links */}
        <div className={`hidden md:flex items-center space-x-8 text-sm font-medium uppercase tracking-widest ${
          isScrolled ? 'text-brand-black' : 'text-white'
        }`}>
          <a href="#" className="hover:text-brand-gold transition-colors">Home</a>
          <a href="#" className="hover:text-brand-gold transition-colors">Shop</a>
          <a href="#" className="hover:text-brand-gold transition-colors">New Arrivals</a>
          <a href="#" className="hover:text-brand-gold transition-colors">About</a>
        </div>

        {/* Icons */}
        <div className={`flex items-center space-x-4 md:space-x-6 ${
          isScrolled ? 'text-brand-black' : 'text-white'
        }`}>
          <button className="hidden md:block hover:text-brand-gold transition-colors">
            <Search size={20} />
          </button>
          <button className="hidden md:block hover:text-brand-gold transition-colors">
            <User size={20} />
          </button>
          <button className="relative hover:text-brand-gold transition-colors" onClick={onCartClick}>
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[60] p-8 flex flex-col"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="text-brand-black" size={32} />
              </button>
            </div>
            <div className="flex flex-col space-y-8 mt-12 text-2xl font-serif">
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Shop</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>New Arrivals</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>About</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
