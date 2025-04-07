
import React from 'react';
import { Beaker, ShieldCheck, Users, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

const BrasilianDubaiAbout = () => {
  const features = [
    {
      icon: <Beaker className="h-10 w-10 text-gold-500" />,
      title: "Laboratório Avançado",
      description: "Contamos com equipamentos modernos e equipe qualificada para desenvolver fórmulas exclusivas."
    },
    {
      icon: <ShieldCheck className="h-10 w-10 text-gold-500" />,
      title: "Certificações",
      description: "Todos os nossos processos seguem rigorosos padrões de qualidade com certificações nacionais."
    },
    {
      icon: <Users className="h-10 w-10 text-gold-500" />,
      title: "Equipe Especializada",
      description: "Nossa equipe inclui químicos e especialistas em desenvolvimento de cosméticos."
    },
    {
      icon: <Sparkles className="h-10 w-10 text-gold-500" />,
      title: "Qualidade Garantida",
      description: "Utilizamos apenas matérias-primas de primeira linha para garantir a excelência dos produtos."
    }
  ];

  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80" 
                alt="Laboratório Brasilian Dubai" 
                className="rounded-lg shadow-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-gray-100 p-4 rounded-lg shadow-lg">
                <p className="text-xl font-bold text-gray-900">+ de 500</p>
                <p className="text-sm text-gray-600">Produtos Desenvolvidos</p>
              </div>
            </div>
          </motion.div>
          
          {/* Right side - Text content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Sobre a <span className="text-gold-500">Brasilian Dubai</span>
              </h2>
              
              <p className="text-lg text-gray-700 mb-6">
                Fundada com o propósito de oferecer soluções completas em terceirização de cosméticos, 
                a Brasilian Dubai se tornou referência no desenvolvimento e produção de cosméticos capilares, 
                dermocosméticos e perfumaria.
              </p>
              
              <p className="text-lg text-gray-700 mb-10">
                Nossa estrutura industrial moderna, aliada a processos rigorosos de controle de qualidade, 
                permite entregar produtos de alta performance que elevam o padrão da sua marca no mercado.
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full border-gold-500/10 hover:border-gold-500/30 transition-all">
                    <CardContent className="pt-6">
                      <div className="mb-4">{feature.icon}</div>
                      <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrasilianDubaiAbout;
