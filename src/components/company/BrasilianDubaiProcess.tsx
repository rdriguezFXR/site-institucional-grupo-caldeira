
import React from 'react';
import { Lightbulb, Beaker, Package, Truck } from 'lucide-react';
import { motion } from 'framer-motion';

const BrasilianDubaiProcess = () => {
  const processSteps = [
    {
      icon: <Lightbulb className="h-10 w-10 text-white" />,
      title: "Conceito & Ideação",
      description: "Trabalhamos em conjunto para entender sua visão e transformá-la em um conceito viável.",
    },
    {
      icon: <Beaker className="h-10 w-10 text-white" />,
      title: "Desenvolvimento",
      description: "Nossa equipe de químicos cria e testa fórmulas que atendem às suas especificações.",
    },
    {
      icon: <Package className="h-10 w-10 text-white" />,
      title: "Produção & Embalagem",
      description: "Fabricamos e embalamos os produtos com rigoroso controle de qualidade.",
    },
    {
      icon: <Truck className="h-10 w-10 text-white" />,
      title: "Entrega",
      description: "Garantimos que seus produtos cheguem até você no prazo e nas condições ideais.",
    }
  ];

  return (
    <section className="py-20 bg-black text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-gold-500/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Nosso <span className="text-gold-500">Processo</span> Industrial
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Da concepção à entrega, cada etapa é meticulosamente executada para garantir 
            produtos de alta qualidade que superam as expectativas dos consumidores.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Process step card */}
              <div className="bg-caldeira-900 border border-gold-500/20 rounded-lg p-6 h-full">
                <div className="bg-gold-500 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
              
              {/* Connecting line */}
              {index < processSteps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gold-500/50"></div>
              )}
            </motion.div>
          ))}
        </div>
        
        {/* Factory image */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 rounded-lg overflow-hidden shadow-2xl"
        >
          <img 
            src="https://images.unsplash.com/photo-1577041677443-8bbdfd8cce62?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80" 
            alt="Fábrica da Brasilian Dubai" 
            className="w-full h-auto"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default BrasilianDubaiProcess;
