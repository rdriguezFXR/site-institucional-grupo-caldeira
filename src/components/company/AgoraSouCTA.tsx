
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const AgoraSouCTA = () => {
  return (
    <section className="py-16 bg-gold-500">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">Transforme-se com Agora Sou</h2>
          <p className="text-lg text-black/80 mb-8">
            Descubra o poder dos nossos produtos e faça parte da nossa comunidade.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="#produtos">
              <Button className="bg-black text-white hover:bg-black/80 px-6 py-2 text-lg">
                Ver Produtos
              </Button>
            </Link>
            <Link to="/contato">
              <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white px-6 py-2 text-lg">
                Fale Conosco
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgoraSouCTA;
