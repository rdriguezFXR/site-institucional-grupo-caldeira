
import React from 'react';

const BottleSizeComparison = () => {
  return (
    <div className="mt-2 mb-4">
      <div className="relative h-40 w-full bg-gray-50 rounded-lg overflow-hidden border border-gold-500/20">
        <div className="absolute inset-0 flex items-end justify-center">
          {/* 30ml bottle */}
          <div className="flex flex-col items-center mx-2">
            <div className="h-12 w-6 bg-blue-200 rounded-t-lg"></div>
            <div className="bg-blue-300 h-6 w-8 rounded-b"></div>
            <span className="text-xs font-medium mt-1">30ml</span>
          </div>
          
          {/* 50ml bottle */}
          <div className="flex flex-col items-center mx-2">
            <div className="h-16 w-8 bg-green-200 rounded-t-lg"></div>
            <div className="bg-green-300 h-6 w-10 rounded-b"></div>
            <span className="text-xs font-medium mt-1">50ml</span>
          </div>
          
          {/* 100ml bottle */}
          <div className="flex flex-col items-center mx-2">
            <div className="h-20 w-10 bg-yellow-200 rounded-t-lg"></div>
            <div className="bg-yellow-300 h-6 w-12 rounded-b"></div>
            <span className="text-xs font-medium mt-1">100ml</span>
          </div>
          
          {/* 250ml bottle */}
          <div className="flex flex-col items-center mx-2">
            <div className="h-24 w-14 bg-orange-200 rounded-t-lg"></div>
            <div className="bg-orange-300 h-6 w-16 rounded-b"></div>
            <span className="text-xs font-medium mt-1">250ml</span>
          </div>
          
          {/* 500ml bottle */}
          <div className="flex flex-col items-center mx-2">
            <div className="h-28 w-16 bg-red-200 rounded-t-lg"></div>
            <div className="bg-red-300 h-6 w-18 rounded-b"></div>
            <span className="text-xs font-medium mt-1">500ml</span>
          </div>
        </div>
        <div className="absolute top-2 left-2 text-xs text-gray-500">
          Comparação ilustrativa de tamanhos
        </div>
      </div>
    </div>
  );
};

export default BottleSizeComparison;
