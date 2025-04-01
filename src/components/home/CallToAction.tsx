
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const CallToAction = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-caldeira-900 bg-gradient-to-br from-black to-caldeira-800 opacity-95"></div>
      
      {/* Gold accent lines */}
      <div className="absolute -left-20 top-0 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl"></div>
      <div className="absolute -right-20 bottom-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl"></div>
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Pronto para <span className="text-gold-500">transformar</span> sua ideia em realidade?
          </h2>
          
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Entre em contato conosco hoje mesmo e descubra como podemos ajudar sua 
            marca a se destacar no mercado com produtos de qualidade premium.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/terceirizacao">
              <Button className="bg-gold-500 text-black hover:bg-gold-600 px-8 py-6 text-lg font-medium">
                Solicitar Orçamento
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/contato">
              <Button variant="outline" className="border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black px-8 py-6 text-lg font-medium">
                Fale Conosco
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
