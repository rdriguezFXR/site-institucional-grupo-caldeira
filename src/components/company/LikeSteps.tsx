
import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, GraduationCap, Headphones } from 'lucide-react';

interface Step {
  title: string;
  description: string;
  icon: string;
}

interface LikeStepsProps {
  steps: Step[];
}

const LikeSteps: React.FC<LikeStepsProps> = ({ steps }) => {
  // Function to get the appropriate icon component
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'user-plus':
        return <UserPlus className="h-10 w-10 text-white" />;
      case 'graduation-cap':
        return <GraduationCap className="h-10 w-10 text-white" />;
      case 'headset':
        return <Headphones className="h-10 w-10 text-white" />;
      default:
        return <UserPlus className="h-10 w-10 text-white" />;
    }
  };

  return (
    <section className="py-24 bg-purple-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Etapas Que Fazem a Diferença</h2>
          <p className="text-xl text-purple-100">
            Passos Simples para o Sucesso: Cadastre-se, Aprenda e Cresça com Suporte Total
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-purple-800 rounded-lg p-8 text-center relative overflow-hidden"
            >
              {/* Decorative circle in the background */}
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-purple-700 rounded-full opacity-50"></div>
              <div className="absolute -left-4 -top-4 w-16 h-16 bg-purple-700 rounded-full opacity-30"></div>
              
              {/* Step number */}
              <div className="absolute top-4 right-4 bg-purple-600 rounded-full w-8 h-8 flex items-center justify-center font-bold">
                {index + 1}
              </div>
              
              {/* Icon */}
              <div className="bg-purple-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 relative">
                {getIcon(step.icon)}
              </div>
              
              <h3 className="text-xl font-bold mb-4 relative">{step.title}</h3>
              <p className="text-purple-100 relative">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LikeSteps;
