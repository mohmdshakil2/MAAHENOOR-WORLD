import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Instagram } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: "Ayesha Khan",
    text: "Amazing quality for price! The silk abaya I ordered is even more beautiful in person. Definitely my new favorite shop.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200"
  },
  {
    id: 2,
    name: "Sana Ahmed",
    text: "Loved the hijab collection! The chiffon is so soft and the colors are perfect for everyday wear. Fast delivery too!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200"
  },
  {
    id: 3,
    name: "Zoya Malik",
    text: "The modest wear collection is so trendy yet budget-friendly. I've recommended Maahenoor World to all my friends!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200"
  }
];

export const SocialProof: React.FC = () => {
  return (
    <section className="section-padding bg-brand-beige/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-2 italic">What Our Queens Say</h2>
          <p className="text-gray-500 uppercase tracking-widest text-sm">Real Reviews from Real Customers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <motion.div 
              key={review.id}
              whileHover={{ y: -5 }}
              className="bg-white p-8 shadow-sm relative"
            >
              <Quote className="absolute top-4 right-4 text-brand-nude opacity-20" size={40} />
              <div className="flex items-center space-x-1 text-brand-gold mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-6 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center space-x-4">
                <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                <span className="font-serif font-bold text-brand-black">{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram Feed Teaser */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-serif">Follow Us @MaahenoorWorld</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square overflow-hidden group cursor-pointer relative">
                <img 
                  src={`https://picsum.photos/seed/fashion${i}/400/400`} 
                  alt="Insta" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram className="text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
