
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const LikeCTA = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-purple-700 to-purple-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 -translate-x-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm p-8 sm:p-12 rounded-2xl shadow-2xl border border-white/20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Quer Empreender?</h2>
              <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
                Torne-se um distribuidor Like e transforme sua vida através do marketing multinível com produtos 
                de alta qualidade e um plano de carreira sólido.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/revendedores">
                  <Button className="bg-yellow-500 text-black hover:bg-yellow-400 px-8 py-6 text-lg font-medium">
                    Quero Empreender
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/contato">
                  <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg">
                    Fale Conosco
                  </Button>
                </Link>
              </div>
              
              <p className="mt-8 text-white/70 text-sm">
                Já é um distribuidor? <a href="#" className="text-yellow-300 underline hover:text-yellow-200">Faça login</a> para acessar sua conta.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LikeCTA;
