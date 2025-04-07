
import React from 'react';
import { motion } from 'framer-motion';

interface Director {
  name: string;
  position: string;
  description: string;
  image: string;
}

interface LikeDirectorsProps {
  directors: Director[];
}

const LikeDirectors: React.FC<LikeDirectorsProps> = ({ directors }) => {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Equipe de Diretores</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Nossa equipe de liderança é comprometida em trabalhar juntos para alcançar 
            o sucesso e fazer a diferença no mercado.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {directors.map((director, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src={director.image} 
                  alt={director.name} 
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="bg-[#357D6C]/20 rounded-full px-3 py-1 text-[#357D6C] text-sm font-medium inline-block mb-2">{director.position}</div>
                <h3 className="text-xl font-bold mb-2">{director.name}</h3>
                <p className="text-gray-600 line-clamp-4">{director.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LikeDirectors;
