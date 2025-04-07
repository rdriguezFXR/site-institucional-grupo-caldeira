
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { motion } from 'framer-motion';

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
    <section className="py-20 bg-gradient-to-b from-zinc-50 to-zinc-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            {/* Header with gradient background */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-8 sm:p-10 relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500 opacity-20 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gold-500 opacity-10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 relative z-10">
                Sobre a <span className="text-gold-500">{fullName}</span>
              </h2>
              
              <Separator className="bg-gold-500/30 h-0.5 w-24 mb-6" />
              
              <p className="text-gray-300 text-lg leading-relaxed relative z-10">
                {description}
              </p>
            </div>
            
            {/* Features section */}
            <div className="bg-white p-8 sm:p-10">
              <h3 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center">
                <span className="bg-gold-500/20 rounded-full p-1 mr-3">
                  <CheckCircle className="h-6 w-6 text-gold-600" />
                </span>
                O que oferecemos:
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="flex-shrink-0 bg-gold-500 rounded-full p-1 mr-4 mt-1">
                      <ArrowRight className="h-4 w-4 text-white" />
                    </div>
                    <p className="text-gray-700">{feature}</p>
                  </motion.div>
                ))}
              </div>
              
              {/* CTA section */}
              <div className="flex flex-col items-center mt-10 pt-8 border-t border-gray-100">
                <p className="text-gray-600 mb-6 text-center max-w-2xl">
                  Pronto para começar? Entre em contato conosco e veja como podemos 
                  ajudar a impulsionar seu negócio!
                </p>
                
                <Link to={ctaLink}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button className="bg-gold-500 hover:bg-gold-600 text-black font-medium px-8 py-6 text-lg rounded-lg">
                      {ctaText}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </motion.div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GenericCompanyInfo;
