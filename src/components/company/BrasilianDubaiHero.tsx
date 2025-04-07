
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Factory, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const BrasilianDubaiHero = () => {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Industrial background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1581094289810-adf5d25690e3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80')",
        }}
      />

      {/* Dark gradient overlay for better text visibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-transparent z-10"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-left"
          >
            <div className="flex items-center space-x-2 mb-4">
              <Factory className="h-6 w-6 text-gold-500" />
              <p className="text-gold-500 font-medium tracking-wider">TERCEIRIZAÇÃO INDUSTRIAL DE COSMÉTICOS</p>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Brasilian Dubai
            </h1>
            
            <p className="text-xl text-gray-200 mb-8 max-w-2xl">
              Soluções completas em terceirização de cosméticos capilares, 
              dermocosméticos e perfumaria para sua marca brilhar no mercado.
            </p>
            
            <ul className="space-y-3 mb-8">
              {['Fábrica certificada pela ANVISA', 'Produtos de alta qualidade', 'Suporte completo ao seu negócio'].map((item, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + (index * 0.1) }}
                  className="flex items-center"
                >
                  <CheckCircle className="h-5 w-5 text-gold-500 mr-2" />
                  <span className="text-white">{item}</span>
                </motion.li>
              ))}
            </ul>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/terceirizacao">
                <Button size="lg" className="bg-gold-500 text-black hover:bg-gold-600 px-6 py-6 text-lg">
                  Solicitar Orçamento
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href="#sobre">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-6 py-6 text-lg">
                  Conheça Nossa Fábrica
                </Button>
              </a>
            </div>
          </motion.div>
          
          {/* Right side - Factory image in frame */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative p-4 bg-white/10 backdrop-blur-sm rounded-lg shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1581094358469-5f1a0d4d37cc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80" 
                alt="Fábrica da Brasilian Dubai" 
                className="w-full h-auto rounded shadow-lg"
              />
              <div className="absolute -bottom-4 -right-4 bg-gold-500 text-black px-6 py-3 rounded-lg shadow-lg font-bold">
                Certificação ANVISA
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrasilianDubaiHero;
