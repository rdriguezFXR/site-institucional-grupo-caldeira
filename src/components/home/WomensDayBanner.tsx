
import React from 'react';
import { X } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

const WomensDayBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  
  if (!isVisible) return null;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full bg-gradient-to-r from-gold-500/20 via-gold-500/30 to-gold-500/20 py-3"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="hidden sm:flex items-center justify-center w-10">
            {/* Left side icon if needed */}
          </div>
          
          <p className="text-center flex-1 text-gray-800 font-medium text-base sm:text-lg">
            <span className="hidden sm:inline">🎉 Bem-vindo ao novo portal do </span>
            <span className="font-bold">Grupo Caldeira</span>
            <span className="hidden sm:inline"> - Excelência em terceirização de cosméticos!</span>
          </p>
          
          <button 
            onClick={() => setIsVisible(false)}
            className="w-10 h-10 flex items-center justify-center text-gray-800 hover:text-gray-900"
            aria-label="Fechar banner"
          >
            <X size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default WomensDayBanner;
