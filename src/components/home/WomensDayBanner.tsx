import React from 'react';
import { X } from 'lucide-react';
import { useState } from 'react';
const WomensDayBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  if (!isVisible) return null;
  return <div className="relative w-full bg-purple-100 overflow-hidden">
      
    </div>;
};
export default WomensDayBanner;