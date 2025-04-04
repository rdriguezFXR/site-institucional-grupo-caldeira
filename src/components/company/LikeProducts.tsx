
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
    <section className="py-16 bg-gray-50" id="fragancias">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossas Fragrâncias</h2>
          <p className="text-lg text-gray-600">
            Conheça nossa linha de fragrâncias exclusivas desenvolvidas por especialistas
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:shadow-xl hover:-translate-y-1">
              <div className="h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-purple-700 font-bold">R$ {product.price.toFixed(2)}</span>
                  <Button className="bg-purple-700 hover:bg-purple-800" size="sm">Ver Detalhes</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/terceirizacao">
            <Button className="bg-white border border-purple-700 text-purple-700 hover:bg-purple-50 px-6 py-2 text-lg">
              Ver Catálogo Completo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LikeProducts;
