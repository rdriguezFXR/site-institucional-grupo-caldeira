
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

interface LikeProductsProps {
  products: Product[];
}

const LikeProducts: React.FC<LikeProductsProps> = ({ products }) => {
  return (
    <section className="py-20 bg-gray-50" id="produtos">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Produtos</h2>
          <p className="text-lg text-gray-600">
            Conheça nossa linha de produtos inovadores, desenvolvidos com ingredientes premium em nossas fábricas
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-0 right-0 bg-purple-700 text-white px-3 py-1 text-sm font-bold rounded-bl-lg">
                  LIKE
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-purple-900">{product.name}</h3>
                <p className="text-gray-600 mb-4 text-sm line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-purple-800 font-bold text-xl">R$ {product.price.toFixed(2)}</span>
                  <Button className="bg-purple-700 hover:bg-purple-800" size="sm">
                    Saiba Mais
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/terceirizacao">
            <Button variant="outline" className="border-purple-700 text-purple-700 hover:bg-purple-50 px-6 py-2 text-lg">
              Ver Catálogo Completo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          
          <p className="text-gray-500 mt-4">
            Produtos disponíveis exclusivamente através de nossos distribuidores autorizados
          </p>
        </div>
      </div>
    </section>
  );
};

export default LikeProducts;
