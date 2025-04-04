
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CompanyInfoProps {
  fullName: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaLink: string;
}

const GenericCompanyInfo: React.FC<CompanyInfoProps> = ({ 
  fullName, 
  description, 
  features, 
  ctaText, 
  ctaLink 
}) => {
  return (
    <section className="py-16 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-caldeira-900 rounded-lg p-8 border border-gold-500/20">
            <h2 className="text-2xl font-bold text-white mb-6">
              Sobre a {fullName}
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              {description}
            </p>
            
            <h3 className="text-xl font-semibold text-gold-500 mb-4">
              O que oferecemos:
            </h3>
            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <ArrowRight className="h-5 w-5 text-gold-500 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
            
            <div className="mt-8 text-center">
              <Link to={ctaLink}>
                <Button className="bg-gold-500 text-black hover:bg-gold-600 px-6 py-2 text-lg">
                  {ctaText}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GenericCompanyInfo;
