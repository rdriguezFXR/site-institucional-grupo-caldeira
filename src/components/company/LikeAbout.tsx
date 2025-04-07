
import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Check, Factory, Users, Heart } from 'lucide-react';

const LikeAbout = () => {
  return (
    <section className="py-20 bg-white" id="sobre">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Sobre a Like</h2>
          <p className="text-lg text-gray-600">
            Uma empresa com tradição, inovação e compromisso com o sucesso de seus parceiros
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-16">
          <div className="lg:w-1/2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80" 
                alt="Presidentes da Like" 
                className="rounded-lg shadow-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#357D6C] p-4 rounded-md shadow-lg">
                <p className="text-white font-semibold">Liderança Visionária</p>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h3 className="text-2xl font-bold mb-4 text-[#357D6C]">Nossa História</h3>
            <p className="text-gray-700 mb-6">
              Nossos presidentes, Jean Caldeira e Luciano Nascimento, são empresários de sucesso que se uniram para criar a Like, 
              uma empresa com quatro grandes fábricas, que garantem produtos de qualidade incomparável no mercado de cosméticos 
              e nutracêuticos.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="mt-1 mr-4 p-1 bg-[#357D6C]/10 rounded-full">
                  <Check className="h-5 w-5 text-[#357D6C]" />
                </div>
                <p className="text-gray-700">
                  <span className="font-semibold">Indústria Própria:</span> A única empresa do Brasil com quatro unidades fabris próprias.
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="mt-1 mr-4 p-1 bg-[#357D6C]/10 rounded-full">
                  <Check className="h-5 w-5 text-[#357D6C]" />
                </div>
                <p className="text-gray-700">
                  <span className="font-semibold">Controle de Qualidade:</span> Produção com supervisão rigorosa em cada etapa.
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="mt-1 mr-4 p-1 bg-[#357D6C]/10 rounded-full">
                  <Check className="h-5 w-5 text-[#357D6C]" />
                </div>
                <p className="text-gray-700">
                  <span className="font-semibold">Marketing Multinível:</span> Modelo de negócio que valoriza o empreendedorismo pessoal.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16" id="oportunidade">
          <div className="bg-gradient-to-br from-[#357D6C]/10 to-[#357D6C]/20 p-8 rounded-lg shadow-md">
            <div className="bg-[#357D6C] w-14 h-14 rounded-full flex items-center justify-center mb-6">
              <Factory className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-[#357D6C]">Indústria Própria</h3>
            <p className="text-gray-700">
              A única empresa do Brasil com quatro unidades fabris próprias, produzindo cosméticos e nutracêuticos 
              com qualidade e controle total em cada etapa.
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-[#357D6C]/10 to-[#357D6C]/20 p-8 rounded-lg shadow-md">
            <div className="bg-[#357D6C] w-14 h-14 rounded-full flex items-center justify-center mb-6">
              <Users className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-[#357D6C]">Pessoas e Qualidade</h3>
            <p className="text-gray-700">
              Nosso foco é oferecer serviços de marketing multinível de alta qualidade, com compromisso com as pessoas 
              e produtos sustentáveis.
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-[#357D6C]/10 to-[#357D6C]/20 p-8 rounded-lg shadow-md">
            <div className="bg-[#357D6C] w-14 h-14 rounded-full flex items-center justify-center mb-6">
              <Heart className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-[#357D6C]">Valores e Sustentabilidade</h3>
            <p className="text-gray-700">
              Trabalhamos para garantir a satisfação de nossos clientes e parceiros, promovendo o crescimento e 
              sucesso de todos.
            </p>
          </div>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold mb-6 text-center text-[#357D6C]">Perguntas Frequentes</h3>
          
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-lg text-[#357D6C]">Como funciona a Like?</AccordionTrigger>
              <AccordionContent className="text-gray-700">
                A Like opera através do modelo de marketing multinível, onde parceiros podem construir sua própria rede de 
                distribuidores, recebendo comissões e benefícios com base em seu desempenho e da sua equipe. Nosso foco está 
                na qualidade dos produtos e no apoio contínuo aos nossos distribuidores.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-lg text-[#357D6C]">O que diferencia a Like de outras empresas?</AccordionTrigger>
              <AccordionContent className="text-gray-700">
                Somos a única empresa do Brasil com quatro fábricas próprias, garantindo controle total sobre a qualidade dos nossos 
                produtos. Além disso, oferecemos um plano de carreira estruturado, treinamentos contínuos e um sistema de recompensas 
                que valoriza o esforço e dedicação dos nossos parceiros.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-lg text-[#357D6C]">Como posso me tornar um distribuidor Like?</AccordionTrigger>
              <AccordionContent className="text-gray-700">
                O processo para se tornar um distribuidor é simples e rápido. Basta preencher nosso formulário online, 
                escolher um pacote inicial de produtos e começar a construir sua rede. Oferecemos todo o suporte necessário 
                para que você comece sua jornada com segurança e conhecimento.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default LikeAbout;
