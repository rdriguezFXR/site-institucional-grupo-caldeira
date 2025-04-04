
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const LikeCTA = () => {
  return (
    <section className="py-16 bg-purple-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Fragrâncias Exclusivas para sua Marca</h2>
          <p className="text-lg text-white/80 mb-8">
            Crie uma identidade olfativa única e memorável para seus produtos e ambientes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/terceirizacao">
              <Button className="bg-white text-purple-700 hover:bg-gray-100 px-6 py-2 text-lg">
                Solicitar Orçamento
              </Button>
            </Link>
            <Link to="/contato">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-6 py-2 text-lg">
                Fale Conosco
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LikeCTA;
