import React from 'react';
interface GenericCompanyHeroProps {
  name: string;
  slogan: string;
}
const GenericCompanyHero: React.FC<GenericCompanyHeroProps> = ({
  name,
  slogan
}) => {
  return <section className="relative py-20 bg-caldeira-950">
      <div className="bg-gray-800"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            <span className="text-gold-500">{name}</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            {slogan}
          </p>
        </div>
      </div>
    </section>;
};
export default GenericCompanyHero;