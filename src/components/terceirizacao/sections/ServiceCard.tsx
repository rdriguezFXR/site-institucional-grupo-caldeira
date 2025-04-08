
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

type ServiceCardProps = {
  title: string;
  items: string[];
  delay: number;
};

const ServiceCard = ({ title, items, delay }: ServiceCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="bg-white dark:bg-caldeira-900 rounded-lg p-6 shadow-md dark:shadow-none border border-gray-100 dark:border-gold-500/10 hover:border-gold-300 dark:hover:border-gold-500/30 transition-all duration-300 group"
    >
      <h3 className="text-xl font-semibold text-gold-600 dark:text-gold-500 mb-4 group-hover:translate-x-1 transition-transform">{title}</h3>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-start">
            <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
            <span className="text-caldeira-700 dark:text-gray-300">{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export default ServiceCard;
