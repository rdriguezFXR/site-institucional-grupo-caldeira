
import React from 'react';
import { X } from 'lucide-react';
import { useState } from 'react';

const WomensDayBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative w-full bg-purple-100 overflow-hidden">
      <div className="container mx-auto px-4 py-3 flex items-center justify-center relative">
        <div 
          className="w-full max-w-4xl flex flex-col sm:flex-row items-center justify-center"
          style={{
            backgroundImage: "url('/images/womens-day-banner.svg')",
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            minHeight: "200px"
          }}
        >
          <span className="text-transparent">Feliz Dia das Mulheres</span>
        </div>
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute right-4 top-3 text-gray-500 hover:text-gray-700"
          aria-label="Fechar banner"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default WomensDayBanner;
