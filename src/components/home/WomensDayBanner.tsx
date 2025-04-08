
import React from 'react';
import { X } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

const WomensDayBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  
  if (!isVisible) return null;
  
  return (
    <motion.div 
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-gradient-to-r from-purple-500 to-pink-500 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 py-2 flex items-center justify-center relative z-10">
        <div className="mr-3">
          <img src="/images/womens-day-banner.svg" alt="Women's Day" className="h-6 w-auto" />
        </div>
        <p className="text-white text-sm font-medium">
          Celebrando o Dia Internacional da Mulher com 15% de desconto em todos os produtos!
        </p>
        <button 
          onClick={() => setIsVisible(false)} 
          className="ml-4 text-white hover:text-gray-200 p-1"
          aria-label="Fechar banner"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-10 w-20 h-20 rounded-full bg-white opacity-10 blur-xl"></div>
      <div className="absolute bottom-0 right-10 w-32 h-32 rounded-full bg-white opacity-10 blur-xl"></div>
    </motion.div>
  );
};

export default WomensDayBanner;
