import React from 'react';
import { X } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
const WomensDayBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  if (!isVisible) return null;
  return <motion.div initial={{
    height: 0,
    opacity: 0
  }} animate={{
    height: "auto",
    opacity: 1
  }} exit={{
    height: 0,
    opacity: 0
  }} transition={{
    duration: 0.3
  }} className="bg-gradient-to-r from-purple-500 to-pink-500 relative overflow-hidden">
      
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-10 w-20 h-20 rounded-full bg-white opacity-10 blur-xl"></div>
      <div className="absolute bottom-0 right-10 w-32 h-32 rounded-full bg-white opacity-10 blur-xl"></div>
    </motion.div>;
};
export default WomensDayBanner;