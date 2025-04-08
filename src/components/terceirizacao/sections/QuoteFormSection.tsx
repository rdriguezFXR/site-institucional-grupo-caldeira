
import { motion } from 'framer-motion';
import TerceirizacaoVisualForm from '../TerceirizacaoVisualForm';

const QuoteFormSection = () => {
  return (
    <section id="solicitar-orcamento" className="py-20 bg-gradient-to-b from-caldeira-200 to-caldeira-100 dark:from-caldeira-800 dark:to-caldeira-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-caldeira-900 dark:text-white mb-4">
            Solicite um <span className="text-gold-500">Orçamento</span>
          </h2>
          <p className="text-caldeira-700 dark:text-gray-400">
            Selecione as opções abaixo para seu produto e entraremos 
            em contato para discutir as melhores soluções para sua marca.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <TerceirizacaoVisualForm />
        </div>
      </div>
    </section>
  );
};

export default QuoteFormSection;
