
import { motion } from 'framer-motion';

type ProcessStepProps = {
  number: string;
  title: string;
  description: string;
  delay?: number;
};

const ProcessStep = ({ number, title, description, delay = 0 }: ProcessStepProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: delay * 0.2 }}
    viewport={{ once: true }}
    className="relative flex flex-col items-center text-center p-6 bg-caldeira-900 rounded-lg border border-gold-500/20"
  >
    <div className="absolute -top-6 bg-gold-500 rounded-full w-12 h-12 flex items-center justify-center text-black font-bold text-xl">
      {number}
    </div>
    <h3 className="mt-6 text-xl font-semibold text-gold-500 mb-3">{title}</h3>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

export default ProcessStep;
