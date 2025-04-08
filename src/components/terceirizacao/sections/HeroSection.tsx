
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative py-28 bg-caldeira-800 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556227702-d1e4e7b5c232?q=80&w=1740')] bg-cover bg-center opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-caldeira-800 via-transparent to-caldeira-800"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="text-gold-500 block mb-2">Terceirização</span> 
            de Cosméticos Profissionais
          </h1>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            Transforme suas ideias em produtos de alta qualidade. Nossa estrutura completa 
            cuida de todo o processo, da formulação à entrega.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <a href="#solicitar-orcamento" className="px-8 py-3 bg-gold-500 text-black font-semibold rounded-md hover:bg-gold-600 transition-colors flex items-center">
              Solicitar Orçamento <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a href="#processo" className="px-8 py-3 bg-transparent border border-white text-white font-semibold rounded-md hover:bg-white/10 transition-colors flex items-center">
              Conhecer o Processo <ChevronRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
