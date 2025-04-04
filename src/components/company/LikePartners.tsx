
import React from 'react';

interface Partner {
  name: string;
  logo: string;
}

interface LikePartnersProps {
  partners: Partner[];
}

const LikePartners: React.FC<LikePartnersProps> = ({ partners }) => {
  return (
    <section className="py-16 bg-white" id="parceiros">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Parceiros</h2>
          <p className="text-lg text-gray-600">
            Trabalhamos com as melhores marcas e lojas de perfumaria do Brasil
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="h-40 mb-4 flex items-center justify-center">
                <img 
                  src={partner.logo} 
                  alt={partner.name}
                  className="max-h-full max-w-full rounded-lg object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-purple-700">{partner.name}</h3>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-600 italic">
            Junte-se a nós e adicione sua marca à nossa lista de parceiros de sucesso.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LikePartners;
