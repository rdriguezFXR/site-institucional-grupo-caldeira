
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface GenericCompanyHeroProps {
  name: string;
  slogan: string;
}

const GenericCompanyHero: React.FC<GenericCompanyHeroProps> = ({
  name,
  slogan
}) => {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{
          backgroundImage: "url('/lovable-uploads/a400685a-cb62-4b96-850c-9fdff8062c06.png')",
          filter: "brightness(0.7)"
        }}
      />
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Sua Jornada Para o Sucesso Começa Aqui!
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl">
              Alcance seus objetivos com produtos inovadores e uma oportunidade de
              negócio que coloca você no centro de tudo.
            </p>
            
            <div className="mt-2 mb-8 h-0.5 w-full max-w-md bg-gold-500"></div>
            
            <Link to="#saiba-mais">
              <Button className="bg-white text-black hover:bg-gold-500 hover:text-black px-6 py-6 text-lg">
                Saiba Mais
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
          
          {/* Right side - Image */}
          <div className="hidden lg:block">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Parceria de negócios" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GenericCompanyHero;
