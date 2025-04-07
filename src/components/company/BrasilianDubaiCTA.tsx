
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const BrasilianDubaiCTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-caldeira-900 to-black relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left side - Text content */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Transforme sua ideia em um <span className="text-gold-500">produto de sucesso</span>
              </h2>
              
              <p className="text-lg text-gray-700 mb-8">
                Entre em contato conosco hoje para discutir como podemos ajudar a 
                transformar sua visão em produtos de alta qualidade que conquistam o mercado.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <div className="bg-gold-500/20 p-2 rounded-full mr-4">
                    <Phone className="h-5 w-5 text-gold-500" />
                  </div>
                  <span className="text-gray-800">(11) 4567-8901</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-gold-500/20 p-2 rounded-full mr-4">
                    <Mail className="h-5 w-5 text-gold-500" />
                  </div>
                  <span className="text-gray-800">contato@brasiliandubai.com.br</span>
                </li>
              </ul>
              
              <Link to="/contato">
                <Button variant="outline" className="border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-white mr-4">
                  Fale Conosco
                </Button>
              </Link>
            </motion.div>
            
            {/* Right side - Call to action */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-xl p-6 md:p-8 shadow-inner"
            >
              <h3 className="text-2xl font-bold mb-4">Solicite um orçamento</h3>
              <p className="text-gray-600 mb-6">
                Estamos prontos para ajudar a desenvolver o produto perfeito para sua marca. 
                Preencha o formulário para receber uma proposta personalizada.
              </p>
              
              <Link to="/terceirizacao" className="block">
                <Button 
                  size="lg" 
                  className="w-full bg-gold-500 text-black hover:bg-gold-600 text-lg"
                >
                  Solicitar Orçamento
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              
              <p className="text-sm text-gray-500 mt-4">
                Nossa equipe entrará em contato em até 24 horas úteis após o recebimento da sua solicitação.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrasilianDubaiCTA;
