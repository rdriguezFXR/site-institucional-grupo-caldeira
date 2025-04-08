
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const InformationSection = () => {
  return (
    <section className="py-20 bg-caldeira-100 dark:bg-caldeira-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-3xl font-bold text-caldeira-900 dark:text-white mb-6">
              O que é <span className="text-gold-500">Terceirização de Cosméticos?</span>
            </h2>
            <p className="text-lg text-caldeira-800 dark:text-gray-300 mb-6">
              A terceirização de cosméticos permite que sua marca lance produtos no mercado 
              sem a necessidade de investimento em infraestrutura industrial, equipe técnica 
              especializada ou processos regulatórios complexos.
            </p>
            <p className="text-lg text-caldeira-800 dark:text-gray-300">
              Trabalhamos como extensão do seu negócio, desenvolvendo produtos que atendam às 
              suas especificações, mantendo total confidencialidade e exclusividade de fórmulas.
            </p>
            <div className="mt-8 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 bg-gold-500/10 rounded-full p-1">
                  <CheckCircle className="h-5 w-5 text-gold-500" />
                </div>
                <p className="text-caldeira-800 dark:text-gray-300">
                  <span className="font-medium text-caldeira-900 dark:text-white">Formulações exclusivas</span> desenvolvidas para sua marca
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 bg-gold-500/10 rounded-full p-1">
                  <CheckCircle className="h-5 w-5 text-gold-500" />
                </div>
                <p className="text-caldeira-800 dark:text-gray-300">
                  <span className="font-medium text-caldeira-900 dark:text-white">Suporte regulatório</span> para registro na ANVISA
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 bg-gold-500/10 rounded-full p-1">
                  <CheckCircle className="h-5 w-5 text-gold-500" />
                </div>
                <p className="text-caldeira-800 dark:text-gray-300">
                  <span className="font-medium text-caldeira-900 dark:text-white">Flexibilidade de produção</span> com pedidos a partir de 100 unidades
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-gold-500/5 rounded-full blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1615799998603-7c6270a45196?q=80&w=1604" 
              alt="Laboratório de cosméticos" 
              className="rounded-lg shadow-xl w-full h-[400px] object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InformationSection;
