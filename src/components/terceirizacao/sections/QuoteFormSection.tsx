
import { motion } from 'framer-motion';
import TerceirizacaoVisualForm from '../TerceirizacaoVisualForm';

const QuoteFormSection = () => {
  return (
    <section id="solicitar-orcamento" className="py-20 bg-gradient-to-b from-caldeira-100 to-white dark:from-caldeira-700 dark:to-caldeira-800">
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
          <p className="text-caldeira-700 dark:text-gray-300 max-w-2xl mx-auto">
            Preencha o formulário abaixo com suas informações e detalhes do produto desejado. 
            Nossa equipe irá preparar uma proposta personalizada para atender às suas necessidades.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <TerceirizacaoVisualForm />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-caldeira-600 dark:text-gray-400">
              Ao enviar este formulário, você concorda com nossa 
              <a href="#" className="text-gold-600 hover:underline"> Política de Privacidade</a>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default QuoteFormSection;
