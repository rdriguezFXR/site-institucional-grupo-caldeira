
import React from 'react';

const LikeAbout = () => {
  return (
    <section className="py-16 bg-white" id="sobre">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Sobre a Like Perfumaria</h2>
          <p className="text-lg text-gray-600">
            Especialistas na criação de fragrâncias exclusivas e memoráveis que capturam 
            a essência e personalidade de cada marca.
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" 
                alt="Laboratório Like" 
                className="rounded-lg shadow-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 rounded-b-lg">
                <p className="text-white font-medium">Nosso laboratório de criação</p>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-purple-700 mb-2">Expertise</h3>
                <p className="text-gray-600">
                  Nossa equipe de perfumistas combina décadas de experiência com as últimas 
                  tendências do mercado para criar fragrâncias que se destacam.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-purple-700 mb-2">Matérias-Primas Premium</h3>
                <p className="text-gray-600">
                  Utilizamos ingredientes da mais alta qualidade, selecionados cuidadosamente 
                  ao redor do mundo para garantir fragrâncias duradouras e marcantes.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-purple-700 mb-2">Personalização</h3>
                <p className="text-gray-600">
                  Cada fragrância é desenvolvida com exclusividade, levando em consideração 
                  a identidade da marca e as preferências do público-alvo.
                </p>
              </div>
              
              <div className="relative pl-6 border-l-2 border-purple-200">
                <p className="italic text-gray-500">
                  "Acreditamos que uma fragrância não é apenas um aroma, mas uma experiência 
                  sensorial completa que desperta emoções e cria memórias."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LikeAbout;
