
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

type FeatureCardProps = {
  title: string;
  description: string;
  delay: number;
  direction: 'left' | 'right';
};

const FeatureCard = ({ title, description, delay, direction }: FeatureCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: direction === 'left' ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/30"
    >
      <div className="flex items-center mb-4">
        <div className="bg-gold-500/20 rounded-full p-3 mr-4">
          <CheckCircle className="h-6 w-6 text-gold-500" />
        </div>
        <h3 className="text-xl font-semibold text-white">{title}</h3>
      </div>
      <p className="text-gray-300 ml-16">
        {description}
      </p>
    </motion.div>
  );
};

export default FeatureCard;
