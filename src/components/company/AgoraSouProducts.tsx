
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

interface AgoraSouProductsProps {
  products: Product[];
}

const AgoraSouProducts: React.FC<AgoraSouProductsProps> = ({ products }) => {
  return (
    <section className="py-16 bg-gray-50" id="produtos">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Produtos</h2>
          <p className="text-lg text-gray-600">
            Conheça nossa linha exclusiva de produtos para cuidados pessoais
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:shadow-xl hover:-translate-y-1">
              <div className="h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-gold-500 font-bold text-xl">R$ {product.price.toFixed(2)}</span>
                  <Button className="bg-gold-500 text-black hover:bg-gold-600">Ver Detalhes</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/terceirizacao">
            <Button className="bg-white border border-gold-500 text-gold-500 hover:bg-gold-50 px-6 py-2 text-lg">
              Ver Catálogo Completo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AgoraSouProducts;
